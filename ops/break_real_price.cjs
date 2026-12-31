/* Deliberate breaks for ops/test_real_price.cjs: each one damages a COPY of assets/next in a temporary folder and the test
   has to fail on it. The real files are never touched. Run: node ops/break_real_price.cjs */
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const FROM = path.join(__dirname, '..', 'assets', 'next'), TEST = path.join(__dirname, 'test_real_price.cjs');
/* name, file, what is there, what the break makes of it, the scenario that must notice */
const B = [
  ['everybody gets the real price', 'price.js', "if (!j || j.on !== true) {", "if (!j) {", 'everybody else'],
  ['the page keeps asking', 'price.js', 'if (R.on && !busy && mine() !== askedFor) R.load();', 'R.load();', 'everybody else'],
  ['the new sheet opens for everybody', 'app.js', 'if (f.real) return REAL.open(f);', 'f.real = f.real || { u: 30, n: 30, p: [10, 20, 30] }; return REAL.open(f);', 'everybody else'],
  ['finds do not get the price', 'app.js', 'o.finds.forEach(REAL.fit); ', '', 'a find that comes later'],
  ['the price does not arrive on screen', 'app.js', "finds.concat(held).forEach(REAL.fit); if (booted) refresh();", '', 'the sheet at 390 en'],
  ['the price in cents', 'price.js', 'u: c.u / 100, p:', 'u: c.u, p:', 'the sheet at 390 en'],
  ['a wrong most to pay', 'price.js', '(u - SHIP - FEE - e) / PCT', '(u - e) / PCT', 'the sheet at 390 en'],
  ['a line that sticks out', 'price.css', '.dots-c{display:block;width:100%', '.dots-c{display:block;width:130%', 'the sheet at 390 en'],
  ['too much to pay looks fine', 'price.js', 'ok = v >= f.price', 'ok = true', 'earn and raise'],
  ['a refused raise looks saved', 'app.js', 'catch (e) { toast(REFUSED); return null; }', 'catch (e) { n = s; }', 'earn and raise'],
  ['raising loses the other filters', 'app.js', 'relink(was, { min: s.min, max })', "'https://www.vinted.fr/catalog?search_text=carhartt+detroit&price_to=' + max", 'earn and raise'],
  ['undo of raising does nothing', 'app.js', 'await D.change(s.id, { link: was }); } catch (e) { toast(REFUSED); } }); return n;', 'await 0; } catch (e) { toast(REFUSED); } }); return n;', 'earn and raise'],
  ['raising is offered below the maximum', 'price.js', 'cap && v > cap + 1', 'cap', 'earn and raise'],
  ['no warning for a copied name', 'app.js', 'if (REAL.doubt(f))', 'if (false)', 'a name that is often copied'],
  ['the warning without the words of the search', 'price.js', "s ? s.words : ''", "''", 'a name that is often copied'],
  ['a warning at half the price', 'price.js', 'f.price >= f.real.u / 2', 'f.price > f.real.u / 2', 'a name that is often copied'],
  ['earning on a doubtful one', 'price.js', "A.icon('search') + '<div><b>Check", "A.icon('search') + '<div id=\"pz-pay\"><b>Check", 'a name that is often copied'],
  ['the warning for every name', 'price.js', 'return COPIED.test(', 'return true || (', 'another name far below'],
  ['two groups are not named', 'price.js', "(cheap ? '<p>Prices", "(false ? '<p>Prices", 'two price groups'],
  ['a price that is too low comes back', 'price.js', 'if (!s || s.max || (x && x.broad)', 'if (!s || (x && x.broad)', 'no price: few'],
  ['a mixed price is shown', 'price.js', "|| (c && c.s === 'mixed')", '', 'no maximum and mixed'],
  ['a broad search gets a price', 'price.js', '(x && x.broad)', 'false', 'no maximum and broad'],
  ['today is lost without a maximum', 'price.js', 'else if (!s || s.max ||', 'else if (true ||', 'no maximum and few'],
  ['a malformed answer is believed', 'price.js', "if (!whole(c.u) || !whole(c.n) || c.n < 30 || p.length < 30) return { s: 'few' };", '', 'no price: bad'],
  ['a refused read empties the page', 'price.js', 'if (r.ok) take(r.body);', 'take({ on: true, searches: {} });', 'the server does not answer'],
  ['the list does not open prices', 'app.js', 'plan.fresh || REAL.on', 'plan.fresh', 'free days over'],
  ['everybody sees prices', 'app.js', 'plan.fresh || REAL.on', 'true', 'free days over, not on the list'],
  ['the euro sum on pounds', 'price.js', "f.cur === 'EUR' ?", 'true ?', 'pounds'],
  ['buying keeps the old price', 'own.js', 'D.real && D.real.on ?', 'false ?', 'buying'],
  ['a title is written as code', 'price.js', "'<div><b data-i18n-skip>' + A.esc(f.title)", "'<div><b data-i18n-skip>' + f.title", 'hostile title'],
  ['a French sentence is missing', 'fr.js', ' still leave you ', ' still gives you ', 'the sheet at 390 fr']
];
const run = b => new Promise(done => {
  const [name, file, a, c, scene] = b, src = fs.readFileSync(path.join(FROM, file), 'utf8'), n = src.split(a).length - 1; if (n !== 1) return done('NOT FOUND (' + n + '): ' + name);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rp-break-')); fs.cpSync(FROM, dir, { recursive: true }); fs.writeFileSync(path.join(dir, file), src.replace(a, () => c));
  const p = spawn(process.execPath, [TEST, scene], { env: Object.assign({}, process.env, { NEXT_DIR: dir, SHOTS: '' }) }); let o = ''; p.stdout.on('data', d => { o += d; }); p.stderr.on('data', d => { o += d; });
  p.on('close', code => { fs.rmSync(dir, { recursive: true, force: true }); done(code === 1 && /FAIL/.test(o) ? null : 'NOT NOTICED: ' + name + ' ' + o.slice(-200)); });
});
(async () => { const q = B.slice(), out = []; await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) out.push(await run(q.shift())); })); const no = out.filter(Boolean); console.log((B.length - no.length) + ' of ' + B.length + ' breaks noticed'); no.forEach(x => console.log(x)); process.exit(no.length ? 1 : 0); })();
