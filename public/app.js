const $ = s => document.querySelector(s);
let params, PRODUCTS = [];
const money = n => '₦' + Number(n).toLocaleString('en-NG');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const getCart = () => { try { return JSON.parse(localStorage.getItem('kicksCart')) || []; } catch { return []; } };
const setCart = c => { localStorage.setItem('kicksCart', JSON.stringify(c)); bag(); };
const bag = () => document.querySelectorAll('[data-bag-count]').forEach(e => e.textContent = getCart().reduce((s, x) => s + x.qty, 0));
const find = id => PRODUCTS.find(p => p.id === id);
const lines = () => getCart().filter(x => find(x.id));
const subtotal = () => lines().reduce((s, x) => s + find(x.id).price * x.qty, 0);
const delivery = s => !s || s >= 220000 ? 0 : 5000; // keep in step with the checkout function

function walk(btn) {
  const label = btn.textContent;
  btn.classList.add('button-running');
  setTimeout(() => {
    btn.classList.remove('button-running'); btn.textContent = 'Added';
    document.querySelectorAll('.bag-link').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    setTimeout(() => btn.textContent = label, 900);
  }, 2200);
}

function add(id, size, btn) {
  if (btn.classList.contains('button-running') || btn.textContent === 'Added') return;
  const c = getCart(), x = c.find(i => i.id === id && i.size === size);
  if (x) x.qty = Math.min(x.qty + 1, 10); else c.push({ id, size, qty: 1 });
  setCart(c);
  walk(btn);
}

const card = p => `<article class="product-card"><div class="product-media"><a href="product.html?id=${p.id}"><div class="product-image"><img src="${esc(p.image)}" alt="${esc(p.name)}"><span class="product-tag">${esc(p.tag)}</span></div></a><button class="quick-add" data-add="${p.id}">Quick add +</button></div><div class="product-info"><div><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p>${esc(p.type)}</p></div><span class="price">${money(p.price)}</span></div></article>`;
const render = (sel, items) => { const el = $(sel); if (el) el.innerHTML = items.map(card).join('') || '<p>No shoes match. Change a filter.</p>'; };

function typeHero() {
  const lines = [...document.querySelectorAll('.typed-line')], caret = $('.typing-caret');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lines.forEach(e => e.textContent = e.dataset.text); caret?.remove(); return; }
  let l = 0, c = 0;
  (function tick() {
    const el = lines[l];
    if (!el) return caret?.remove();
    el.textContent = el.dataset.text.slice(0, ++c);
    if (caret) el.after(caret);
    if (c >= el.dataset.text.length) { l++; c = 0; }
    setTimeout(tick, c ? 110 : 350);
  })();
}

function home() {
  render('#newDrops', PRODUCTS.slice(0, 4));
  render('#bestSellers', PRODUCTS.slice(4, 8));
  typeHero();
  $('#newsletter').onsubmit = async e => {
    e.preventDefault();
    const form = e.target, b = form.querySelector('button');
    try { await api('subscribe', { email: form.email.value }); b.textContent = 'YOU ARE ON THE LIST'; form.reset(); }
    catch (err) { b.textContent = 'TRY AGAIN'; }
  };
}

