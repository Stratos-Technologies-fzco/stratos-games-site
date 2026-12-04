/* Run: node tests/saga.test.js   Eldrin's Spell (rules), the Crystal Wheel (one prize a day), the saga road and the "so close" line. */
'use strict';
var assert = require('assert');
var Engine = require('../js/engine.js'), Lv = require('../js/levels.js'), Spin = require('../js/spin.js'), U = require('../js/ui.js'), Art = require('../js/scenery.js');
var passed = 0, failed = 0;
function test(name, fn) { try { fn(); passed++; console.log('  ok   ' + name); } catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + (e && e.stack || e)); } }
function level(id) { return new Engine(JSON.parse(JSON.stringify(Lv.LEVELS[id - 1])), 1000 + id); }
function snap(e) { return JSON.stringify([e.grid.map(function (r) { return r.map(function (t) { return t ? [t.color, t.sp] : 0; }); }), e.score, e.moves, e.spell]); }
function specials(e) { var n = 0; e.grid.forEach(function (r) { r.forEach(function (t) { if (t && t.sp) n++; }); }); return n; }
/* play the hinted move until the meter is full (or the level ends) */
function playUntilFull(e) { var n = 0; while (e.state === 'ready' && e.spell < Engine.SPELL_FULL && n++ < 60) { var h = e.findHint(); if (!h) break; e.trySwap(h[0], h[1]); } return e.spell >= Engine.SPELL_FULL; }
function aFullLevel() { for (var id = 3; id <= 100; id++) { var e = level(id); if (playUntilFull(e) && e.state === 'ready') return id; } throw new Error('the meter never filled'); }

console.log("Eldrin's Spell");
test('a new level starts with an empty meter and cannot be cast', function () { var e = level(5); assert.strictEqual(e.spell, 0); var r = e.castSpell(); assert.strictEqual(r.ok, false); assert.strictEqual(r.steps.length, 0); });
test('the meter only goes up during moves, never above full, and is shown in the HUD', function () {
  var e = level(12), last = 0;
  for (var i = 0; i < 20 && e.state === 'ready'; i++) { var h = e.findHint(); e.trySwap(h[0], h[1]); assert.ok(e.spell >= last && e.spell <= Engine.SPELL_FULL); last = e.spell; assert.strictEqual(e.hud().spell, e.spell); }
});
test('boosters do not charge the spell', function () { var e = level(8); e.useBooster('strike', [4, 4]); e.useBooster('shuffle'); assert.strictEqual(e.spell, 0); });
test('casting a full spell makes three special crystals, costs no move and empties the meter', function () {
  var e = level(aFullLevel()); assert.ok(playUntilFull(e));
  var moves = e.moves, before = specials(e), r = e.castSpell();
  assert.strictEqual(r.ok, true); var step = r.steps.filter(function (s) { return s.k === 'spell'; })[0];
  assert.strictEqual(step.list.length, 3); step.list.forEach(function (x) { assert.ok(['lightning', 'thunder', 'bomb'].indexOf(x.sp) > -1); assert.strictEqual(e.grid[x.r][x.c].sp, x.sp); });
  assert.strictEqual(specials(e), before + 3); assert.strictEqual(e.moves, moves); assert.strictEqual(e.spell, 0); assert.ok(e.state === 'ready' || e.state === 'win');
  assert.strictEqual(e.castSpell().ok, false);
});
test('the same seed and the same actions give the same board after a cast (a replay can check it)', function () {
  var id = aFullLevel(), a = level(id), b = level(id); playUntilFull(a); playUntilFull(b);
  assert.deepStrictEqual(a.castSpell().steps.map(function (s) { return s.k; }), b.castSpell().steps.map(function (s) { return s.k; }));
  assert.strictEqual(snap(a), snap(b));
});
test('a copy of the game keeps the meter', function () { var e = level(10); e.spell = 55; assert.strictEqual(e.clone().spell, 55); });

