# Packs every page into one file that opens without a server
import re, json, sqlite3
rd = lambda f: open(f, encoding='utf-8').read()
db = sqlite3.connect(':memory:'); db.row_factory = sqlite3.Row; db.executescript(rd('schema.sql'))
products = [dict(r) for r in db.execute('SELECT * FROM products ORDER BY sort')]
pages = {n: re.search(r'<body[^>]*>(.*)<script', rd(f'public/{f}.html'), re.S)[1] for n, f in
         [('home','index'),('shop','shop'),('product','product'),('cart','cart'),('checkout','checkout')]}
js = lambda v: json.dumps(v).replace('</', '<\\/')
boot = '''
window.previewApi = async path => path === 'products' ? PRODUCTS_DATA : path === 'orders' ? { url: '#preview' } : {};
'''
router = '''
function show() {
  const [name, query] = (location.hash.slice(1) || 'home').split('?');
  const page = PAGES[name] ? name : 'home';
  document.body.dataset.page = page; document.body.innerHTML = PAGES[page]; scrollTo(0, 0);
  start(page, query || '');
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*=".html"]'); if (!a) return;
  e.preventDefault();
  const [file, q] = a.getAttribute('href').split('?');
  location.hash = file.replace('.html', '').replace('index', 'home') + (q ? '?' + q : '');
});
addEventListener('hashchange', () => location.hash === '#preview' ? document.querySelector('#checkoutMsg').textContent = 'Preview only: the real app opens Paystack here.' : show());
show();
'''
open('preview.html','w',encoding='utf-8').write('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kicks preview</title><style>'
 + rd('public/styles.css') + '</style><body><script>const PRODUCTS_DATA=' + js(products) + ',PAGES=' + js(pages) + ';' + boot + rd('public/app.js') + router + '</script>')
open('index.html','w',encoding='utf-8').write(open('preview.html',encoding='utf-8').read())
