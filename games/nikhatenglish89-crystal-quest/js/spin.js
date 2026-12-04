/* The Crystal Wheel: one free spin a day. The day comes from the website's clock (the time stamp on its reply), counted in UTC,
   so changing the date or time zone on the phone gives nothing. The game has no server of its own, so the prize is picked on the device.
   The prize is written into the save BEFORE the wheel moves, so closing or reloading the page can never give a second spin.
   Pure functions (no screen code) so they can be tested. */
(function (root) {
  'use strict';

  /* eight slices, clockwise from the top. weight = how often it comes up (out of 100) */
  var PRIZES = [
    { id: 'c30', label: '30', coins: 30, weight: 24, art: 'coin' },
    { id: 'hammer', label: '×1', booster: 'hammer', weight: 14, art: 'hammer', name: 'Hammer' },
    { id: 'c50', label: '50', coins: 50, weight: 20, art: 'coin' },
    { id: 'strike', label: '×1', booster: 'strike', weight: 11, art: 'lightning', name: 'Lightning Strike' },
    { id: 'c100', label: '100', coins: 100, weight: 12, art: 'coin' },
    { id: 'shuffle', label: '×1', booster: 'shuffle', weight: 13, art: 'shuffle', name: 'Shuffle' },
    { id: 'jackpot', label: 'Jackpot', coins: 250, booster: 'wand', weight: 2, art: 'chest', name: 'Magic Wand' },
    { id: 's_bomb', label: '×1', booster: 's_bomb', weight: 4, art: 'bomb', name: 'Ruby Starter' }
  ];

  /* the wheel's day, e.g. '2026-12-04', from a time in milliseconds */
  function utcDay(ms) { return new Date(ms).toISOString().slice(0, 10); }
  /* the time stamp a web server puts on its reply -> milliseconds, or null when there is none */
  function timeFrom(header) { var t = header ? Date.parse(header) : NaN; return isFinite(t) ? t : null; }
  /* only a LATER day than the last spin counts, so a day can never be used twice */
  function canSpin(save, day) { return !save.spin || !save.spin.last || day > save.spin.last; }
  /* r = a number from 0 up to (not including) 1 */
  function pickIndex(r) {
    var total = PRIZES.reduce(function (s, p) { return s + p.weight; }, 0), x = Math.max(0, Math.min(0.999999, r)) * total;
    for (var i = 0; i < PRIZES.length; i++) { x -= PRIZES[i].weight; if (x < 0) return i; }
    return PRIZES.length - 1;
  }
  /* Gives today's prize once. A second call on the same day changes nothing and returns null. */
  function claim(save, day, r) {
    if (!canSpin(save, day)) return null;
    var i = pickIndex(r), p = PRIZES[i];
    save.spin = { last: day, prize: p.id, count: ((save.spin && save.spin.count) || 0) + 1 };
    if (p.coins) save.coins += p.coins;
    if (p.booster) save.boosters[p.booster] = (save.boosters[p.booster] || 0) + 1;
    return { index: i, prize: p };
  }
  /* how far to turn the wheel (degrees) so slice `i` ends under the pointer at the top, after `turns` full turns */
  function angleFor(i, turns) { return (turns || 5) * 360 + 360 - (i * 45 + 22.5); }
  function sliceAt(angle) { var a = ((360 - (angle % 360)) % 360 + 360) % 360; return Math.floor(a / 45) % 8; }
  function untilTomorrow(ms) {
    var m = Math.max(0, Math.ceil((86400000 - (ms % 86400000)) / 60000));
    return Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
  }
  function describe(p) { return p.id === 'jackpot' ? 'Jackpot! 250 coins and a Magic Wand' : p.coins ? p.coins + ' coins' : p.name; }

  var api = { PRIZES: PRIZES, utcDay: utcDay, timeFrom: timeFrom, canSpin: canSpin, pickIndex: pickIndex, claim: claim, angleFor: angleFor, sliceAt: sliceAt, untilTomorrow: untilTomorrow, describe: describe };
  root.CQSpin = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
