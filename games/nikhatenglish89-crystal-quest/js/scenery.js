/* Painted scenery for the home screen and the saga map. Everything is drawn here as SVG: no picture files to download,
   and each of the five worlds gets its own colours and plants. Pure functions that return text, so they can be tested. */
(function (root) {
  'use strict';
  var INK = '#1B1033';

  function n(v) { return Math.round(v * 10) / 10; }
  function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function circle(x, y, r, fill, extra) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function oval(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(w, c) { return ' stroke="' + (c || INK) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function group(x, y, s, inner) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')">' + inner + '</g>'; }

  /* a mountain range from its peaks [x, y]: a lit body, a shaded right face on every peak and, if asked, a snow cap */
  function range(peaks, base, light, shade, snow) {
    var out = '', i, body = [[peaks[0][0] - 140, base]];
    for (i = 0; i < peaks.length; i++) {
      body.push(peaks[i]);
      if (i < peaks.length - 1) body.push([(peaks[i][0] + peaks[i + 1][0]) / 2, Math.max(peaks[i][1], peaks[i + 1][1]) + 66]);
    }
    body.push([peaks[peaks.length - 1][0] + 140, base]);
    out += poly(body, light);
    peaks.forEach(function (p) {
      var x = p[0], y = p[1];
      out += poly([[x, y], [x + 86, y + 90], [x + 58, y + 96], [x + 70, base], [x + 12, base], [x + 26, y + 70], [x + 4, y + 50]], shade);
      if (snow) out += poly([[x, y], [x + 34, y + 36], [x + 20, y + 32], [x + 12, y + 46], [x - 2, y + 30], [x - 16, y + 44], [x - 22, y + 30], [x - 34, y + 36]], snow);
    });
    return out;
  }

  /* ---------- plants and things (each drawn standing on the point 0,0) ---------- */
  function pine(c) {
    var o = oval(0, 0, 20, 5, 'rgba(27,16,51,.22)') + rect(-4, -12, 8, 13, '#6A4326', line(2));
    [[-10, 24, 30], [-26, 20, 28], [-42, 15, 24]].forEach(function (t) {
      var y = t[0], w = t[1], h = t[2];
      o += poly([[0, y - h], [w, y], [-w, y]], c.leaf, line(2.5)) + poly([[0, y - h], [w - 3, y - 2], [3, y - 2]], c.leafDark);
      if (c.cap) o += poly([[0, y - h], [w * 0.42, y - h * 0.58], [w * 0.14, y - h * 0.66], [-w * 0.16, y - h * 0.54], [-w * 0.42, y - h * 0.58]], c.cap);
    });
    return o;
  }
  function oak(c) {
    return oval(0, 0, 24, 6, 'rgba(27,16,51,.22)') + path('M-5 0 L-4 -24 L-12 -34 L-6 -36 L0 -28 L6 -38 L12 -34 L5 -22 L6 0 Z', '#7A4E2C', line(2)) +
      circle(-16, -40, 16, c.leafDark, line(2.5)) + circle(17, -42, 15, c.leafDark, line(2.5)) + circle(0, -54, 21, c.leaf, line(2.5)) +
      circle(-6, -60, 8, c.leafLight) + circle(-19, -45, 5, c.leafLight) + circle(8, -48, 3, c.fruit) + circle(-9, -42, 3, c.fruit) + circle(18, -38, 3, c.fruit);
  }
  function palm() {
    var leaf = function (d) { return path(d, '#2F9E55', line(2.5)); };
    return oval(2, 0, 24, 6, 'rgba(27,16,51,.22)') + path('M-6 0 Q-2 -34 8 -60 L16 -58 Q7 -32 6 0 Z', '#B07A3F', line(2.5)) + path('M-4 -14 L6 -12 M-2 -28 L8 -26 M2 -42 L11 -40', 'none', line(2)) +
      leaf('M12 -60 Q-12 -82 -34 -58 Q-10 -68 10 -54 Z') + leaf('M12 -60 Q36 -84 52 -54 Q32 -66 14 -53 Z') + leaf('M12 -60 Q-2 -92 -24 -86 Q2 -80 7 -58 Z') + leaf('M12 -60 Q28 -92 48 -82 Q24 -78 17 -57 Z') +
      circle(8, -55, 5, '#8A5A2B', line(2)) + circle(17, -54, 5, '#8A5A2B', line(2));
  }
  function cactus() {
    return oval(0, 0, 20, 5, 'rgba(27,16,51,.22)') + path('M-7 0 V-46 Q-7 -55 0 -55 Q7 -55 7 -46 V-30 H13 V-40 Q13 -45 17 -45 Q21 -45 21 -40 V-27 Q21 -20 13 -20 H7 V0 Z', '#3FA463', line(2.5)) +
      path('M-7 -16 H-13 Q-21 -16 -21 -24 V-34 Q-21 -39 -17 -39 Q-13 -39 -13 -34 V-25 H-7 Z', '#3FA463', line(2.5)) + path('M-2 -48 V-6 M3 -44 V-8', 'none', line(1.5, '#A7E8B9')) + circle(0, -56, 4, '#FF6B85', line(1.5));
  }
  function deadTree() {
    return oval(0, 0, 20, 5, 'rgba(0,0,0,.35)') + path('M-6 0 L-3 -30 L-20 -48 L-16 -50 L-2 -38 L-4 -62 L1 -62 L3 -40 L18 -56 L21 -52 L5 -28 L7 0 Z', '#3B2433', line(2.5)) + circle(-19, -51, 2.5, '#FF9F4A') + circle(20, -57, 2.5, '#FF9F4A');
  }
  function bush(c) { return oval(0, 0, 24, 5, 'rgba(27,16,51,.2)') + path('M-24 0 Q-27 -16 -12 -15 Q-10 -28 3 -25 Q15 -28 15 -15 Q27 -16 24 0 Z', c.leaf, line(2.5)) + circle(-6, -17, 5, c.leafLight) + circle(-13, -7, 2.5, c.fruit) + circle(10, -9, 2.5, c.fruit) + circle(2, -16, 2.5, c.fruit); }
  function rock(c) { return oval(0, 0, 22, 5, 'rgba(27,16,51,.2)') + path('M-22 0 L-17 -15 L-4 -23 L12 -18 L22 -4 L20 0 Z', c.rock, line(2.5)) + path('M-4 -23 L12 -18 L22 -4 L20 0 L4 0 L8 -12 Z', c.rockDark) + path('M-16 -12 L-5 -19', 'none', line(2, '#fff')); }
  function gemShard(x, h, w, fill, side) { return poly([[x - w, 0], [x - w, -h * 0.72], [x, -h], [x + w, -h * 0.72], [x + w, 0]], fill, line(2)) + poly([[x, -h], [x + w, -h * 0.72], [x + w, 0], [x, 0]], side) + path('M' + (x - w * 0.45) + ' ' + (-h * 0.64) + ' V' + (-h * 0.18), 'none', line(2, '#fff')); }
  function crystals(c) { return oval(0, 0, 26, 7, c.glow) + gemShard(-13, 28, 6, c.gem, c.gemDark) + gemShard(13, 22, 6, c.gem2, c.gem2Dark) + gemShard(0, 44, 8, c.gem, c.gemDark) + path('M-20 -34 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z', '#fff'); }
  function flowers(c) {
    var o = '';
    [[-18, -4, c.fruit], [-4, -10, '#FFE27A'], [11, -3, '#fff'], [22, -11, c.fruit], [3, 3, '#C9B8FF']].forEach(function (f) {
      o += path('M' + f[0] + ' ' + (f[1] + 9) + ' V' + f[1], 'none', line(2, c.leafDark));
      for (var k = 0; k < 5; k++) o += circle(f[0] + 4 * Math.cos(k * 1.257), f[1] + 4 * Math.sin(k * 1.257), 3, f[2]);
      o += circle(f[0], f[1], 2.4, '#F5A31A');
    });
    return o;
  }
  function mushrooms() {
    var one = function (x, s, cap) { return group(x, 0, s, path('M-5 0 L-4 -16 H4 L5 0 Z', '#F6EBD4', line(2.5)) + path('M-18 -14 Q-16 -36 0 -36 Q16 -36 18 -14 Q0 -8 -18 -14 Z', cap, line(2.5)) + circle(-7, -24, 3.5, '#fff') + circle(7, -27, 2.8, '#fff') + circle(5, -17, 2, '#fff')); };
    return oval(0, 0, 26, 5, 'rgba(27,16,51,.22)') + one(-10, 1, '#E5324B') + one(14, 0.68, '#8A6BFF');
  }
  function cottage(c) {
    return oval(0, 0, 38, 8, 'rgba(27,16,51,.22)') + rect(-27, -32, 54, 33, '#FFF0CE', line(2.5)) + rect(8, -32, 19, 33, '#EBD2A0') + rect(13, -62, 9, 18, c.rockDark, line(2)) +
      poly([[-36, -30], [0, -62], [36, -30]], c.roof, line(2.5)) + poly([[0, -62], [36, -30], [12, -30]], c.roofDark) + (c.cap ? path('M-36 -30 L0 -62 L36 -30 L24 -34 L12 -28 L0 -38 L-14 -28 L-24 -34 Z', c.cap) : '') +
      path('M-8 0 V-15 Q-8 -22 0 -22 Q8 -22 8 -15 V0 Z', '#8A5A2B', line(2)) + rect(-22, -22, 9, 9, '#FFE27A', line(2)) + rect(14, -22, 9, 9, '#FFE27A', line(2)) + circle(18, -70, 4, '#fff', ' opacity=".7"') + circle(23, -80, 5.5, '#fff', ' opacity=".5"');
  }
  function wizardTower(c) {
    return oval(0, 0, 34, 8, 'rgba(27,16,51,.25)') + path('M-19 0 L-16 -78 H16 L19 0 Z', '#C9B8FF', line(3)) + path('M2 -78 H16 L19 0 H4 Z', '#9C86D9') + rect(-23, -86, 46, 10, '#DCD0FF', line(2.5)) +
      poly([[-27, -85], [0, -128], [27, -85]], c.roof, line(3)) + poly([[0, -128], [27, -85], [8, -85]], c.roofDark) + path('M0 -128 V-142', 'none', line(2.5)) + poly([[0, -142], [18, -137], [0, -131]], '#FFE27A', line(2)) +
      path('M-6 -52 V-62 Q-6 -70 0 -70 Q6 -70 6 -62 V-52 Z', '#FFE27A', line(2.5)) + path('M-7 0 V-17 Q-7 -25 0 -25 Q7 -25 7 -17 V0 Z', '#6A4326', line(2.5)) + path('M-15 -30 H-8 M6 -38 H15 M-13 -14 H-9', 'none', line(1.5, '#9C86D9')) + circle(-2, -63, 14, '#FFE27A', ' opacity=".25"');
  }
  function waterfall(c) {
    return path('M-34 0 L-30 -92 L-12 -112 L16 -108 L34 -88 L36 0 Z', c.rock, line(3)) + path('M16 -108 L34 -88 L36 0 L18 0 L22 -60 Z', c.rockDark) +
      path('M-13 -106 Q0 -112 14 -105 L18 -6 H-18 Z', c.water, line(2)) + path('M-7 -98 V-24 M3 -102 V-44 M11 -86 V-18', 'none', line(3, '#fff')) +
      oval(2, 0, 44, 13, c.water, line(3, '#fff')) + circle(-16, -5, 7, '#fff', ' opacity=".85"') + circle(2, -2, 9, '#fff', ' opacity=".85"') + circle(19, -6, 6, '#fff', ' opacity=".85"') +
      path('M-30 -92 Q-20 -104 -12 -112 L-14 -100 Q-22 -92 -30 -86 Z', c.leaf) + path('M16 -108 Q28 -102 34 -88 L22 -94 Z', c.leaf);
  }
  function pond(c) { return oval(0, -6, 40, 16, c.rockDark, line(2.5)) + oval(0, -8, 33, 11, c.water) + path('M-20 -10 q8 -4 16 0 M4 -5 q8 -4 16 0', 'none', line(2, '#fff')); }

  /* ---------- the five worlds ---------- */
  var WORLDS = [
    { leaf: '#2FA066', leafDark: '#1E7A4E', leafLight: '#6FD08F', fruit: '#FF6B85', rock: '#B3A6D8', rockDark: '#8576B3', water: '#8FE3F5', roof: '#7B5CFF', roofDark: '#4A2FC0',
      gem: '#7DF3EC', gemDark: '#35B9D0', gem2: '#FF8FD8', gem2Dark: '#C94FB0', glow: 'rgba(125,243,236,.45)', far: '#B9A8F0', farDark: '#A18FE0', mid: '#8E7AD8', midDark: '#7461C4', snow: '#F4EFFF', land: '#8FD79C', land2: '#74C98A',
      main: 'pine', second: 'oak', house: 'cottage', water_: 'waterfall' },
    { leaf: '#3F8F9E', leafDark: '#2C6C80', leafLight: '#8FD4DC', fruit: '#B9F2FF', cap: '#fff', rock: '#CFE3F7', rockDark: '#9BBBDD', water: '#BDEBFF', roof: '#2F7BFF', roofDark: '#1F5FD8',
      gem: '#BDF6FF', gemDark: '#6CC8EE', gem2: '#C9B8FF', gem2Dark: '#8A6BFF', glow: 'rgba(189,246,255,.6)', far: '#B7CCF2', farDark: '#9CB4E6', mid: '#7FA3DB', midDark: '#6386C6', snow: '#FFFFFF', land: '#E4F3FF', land2: '#CDE7FA',
      main: 'pine', second: 'pine', house: 'cottage', water_: 'waterfall' },
    { leaf: '#2E8B4F', leafDark: '#1B6139', leafLight: '#7CCB5E', fruit: '#FFB347', rock: '#9AAE8C', rockDark: '#6D8462', water: '#7FE0C4', roof: '#C4562F', roofDark: '#8F3A1E',
      gem: '#9CFFB0', gemDark: '#3FC46A', gem2: '#FFE27A', gem2Dark: '#E0A020', glow: 'rgba(156,255,176,.5)', far: '#8FC7B4', farDark: '#73B09E', mid: '#4F9577', midDark: '#3D7C62', snow: null, land: '#5FAE6A', land2: '#4A9A59',
      main: 'oak', second: 'pine', house: 'mushrooms', water_: 'waterfall' },
    { leaf: '#6FAE4F', leafDark: '#4B8436', leafLight: '#B6DE7A', fruit: '#E5324B', rock: '#E0A868', rockDark: '#B87A45', water: '#6FD6E8', roof: '#E08600', roofDark: '#A85C00',
      gem: '#FFE27A', gemDark: '#E0A020', gem2: '#FF9F7A', gem2Dark: '#D96A45', glow: 'rgba(255,226,122,.55)', far: '#EDB98A', farDark: '#D99E6C', mid: '#CE8A58', midDark: '#B06F42', snow: null, land: '#F2CD85', land2: '#E5B769',
      main: 'palm', second: 'cactus', house: 'cottage', water_: 'pond' },
    { leaf: '#5A3350', leafDark: '#3B2236', leafLight: '#8A4F6E', fruit: '#FF9F4A', rock: '#6E4A5E', rockDark: '#472D40', water: '#FF7A2F', roof: '#B8142F', roofDark: '#7C0C20',
      gem: '#FF8F6B', gemDark: '#D9432F', gem2: '#C98BFF', gem2Dark: '#8A4FD0', glow: 'rgba(255,122,47,.5)', far: '#8A4A66', farDark: '#74395A', mid: '#5C2C48', midDark: '#47203A', snow: null, land: '#6B3446', land2: '#57283A',
      main: 'deadTree', second: 'pine', house: 'cottage', water_: 'waterfall' }
  ];
  function world(w) { return WORLDS[w] || WORLDS[0]; }
  var THINGS = { pine: pine, oak: oak, palm: palm, cactus: cactus, deadTree: deadTree, bush: bush, rock: rock, crystals: crystals, flowers: flowers, mushrooms: mushrooms, cottage: cottage, wizardTower: wizardTower, waterfall: waterfall, pond: pond };
  /* how big a box each thing needs: x, y, width, height */
  var BOX = { pine: [-28, -76, 56, 83], oak: [-36, -80, 72, 88], palm: [-38, -96, 96, 104], cactus: [-26, -64, 52, 71], deadTree: [-26, -66, 52, 73], bush: [-29, -32, 58, 39], rock: [-26, -28, 52, 35],
    crystals: [-30, -50, 60, 59], flowers: [-26, -20, 54, 34], mushrooms: [-32, -42, 66, 49], cottage: [-42, -88, 84, 98], wizardTower: [-40, -146, 80, 156], waterfall: [-48, -118, 96, 134], pond: [-44, -26, 88, 32] };
  function kind(name, w) { var c = world(w); return name === 'main' ? c.main : name === 'second' ? c.second : name === 'house' ? c.house : name === 'water' ? c.water_ : name; }
  /* one decoration as its own small picture, `width` pixels wide */
  function sprite(name, w, width) {
    var k = kind(name, w), b = BOX[k];
    return '<svg viewBox="' + b.join(' ') + '" width="' + width + '" height="' + Math.round(width * b[3] / b[2]) + '" aria-hidden="true">' + THINGS[k](world(w)) + '</svg>';
  }
  function put(name, c, x, y, s) { return group(x, y, s, THINGS[name](c)); }

  function cloud(x, y, s, o) { return group(x, y, s, path('M-60 12 Q-66 -8 -40 -8 Q-34 -32 -6 -26 Q10 -44 32 -24 Q58 -28 58 -4 Q72 12 46 14 H-46 Z', '#fff', ' opacity="' + o + '"')); }

  /* ---------- the land behind the saga map (1200 x 900, shown from the top) ---------- */
  function mapBackdrop(w) {
    var c = world(w), o = cloud(430, 96, 1, 0.85) + cloud(760, 60, 0.7, 0.7) + cloud(150, 130, 0.8, 0.6) + cloud(1060, 110, 1.1, 0.75);
    o += range([[60, 150], [250, 100], [440, 190], [585, 95], [760, 170], [950, 90], [1140, 160]], 380, c.far, c.farDark, c.snow);
    o += range([[10, 250], [200, 215], [390, 270], [540, 220], [720, 280], [870, 205], [1060, 265], [1210, 230]], 440, c.mid, c.midDark, c.snow);
    o += path('M0 360 Q160 310 330 352 T650 345 T950 340 T1200 352 V900 H0 Z', c.land);
    o += path('M0 520 Q220 465 430 525 T820 520 T1200 505 V900 H0 Z', c.land2);
    o += path('M0 720 Q260 665 520 722 T980 712 T1200 700 V900 H0 Z', c.land);
    /* woods at both sides: what a wide screen sees beside the road */
    [[70, 430, 1.1], [135, 470, 0.85], [235, 415, 0.9], [300, 560, 1.2], [90, 640, 1.3], [210, 690, 1], [40, 800, 1.4], [340, 800, 1.1],
      [1130, 440, 1.15], [1055, 480, 0.85], [955, 410, 0.9], [890, 575, 1.2], [1110, 650, 1.3], [985, 705, 1], [1160, 815, 1.4], [860, 805, 1.1]].forEach(function (t, i) { o += put(i % 3 === 2 ? c.second : c.main, c, t[0], t[1], t[2]); });
    o += put(c.house === 'mushrooms' ? 'mushrooms' : 'cottage', c, 175, 560, 1.2) + put('wizardTower', c, 1020, 590, 1.1) + put('crystals', c, 300, 690, 1.1) + put('crystals', c, 905, 690, 0.9) +
      put('bush', c, 250, 500, 1) + put('bush', c, 960, 520, 1.1) + put('rock', c, 130, 750, 1.1) + put('rock', c, 1070, 760, 1) + put('flowers', c, 380, 640, 1) + put('flowers', c, 830, 650, 1);
    return '<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMin slice" width="100%" height="100%">' + o + '</svg>';
  }

  /* ---------- the home screen: night falling over the castle of the Lost Kingdom (1200 x 900, shown from the bottom) ---------- */
  function turret(x, base, w, h, roofH, roof, roofDark, flag) {
    var top = base - h, o = rect(x - w / 2, top, w, h, '#E9DDFF', line(3)) + rect(x + w * 0.08, top, w * 0.42, h, '#B59AEE') + rect(x - w / 2 - 4, top - 7, w + 8, 11, '#F7F0FF', line(2.5)) +
      poly([[x - w / 2 - 8, top - 6], [x, top - 6 - roofH], [x + w / 2 + 8, top - 6]], roof, line(3)) + poly([[x, top - 6 - roofH], [x + w / 2 + 8, top - 6], [x + w * 0.12, top - 6]], roofDark) +
      path('M' + (x - w * 0.22) + ' ' + (top - 14) + ' L' + (x - 3) + ' ' + (top - roofH + 6), 'none', line(2.5, 'rgba(255,255,255,.55)'));
    if (flag) o += path('M' + x + ' ' + (top - 6 - roofH) + ' v-24', 'none', line(3)) + path('M' + x + ' ' + (top - 30 - roofH) + ' q14 -3 26 5 q-13 3 -26 11 Z', '#FFE27A', line(2));
    for (var y = top + 18; y < base - 36; y += 38) o += window_(x - w * 0.12, y, Math.min(13, w * 0.3));
    return o;
  }
  function window_(x, y, w) { return circle(x, y + w * 0.6, w * 1.3, '#FFD66B', ' opacity=".28"') + path('M' + n(x - w / 2) + ' ' + n(y + w * 1.5) + ' V' + n(y + w / 2) + ' Q' + n(x - w / 2) + ' ' + n(y) + ' ' + n(x) + ' ' + n(y) + ' Q' + n(x + w / 2) + ' ' + n(y) + ' ' + n(x + w / 2) + ' ' + n(y + w / 2) + ' V' + n(y + w * 1.5) + ' Z', '#FFE27A', line(2)); }
  function battlements(x, y, w) { var o = ''; for (var i = x; i < x + w - 6; i += 22) o += rect(i, y - 11, 13, 13, '#E9DDFF', line(2.5)); return o; }
  function castle() {
    var o = '<circle cx="600" cy="520" r="230" fill="url(#cqGlow)"/>';
    /* the crag */
    o += path('M382 760 L420 652 L462 668 L488 628 L540 640 L600 622 L668 642 L716 626 L744 664 L784 650 L826 760 Z', '#5B3B93', line(3)) + path('M668 642 L716 626 L744 664 L784 650 L826 760 H690 L708 700 Z', '#46297C') +
      path('M420 652 L448 700 L432 760 H382 Z', '#6E4DAA') + path('M488 628 L500 690 L478 722', 'none', line(3, '#46297C'));
    o += turret(462, 650, 34, 100, 56, '#E5568A', '#B02F66') + turret(738, 650, 34, 108, 56, '#E5568A', '#B02F66') + turret(512, 640, 44, 150, 72, '#7B5CFF', '#4A2FC0', true) + turret(690, 640, 44, 140, 72, '#7B5CFF', '#4A2FC0', true) +
      turret(600, 590, 78, 150, 100, '#E5324B', '#B8142F', true) + turret(560, 505, 22, 40, 40, '#7B5CFF', '#4A2FC0') + turret(641, 505, 22, 40, 40, '#7B5CFF', '#4A2FC0');
    o += rect(486, 566, 228, 84, '#DCCBFF', line(3)) + rect(612, 566, 102, 84, '#B59AEE') + battlements(488, 566, 232);
    o += path('M570 650 V610 Q570 580 600 580 Q630 580 630 610 V650 Z', '#5A2E1A', line(3.5)) + path('M600 582 V650 M580 592 V650 M620 592 V650', 'none', line(2, '#8A5A2B')) + circle(593, 620, 3, '#FFE27A') + circle(607, 620, 3, '#FFE27A');
    o += window_(515, 592, 13) + window_(547, 592, 13) + window_(653, 592, 13) + window_(685, 592, 13) + window_(600, 535, 18);
    o += poly([[600, 560], [612, 574], [600, 588], [588, 574]], '#7DF3EC', line(2.5));
    /* steps down from the gate and a waterfall off the crag */
    o += path('M572 650 L552 690 Q520 740 560 790 Q600 840 520 900 H640 Q692 836 636 790 Q592 744 628 690 L628 650 Z', '#E9C98F', line(3)) + rect(580, 646, 40, 40, '#E9C98F');
    o += path('M716 668 Q732 664 746 672 L758 760 H712 Z', '#8FE3F5') + path('M724 676 L726 752 M738 680 L744 748', 'none', line(3, '#fff')) + oval(738, 762, 46, 11, '#8FE3F5', line(3, '#fff'));
    return o;
  }
  function homeScene() {
    var c = world(0), o = '<defs><radialGradient id="cqGlow"><stop offset="0" stop-color="#FFE6F7" stop-opacity=".75"/><stop offset="1" stop-color="#FFB0E0" stop-opacity="0"/></radialGradient></defs>';
    [[430, 130, 3], [505, 250, 2], [655, 105, 2.5], [770, 215, 3.5], [585, 55, 2], [352, 330, 2.5], [828, 350, 2], [240, 120, 3], [960, 150, 2.5], [120, 250, 2], [1100, 280, 3], [715, 325, 2]].forEach(function (s, i) {
      o += '<g class="star s' + (i % 4) + '">' + path('M' + s[0] + ' ' + (s[1] - s[2] * 3) + ' q' + s[2] * 0.4 + ' ' + s[2] * 2.6 + ' ' + s[2] * 3 + ' ' + s[2] * 3 + ' q-' + s[2] * 2.6 + ' ' + s[2] * 0.4 + ' -' + s[2] * 3 + ' ' + s[2] * 3 + ' q-' + s[2] * 0.4 + ' -' + s[2] * 2.6 + ' -' + s[2] * 3 + ' -' + s[2] * 3 + ' q' + s[2] * 2.6 + ' -' + s[2] * 0.4 + ' ' + s[2] * 3 + ' -' + s[2] * 3 + 'z', i % 5 === 3 ? '#7DF3EC' : '#fff') + '</g>';
    });
    o += group(-80, 40, 1, circle(770, 135, 54, '#FFF4C9', ' opacity=".18"') + circle(770, 135, 34, '#FFF4C9') + circle(759, 127, 7, '#EFDFA0') + circle(781, 147, 4.5, '#EFDFA0') + circle(780, 121, 3, '#EFDFA0'));
    o += cloud(455, 330, 1.1, 0.2) + cloud(760, 400, 1.3, 0.24) + cloud(180, 390, 1.4, 0.2) + cloud(1050, 340, 1, 0.2);
    o += range([[70, 470], [250, 400], [420, 505], [520, 440], [690, 495], [790, 425], [960, 480], [1140, 410]], 760, '#8660C9', '#7350B6', '#E9DDFF');
    o += range([[10, 590], [180, 540], [330, 610], [440, 560], [770, 555], [880, 610], [1030, 545], [1200, 600]], 790, '#59399F', '#4A2E8A', '#C9B8FF');
    o += '<g transform="translate(600 760) scale(.72) translate(-600 -760)">' + castle() + '</g>';
    /* floating crystals */
    [[430, 470, 0.7], [772, 450, 0.9], [270, 520, 0.8], [930, 505, 0.7]].forEach(function (f, i) {
      o += '<g class="floaty f' + (i % 2) + '">' + group(f[0], f[1], f[2], circle(0, 0, 30, i % 2 ? '#FF8FD8' : '#7DF3EC', ' opacity=".25"') + poly([[0, -26], [15, 0], [0, 26], [-15, 0]], i % 2 ? '#FF8FD8' : '#7DF3EC', line(3)) + poly([[0, -26], [15, 0], [0, 26]], i % 2 ? '#C94FB0' : '#35B9D0') + path('M-6 -4 L0 -16', 'none', line(3, '#fff'))) + '</g>';
    });
    /* hills in front, kept clear of the path */
    o += path('M0 735 Q150 670 330 718 Q450 748 552 730 L540 900 H0 Z', '#2F8F5C', line(3)) + path('M628 726 Q740 752 870 712 Q1040 668 1200 730 V900 H630 Z', '#2F8F5C', line(3));
    o += path('M0 820 Q200 770 380 818 Q470 842 545 858 L520 900 H0 Z', '#1E6B45') + path('M650 862 Q760 812 890 806 Q1060 786 1200 826 V900 H640 Z', '#1E6B45');
    var dusk = { leaf: '#247A55', leafDark: '#165A40', leafLight: '#4FB07A', fruit: '#FF8FB1', rock: '#8576B3', rockDark: '#5E4F8E', gem: c.gem, gemDark: c.gemDark, gem2: c.gem2, gem2Dark: c.gem2Dark, glow: c.glow, roof: '#E5568A', roofDark: '#B02F66', water: c.water };
    [[60, 760, 1.5], [130, 745, 1.1], [215, 735, 1.3], [300, 742, 0.95], [415, 745, 1.15], [455, 765, 0.8], [775, 750, 0.85], [825, 735, 1.2], [905, 722, 0.95], [1000, 720, 1.4], [1085, 745, 1.1], [1160, 765, 1.5], [340, 862, 1.1], [868, 872, 1.15]].forEach(function (t) { o += put('pine', dusk, t[0], t[1], t[2]); });
    o += put('cottage', dusk, 260, 810, 1.05) + put('cottage', dusk, 950, 800, 0.95) + put('crystals', dusk, 448, 806, 1) + put('crystals', dusk, 760, 800, 0.85) + put('bush', dusk, 400, 850, 1.1) + put('bush', dusk, 795, 856, 1) +
      put('flowers', dusk, 470, 868, 1.1) + put('flowers', dusk, 716, 842, 1) + put('rock', dusk, 190, 868, 1.1) + put('flowers', dusk, 1040, 866, 1.1);
    return '<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">' + o + '</svg>';
  }

  var api = { home: homeScene, mapBackdrop: mapBackdrop, sprite: sprite, kind: kind, KINDS: Object.keys(THINGS), WORLDS: WORLDS.length };
  root.CQScenery = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
