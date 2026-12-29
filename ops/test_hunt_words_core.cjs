/*
 * Unit tests for assets/hunt-words.js (Session 70, outreach/43): the check that spots quick searches Vinted cannot
 * answer (every word must be in one listing). Cases are the real zero-find trial hunts of 6-7 Nov 2026 plus the
 * searches that must stay untouched.   node ops/test_hunt_words_core.cjs
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const W = require('../assets/hunt-words.js');
let passed = 0;
const eq = (a, b, m) => { assert.deepEqual(a, b, m); passed++; };
const k = s => W.check(s).kind;

// real zero-find trial hunts (7 Nov 2026)
eq(W.check("Ralph Lauren, Nike, Adidas, Levi's, Lacoste, Gant").options, ['Ralph Lauren', 'Nike', 'Adidas', "Levi's", 'Lacoste', 'Gant'], 'comma list -> each part');
eq(k('babyalarmen,voksi poser'), 'list', 'list without spaces');
eq(W.check('comfrt, hollister camo hoodie, hollister joggers,abercrombie').options.length, 4, 'four parts');
eq(W.check('vintage mohair jumper , vintage leather jacket, humberto,').options, ['vintage mohair jumper', 'vintage leather jacket', 'humberto'], 'trailing comma ignored');
eq(W.check('Ralph lauren, Lacoste, sto').kind, 'list', 'SE list');
eq(W.check('ralph loren pull nike'), { kind: 'brands', options: ['Ralph Lauren pull', 'Nike pull'], fixed: null, brands: ['Ralph Lauren', 'Nike'], words: 'ralph loren pull nike' }, 'two brands, typo fixed, item kept');
eq(W.check('Ralph Lauren Nike adidas Under armour Lacoste éden park').brands, ['Ralph Lauren', 'Nike', 'Adidas', 'Under Armour', 'Lacoste', 'Eden Park'], 'six brands, accent folded');
eq(W.check('rauph lauren Nike Denim tears spired hoodies').kind, 'brands', 'typo + brands');
eq(k('jujutsu kaisen tome 20 a 30'), 'long', 'six words');
eq(k('Hollister, Abercrombie and fitch, Coach'), 'list', 'list with "and" inside a brand');
// typos (only brands of 8+ letters)
eq(W.check('carhart jacket').fixed, 'Carhartt jacket', 'carhart -> Carhartt');
eq(W.check('ralph laurent pull').fixed, 'Ralph Lauren pull', 'laurent -> Lauren');
eq(W.check('Ralp lauren').options, ['Ralph Lauren'], 'ralp lauren');
// must stay untouched
for (const s of ['nike jordan 4', 'polo ralph lauren', 'nike 42,5', 'ralph lauren 1/2 zip', '3d emblem t shirt', 'fred perry jacke',
  'nikes air max', 'abercrombie & fitch hoodie', 'h&m jeans', 'carhartt wip detroit jacket', 'levis 501', 'the north face nuptse',
  'stone island', 'lego star wars', 'adidas samba 42', 'zara', '', '   ', 'pokemon cards', 'jordan 1 travis scott', 'tommy hilfiger polo']) {
  eq(k(s), '', 'untouched: "' + s + '"');
}
eq(k('supreme north face'), 'brands', 'a collab is flagged but only as a suggestion (the page always offers Keep as typed)');
eq(k('stone island / cp company'), 'list', 'spaced slash = list');
eq(k('nike + adidas'), 'list', 'spaced plus = list');
eq(W.check('a, a, A').kind, '', 'duplicates -> one part -> nothing');
eq(W.check('x'.repeat(200) + ', nike').options[0].length, 40, 'options capped at 40 characters');
eq(W.check('a,b,c,d,e,f,g,h').options.length, 6, 'at most 6 options');
eq(W._lev('kitten', 'sitting', 5), 3, 'edit distance');
eq(W.check('Dior bag Gucci bag').options, ['Dior bag', 'Gucci bag'], 'a repeated word comes back once');
eq(W.check('Adidas Vintage Nike Vintage').options, ['Adidas vintage', 'Nike vintage'], 'a repeated word comes back once (2)');
eq(W.match('Ralph Lauren, Nike, Adidas', 'nike'), 'Nike', 'a link may ask for a suggestion');
eq(W.match('ralph loren pull nike', 'Ralph Lauren pull'), 'Ralph Lauren pull', 'also for several brands');
eq(W.match('Ralph Lauren, Nike, Adidas', 'gucci'), '', 'a link cannot bring in other words');
eq(W.match('nike running', 'nike'), '', 'a normal search cannot be changed by a link');
eq(W.match('Ralph Lauren, Nike', ''), '', 'an empty choice is no choice');
// CP Company, in the spellings people really saved (29 Dec 2026)
eq(W.check('nike ralph Lauren cp company stone island').options, ['Nike', 'Ralph Lauren', 'CP Company', 'Stone Island'], 'CP Company is a choice of its own');
eq(W.check('ralph laurent stone island cp company lacoste carhartt').options, ['Ralph Lauren', 'Stone Island', 'CP Company', 'Lacoste', 'Carhartt'], 'CP Company between five brands');
eq(W.check('Nike Ralph Lauren Dior CP Compagny Stone Island').options, ['Nike', 'Ralph Lauren', 'Dior', 'CP Company', 'Stone Island'], 'compagny -> Company');
eq(W.check('ralph laurent , nike , cp compagny').options, ['Ralph Lauren', 'nike', 'CP Company'], 'compagny in a list');
eq(W.check('pull stone island, Ralph Lauren, Cp.company').options, ['pull stone island', 'Ralph Lauren', 'CP Company'], 'Cp.company in a list');
eq(W.check('Stone Island C.P. Company').options, ['Stone Island', 'CP Company'], 'with dots');
eq(W.check('Stone Island cp compagnie').options, ['Stone Island', 'CP Company'], 'in French');
for (const s of ['cp company', 'C.P. Company', 'cp compagnie', 'pull cp company', 'veste pjs et cp company', 'pantalon cp company']) eq(k(s), '', 'untouched: "' + s + '"');
for (const s of ['cp compagny', 'cp.company', 'cpcompany']) eq(W.check(s).fixed, 'CP Company', 'corrected: "' + s + '"');
eq(W.match('nike ralph Lauren cp company stone island', 'CP Company'), 'CP Company', 'a link may ask for it');
eq(W.match('nike ralph Lauren cp company stone island', 'Ralph Lauren cp company'), '', 'the glued suggestion is gone');
const src = fs.readFileSync(path.join(__dirname, '..', 'assets', 'hunt-words.js'), 'latin1');
eq(/[^\x09\x0a\x0d\x20-\x7e]/.test(src), false, 'pure ASCII');
console.log('all ' + passed + ' hunt-words core checks pass');
