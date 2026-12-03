/* MOTO RUSH self-test. Open the game, open the browser console, paste this file, press Enter.
   It checks the Daily Run road, the fairness rule, the Lap Race clock and the save version. It starts rides, so use a spare browser profile. */
(function () {
  var M = window.__moto, ok = 0, bad = 0;
  function check(name, pass) { if (pass) ok++; else bad++; console.log((pass ? 'PASS ' : 'FAIL ') + name); }
  function road() { var a = M.plan(), b = M.plan2(); return JSON.stringify([a.hz.map(function (h) { return h.z | 0; }), a.pads.map(function (x) { return x.z | 0; }), b.ramps.map(function (x) { return [x.z | 0, x.off]; }), b.pups.map(function (x) { return [x.z | 0, x.type]; }), M.bossList().map(function (x) { return [x.z | 0, x.type, x.lane]; }), M.heat().tun.map(function (t) { return [t.a | 0, t.b | 0]; })]); }
  M.start('daily'); var first = road(); M.sim(1); M.start('daily'); check('Daily Run is the same road twice', first === road());
  M.start('free'); var f1 = road(); M.start('free'); check('a free ride gets a new road', f1 !== road());
  M.startLap(0); M.sim(3.5); var c0 = M.race().clock, L = M.fx().L; M.setLapD(L / 3 - 500); M.sim(0.1); M.setLapD(L / 3 + 200); M.sim(0.1); check('a checkpoint adds time to the clock', M.race().clock > c0 + 10);
  M.setClock(0.05); M.sim(0.2); M.sim(0.2); check('an empty clock ends the race', M.get().state === 'over' && M.race().timeUp === true);
  check('save version is 2', localStorage.getItem('moto.v') === '2');
  console.log('self-test: ' + ok + ' passed, ' + bad + ' failed');
  window.__selftest = ok + '/' + (ok + bad);
})();
