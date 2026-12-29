// End-to-end: build the site, serve it, crawl every page, and submit the form to a mock endpoint.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';

const SITE = 3101, MOCK = 3102, base = `http://localhost:${SITE}`;
let server, mock; const received = [];

before(async () => {
  mock = http.createServer((req, res) => {
    let b = ''; req.on('data', d => b += d);
    req.on('end', () => { received.push({ url: req.url, type: req.headers['content-type'], body: b }); res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('{"success":true}'); });
  }).listen(MOCK);
  execFileSync('node', ['build.mjs'], { env: { ...process.env, FORM_ENDPOINT: `http://localhost:${MOCK}/send`, CONTACT_EMAIL: 'test@victorium.test', SITE_URL: 'https://victorium.test' } });
  server = spawn('node', ['serve.mjs'], { env: { ...process.env, PORT: SITE } });
  await new Promise(r => setTimeout(r, 600));
});
after(() => { server.kill(); mock.close(); });

const pages = ['/', '/services/', '/franchise/', '/about/', '/contact/'];
const get = async (p) => { const r = await fetch(base + p); return { status: r.status, text: await r.text() }; };

test('every page: 200, one h1, title, description, canonical', async () => {
  for (const p of pages) {
    const { status, text } = await get(p);
    assert.equal(status, 200, p);
    assert.equal((text.match(/<h1[ >]/g) || []).length, 1, `${p} h1 count`);
    assert.match(text, /<title>[^<]{20,}/, p);
    assert.match(text, /<meta name="description" content="[^"]{60,}/, p);
    assert.ok(text.includes(`href="https://victorium.test${p}"`), `${p} canonical`);
  }
});

test('all internal links and assets resolve', async () => {
  const seen = new Set();
  for (const p of pages) {
    const { text } = await get(p);
    for (const m of text.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) seen.add(m[1]);
  }
  for (const u of seen) assert.equal((await get(u)).status, 200, u);
});

test('in-page anchors from services links exist', async () => {
  const { text } = await get('/services/');
  for (const id of ['staffing', 'operations', 'restaurant', 'cleaning', 'franchise']) assert.ok(text.includes(`id="${id}"`), id);
});

test('sitemap, robots, 404 present', async () => {
  assert.match((await get('/sitemap.xml')).text, /https:\/\/victorium\.test\/franchise\//);
  assert.match((await get('/robots.txt')).text, /Sitemap:/);
  assert.equal(fs.existsSync('dist/404.html'), true);
});

test('contact form has required fields and posts to configured endpoint', async () => {
  const { text } = await get('/contact/');
  assert.ok(text.includes(`action="http://localhost:${MOCK}/send"`));
  for (const n of ['name', 'phone', 'email', 'service', 'message']) assert.ok(text.includes(`name="${n}"`), n);
  const fd = new FormData();
  fd.set('name', 'Test User'); fd.set('email', 'a@b.test'); fd.set('service', 'Franchise Opportunity'); fd.set('message', 'Hello');
  const r = await fetch(`http://localhost:${MOCK}/send`, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
  assert.equal(r.status, 200);
  assert.match(received.at(-1).body, /Franchise Opportunity/);
});

test('remote photos have a local fallback and every fallback file exists', async () => {
  for (const p of ['/', '/services/', '/franchise/', '/about/']) {
    const { text } = await get(p);
    for (const m of text.matchAll(/<img src="https:\/\/images\.unsplash\.com[^>]*onerror="this\.onerror=null;this\.src='([^']+)'"/g))
      assert.equal((await get(m[1])).status, 200, m[1]);
  }
});

test('franchise page lists all brands with links and enquiry buttons', async () => {
  const { text } = await get('/franchise/');
  for (const [n, u] of [['M3 Mayukha Mughal Mandi', 'm3mayukhamandi.com'], ['Panther The Restro', 'panthertherestro.com'], ['Brewzeen', 'brewzeen.com']]) {
    assert.ok(text.includes(n), n); assert.ok(text.includes(u), u);
    assert.ok(text.includes(`brand=${encodeURIComponent(n)}`), n + ' enquiry');
  }
});

test('brand logos referenced on franchise page exist', async () => {
  const { text } = await get('/franchise/');
  const logos = [...text.matchAll(/class="brand-logo" src="([^"]+)"/g)].map(m => m[1]);
  assert.equal(logos.length, 3);
  for (const l of logos) assert.equal((await get(l)).status, 200, l);
});