console.log('Crystal Wheel');
function fresh() { return { coins: 100, boosters: {}, spin: { last: '', prize: '', count: 0 } }; }
test('eight slices and the weights add up to 100', function () { assert.strictEqual(Spin.PRIZES.length, 8); assert.strictEqual(Spin.PRIZES.reduce(function (s, p) { return s + p.weight; }, 0), 100); });
test('one prize a day: the second claim changes nothing', function () {
  var s = fresh(), r = Spin.claim(s, '2026-12-04', 0); assert.strictEqual(r.prize.id, 'c30'); assert.strictEqual(s.coins, 130);
  var copy = JSON.stringify(s); assert.strictEqual(Spin.claim(s, '2026-12-04', 0.99), null); assert.strictEqual(JSON.stringify(s), copy);
  assert.ok(Spin.claim(s, '2026-12-05', 0.3)); assert.strictEqual(s.spin.count, 2);
});
test('a save from before the wheel can spin', function () { var s = { coins: 0, boosters: {} }; assert.ok(Spin.canSpin(s, '2026-12-04')); assert.ok(Spin.claim(s, '2026-12-04', 0.5)); });
test('every slice can be won and gives what it says', function () {
  var seen = {}; for (var i = 0; i < 1000; i++) { var s = fresh(), r = Spin.claim(s, 'd', i / 1000), p = r.prize; seen[p.id] = 1; assert.strictEqual(s.coins, 100 + (p.coins || 0)); if (p.booster) assert.strictEqual(s.boosters[p.booster], 1); }
  assert.strictEqual(Object.keys(seen).length, 8);
});
test('the wheel always stops with the won slice under the pointer', function () { for (var i = 0; i < 8; i++) assert.strictEqual(Spin.sliceAt(Spin.angleFor(i, 6)), i); });
test('time until the next day (midnight UTC)', function () { assert.strictEqual(Spin.untilTomorrow(Date.UTC(2026, 11, 4, 0, 48)), '23h 12m'); });
test("the day comes from the website's time stamp, in UTC", function () {
  var t = Spin.timeFrom('Fri, 04 Dec 2026 23:59:30 GMT'); assert.strictEqual(Spin.utcDay(t), '2026-12-04'); assert.strictEqual(Spin.utcDay(t + 60000), '2026-12-05');
  assert.strictEqual(Spin.timeFrom(null), null); assert.strictEqual(Spin.timeFrom('soon'), null);
});
test('an earlier day than the last spin gives nothing', function () { var s = fresh(); Spin.claim(s, '2026-12-05', 0); assert.strictEqual(Spin.claim(s, '2026-12-04', 0), null); assert.strictEqual(Spin.claim(s, '2026-12-05', 0), null); });

console.log('Saga road and the near miss');
test('twenty places on the road, level 1 at the bottom, the boss at the top, all inside the drawing', function () {
  var r = U.sagaPoints(20); assert.strictEqual(r.points.length, 20);
  r.points.forEach(function (p, i) { assert.ok(p.x >= 60 && p.x <= 330 && p.y > 0 && p.y < r.height); if (i) assert.ok(p.y < r.points[i - 1].y); });
  assert.ok(U.sagaPath(r.points).indexOf('C') > 0); assert.strictEqual(U.sagaPath(r.points, 1), '');
});
test('"so close" names what is really left', function () {
  var m = U.nearMiss([{ type: 'blockers', kind: 'cage', cur: 4, need: 5, done: false }, { type: 'collect', color: 0, cur: 13, need: 15, done: false }], { cage: 'Cage' });
  assert.strictEqual(U.nearMissText(m), 'So close! Just 1 cage and 2 rubies to go.');
  var far = U.nearMiss([{ type: 'collect', color: 1, cur: 1, need: 20, done: false }, { type: 'score', cur: 5, need: 5, done: true }], {});
  assert.strictEqual(U.nearMissText(far), 'Keep going! 19 sapphires to go.');
});

console.log('Painted scenery');
test('every world draws its own land and every decoration, with no broken numbers', function () {
  var seen = {}; for (var w = 0; w < Art.WORLDS; w++) { var land = Art.mapBackdrop(w); assert.ok(!/NaN|undefined|null/.test(land)); seen[land] = 1;
    ['main', 'second', 'house', 'water', 'crystals', 'flowers', 'bush', 'rock'].forEach(function (k) { var s = Art.sprite(k, w, 50); assert.ok(s.indexOf('<svg') === 0 && !/NaN|undefined|null/.test(s), k + ' ' + w); }); }
  assert.strictEqual(Object.keys(seen).length, 5); assert.ok(!/NaN|undefined|null/.test(Art.home()));
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
