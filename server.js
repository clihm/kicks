const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, 'kicks.db'));
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
const KEY = process.env.PAYSTACK_SECRET_KEY, PORT = process.env.PORT || 3000;
const SITE = process.env.SITE_URL || `http://localhost:${PORT}`;
const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/manifest+json', '.png': 'image/png' };

class Bad extends Error {}
const paystack = async (url, body) => (await fetch('https://api.paystack.co' + url, {
  method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
})).json();
const markPaid = (reference, kobo) => db.prepare("UPDATE orders SET status='paid' WHERE reference=? AND total*100=?").run(reference, kobo);

async function createOrder({ customer, items }) {
  if (!/^\S+@\S+\.\S+$/.test(customer?.email) || !Array.isArray(items) || !items.length || items.length > 30) throw new Bad('Check your email and bag.');
  let sum = 0;
  for (const i of items) { // prices come from the database, never the browser
    const p = db.prepare('SELECT price FROM products WHERE id=?').get(String(i.id));
    if (!p || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 10) throw new Bad('An item in your bag is invalid.');
    sum += p.price * i.qty;
  }
  const total = sum + (sum >= 220000 ? 0 : 5000), reference = 'KICKS-' + crypto.randomUUID();
  if (!KEY && process.env.NODE_ENV === 'production') throw new Bad('Payments are not set up.');
  db.prepare('INSERT INTO orders(reference,customer,items,total,status) VALUES(?,?,?,?,?)')
    .run(reference, JSON.stringify(customer), JSON.stringify(items), total, KEY ? 'pending' : 'test');
  if (!KEY) return { url: `/checkout.html?reference=${reference}` }; // test mode: no money moves
  const r = await paystack('/transaction/initialize', { email: customer.email, amount: total * 100, currency: 'NGN', reference, callback_url: `${SITE}/checkout.html` });
  if (!r.status) throw new Bad(r.message);
  return { url: r.data.authorization_url };
}

async function verify(reference) {
  const order = db.prepare('SELECT status FROM orders WHERE reference=?').get(String(reference));
  if (!order) return { paid: false };
  if (order.status !== 'pending') return { paid: true };
  const { data } = await paystack('/transaction/verify/' + encodeURIComponent(reference));
  const paid = data?.status === 'success' && data.currency === 'NGN' && markPaid(reference, data.amount).changes === 1;
  return { paid };
}

function read(req) {
  return new Promise((ok, fail) => {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 1e5) req.destroy(); });
    req.on('end', () => ok(raw)); req.on('error', fail);
  });
}

http.createServer(async (req, res) => {
  const send = (code, data) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)); };
  try {
    const url = new URL(req.url, SITE), route = `${req.method} ${url.pathname}`;
    if (route === 'GET /api/products') return send(200, db.prepare('SELECT * FROM products ORDER BY sort').all());
    if (route === 'GET /api/verify') return send(200, await verify(url.searchParams.get('reference')));
    if (route === 'POST /api/orders') return send(200, await createOrder(JSON.parse(await read(req))));
    if (route === 'POST /api/subscribe') {
      const email = String(JSON.parse(await read(req)).email).trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) throw new Bad('Enter a valid email.');
      db.prepare('INSERT OR IGNORE INTO subscribers(email) VALUES(?)').run(email);
      return send(200, { ok: true });
    }
    if (route === 'POST /api/webhook' && KEY) {
      const raw = await read(req);
      if (crypto.createHmac('sha512', KEY).update(raw).digest('hex') !== req.headers['x-paystack-signature']) return send(401, {});
      const { event, data } = JSON.parse(raw);
      if (event === 'charge.success' && data.currency === 'NGN') markPaid(data.reference, data.amount);
      return send(200, {});
    }
    const file = path.join(PUBLIC, url.pathname === '/' ? 'index.html' : url.pathname);
    if (!file.startsWith(PUBLIC + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(404, { error: 'Not found' });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    if (!(e instanceof Bad)) console.error(e);
    send(e instanceof Bad ? 400 : 500, { error: e instanceof Bad ? e.message : 'Something went wrong. Try again.' });
  }
}).listen(PORT, () => console.log(`Kicks is running: ${SITE}`));