function shop() {
  const cat = $('#categoryFilter'), price = $('#priceFilter'), sort = $('#sortFilter');
  cat.value = params.get('category') || 'All';
  const apply = () => {
    const test = { low: p => p.price < 150000, mid: p => p.price >= 150000 && p.price <= 220000, high: p => p.price > 220000 }[price.value];
    const list = PRODUCTS.filter(p => (cat.value === 'All' || p.category === cat.value) && (!test || test(p)));
    if (sort.value === 'low') list.sort((a, b) => a.price - b.price);
    if (sort.value === 'high') list.sort((a, b) => b.price - a.price);
    if (sort.value === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    render('#shopGrid', list);
    $('#resultCount').textContent = `${list.length} pairs`;
  };
  [cat, price, sort].forEach(e => e.onchange = apply);
  apply();
}

function product() {
  const p = find(params.get('id')) || PRODUCTS[0];
  let size = '9';
  Object.assign($('#detailImage'), { src: p.image, alt: p.name });
  $('#detailName').textContent = p.name;
  $('#detailType').textContent = p.type;
  $('#detailPrice').textContent = money(p.price);
  $('#detailDescription').textContent = p.description;
  document.querySelectorAll('.size-btn').forEach(b => b.onclick = () => {
    document.querySelector('.size-btn.selected')?.classList.remove('selected');
    b.classList.add('selected'); size = b.textContent;
  });
  $('#addDetail').onclick = e => add(p.id, size, e.currentTarget);
  render('#relatedGrid', PRODUCTS.filter(x => x.id !== p.id).slice(0, 4));
}

function cart() {
  const c = lines();
  $('#cartItems').innerHTML = c.map((x, i) => { const p = find(x.id); return `<div class="cart-row"><img src="${esc(p.image)}" alt=""><div><h3>${esc(p.name)}</h3><p>Size: ${esc(x.size)}</p><div class="qty"><button data-i="${i}" data-d="-1">−</button><span>${x.qty}</span><button data-i="${i}" data-d="1">+</button><button class="remove" data-i="${i}" data-d="-99">Remove</button></div></div><b class="price">${money(p.price * x.qty)}</b></div>`; }).join('') || '<div class="empty">Your bag is empty.<br><br><a class="btn-dark" href="shop.html">SHOP SHOES</a></div>';
  $('#subtotal').textContent = money(subtotal());
  $('#cartTotal').textContent = money(subtotal());
}

async function api(path, body) {
  if (window.previewApi) return window.previewApi(path, body);
  const res = await fetch('/api/' + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function checkout() {
  const btn = $('#placeOrder'), msg = $('#checkoutMsg'), ref = params.get('reference');
  const s = subtotal();
  $('#checkoutItems').innerHTML = lines().map(x => `<div class="sum-line"><span>${esc(find(x.id).name)} (${esc(x.size)}) × ${x.qty}</span><b>${money(find(x.id).price * x.qty)}</b></div>`).join('') + `<div class="sum-line"><span>Delivery</span><b>${money(delivery(s))}</b></div>`;
  $('#checkoutTotal').textContent = money(s + delivery(s));
  if (ref) { // back from Paystack
    btn.hidden = true; msg.textContent = 'Confirming your payment…';
    try {
      const { paid } = await api('verify?reference=' + encodeURIComponent(ref));
      if (paid) { setCart([]); $('#checkoutItems').innerHTML = ''; $('#checkoutTotal').textContent = money(0); }
      msg.textContent = paid ? `Payment received. Order reference: ${ref}` : 'Payment not completed. Your bag is still saved.';
    } catch (e) { msg.textContent = e.message; }
    return;
  }
  $('#checkoutForm').onsubmit = async e => {
    e.preventDefault();
    if (!lines().length) return (msg.textContent = 'Your bag is empty.');
    btn.disabled = true; msg.textContent = 'Opening Paystack…';
    try {
      const data = await api('orders', { customer: Object.fromEntries(new FormData(e.target)), items: lines() });
      location.href = data.url;
    } catch (err) { msg.textContent = err.message; btn.disabled = false; }
  };
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), q = e.target.closest('[data-d]');
  if (a) add(a.dataset.add, '9', a);
  if (q) { const c = lines(), i = +q.dataset.i; c[i].qty = Math.min(c[i].qty + +q.dataset.d, 10); if (c[i].qty < 1) c.splice(i, 1); setCart(c); cart(); }
});
async function start(page = document.body.dataset.page, query = location.search) {
  params = new URLSearchParams(query);
  $('.menu-toggle').onclick = () => $('.nav').classList.toggle('open');
  if (!PRODUCTS.length) PRODUCTS = await api('products');
  bag();
  ({ home, shop, product, cart, checkout })[page]();
}
if (!window.previewApi) {
  start();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
}

// Any photo that fails to load gets a drawn sneaker, never a broken box
const FALLBACK = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><rect width='48' height='48' fill='#eeede7'/><path d='M8 19l7-2 4 6 6-2 7 6 6 2c2 1 2 3 2 4H8z' fill='#d9f04a' stroke='#171817' stroke-width='1.5'/><path d='M8 33h32c0 3-2 4-4 4H10c-2 0-2-2-2-4z' fill='white' stroke='#171817' stroke-width='1.5'/></svg>");
function fixImage(img) { if (img.src !== FALLBACK) { img.removeAttribute('srcset'); img.src = FALLBACK; } }
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') fixImage(e.target); }, true);
addEventListener('load', () => document.querySelectorAll('img[src]').forEach(i => { if (i.complete && !i.naturalWidth) fixImage(i); }));
