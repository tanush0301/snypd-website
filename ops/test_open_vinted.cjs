/*
 * Browser test for the hand-off page /open-vinted (20 Dec 2026): the button must always carry the listing of the
 * LAST alert. A second alert tapped while the page was open changed only the hash, which does not reload the page.
 *   node ops/test_open_vinted.cjs     (needs puppeteer-core via NODE_PATH and Chrome at CHROME_PATH or default)
 *   PAGE_FILE=<copy> tests a copy instead of open-vinted.html
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const server = http.createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p === '/open-vinted') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    return res.end(fs.readFileSync(process.env.PAGE_FILE || path.join(root, 'open-vinted.html')));
  }
  res.writeHead(404); res.end('nope');
});
let passed = 0;
const ok = (c, m) => { assert(c, m); passed++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const A = 'https://www.vinted.fr/items/7001234567-veste';
const B = 'https://www.vinted.co.uk/items/7009999999-second-find';
const hash = (u, lang) => '#' + new URLSearchParams({ url: u, lang: lang || 'en' }).toString();
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/open-vinted';
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const errors = [];
  const page = await browser.newPage();
  page.on('pageerror', e => errors.push(e.message));
  const state = () => page.evaluate(() => ({
    href: document.getElementById('go').href, goHidden: document.getElementById('go').hidden,
    noteHidden: document.getElementById('n').hidden, btn: document.getElementById('go').textContent,
    loads: (window.__loads = (window.__loads || 0)),
  }));

  await page.goto(base + hash(A), { waitUntil: 'load' });
  await page.evaluate(() => { window.__marker = 'first-load'; });
  let s = await state();
  ok(s.href === A && !s.goHidden, 'first alert: button opens the first listing: ' + s.href);

  // second alert, same open page, only the hash changes (what iOS did)
  await page.evaluate(h => { location.hash = h; }, hash(B).slice(1));
  await wait(300);
  const same = await page.evaluate(() => window.__marker === 'first-load');
  ok(same, 'the page was not reloaded (the case that broke)');
  s = await state();
  ok(s.href === B, 'second alert: button opens the SECOND listing: ' + s.href);

  // a bad link after a good one: button hidden, never the old listing
  await page.evaluate(h => { location.hash = h; }, hash('https://evil.example/items/1-x').slice(1));
  await wait(300);
  s = await state();
  ok(s.goHidden && !s.noteHidden && s.href.indexOf('vinted') === -1, 'bad link: button hidden, old listing gone: ' + s.href);

  // back to a good link: button shown again
  await page.evaluate(h => { location.hash = h; }, hash(A).slice(1));
  await wait(300);
  s = await state();
  ok(!s.goHidden && s.noteHidden && s.href === A, 'good link again: button back with that listing');

  // French wording still applied on a later alert
  await page.evaluate(h => { location.hash = h; }, hash(B, 'fr').slice(1));
  await wait(300);
  s = await state();
  ok(s.href === B && /Ouvrir/.test(s.btn), 'French alert: French button with the new listing');

  // a fresh load with a unique query (what the new tap code sends) also carries the new listing
  await page.goto(base + '?t=123' + hash(B), { waitUntil: 'load' });
  s = await state();
  ok(s.href === B, 'fresh load with ?t= carries its listing');

  ok(errors.length === 0, 'no page errors: ' + errors.join(' | '));
  await browser.close();
  server.close();
  console.log('open-vinted page: ' + passed + ' checks passed');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
