/* ==========================================================
   KICKS — Cart logic (localStorage based)
   Cart item shape: { id, size, qty }
   ========================================================== */

const CART_KEY = "kicks_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id, size, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, size, qty });
  }
  saveCart(cart);
}

function updateCartQty(id, size, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  if (qty <= 0) {
    removeFromCart(id, size);
    return;
  }
  item.qty = qty;
  saveCart(cart);
}

function removeFromCart(id, size) {
  const cart = getCart().filter(i => !(i.id === id && i.size === size));
  saveCart(cart);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, i) => {
    const product = getProductById(i.id);
    return product ? sum + product.price * i.qty : sum;
  }, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll("[data-cart-badge]");
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? "flex" : "none";
  });
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
