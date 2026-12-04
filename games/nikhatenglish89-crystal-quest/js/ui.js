/* Crystal Quest saga UI building blocks: ink-outlined icons, the winding map road and the "so close" line.
   No game state in here, so the pure parts can be tested in Node. */
(function (root) {
  'use strict';

  var INK = '#1B1033';
  function svg(vb, body, cls) { return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="' + vb + '" aria-hidden="true">' + body + '</svg>'; }
  function p(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 2.2) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  var STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z';

  var ICONS = {
    star: svg('0 0 24 24', p(STAR, '#FFD34D')),
    starOff: svg('0 0 24 24', p(STAR, '#4A3C78')),
    coin: svg('0 0 26 26', '<circle cx="13" cy="13" r="11" fill="#F5A31A" stroke="' + INK + '" stroke-width="2.5"/><circle cx="13" cy="13" r="6.5" fill="none" stroke="#FFE27A" stroke-width="2"/>'),
    shard: svg('0 0 24 24', p('M12 2l7 8-7 12-7-12z', '#7DF3EC')),
    home: svg('0 0 24 24', p('M3 11l9-8 9 8v10h-6v-6H9v6H3z', '#FFE27A', 2)),
    map: svg('0 0 24 24', p('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z', '#CFC3FF', 2) + '<path d="M9 4v14M15 6v14" stroke="' + INK + '" stroke-width="2" fill="none"/>'),
    shop: svg('0 0 32 32', p('M6 12h20l-2 15H8z', '#fff', 2.5) + '<path d="M11 14v-2a5 5 0 0 1 10 0v2" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'),
    kingdom: svg('0 0 24 24', p('M7 21V9l5-6 5 6v12z', '#C9B8FF', 2) + '<rect x="10" y="12" width="4" height="5" rx="2" fill="#FFE27A"/>'),
    profile: svg('0 0 24 24', '<circle cx="12" cy="8" r="4.5" fill="#CFC3FF" stroke="' + INK + '" stroke-width="2"/>' + p('M4 22a8 8 0 0 1 16 0z', '#CFC3FF', 2)),
    gear: svg('0 0 24 24', p('M10.3 2h3.4l.5 2.7 2.3 1.3 2.6-.9 1.7 3-2.1 1.8v2.6l2.1 1.8-1.7 3-2.6-.9-2.3 1.3-.5 2.7h-3.4l-.5-2.7-2.3-1.3-2.6.9-1.7-3 2.1-1.8v-2.6L3.200 8.100l1.7-3 2.600.9 2.300-1.300z', '#fff', 1.7) + '<circle cx="12" cy="11.2" r="3.2" fill="' + INK + '"/>'),
    sound: svg('0 0 24 24', p('M3 9h4l6-5v16l-6-5H3z', '#fff', 2) + '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.500 8.500 0 0 1 0 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),
    soundOff: svg('0 0 24 24', p('M3 9h4l6-5v16l-6-5H3z', '#fff', 2) + '<path d="M16 9l6 6M22 9l-6 6" stroke="#FF8FA0" stroke-width="2.800" fill="none" stroke-linecap="round"/>'),
    pause: svg('0 0 16 16', '<rect x="3" y="2" width="3.5" height="12" rx="1" fill="#fff"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="#fff"/>'),
    back: svg('0 0 24 24', '<path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'),
    next: svg('0 0 24 24', '<path d="M9 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'),
    close: svg('0 0 20 20', '<path d="M4 4l12 12M16 4L4 16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
    check: svg('0 0 14 14', '<path d="M2 7l3 3 7-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
    wheel: svg('0 0 34 34', '<circle cx="17" cy="17" r="14" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><path d="M17 3v28M3 17h28M7 7l20 20M27 7L7 27" stroke="#F26A7F" stroke-width="3"/><circle cx="17" cy="17" r="4" fill="' + INK + '"/>'),
    gift: svg('0 0 32 32', p('M6 14h20v13H6z', '#FF6B85', 2.5) + p('M4 9h24v6H4z', '#FF8FA0', 2.5) + '<path d="M16 9v18" stroke="#FFE27A" stroke-width="4"/><path d="M16 9c-3-7-12-3-6 0zM16 9c3-7 12-3 6 0z" fill="#FFE27A" stroke="' + INK + '" stroke-width="2"/>'),
    puzzle: svg('0 0 32 32', p('M9 6h14v6a7 7 0 0 1-14 0z', '#FFE27A', 2.5) + '<path d="M12 26h8M16 19v7M9 8H5c0 4 2 6 5 6M23 8h4c0 4-2 6-5 6" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'),
    gems: svg('0 0 32 32', p('M11 5h10l7 9-12 14L4 14z', '#7DF3EC', 2.5) + '<path d="M4 14h24M11 5l-1 9 6 14 6-14-1-9" stroke="' + INK + '" stroke-width="1.4" fill="none"/>'),
    chest: svg('0 0 32 28', p('M3 13c0-8 26-8 26 0v13H3z', '#B7651D', 2.4) + p('M3 13h26', '#B7651D', 2.4) + '<rect x="13" y="14" width="6" height="6" rx="1.5" fill="#FFE27A" stroke="' + INK + '" stroke-width="2"/>'),
    lock: svg('0 0 24 24', p('M5 11h14v10H5z', '#D8D2EE', 2) + '<path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="' + INK + '" stroke-width="3.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#D8D2EE" stroke-width="1.5"/>')
  };
  function icon(name) { return ICONS[name] || ''; }

  /* ---------- the saga road: level 1 at the bottom, level `count` (the boss) at the top, in a 390-wide drawing ---------- */
  var MAP = { w: 390, step: 96, top: 150, bottom: 110 };
  function sagaPoints(count) {
    var h = MAP.top + MAP.bottom + (count - 1) * MAP.step, pts = [];
    for (var i = 0; i < count; i++) {
      var boss = i === count - 1;
      pts.push({ x: boss ? 195 : Math.round(195 + 112 * Math.sin(i * 0.92 + 3.9)), y: h - MAP.bottom - i * MAP.step });
    }
    return { height: h, points: pts };
  }
  /* a smooth road through the first `n` points */
  function sagaPath(points, n) {
    n = Math.max(0, Math.min(points.length, n === undefined ? points.length : n));
    if (n < 2) return '';
    var d = 'M' + points[0].x + ' ' + points[0].y;
    for (var i = 1; i < n; i++) { var a = points[i - 1], b = points[i], my = (a.y + b.y) / 2; d += ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y; }
    return d;
  }

  /* ---------- "So close! Just 1 cage and 2 rubies to go." made from the goals that are really left ---------- */
  var GEM_WORDS = [['ruby', 'rubies'], ['sapphire', 'sapphires'], ['emerald', 'emeralds'], ['topaz', 'topazes'], ['amethyst', 'amethysts'], ['diamond', 'diamonds']];
  var TYPE_WORDS = { treasure: ['treasure', 'treasures'], rescue: ['cage', 'cages'], path: ['path tile', 'path tiles'], restore: ['forest patch', 'forest patches'], energy: ['crystal energy', 'crystal energy'], portal: ['shadow portal', 'shadow portals'], score: ['point', 'points'], boss: ['boss hit', 'boss hits'] };
  function goalWord(o, n, blockerName) {
    var pair = o.type === 'collect' ? GEM_WORDS[o.color] : o.type === 'blockers' ? (blockerName ? [blockerName.toLowerCase(), blockerName.toLowerCase() + (/x$/.test(blockerName) ? 'es' : 's')] : ['blocker', 'blockers']) : TYPE_WORDS[o.type];
    return (pair || ['goal', 'goals'])[n === 1 ? 0 : 1];
  }
  /* progress = engine.objectiveProgress(); names = blocker kind -> name. Returns { close: bool, parts: ['1 cage', '2 rubies'] } */
  function nearMiss(progress, names) {
    var left = progress.filter(function (o) { return !o.done; });
    var share = progress.reduce(function (s, o) { return s + (o.need ? o.cur / o.need : 1); }, 0) / (progress.length || 1);
    return { close: share >= 0.7, parts: left.map(function (o) { var n = o.need - o.cur; return n + ' ' + goalWord(o, n, o.kind && names ? names[o.kind] : ''); }) };
  }
  function nearMissText(m) {
    if (!m.parts.length) return '';
    var list = m.parts.length > 1 ? m.parts.slice(0, -1).join(', ') + ' and ' + m.parts[m.parts.length - 1] : m.parts[0];
    return (m.close ? 'So close! Just ' : 'Keep going! ') + list + ' to go.';
  }

  var api = { icon: icon, ICONS: ICONS, MAP: MAP, sagaPoints: sagaPoints, sagaPath: sagaPath, nearMiss: nearMiss, nearMissText: nearMissText, goalWord: goalWord };
  root.CQUi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
