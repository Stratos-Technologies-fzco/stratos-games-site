/* CRYSTAL QUEST – THE LOST KINGDOM: screens, board, saving, rewards. The rules live in engine.js, the content in levels.js. */
(function () {
  'use strict';
  var E = window.CQEngine, LV = window.CQLevels, A = window.CQAudio, I18N = window.CQI18n;
  var SAVE_KEY = 'cq_save_v1';

  /* ---------- Stratos analytics and rewarded moments ---------- */
  function track(name, details) { try { var S = window.Stratos || parent.Stratos; if (S) S.track(name, details); } catch (e) {} }
  /* A rewarded moment the player chooses. Ads are not live yet, so the reward is free for now (CLAUDE.md: offerReward). */
  function stratosOn(k) { try { var S = window.Stratos || parent.Stratos; return !!(S && S.coins && S.coins.offer && S.coins.enabled() && S.coins.price(k) !== null); } catch (e) { return false; } }
  function offerReward(onDone, why) {
    /* one-use help (a second chance, a booster) costs Stratos Coins; currency gifts such as +100 coins stay a free slot */
    var kind = /^second_chance/.test(why || '') ? 'continue' : /^booster_/.test(why || '') ? 'boost' : null;
    try {
      var S = window.Stratos || parent.Stratos;
      if (kind && stratosOn(kind)) { track('reward_offered', { why: why }); S.coins.offer(kind, function () { track('reward_taken', { why: why }); onDone(); }); return; }
      if (S && S.offerReward) { S.offerReward(onDone); return; }
    } catch (e) {}
    track('reward_offered', { why: why }); track('reward_taken', { why: why }); onDone();
  }

  /* ---------- little helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var app = document.getElementById('app'), screen = document.getElementById('screen'), modalEl = document.getElementById('modal'), toastEl = document.getElementById('toast'), bgEl = document.getElementById('bg');
  var reduced = false; try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var T = reduced ? 0.25 : 1;
  function sleep(ms) { return new Promise(function (res) { setTimeout(res, ms * T); }); }
  var GLOW = ['#E5324B', '#2F7BFF', '#1FBF6A', '#F5A31A', '#7B5CFF', '#E8F6FF'];
  var SPART = { bomb: 'special_01_ruby_bomb', lightning: 'special_02_lightning_crystal', thunder: 'special_03_vertical_thunder', rainbow: 'special_04_rainbow_crystal', nova: 'special_05_crystal_nova', star: 'special_06_magic_star', fish: 'special_07_crystal_fish', super: 'special_08_super_crystal' };
  var SPNAME = { bomb: 'Ruby Bomb', lightning: 'Lightning Crystal', thunder: 'Vertical Thunder', rainbow: 'Rainbow Crystal', nova: 'Crystal Nova', star: 'Magic Star', fish: 'Crystal Fish', super: 'Super Crystal' };
  var Sets = window.CQSets, Cel = window.CQCelebrate, U = window.CQUi, Spin = window.CQSpin, Art = window.CQScenery, curSet = Sets.CLASSIC, setLoad = {};
  function crystalSrc(n, setId) { return Sets.gemSrc(n, setId || curSet); }
  function rimOf(id) { var st = Sets.byId(id); return st ? st.rim : '#FFFFFF'; }
  /* A gem set is loaded the first time a level (or its intro) needs it; the classic set is always there. Nine sets are never loaded together. */
  function ensureSet(id) {
    if (!Sets.isSet(id) || id === Sets.CLASSIC) return Promise.resolve(true);
    if (setLoad[id]) return setLoad[id].p;
    var rec = setLoad[id] = { state: 'loading' };
    rec.p = new Promise(function (res) {
      var n = 0, bad = false;
      function one() { if (++n === Sets.GEMS.length) { rec.state = bad ? 'failed' : 'ok'; res(!bad); } }
      Sets.GEMS.forEach(function (gem) {
        var m = new Image(); m.onload = one;
        m.onerror = function () { bad = true; try { console.warn('Gem set failed to load, using classic gems:', id, gem); } catch (e) {} one(); };
        m.src = Sets.gemSrc(gem, id);
      });
    });
    return rec.p;
  }
  function setReady(id) { return id === Sets.CLASSIC || !!(setLoad[id] && setLoad[id].state === 'ok'); }
  /* the set to really draw with: Classic when the player chose it, or when the themed set could not be loaded */
  function usableSet(id) {
    if (save.gemStyle === 'classic' || !Sets.isSet(id)) return Sets.CLASSIC;
    if (setLoad[id] && setLoad[id].state === 'failed') return Sets.CLASSIC;
    return id;
  }
  function spSrc(sp) { return 'assets/special/' + SPART[sp] + '.svg'; }
  function blkSrc(kind) { var d = E.BLOCKERS[kind]; return d && d.art ? 'assets/blockers/' + d.art + '.svg' : icon('level_node'); }
  function icon(n) { return 'assets/ui/icons/icon_' + n + '.svg'; }
  function im(src, cls) {
    var fb = /crystal_sets\//.test(src) ? ' onerror="this.onerror=null;console.warn(\'gem set missing, using classic\');this.src=\'' + src.replace(/assets\/crystal_sets\/[^\/]+\//, Sets.CLASSIC_DIR + '/') + '\'"' : '';
    return '<img alt="" ' + (cls ? 'class="' + cls + '" ' : '') + 'src="' + src + '"' + fb + '>';
  }
  function ic(n, cls) { return im(icon(n), cls); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function fmtTime(s) { s = Math.max(0, s | 0); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  var toastT; function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600); }

  /* ---------- boosters: what exists, what it costs ---------- */
  /* key, picture, name, short name, price in coins, what it does, which tab of the shop */
  var BOOST = [
    ['hammer', icon('hammer'), 'Hammer', 'Hammer', 60, 'Smash one crystal or block.', 'game'],
    ['strike', icon('lightning'), 'Lightning Strike', 'Strike', 70, 'Clear a whole row.', 'game'],
    ['wand', icon('wand'), 'Magic Wand', 'Wand', 80, 'Turn a crystal into a special crystal.', 'game'],
    ['shuffle', icon('shuffle'), 'Shuffle', 'Shuffle', 50, 'Mix up all the crystals.', 'game'],
    ['moves', icon('extra_moves'), '+5 Moves', '+5', 80, '5 more moves (15 seconds in a Time Challenge).', 'game'],
    ['rainbow', icon('rainbow_blast'), 'Rainbow Blast', 'Rainbow', 90, 'Clear every crystal of one colour.', 'game'],
    ['s_bomb', 'assets/special/special_01_ruby_bomb.svg', 'Ruby Starter', 'Ruby', 70, 'Start a level with a Ruby Bomb on the board.', 'start'],
    ['s_lightning', 'assets/special/special_02_lightning_crystal.svg', 'Lightning Starter', 'Lightning', 80, 'Start with a Lightning Crystal on the board.', 'start'],
    ['s_rainbow', 'assets/special/special_04_rainbow_crystal.svg', 'Rainbow Starter', 'Rainbow', 110, 'Start with a Rainbow Crystal on the board.', 'start'],
    ['s_shield', icon('shield'), 'Magic Shield', 'Shield', 90, 'Blocks the first boss attack, or gives 3 extra moves.', 'start']
  ];
  var STARTER_KIND = { s_bomb: 'bomb', s_lightning: 'lightning', s_rainbow: 'rainbow', s_shield: 'shield' };
  function boost(k) { return BOOST.filter(function (b) { return b[0] === k; })[0]; }
  var GAME_BOOSTS = BOOST.filter(function (b) { return b[6] === 'game'; }), STARTERS = BOOST.filter(function (b) { return b[6] === 'start'; });

  /* ---------- saving (this phone only; no sign-up, no account) ---------- */
  function zeroBoosters() { var o = {}; BOOST.forEach(function (b) { o[b[0]] = 0; }); return o; }
  function defaults() {
    var b = zeroBoosters();                                   // a new player starts with none and earns them
    return { v: 1, coins: 100, noTips: false, lang: '', gemStyle: 'themed', sets: { set_01_classic: 1 }, stars: {}, best: {}, energy: [0, 0, 0, 0, 0], seen: {}, music: true, sfx: true, musicVol: 0.5, sfxVol: 0.5, lowfx: false,
      boosters: b, daily: { last: '', streak: 0 }, spin: { last: '', prize: '', count: 0 }, dc: { date: '', best: 0, paid: false },
      stats: { wins: 0, bestCascade: 0, specials: 0, bosses: {}, threeStars: 0 } };
  }
  var save = (function () {
    var d = defaults();
    try { var s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.v === 1) { for (var k in s) d[k] = s[k]; d.boosters = Object.assign(zeroBoosters(), s.boosters); d.stats = Object.assign(defaults().stats, s.stats); d.sets = Object.assign({ set_01_classic: 1 }, s.sets); } } catch (e) {}
    return d;
  })();
  (function unlockFromProgress() {                 // players who already reached a world keep its gem set
    for (var k in save.stars) { var st = Sets.SETS[worldOf(+k)]; if (st) save.sets[st.id] = 1; }
  })();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }

  var PROJ_T = [60, 140, 240, 360, 500];            // crystal energy needed for each restoration project of a world
  function worldOf(id) { return Math.floor((id - 1) / 20); }
  function done(id) { return (save.stars[id] || 0) > 0; }
  function unlocked(id) { return id === 1 || done(id - 1); }
  function nextLevelId() { for (var i = 1; i <= 100; i++) if (!done(i)) return i; return 100; }
  function totalStars() { var n = 0; for (var k in save.stars) n += save.stars[k]; return n; }
  function restoredCount(w) { var n = 0; PROJ_T.forEach(function (t) { if (save.energy[w] >= t) n++; }); return n; }
  function worldFrac(w) { return Math.min(1, save.energy[w] / PROJ_T[4]); }

  /* ---------- screen plumbing ---------- */
  var cur = { name: '', world: 0 };
  function setBg(bg, frac) {
    bgEl.style.backgroundImage = bg ? 'url(assets/backgrounds/' + bg + '.svg)' : '';
    bgEl.style.filter = frac === undefined ? '' : 'saturate(' + (0.55 + 0.45 * frac).toFixed(2) + ') brightness(' + (0.82 + 0.18 * frac).toFixed(2) + ')';
  }
  var modalBack = null, modalFrom = null;
  /* every window gets the same frame: ink panel, a ribbon made from its first heading, and (opts.close) a round X */
  function openModal(html, opts) {
    opts = opts || {};
    if (modalEl.hidden) modalFrom = document.activeElement;
    modalBack = opts.onBack || null;
    modalEl.className = opts.cls ? 'm-' + opts.cls : '';
    modalEl.innerHTML = '<div class="card panel ' + (opts.cls || '') + '" role="dialog" aria-modal="true" tabindex="-1"><div class="cbody">' + html + '</div></div>';
    var card = modalEl.firstChild, body = card.firstChild, h = body.querySelector(':scope > h2');
    if (h && opts.cls !== 'win') { var rb = el('ribbon ' + (opts.ribbon || 'ruby')); rb.appendChild(h); card.insertBefore(rb, body); card.classList.add('has-ribbon'); h.id = 'mTitle'; card.setAttribute('aria-labelledby', 'mTitle'); }
    if (opts.close) { var x = document.createElement('button'); x.className = 'xbtn'; x.id = opts.close; x.setAttribute('aria-label', 'Close'); x.innerHTML = U.icon('close'); card.appendChild(x); }
    modalEl.hidden = false; modalEl.onclick = function (e) { if (e.target === modalEl && !opts.sticky) dismissModal(); };
    try { card.focus({ preventScroll: true }); } catch (e) {}
    return card;
  }
  function closeModal() { if (modalEl.hidden) return; modalEl.hidden = true; modalEl.innerHTML = ''; modalEl.className = ''; modalEl.onclick = null; modalBack = null; try { if (modalFrom && modalFrom.isConnected) modalFrom.focus({ preventScroll: true }); } catch (e) {} modalFrom = null; }
  /* close with the Back button, a tap outside or Esc: some windows know where to go back to */
  function dismissModal() { var b = modalBack; closeModal(); if (b) b(); }
  /* the keyboard stays inside the open window */
  function trapFocus(e) {
    var f = Array.prototype.filter.call(modalEl.querySelectorAll('button,input,[href]'), function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    var i = f.indexOf(document.activeElement), n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i < 0 || i === f.length - 1 ? 0 : i + 1);
    e.preventDefault(); f[n].focus();
  }
  function pill(kind, id, value, label, plusId) {
    return '<span class="pill" aria-label="' + label + '">' + U.icon(kind) + '<b' + (id ? ' id="' + id + '"' : '') + '>' + value + '</b>' + (plusId ? '<button class="plus" id="' + plusId + '" aria-label="Get coins">+</button>' : '') + '</span>';
  }
  function sqBtn(id, ico, label, cls) { return '<button class="iconbtn ' + (cls || '') + '" id="' + id + '" aria-label="' + label + '">' + U.icon(ico) + '</button>'; }
  function click(el, fn) { if (el) el.addEventListener('click', function (e) { e.stopPropagation(); A.sfx('button'); fn(e); }); }
  function setScreen(name, cls, html) { cur.name = name; app.dataset.sky = name; screen.className = cls || ''; screen.innerHTML = html; }

  /* ---------- who is who: characters with a little idle animation ---------- */
  function charCard(who, text, opts) {
    opts = opts || {}; var c = LV.CHAR[who] || { name: '', role: '' }, isNew = !save.seen['char_' + who];
    return '<div class="who' + (opts.cheer ? ' cheer' : '') + '"><img alt="" src="assets/characters/' + who + '.svg"><div><b>' + esc(c.name) + '</b> <span class="role">' + esc(c.role) + '</span>' +
      (isNew && !opts.noNew ? ' <span class="new">NEW</span>' : '') + '<div class="small-text">' + esc(text) + '</div></div></div>';
  }
  function markSeen(who) { if (who && !save.seen['char_' + who]) { save.seen['char_' + who] = 1; persist(); } }

  /* ---------- sound controls shared by Settings and Pause ---------- */
  function soundHtml() {
    return '<div class="tog"><span>Music <em id="sMusic">' + (save.music ? 'on' : 'off') + '</em></span><button class="tick' + (save.music ? ' on' : '') + '" id="tMusic" aria-label="Music on or off"></button></div>' +
      '<label class="slide"><span>Music volume</span><input type="range" min="0" max="100" value="' + Math.round(save.musicVol * 100) + '" id="vMusic" aria-label="Music volume"></label>' +
      '<div class="tog"><span>Sound effects <em id="sSfx">' + (save.sfx ? 'on' : 'off') + '</em></span><button class="tick' + (save.sfx ? ' on' : '') + '" id="tSfx" aria-label="Sound effects on or off"></button></div>' +
      '<label class="slide"><span>Effects volume</span><input type="range" min="0" max="100" value="' + Math.round(save.sfxVol * 100) + '" id="vSfx" aria-label="Effects volume"></label>';
  }
  function bindSound(c) {
    click($('#tMusic', c), function (e) { save.music = !save.music; A.set('music', save.music); persist(); e.target.classList.toggle('on', save.music); $('#sMusic', c).textContent = save.music ? 'on' : 'off'; });
    click($('#tSfx', c), function (e) { save.sfx = !save.sfx; A.set('sfx', save.sfx); persist(); e.target.classList.toggle('on', save.sfx); $('#sSfx', c).textContent = save.sfx ? 'on' : 'off'; });
    var vm = $('#vMusic', c), vs = $('#vSfx', c);
    vm.addEventListener('input', function () { save.musicVol = vm.value / 100; A.setVolume('music', save.musicVol); });
    vm.addEventListener('change', function () { persist(); });
    vs.addEventListener('input', function () { save.sfxVol = vs.value / 100; A.setVolume('sfx', save.sfxVol); });
    vs.addEventListener('change', function () { persist(); A.sfx('match3'); });
  }
  function settings() {
    var c = openModal('<h2>Settings</h2>' + soundHtml() +
      '<div class="tog"><span>Language</span><span class="langs">' + I18N.LANGS.map(function (l) { return '<button class="lbtn' + (I18N.lang === l[0] ? ' on' : '') + '" data-l="' + l[0] + '" data-keep="1">' + l[1] + '</button>'; }).join('') + '</span></div>' +
      '<div class="tog"><span>Gem style</span><span class="langs">' + [['themed', 'Themed'], ['classic', 'Classic']].map(function (o) { return '<button class="lbtn' + (save.gemStyle === o[0] ? ' on' : '') + '" data-g="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</span></div>' +
      '<div class="tog"><span>Skip the tips and hints</span><button class="tick' + (save.noTips ? ' on' : '') + '" id="tTips" aria-label="Skip tips"></button></div>' +
      '<div class="tog"><span>Calmer effects (for slow phones)</span><button class="tick' + (save.lowfx ? ' on' : '') + '" id="tFx" aria-label="Calmer effects"></button></div>' +
      '<div class="btns"><button class="btn ghost small" id="mX">Close</button></div>', { ribbon: 'blue' });
    bindSound(c);
    Array.prototype.forEach.call(c.querySelectorAll('.lbtn'), function (b) {
      click(b, function () { save.lang = I18N.setLang(b.dataset.l); persist(); home(); settings(); });
    });
    Array.prototype.forEach.call(c.querySelectorAll('.lbtn[data-g]'), function (b) {
      click(b, function () { save.gemStyle = b.dataset.g; persist(); settings(); });
    });
    click($('#tTips', c), function (e) { save.noTips = !save.noTips; persist(); e.target.classList.toggle('on', save.noTips); });
    click($('#tFx', c), function (e) { save.lowfx = !save.lowfx; document.body.classList.toggle('lowfx', save.lowfx); persist(); e.target.classList.toggle('on', save.lowfx); });
    click($('#mX', c), closeModal);
  }

  /* ---------- splash and loading ---------- */
  function splash() {
    setBg('bg_01_crystal_valley', 1);
    var list = [], i;
    for (i = 0; i < 6; i++) list.push(crystalSrc(i));
    Object.keys(SPART).forEach(function (k) { list.push(spSrc(k)); });
    Object.keys(E.BLOCKERS).forEach(function (k) { if (E.BLOCKERS[k].art) list.push(blkSrc(k)); });
    ['hammer', 'lightning', 'wand', 'shuffle', 'extra_moves', 'rainbow_blast', 'shield', 'coin', 'star', 'star_empty', 'play', 'pause', 'home', 'map', 'gift', 'trophy', 'person', 'music', 'sound', 'sound_off', 'gear', 'shop', 'lock', 'chest', 'heart', 'crown', 'shard', 'book', 'level_node'].forEach(function (n) { list.push(icon(n)); });
    Object.keys(LV.CHAR).forEach(function (k) { list.push('assets/characters/' + k + '.svg'); });
    LV.WORLDS.forEach(function (w) { list.push('assets/bosses/' + w.boss.art + '.svg'); });
    list.push('assets/ui/logo_emblem.svg'); list.push('assets/backgrounds/' + LV.WORLDS[0].bg + '.svg');
    setScreen('splash', 'splash',
      '<div class="spl"><img class="logo" alt="" src="assets/ui/logo_emblem.svg"><div class="brand">STRATOS.GAMES PRESENTS</div><h1>CRYSTAL QUEST</h1><div class="sub">THE LOST KINGDOM</div>' +
      '<div class="loadbar" aria-label="Loading"><i id="ldFill"></i></div><div class="small-text" id="ldText">Gathering crystals…</div></div>');
    var loaded = 0, started = Date.now(), gone = false;
    function finish() { if (gone) return; gone = true; home(); }
    function step() {
      loaded++; var f = $('#ldFill'); if (f) f.style.width = Math.round(loaded / list.length * 100) + '%';
      if (loaded >= list.length) { var t = $('#ldText'); if (t) t.textContent = 'Ready!'; setTimeout(finish, Math.max(150, 1300 - (Date.now() - started))); }
    }
    list.forEach(function (src) { var m = new Image(); m.onload = m.onerror = step; m.src = src; });
    setTimeout(finish, 4500);                      // never keep a player waiting
    screen.addEventListener('pointerdown', function skip() { screen.removeEventListener('pointerdown', skip); if (loaded >= list.length * 0.6) finish(); });
  }

  /* ---------- home ---------- */
  function canClaimDaily() { return save.daily.last !== today(); }
  function allMuted() { return !save.music && !save.sfx; }
  function toggleMuteAll() { var m = !allMuted(); save.music = !m; save.sfx = !m; A.set('music', save.music); A.set('sfx', save.sfx); persist(); toast(m ? 'Sound off' : 'Sound on'); return m; }
  function nextProject(w) { for (var k = 0; k < PROJ_T.length; k++) if (save.energy[w] < PROJ_T[k]) return k; return -1; }
  function lumaLine(w) {
    var k = nextProject(w);
    if (k < 0) return LV.WORLDS[w].name + ' shines again!';
    return (PROJ_T[k] - save.energy[w]) + ' more energy and the ' + LV.WORLDS[w].projects[k] + ' glows again!';
  }
  function rail(id, ico, label, tone, badge) {
    return '<button class="side" id="' + id + '"><span class="sideic ' + tone + '">' + U.icon(ico) + (badge ? '<span class="badge">1</span>' : '') + '</span><span class="tag">' + label + '</span></button>';
  }
  function tab(id, ico, label, on) { return '<button class="tab' + (on ? ' on' : '') + '" id="' + id + '"' + (on ? ' aria-current="page"' : '') + '><span class="ti">' + U.icon(ico) + '</span>' + label + '</button>'; }
  function scenery() { return '<div class="scene" aria-hidden="true">' + Art.home() + '</div>'; }
  /* one painted decoration, standing on the point x% across and y pixels down the road */
  function deco(name, w, xPct, y, width) { return '<span class="deco" style="left:' + xPct.toFixed(1) + '%;top:' + Math.round(y) + 'px">' + Art.sprite(name, w, width) + '</span>'; }
  /* what grows beside the road at level i: always on the far side from the road */
  function roadside(i, w, p) {
    var left = p.x > 195, edge = function (v) { return left ? v : 100 - v; };
    var big = ['main', 'house', 'second', 'water', 'main', 'crystals', 'second', 'main', 'house', 'crystals'][i % 10];
    var width = { house: 70, water: 84, crystals: 46, main: 48, second: 54 }[big];
    var small = ['flowers', 'bush', 'rock', 'flowers', 'main'][i % 5];
    var o = deco(big, w, edge(13 + (i % 3) * 3), p.y + 26, width) + deco(small, w, edge(small === 'main' ? 6 : 27 - (i % 2) * 15), p.y + 62, small === 'main' ? 34 : 34);
    if (Math.abs(p.x - 195) < 70) o += deco(i % 2 ? 'second' : 'main', w, edge(88 - (i % 3) * 3), p.y + 40, 42);       // where the road is in the middle, both sides have room
    return o;
  }
  function home() {
    leaveGame(); closeModal();
    if (!resumeAsked) { resumeAsked = true; resumeOffer(); }
    var nid = nextLevelId(), w = worldOf(nid), W = LV.WORLDS[w];
    setBg('', undefined); A.music('music_01_main_menu');
    var first = totalStars() === 0;
    setScreen('home', 'home',
      scenery() +
      '<div class="topbar"><button class="avatar" id="bProfile" aria-label="Profile"><img alt="" src="assets/characters/character_02_luma.svg"></button>' +
      pill('star', '', totalStars(), 'Stars') + pill('coin', 'coins', save.coins, 'Coins', 'bCoins') +
      sqBtn('bMute', allMuted() ? 'soundOff' : 'sound', 'Mute or unmute') + sqBtn('bSet', 'gear', 'Settings') + '</div>' +
      '<div class="rails"><div class="rail">' + rail('bSpin', 'wheel', 'Free spin', 'gold', wheelWaiting()) + rail('bDaily', 'gift', 'Daily gift', 'cyan', canClaimDaily()) + '</div>' +
      '<div class="rail">' + rail('bChallenge', 'puzzle', 'Daily puzzle', 'violet', save.dc.date !== today()) + rail('bGems', 'gems', 'Gems', 'green') + '</div></div>' +
      '<div class="hero"><div class="emblem"><img class="logo" alt="" src="assets/ui/logo_emblem.svg"></div><h1 class="title">CRYSTAL<br>QUEST</h1><div class="sub plaque">THE LOST KINGDOM</div></div>' +
      '<div class="luma"><img alt="Luma" src="assets/characters/character_02_luma.svg"><p class="bubble">' + esc(first ? 'Match 3 crystals, beat the bosses and rebuild the broken Crystal Heart.' : lumaLine(w)) + '</p></div>' +
      '<div class="menu"><button class="btn gold play" id="bPlay"><span class="big">' + (first ? 'PLAY' : 'CONTINUE') + '</span><span class="small">Level ' + nid + ' · ' + W.name + '</span></button></div>' +
      '<div class="by">by Nikhat Sultana · Stratos Games</div>' +
      '<nav class="nav" aria-label="Main">' + tab('bMap', 'map', 'Map') + tab('bShop', 'shop', 'Shop') + tab('bHome', 'home', 'Home', true) + tab('bKing', 'kingdom', 'Kingdom') + tab('bProf', 'profile', 'Profile') + '</nav>');
    click($('#bPlay'), function () { showIntro(LV.LEVELS[nid - 1]); });
    click($('#bMap'), function () { map(w); }); click($('#bKing'), function () { kingdom(w); });
    click($('#bSpin'), function () { spinScreen(); }); click($('#bDaily'), dailyReward); click($('#bChallenge'), dailyChallengeIntro); click($('#bGems'), collection);
    click($('#bProfile'), profile); click($('#bProf'), profile);
    click($('#bShop'), function () { shop('game'); }); click($('#bCoins'), function () { shop('game'); }); click($('#bSet'), settings);
    click($('#bMute'), function () { toggleMuteAll(); home(); });
    if (canClaimDaily() && !first && !save.seen['dailyShown_' + today()]) { save.seen['dailyShown_' + today()] = 1; persist(); setTimeout(function () { if (cur.name === 'home' && modalEl.hidden) dailyReward(); }, 500); }
  }

  /* ---------- world map ---------- */
  var walkFrom = 0;                                   // the level just beaten for the first time: the pin walks on from there
  function nodeStars(n) { return '<span class="st">' + [1, 2, 3].map(function (k) { return U.icon(k <= n ? 'star' : 'starOff'); }).join('') + '</span>'; }
  function map(w) {
    leaveGame(); closeModal(); cur.world = w;
    var W = LV.WORLDS[w], nid = nextLevelId(), road = U.sagaPoints(20), pts = road.points, H = road.height, nodes = '', decor = '', stars = 0;
    setBg('', undefined); A.music(W.music); app.dataset.world = w;
    var nextW = worldOf(nid), here = nextW === w ? nid - w * 20 - 1 : -1, travelled = here >= 0 ? here + 1 : (nextW > w ? 20 : 0);
    function at(p, dx, dy) { return 'left:' + ((p.x + (dx || 0)) / U.MAP.w * 100).toFixed(2) + '%;top:' + (p.y + (dy || 0)) + 'px'; }
    for (var i = 0; i < 20; i++) {
      var id = w * 20 + i + 1, d = done(id), u = unlocked(id), st = save.stars[id] || 0, boss = i === 19, p = pts[i], side = p.x > 195 ? -1 : 1;
      stars += st;
      nodes += '<button class="node' + (d ? ' done' : '') + (id === nid ? ' next' : '') + (!u ? ' locked' : '') + (boss ? ' boss' : '') + '" style="' + at(p) + '" data-id="' + id + '" aria-label="Level ' + (i + 1) + (d ? ', ' + st + ' stars' : u ? '' : ', locked') + '">' +
        (boss ? '<img alt="" src="assets/bosses/' + W.boss.art + '.svg">' : '<span class="num">' + (i + 1) + '</span>') + (d ? nodeStars(st) : '') + '</button>';
      if (boss) nodes += '<span class="bosstag" style="' + at(p, 0, 48) + '">BOSS</span>';
      else if ((i + 1) % 5 === 0) decor += '<span class="mchest' + (d ? ' got' : '') + '" style="' + at(p, side * 66, -10) + '" title="Bonus Hammer">' + U.icon('chest') + '</span>';
      decor += boss ? deco('house', w, 16, p.y + 30, 74) + deco('crystals', w, 84, p.y + 36, 52) : roadside(i, w, p);
    }
    var proj = nextProject(w), pname = W.projects[proj < 0 ? 4 : proj];
    var pinAt = here >= 0 ? here : -1, walk = pinAt > 0 && walkFrom === nid - 1;
    var pin = pinAt >= 0 ? '<div class="pin" id="pin" style="' + at(pts[walk ? pinAt - 1 : pinAt]) + '" aria-hidden="true"><span><img alt="" src="assets/characters/character_02_luma.svg"></span></div>' : '';
    walkFrom = 0;
    var vb = '0 0 ' + U.MAP.w + ' ' + H;
    function line(d, cls) { return d ? '<path class="' + cls + '" d="' + d + '" fill="none" vector-effect="non-scaling-stroke"/>' : ''; }
    var all = U.sagaPath(pts), walked = U.sagaPath(pts, travelled);
    var dots = LV.WORLDS.map(function (_, k) { return '<span class="wd' + (k === w ? ' on' : '') + '"></span>'; }).join('');
    setScreen('map', 'mapscreen',
      '<div class="sky" aria-hidden="true">' + Art.mapBackdrop(w) + '</div>' +
      '<div class="topbar">' + sqBtn('bBack', 'home', 'Home') + pill('star', '', totalStars(), 'Stars') + pill('coin', 'coins', save.coins, 'Coins', 'bCoins') + sqBtn('bShop', 'shop', 'Booster shop') + '</div>' +
      '<div class="worldrow">' + '<button class="iconbtn small" id="bPrev" aria-label="Previous world" ' + (w === 0 ? 'disabled' : '') + '>' + U.icon('back') + '</button><h2>' + W.name + '</h2>' +
      '<button class="iconbtn small" id="bNext" aria-label="Next world" ' + (w === 4 || !unlocked((w + 1) * 20 + 1) ? 'disabled' : '') + '>' + U.icon('next') + '</button></div>' +
      '<div class="sagabox"><div class="sagawrap" id="sagaWrap"><div class="saga" style="height:' + H + 'px">' +
      '<svg class="road" viewBox="' + vb + '" preserveAspectRatio="none" aria-hidden="true">' + line(all, 'edge') + line(all, 'fill') + line(walked, 'gold') + '</svg>' + decor + nodes + pin + '</div></div>' +
      '<button class="restore' + (pts[here >= 0 ? here : 0].x > 195 || (here >= 0 && pts[Math.min(19, here + 2)].x > 195) ? ' left' : '') + '" id="bKingdom" aria-label="See the kingdom">' + U.icon('kingdom') + '<span class="pn">' + esc(pname) + '</span><span class="bar"><i style="width:' + Math.round(worldFrac(w) * 100) + '%"></i></span><b>' + restoredCount(w) + ' / 5</b></button></div>' +
      '<div class="worldbanner"><div class="wb"><small>World ' + (w + 1) + ' of 5</small><div class="worldtabs">' + dots + '</div><div class="ws">' + U.icon('star') + '<span>' + stars + ' / 60 stars</span></div>' +
      '<div class="soon">Coming soon: ' + LV.LOCKED_WORLDS.slice(0, 2).join(' · ') + '</div></div>' +
      '<button class="btn gold play" id="bMapPlay"><span class="big">PLAY</span><span class="small">Level ' + nid + '</span></button></div>');
    click($('#bBack'), home); click($('#bShop'), function () { shop('game'); }); click($('#bCoins'), function () { shop('game'); }); click($('#bKingdom'), function () { kingdom(w); });
    click($('#bPrev'), function () { map(w - 1); }); click($('#bNext'), function () { map(w + 1); });
    click($('#bMapPlay'), function () { showIntro(LV.LEVELS[nid - 1]); });
    Array.prototype.forEach.call(screen.querySelectorAll('.node'), function (n) {
      click(n, function () { var id = +n.dataset.id; if (!unlocked(id)) { toast('Finish the level before to unlock this one.'); return; } showIntro(LV.LEVELS[id - 1]); });
    });
    var wrap = $('#sagaWrap'), focus = pts[here >= 0 ? here : (nextW > w ? 19 : 0)];
    wrap.scrollTop = Math.max(0, focus.y - wrap.clientHeight * 0.55);
    var sky = screen.querySelector('.sky');                                       // the far mountains move a little slower than the road
    function parallax() { if (!document.body.classList.contains('lowfx')) sky.style.transform = 'translateY(' + Math.round((wrap.scrollHeight - wrap.clientHeight - wrap.scrollTop) * 0.03) + 'px)'; }
    wrap.addEventListener('scroll', parallax, { passive: true }); parallax();
    if (walk) setTimeout(function () { var m = $('#pin'); if (!m) return; m.classList.add('walk'); m.style.left = (pts[pinAt].x / U.MAP.w * 100).toFixed(2) + '%'; m.style.top = pts[pinAt].y + 'px'; A.sfx('move'); }, 450);
  }

  /* ---------- the kingdom: before and after pictures, restored a little more with every level ---------- */
  function kingdom(w, fromE) {
    leaveGame(); closeModal(); cur.world = w;
    var W = LV.WORLDS[w], e = save.energy[w], to = Math.min(1, e / PROJ_T[4]), from = fromE === undefined ? to : Math.min(1, fromE / PROJ_T[4]);
    setBg(W.bg, 1); A.music(W.music);
    var bgurl = 'url(assets/backgrounds/' + W.bg + '.svg)';
    var icons = ['map', 'crown', 'gift', 'shard', 'chest'];
    var marks = PROJ_T.map(function (t, k) { return '<div class="kmark' + (e >= t ? ' on' : '') + '" style="left:' + (t / PROJ_T[4] * 100) + '%"><div class="pi">' + ic(icons[k]) + '</div></div>'; }).join('');
    var rows = W.projects.map(function (p, k) {
      var ok = e >= PROJ_T[k];
      return '<div class="krow' + (ok ? ' ok' : '') + '">' + ic(icons[k]) + '<span class="grow">' + esc(p) + '</span><span class="small-text">' + (ok ? 'Restored ✓' : 'needs ' + (PROJ_T[k] - e) + ' more energy') + '</span></div>';
    }).join('');
    setScreen('kingdom', '',
      '<div class="map-head">' + sqBtn('bBack', 'back', 'Back') + '<h2>' + W.name + '</h2><span class="chip">' + ic('shard') + '<b>' + e + '</b></span></div>' +
      '<div class="kview" id="kview"><div class="klayer before" style="background-image:' + bgurl + '"></div>' +
      '<div class="klayer after" id="kafter" style="background-image:' + bgurl + ';clip-path:inset(0 ' + (100 - from * 100) + '% 0 0)"></div>' +
      '<div class="kedge" id="kedge" style="left:' + from * 100 + '%"></div>' + marks +
      '<span class="klabel l">Before</span><span class="klabel r">After</span></div>' +
      '<div class="small-text center">Win levels to earn crystal energy. Every project you finish makes the kingdom shine.</div>' +
      '<div class="klist">' + rows + '</div><button class="btn gold" id="bOk">Back to the map</button>');
    click($('#bBack'), function () { map(w); }); click($('#bOk'), function () { map(w); });
    setTimeout(function () {
      var a = $('#kafter'), g = $('#kedge'); if (!a) return;
      a.style.clipPath = 'inset(0 ' + (100 - to * 100) + '% 0 0)'; g.style.left = to * 100 + '%';
      if (fromE !== undefined && to > from) A.sfx('reward');
    }, 250);
  }

  /* ---------- level intro (goal, story, one short lesson, starters) ---------- */
  function objInfo(o, L_) {
    var lvl = L_ || L, k;
    switch (o.type) {
      case 'collect': return { img: crystalSrc(o.color, usableSet(lvl.crystalSet)), txt: 'Collect ' + o.n + ' ' + LV.COLOR_NAMES[o.color] };
      case 'blockers': return { img: blkSrc(o.kind || 'stone'), txt: 'Break ' + o.n + ' ' + (o.kind ? E.BLOCKERS[o.kind].name : 'blockers') };
      case 'score': return { img: icon('star'), txt: 'Score ' + o.n };
      case 'boss': return { img: 'assets/bosses/' + lvl.boss.art + '.svg', txt: 'Defeat ' + lvl.boss.name };
      case 'treasure': return { img: icon('chest'), txt: 'Bring down ' + o.n + ' treasure' + (o.n > 1 ? 's' : '') };
      case 'rescue': return { img: blkSrc('cage'), txt: 'Free ' + o.n + ' caged crystals' };
      case 'path': return { img: icon('level_node'), txt: 'Light ' + o.n + ' path tiles' };
      case 'restore': return { img: icon('heart'), txt: 'Heal ' + o.n + ' forest patches' };
      case 'energy': return { img: icon('lightning'), txt: 'Collect ' + o.n + ' crystal energy' };
      case 'portal': return { img: blkSrc('portal'), txt: 'Close ' + o.n + ' shadow portals' };
    }
    return { img: icon('star'), txt: '' };
  }
  function goalHtml(o, L_) { var i = objInfo(o, L_); return '<div class="obj">' + im(i.img) + esc(i.txt) + '</div>'; }
  var TYPE_NAME = { collect: 'Crystal Collection', blockers: 'Block Breaker', score: 'Score Challenge', mixed: 'Mixed Challenge', time: 'Time Challenge', treasure: 'Ancient Treasure', rescue: 'Magic Rescue', path: 'Crystal Path', restore: 'Forest Restoration', energy: 'Energy Collection', portal: 'Portal Challenge', boss: 'Boss Battle' };

  function showIntro(level, isDaily) {
    var w = level.world - 1, W = LV.WORLDS[w], tip = level.tip && !save.noTips && !save.seen['tip_' + level.tip] ? LV.TIPS[level.tip] : null;
    var dlg = LV.DIALOGUE[level.id], boss = level.boss, who = '';
    if (boss) { who = charCard('character_05_shadow_lord', LV.BOSS_TAUNT[w] || '', { noNew: true }).replace('assets/characters/character_05_shadow_lord.svg', 'assets/bosses/' + boss.art + '.svg').replace('<b>Shadow Lord</b> <span class="role">The villain</span>', '<b>' + esc(boss.name) + '</b> <span class="role">Boss</span>'); }
    else if (dlg) who = charCard(dlg[0], dlg[1]);
    var goals = level.objectives.map(function (o) { return goalHtml(o, level); }).join('');
    var dstat = isDaily ? (save.dc.date === today() ? save.dc : { best: 0 }) : null;
    var had = isDaily ? 0 : (save.stars[level.id] || 0);
    var trio = '<div class="trio" aria-label="' + had + ' of 3 stars earned">' + [1, 2, 3].map(function (n) { return U.icon(n <= had ? 'star' : 'starOff'); }).join('') + '</div>';
    var starsLine = '<div class="small-text center">' + U.icon('star') + U.icon('star') + ' ' + level.stars[1] + ' · ' + U.icon('star') + U.icon('star') + U.icon('star') + ' ' + level.stars[2] + ' points' +
      (dstat ? ' · best today ' + (dstat.best || 0) : save.stars[level.id] ? ' · your best ' + (save.best[level.id] || 0) : '') + '</div>';
    var ownsStarter = STARTERS.some(function (b) { return (save.boosters[b[0]] || 0) > 0; });
    var showStarters = level.id >= 7 || isDaily || ownsStarter;
    var cameFromPlay = cur.name === 'play';
    var introSet = usableSet(level.crystalSet); ensureSet(introSet);
    if (!isDaily && LV.LEVELS[level.id]) ensureSet(usableSet(LV.LEVELS[level.id].crystalSet));     // get the next level's gems ready while this window is open
    var guestHtml = level.guest && save.gemStyle !== 'classic' ? '<div class="guestbanner">' + [0, 2, 5].map(function (gi) { return im(crystalSrc(gi, introSet), 'inl2'); }).join('') + ' Guest gems! <span>' + esc(Sets.byId(introSet).name) + '</span></div>' : '';
    var picks = {};
    function starterBtn(b) {
      var n = save.boosters[b[0]] || 0;
      return '<button class="stbtn' + (n ? '' : ' empty') + '" data-k="' + b[0] + '" aria-pressed="false" aria-label="' + b[2] + '">' + im(b[1]) + (b[0] === 's_bomb' ? im(crystalSrc(0, introSet), 'badge') : '') +
        '<span class="tickmark">' + U.icon('check') + '</span><b>' + (n || '+') + '</b><small>' + b[3] + '</small></button>';
    }
    var startersHtml = showStarters ? '<div class="starters"><div class="head">Starter boosters (optional)</div><div class="strow">' + STARTERS.map(starterBtn).join('') + '</div></div>' : '';
    var sub = (isDaily ? 'One puzzle a day, the same for everyone' : TYPE_NAME[level.type] + ' · ' + W.name) + ' · ' + (level.time ? level.time + ' seconds' : level.moves + ' moves');
    var goalTiles = level.objectives.map(function (o) { var i = objInfo(o, level); return '<div class="goal">' + im(i.img) + '<span>' + esc(i.txt) + '</span></div>'; }).join('');
    var c = openModal('<h2>' + (isDaily ? 'Daily Puzzle' : (boss ? 'BOSS · ' : '') + 'Level ' + level.num) + '</h2>' + trio + '<div class="small-text center">' + esc(sub) + '</div>' + guestHtml +
      '<div class="goaltiles">' + goalTiles + '</div>' + starsLine + who +
      (tip ? '<div class="who">' + ic('book') + '<div><b>' + esc(tip.title) + '</b><div class="small-text">' + esc(tip.text) + '</div></div></div>' : '') + startersHtml +
      '<div class="btns"><button class="btn green xl" id="mGo">' + (isDaily ? 'START' : 'PLAY!') + '</button></div>',
      { close: 'mX', onBack: cameFromPlay ? function () { if (isDaily) home(); else map(level.world - 1); } : null });
    Array.prototype.forEach.call(c.querySelectorAll('.stbtn'), function (b) {
      click(b, function () {
        var k = b.dataset.k;
        if (!(save.boosters[k] || 0)) { buyStarter(k, level, isDaily); return; }
        picks[k] = !picks[k]; b.classList.toggle('on', !!picks[k]); b.setAttribute('aria-pressed', picks[k] ? 'true' : 'false');
      });
    });
    click($('#mGo', c), function () {
      if (dlg) markSeen(dlg[0]); if (boss) markSeen('character_05_shadow_lord');
      if (tip) { save.seen['tip_' + level.tip] = 1; }
      var chosen = Object.keys(picks).filter(function (k) { return picks[k] && (save.boosters[k] || 0) > 0; });
      chosen.forEach(function (k) { save.boosters[k]--; track('starter_used', { booster: k, level: String(level.id) }); });
      persist(); closeModal(); startLevel(level, isDaily, chosen.map(function (k) { return STARTER_KIND[k]; }));
    });
    click($('#mX', c), dismissModal);
  }
  /* an empty starter slot: buy one with coins right there, then come back to the same window */
  function buyStarter(k, level, isDaily) {
    var x = boost(k), price = x[4];
    var c = openModal('<h2>' + x[2] + '</h2><div class="center">' + im(x[1], 'big') + '</div><div class="small-text center">' + esc(x[5]) + '</div>' +
      '<div class="btns"><button class="btn gold" id="mBuy" ' + (save.coins < price ? 'disabled' : '') + '>' + U.icon('coin') + 'Buy for ' + price + ' coins</button></div>' +
      (save.coins < price ? '<div class="small-text center">You have ' + save.coins + ' coins. Win levels to earn more.</div>' : ''), { close: 'mX', onBack: function () { showIntro(level, isDaily); } });
    click($('#mBuy', c), function () { if (save.coins < price) return; save.coins -= price; save.boosters[k] = (save.boosters[k] || 0) + 1; persist(); A.sfx('reward'); track('shop_buy', { booster: k, where: 'intro' }); showIntro(level, isDaily); });
    click($('#mX', c), dismissModal);
  }

  /* ---------- the board ---------- */
  var eng, L, cell = 44, rows = 8, cols = 8, tiles = {}, blks = {}, boardEl, wrapEl, layerU, layerT, layerL, layerF, busy = false, sel = null, armed = null, hintT = null, tickT = null, revived = false, attemptStart = 0, isDailyRun = false, coachOn = false, lostSent = false, lastRestore = null;
  var drag = null, ro = null;

  function leaveGame() { clearTimeout(hintT); clearInterval(tickT); tickT = null; eng = null; busy = false; armed = null; try { if (ro) ro.disconnect(); } catch (e) {} ro = null; window.removeEventListener('resize', layout); }

  function el(cls, html) { var d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; return d; }
  function setPos(d, r, c) { var tf = 'translate(' + (c * cell) + 'px,' + (r * cell) + 'px)'; d.style.transform = tf; d.style.setProperty('--tf', tf); d._r = r; d._c = c; }
  var ON_GEM = ['lightning', 'thunder', 'bomb', 'rainbow'];     // these specials are drawn on top of a crystal; the others keep their own picture
  var SP_CLASSES = Object.keys(SPART);
  function look(d, t) {
    var sp = t.sp, onGem = ON_GEM.indexOf(sp) > -1, src;
    if (t.item) src = icon('chest'); else if (sp && !onGem) src = spSrc(sp); else src = crystalSrc(sp === 'rainbow' || !(t.color >= 0) ? 5 : t.color, curSet);
    d.innerHTML = (t.item || (sp && !onGem)) ? '<img alt="" src="' + src + '">' : im(src);
    d.style.setProperty('--rim', rimOf(curSet)); d.classList.toggle('sp', !!sp); d.classList.toggle('item', !!t.item); d.style.setProperty('--glow', sp ? (t.color >= 0 ? GLOW[t.color] : '#ffffff') : 'transparent');
    SP_CLASSES.forEach(function (k) { d.classList.toggle('sp-' + k, sp === k); });
  }
  function mkTile(t, r, c) {
    var d = el('t'); d.dataset.id = t.id; look(d, t); setPos(d, r, c); layerT.appendChild(d); tiles[t.id] = d;
    d.style.setProperty('--tw', (Math.random() * 6).toFixed(2) + 's'); d.style.setProperty('--twd', (3 + Math.random() * 3).toFixed(2) + 's');   // every crystal twinkles at its own moment
    return d;
  }
  function mkBlk(b, r, c) {
    var def = E.BLOCKERS[b.kind], d = el('b ' + def.mode + (def.css ? ' css ' + def.css : ''), (def.css ? '' : '<img alt="" src="' + blkSrc(b.kind) + '">') + (b.hp > 1 ? '<span class="hp">' + b.hp + '</span>' : ''));
    setPos(d, r, c); (def.mode === 'lock' ? layerL : layerU).appendChild(d); blks[r + ',' + c] = d; d._kind = b.kind; return d;
  }
  function updBlk(d, hp) { var h = d.querySelector('.hp'); if (hp > 1) { if (!h) { h = document.createElement('span'); h.className = 'hp'; d.appendChild(h); } h.textContent = hp; } else if (h) h.remove(); }

  function buildBoard(wrap, engine) {
    wrapEl = wrap; rows = engine.rows; cols = engine.cols; tiles = {}; blks = {};
    wrap.innerHTML = '';
    boardEl = el(''); boardEl.id = 'board';
    var bgl = el('bgl'); boardEl.appendChild(bgl);
    layerU = el('layer'); layerT = el('layer'); layerL = el('layer'); layerF = el('layer'); layerT.style.pointerEvents = 'none';
    [layerU, layerT, layerL, layerF].forEach(function (l) { boardEl.appendChild(l); });
    wrap.appendChild(boardEl);
    boardEl._bgl = bgl; layout(true);
    window.addEventListener('resize', layout);
    try { ro = new ResizeObserver(function () { layout(); }); ro.observe(wrap); } catch (e) {}
    boardEl.addEventListener('pointerdown', onDown); boardEl.addEventListener('pointermove', onMove); boardEl.addEventListener('pointerup', onUp); boardEl.addEventListener('pointercancel', function () { drag = null; });
  }
  var lastCell = -1;
  function layout(force) {
    if (!wrapEl || !eng) return;
    var w = wrapEl.clientWidth, h = wrapEl.clientHeight; if (!w || !h) return;
    var c = Math.max(14, Math.floor(Math.min((w - 26) / cols, (h - 30) / rows)));
    if (c === lastCell && force !== true) return; lastCell = c; cell = c;
    app.style.setProperty('--cell', c + 'px'); boardEl.style.width = c * cols + 'px'; boardEl.style.height = c * rows + 'px';
    var bgl = boardEl._bgl; bgl.innerHTML = '';
    for (var r = 0; r < rows; r++) for (var cc = 0; cc < cols; cc++) if (!eng.hole[r][cc]) { var b = el('cellbg' + ((r + cc) % 2 ? ' alt' : '')); b.style.transform = 'translate(' + cc * c + 'px,' + r * c + 'px)'; bgl.appendChild(b); }
    Object.keys(tiles).forEach(function (id) { var d = tiles[id]; d.style.transition = 'none'; setPos(d, d._r, d._c); d.offsetWidth; d.style.transition = ''; });
    Object.keys(blks).forEach(function (k) { var d = blks[k]; setPos(d, d._r, d._c); });
  }
  /* make the screen match the engine exactly (used after every move, so a missed animation can never leave a wrong board) */
  function sync() {
    if (!eng) return;
    var seen = {}, r, c;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      var t = eng.grid[r][c];
      if (t) { seen[t.id] = 1; var d = tiles[t.id]; if (!d) d = mkTile(t, r, c); else { d.classList.remove('pop', 'drop', 'land', 'shake', 'sel', 'hint'); d.style.transitionDelay = ''; look(d, t); if (d._r !== r || d._c !== c) setPos(d, r, c); } }
    }
    Object.keys(tiles).forEach(function (id) { if (!seen[id]) { tiles[id].remove(); delete tiles[id]; } });
    var bseen = {};
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      var b = eng.blk[r][c], k = r + ',' + c;
      if (b) { bseen[k] = 1; var bd = blks[k]; if (bd && bd._kind !== b.kind) { bd.remove(); delete blks[k]; bd = null; } if (!bd) bd = mkBlk(b, r, c); else { bd.classList.remove('hit', 'gone'); updBlk(bd, b.hp); } }
    }
    Object.keys(blks).forEach(function (k) { if (!bseen[k]) { blks[k].remove(); delete blks[k]; } });
  }
  function centre(r, c) { return { x: c * cell + cell / 2, y: r * cell + cell / 2 }; }

  /* ---------- Resume (Stratos.resume): the level in progress, saved after every move, offered on the home screen ---------- */
  function SR() { try { var X = window.Stratos || parent.Stratos; return X && X.resume ? X.resume : null; } catch (e) { return null; } }
  function resumeClear() { var R = SR(); if (R) R.clear(); }
  var RS_FIELDS = ['spell', 'moves', 'moveCount', 'score', 'energy', 'itemsOut', 'shield', 'collected', 'broken', 'bossHp', 'timeLeft', 'nextId', 'stats'];
  function resumeSave() {
    var R = SR(); if (!R || !eng || !L || eng.state !== 'ready' || !eng.moveCount) return;
    var st = { L: L, daily: !!isDailyRun, grid: eng.grid, hole: eng.hole, blk: eng.blk };
    RS_FIELDS.forEach(function (k) { st[k] = eng[k]; });
    R.save(st, { ver: 1, label: (isDailyRun ? 'Daily puzzle' : 'Level ' + (L.num || L.id)) + ', ' + eng.moveCount + (eng.moveCount === 1 ? ' move' : ' moves') + ' played, score ' + eng.score });
  }
  function resumeOk(sv) {
    return !!(sv && sv.L && typeof sv.L.rows === 'number' && typeof sv.L.cols === 'number' && Array.isArray(sv.L.objectives) && typeof sv.L.world === 'number' && Array.isArray(sv.grid) && sv.grid.length === sv.L.rows &&
      sv.grid.every(function (r) { return Array.isArray(r) && r.length === sv.L.cols; }) && Array.isArray(sv.hole) && Array.isArray(sv.blk) && typeof sv.moves === 'number' && typeof sv.score === 'number');
  }
  function resumeApply(e, sv) {
    e.grid = sv.grid; e.hole = sv.hole; e.blk = sv.blk;
    RS_FIELDS.forEach(function (k) { if (sv[k] !== undefined) e[k] = sv[k]; });
    e.state = 'ready';
  }
  function resumeLevel(sv) {
    if (!resumeOk(sv)) return false;
    startLevel(sv.L, !!sv.daily, null, sv);
    return true;
  }
  var resumeAsked = false;
  function resumeOffer(tries) {
    tries = tries || 0; var R = SR();
    if (!R) { if (tries < 40) setTimeout(function () { resumeOffer(tries + 1); }, 100); return; }   // the site script loads a moment after the game: wait up to 4 s
    if (!R.has({ ver: 1 }) || eng) return;   // nothing saved, or a level is already open
    R.offer(function (sv) { if (!resumeLevel(sv)) resumeClear(); }, function () { }, { ver: 1 });
  }

  /* ---------- starting a level ---------- */
  /* the set is fixed for the whole level; if it is not loaded yet, wait a moment (never more than 2.5 s) */
  function startLevel(level, daily, starters, restore) {
    var want = usableSet(level.crystalSet), started = false;
    function go() { if (started) return; started = true; startLevelNow(level, daily, starters, restore); }
    if (setReady(want)) return go();
    ensureSet(want).then(go); setTimeout(go, 2500);
  }
  function unlockWorldSet(level) {
    if (level.daily) return;
    var st = Sets.SETS[level.world - 1]; if (!st || save.sets[st.id]) return;
    save.sets[st.id] = 1; persist();
    if (st.id !== Sets.CLASSIC) setTimeout(function () { toast('New gem set: ' + st.name + '!'); }, 900);
  }
  function startLevelNow(level, daily, starters, restore) {
    L = JSON.parse(JSON.stringify(level)); isDailyRun = !!daily; revived = false; lostSent = false; armed = null; sel = null; busy = false; attemptStart = Date.now();
    clearInterval(tickT); tickT = null;
    var W = LV.WORLDS[L.world - 1];
    curSet = usableSet(L.crystalSet); unlockWorldSet(L);
    eng = new E(L, daily ? L.seed : (Math.floor(Math.random() * 1e9) + 1));
    if (restore) resumeApply(eng, restore); else if (starters && starters.length) eng.applyStarters(starters);
    setBg(W.bg, worldFrac(L.world - 1));
    A.music(L.boss ? 'music_07_boss_battle' : W.music);
    track('level_start', { level: String(L.id), world: L.world, type: L.type, boss: !!L.boss, daily: !!daily, starters: (starters || []).length });
    var hasSpell = isDailyRun || L.id > 2;
    setScreen('play', 'play',
      '<div class="hud"><div class="stat movesorb" id="stMoves"><small>MOVES</small><b>0</b></div>' +
      '<div class="hudmid"><div class="objs" id="objs"></div>' +
      '<div class="starbar" id="starbar" aria-label="Star goals"><div class="track"><div class="fill" id="sbFill"></div></div><span class="m" id="sb2"></span><span class="m" id="sb3"></span></div></div>' +
      '<div class="hudr">' + sqBtn('bPause', 'pause', 'Pause', 'blue small') + '<div class="score"><small>SCORE</small><b id="stScore">0</b></div></div></div>' +
      '<div class="lvrow"><span class="lv">' + (isDailyRun ? 'Daily Puzzle · Score big!' : W.name + ' · ' + (L.boss ? 'BOSS' : 'Level ' + L.num)) + '</span>' + sqBtn('bSnd', allMuted() ? 'soundOff' : 'sound', 'Sound on or off', 'tiny') + '</div>' +
      (L.boss ? '<div class="bossbar"><img alt="" src="assets/bosses/' + L.boss.art + '.svg"><div class="bar red"><i id="bossFill" style="width:100%"></i></div></div>' : '') +
      '<div class="grow" id="boardWrap"></div><div class="arm-note" id="armNote"></div>' +
      (hasSpell ? '<div class="spell" id="spell"><img alt="Eldrin" src="assets/characters/character_01_eldrin.svg"><div class="grow"><div class="sphead"><span>Eldrin’s Spell</span><em id="spPct"></em></div><div class="spbar"><i id="spFill"></i></div></div>' +
        '<button id="bSpell" class="spbtn" disabled aria-label="Cast Eldrin’s Spell">' + im('assets/special/special_06_magic_star.svg') + '</button></div>' : '') +
      '<div class="boosters" id="boosters"></div>');
    buildBoard($('#boardWrap'), eng);
    if (L.boss) { boardEl.classList.add('bossglow'); boardEl.style.setProperty('--bossglow', Sets.BOSS_GLOW[L.world - 1]); }
    coachOn = !save.noTips && !save.seen.firstMove && L.id === 1;
    sync(); setHud(eng.hud()); drawBoosters();
    click($('#bPause'), pauseMenu);
    click($('#bSnd'), function () { toggleMuteAll(); $('#bSnd').innerHTML = U.icon(allMuted() ? 'soundOff' : 'sound'); });
    click($('#bSpell'), onSpell);
    armHint();
    if (L.time) tickT = setInterval(onTick, 1000);
  }
  /* the clock of a Time Challenge only runs while the player can actually move */
  function onTick() {
    if (!eng || !eng.timed || eng.state !== 'ready' || busy || !modalEl.hidden || cur.name !== 'play' || document.hidden) return;
    var st = eng.tick(1); setHud(eng.hud());
    if (st && st.length) { busy = true; clearHintMark(); run(st).then(afterRun); }
  }

  /* ---------- HUD ---------- */
  function setHud(h) {
    if (!eng) return;
    var m = $('#stMoves');
    if (m) {
      m.querySelector('small').textContent = h.timed ? 'TIME' : 'MOVES';
      m.querySelector('b').textContent = h.timed ? fmtTime(h.time) : h.moves;
      m.classList.toggle('low', h.timed ? h.time <= 10 : h.moves <= 5);
    }
    var s = $('#stScore'); if (s) s.textContent = I18N.num(h.score);
    var o = $('#objs'); if (o) o.innerHTML = h.obj.map(function (g, i) {
      var info = objInfo(L.objectives[i]);
      var left = Math.max(0, g.need - g.cur), txt = g.done ? '<span class="ok">' + U.icon('check') + '</span>' : '<span class="n">' + (g.type === 'boss' ? h.bossHp : left) + '</span>';
      return '<div class="obj' + (g.done ? ' done' : '') + '" aria-label="' + esc(info.txt) + ': ' + (g.done ? 'done' : left + ' left') + '">' + im(info.img) + txt + '</div>';
    }).join('');
    var sf = $('#sbFill'); if (sf && L.stars) {
      var top = L.stars[2] || 1; sf.style.width = Math.min(100, Math.round(h.score / top * 100)) + '%';
      var m2 = $('#sb2'), m3 = $('#sb3');
      m2.style.left = Math.round(L.stars[1] / top * 100) + '%'; m3.style.left = '100%';
      m2.classList.toggle('on', h.score >= L.stars[1]); m3.classList.toggle('on', h.score >= L.stars[2]);
    }
    setSpell(h.spell || 0);
    var bf = $('#bossFill'); if (bf && L.boss) bf.style.width = Math.max(0, Math.round(h.bossHp / L.boss.hp * 100)) + '%';
  }
  /* ---------- Eldrin's Spell ---------- */
  function setSpell(v) {
    var box = $('#spell'); if (!box) return;
    var full = v >= E.SPELL_FULL, pct = Math.round(v / E.SPELL_FULL * 100);
    $('#spFill').style.width = pct + '%'; $('#spPct').textContent = full ? 'Ready! Tap the star' : pct + '% · charge with combos';
    box.classList.toggle('full', full); $('#bSpell').disabled = !full;
    if (full && !save.seen.spellTip) { save.seen.spellTip = 1; persist(); toast('Eldrin’s Spell is ready! Tap the star: 3 crystals become special.'); }
  }
  function onSpell() {
    A.unlock(); if (!eng || busy || eng.state !== 'ready') return;
    select(null); armed = null; drawBoosters();
    var res = eng.castSpell(); if (!res.ok) return;
    busy = true; clearHintMark(); track('spell_cast', { level: String(L.id) });
    run(res.steps).then(afterRun);
  }
  var TAP_BOOST = { hammer: 'Tap a crystal or block to smash it', strike: 'Tap a crystal: its whole row goes', wand: 'Tap a crystal to turn it into a special crystal', rainbow: 'Tap a crystal: every crystal of that colour goes' };
  function drawBoosters() {
    var b = $('#boosters'); if (!b) return;
    if (L && !isDailyRun && L.id <= 2) { b.innerHTML = ''; b.style.display = 'none'; var nt = $('#armNote'); if (nt) nt.textContent = coachOn ? 'Swap the two glowing crystals!' : ''; return; }
    b.style.display = '';
    b.innerHTML = GAME_BOOSTS.map(function (x) {
      var n = save.boosters[x[0]] || 0, label = x[0] === 'moves' && L && L.time ? '+15s' : x[3];
      return '<button class="boost' + (n ? '' : ' zero') + (armed === x[0] ? ' armed' : '') + '" data-k="' + x[0] + '" aria-label="' + x[2] + '">' + im(x[1]) + '<span class="n">' + (n || '+') + '</span><small>' + label + '</small></button>';
    }).join('');
    Array.prototype.forEach.call(b.querySelectorAll('.boost'), function (btn) { click(btn, function () { onBooster(btn.dataset.k); }); });
    var note = $('#armNote'); if (note) note.textContent = armed ? TAP_BOOST[armed] : coachOn ? 'Swap the two glowing crystals!' : '';
  }

  /* ---------- touching the board ---------- */
  function cellAt(e) {
    var rect = boardEl.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top;
    var c = Math.floor(x / cell), r = Math.floor(y / cell);
    return (r >= 0 && c >= 0 && r < rows && c < cols) ? [r, c] : null;
  }
  function onDown(e) {
    A.unlock(); if (!eng || busy || eng.state !== 'ready') return;
    var p = cellAt(e); if (!p) return; clearHintMark();
    if (armed) { useBoosterAt(p); return; }
    if (!eng.tile(p[0], p[1])) return;
    drag = { x: e.clientX, y: e.clientY, p: p, moved: false, wasSel: sel && sel[0] === p[0] && sel[1] === p[1] };
    if (sel && !drag.wasSel && Math.abs(sel[0] - p[0]) + Math.abs(sel[1] - p[1]) === 1) { var a = sel; drag = null; select(null); trySwap(a, p); return; }
    select(p); A.sfx('select');
  }
  function onMove(e) {
    if (!drag || busy) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y, th = cell * 0.4;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < th) return;
    var p = drag.p, q = Math.abs(dx) > Math.abs(dy) ? [p[0], p[1] + (dx > 0 ? 1 : -1)] : [p[0] + (dy > 0 ? 1 : -1), p[1]];
    drag = null; select(null);
    if (q[0] >= 0 && q[1] >= 0 && q[0] < rows && q[1] < cols) trySwap(p, q);
  }
  function onUp() { if (!drag) return; if (drag.wasSel) select(null); drag = null; }
  function select(p) {
    if (sel) { var o = eng.tile(sel[0], sel[1]); if (o && tiles[o.id]) tiles[o.id].classList.remove('sel'); }
    sel = p; if (p) { var t = eng.tile(p[0], p[1]); if (t && tiles[t.id]) tiles[t.id].classList.add('sel'); }
  }
  function clearHintMark() { clearTimeout(hintT); Array.prototype.forEach.call(document.querySelectorAll('.t.hint'), function (d) { d.classList.remove('hint'); }); }
  function armHint() {
    clearTimeout(hintT);
    hintT = setTimeout(function () {
      if (!eng || busy || eng.state !== 'ready' || !modalEl.hidden) { armHint(); return; }
      var h = eng.findHint(); if (!h) return;
      h.forEach(function (p) { var t = eng.tile(p[0], p[1]); if (t && tiles[t.id]) tiles[t.id].classList.add('hint'); });
    }, coachOn ? 1800 : 5000);
  }

  async function trySwap(a, b) {
    var res = eng.trySwap(a, b);
    if (!res.steps.length) return;
    busy = true; clearHintMark();
    if (res.ok && coachOn) { coachOn = false; save.seen.firstMove = 1; persist(); drawBoosters(); }
    await run(res.steps);
    afterRun();
  }
  function afterRun() {
    if (!eng) return;
    sync(); setHud(eng.hud());
    busy = eng.state !== 'ready';
    if (eng.state === 'ready') { armHint(); resumeSave(); } else if (eng.state === 'win' || eng.state === 'lose') resumeClear();   // finished: nothing to continue, even if the page closes before the result screen
  }

  /* ---------- boosters in a level ---------- */
  function onBooster(k) {
    A.unlock(); if (!eng || busy || eng.state !== 'ready') return;
    var n = save.boosters[k] || 0;
    if (n <= 0) { getBooster(k); return; }
    if (TAP_BOOST[k]) { armed = armed === k ? null : k; drawBoosters(); return; }
    var res = eng.useBooster(k); if (!res.ok) { toast('Not now.'); return; }
    spendBooster(k); A.sfx('booster'); runBooster(res);
  }
  function useBoosterAt(p) {
    var k = armed; armed = null;
    var res = eng.useBooster(k, p);
    if (!res.ok) { toast(k === 'rainbow' || k === 'wand' ? 'Tap a normal crystal.' : 'Tap a crystal or block.'); drawBoosters(); return; }
    spendBooster(k); runBooster(res);
  }
  function spendBooster(k) { save.boosters[k]--; persist(); drawBoosters(); track('booster_used', { booster: k, level: String(L.id) }); }
  async function runBooster(res) { busy = true; clearHintMark(); await run(res.steps); afterRun(); }
  function getBooster(k) {
    var x = boost(k), price = x[4];
    var c = openModal('<h2>' + x[2] + '</h2><div class="center">' + im(x[1], 'big') + '</div><div class="small-text center">' + esc(x[5]) + '</div><div class="small-text center">You have none left. Get one:</div>' +
      '<div class="btns"><button class="btn gold" id="mWatch">' + ic('play') + (stratosOn('boost') ? 'Get with Stratos Coins' : 'Free: watch a short video') + '</button><button class="btn blue" id="mBuy" ' + (save.coins < price ? 'disabled' : '') + '>' + ic('coin') + 'Buy for ' + price + ' coins</button><button class="btn ghost small" id="mX">Not now</button></div>');
    click($('#mWatch', c), function () { offerReward(function () { save.boosters[k] = (save.boosters[k] || 0) + 1; persist(); closeModal(); drawBoosters(); toast('Got 1 ' + x[2] + '!'); A.sfx('reward'); }, 'booster_' + k); });
    click($('#mBuy', c), function () { if (save.coins >= price) { save.coins -= price; save.boosters[k] = (save.boosters[k] || 0) + 1; persist(); closeModal(); drawBoosters(); A.sfx('reward'); track('shop_buy', { booster: k, where: 'level' }); } });
    click($('#mX', c), closeModal);
  }

  /* ---------- the booster shop ---------- */
  function shop(tab) {
    tab = tab || 'game';
    var items = BOOST.filter(function (b) { return b[6] === tab; });
    var rows_ = items.map(function (b) {
      return '<div class="srow">' + im(b[1]) + '<div class="grow"><b>' + esc(b[2]) + '</b><div class="small-text">' + esc(b[5]) + '</div></div><span class="own">×' + (save.boosters[b[0]] || 0) + '</span>' +
        '<button class="btn small gold buy" data-k="' + b[0] + '" ' + (save.coins < b[4] ? 'disabled' : '') + '>' + ic('coin') + b[4] + '</button></div>';
    }).join('');
    var c = openModal('<h2>Booster Shop</h2><div class="row" style="justify-content:space-between"><span class="chip">' + ic('coin') + '<b>' + save.coins + '</b></span>' +
      '<div class="row"><button class="btn small ' + (tab === 'game' ? 'blue' : 'ghost') + '" id="tabG">In a level</button><button class="btn small ' + (tab === 'start' ? 'blue' : 'ghost') + '" id="tabS">Starters</button></div></div>' +
      '<div class="small-text center">' + (tab === 'game' ? 'Use these while you play.' : 'Pick these before a level starts.') + '</div><div class="slist">' + rows_ + '</div>' +
      '<div class="btns"><button class="btn gold small" id="mGift">' + ic('gift') + 'Free: 100 coins (watch a video)</button><button class="btn ghost small" id="mX">Close</button></div>');
    click($('#tabG', c), function () { shop('game'); }); click($('#tabS', c), function () { shop('start'); });
    Array.prototype.forEach.call(c.querySelectorAll('.buy'), function (b) {
      click(b, function () {
        var k = b.dataset.k, x = boost(k); if (save.coins < x[4]) return;
        save.coins -= x[4]; save.boosters[k] = (save.boosters[k] || 0) + 1; persist(); A.sfx('reward'); track('shop_buy', { booster: k, where: 'shop' });
        shop(tab); var ch = $('#coins'); if (ch) ch.textContent = save.coins;
      });
    });
    click($('#mGift', c), function () { offerReward(function () { save.coins += 100; persist(); A.sfx('reward'); shop(tab); var ch = $('#coins'); if (ch) ch.textContent = save.coins; }, 'shop_coins'); });
    click($('#mX', c), function () { closeModal(); if (cur.name === 'home') home(); else if (cur.name === 'map') map(cur.world); });
  }

  /* ---------- playing the steps the engine gives us ---------- */
  async function run(steps) {
    var mine = eng;
    for (var i = 0; i < steps.length; i++) {
      if (eng !== mine) return;                       // the player left or restarted: nothing from the old board may play on the new one
      var s = steps[i];
      if (s.k === 'bad') {
        A.sfx('select'); var ta = eng.tile(s.a[0], s.a[1]), tb = eng.tile(s.b[0], s.b[1]);
        if (ta && tb && tiles[ta.id] && tiles[tb.id]) { setPos(tiles[ta.id], s.b[0], s.b[1]); setPos(tiles[tb.id], s.a[0], s.a[1]); await sleep(150); setPos(tiles[ta.id], s.a[0], s.a[1]); setPos(tiles[tb.id], s.b[0], s.b[1]); tiles[ta.id].classList.add('shake'); await sleep(260); tiles[ta.id].classList.remove('shake'); }
      } else if (s.k === 'swap') {
        if (tiles[s.ta] && tiles[s.tb]) { setPos(tiles[s.ta], s.b[0], s.b[1]); setPos(tiles[s.tb], s.a[0], s.a[1]); }
        A.sfx('move'); await sleep(170);
      } else if (s.k === 'clear') await doClear(s);
      else if (s.k === 'fall') await doFall(s);
      else if (s.k === 'boss') await doBoss(s);
      else if (s.k === 'item') {
        var di = tiles[s.id]; if (di) { di.classList.add('pop'); setTimeout(function () { di.remove(); }, 270 * T); delete tiles[s.id]; }
        A.sfx('reward'); setHud(s.hud); toast('Treasure found!'); await sleep(320);
      } else if (s.k === 'wand') {
        var dw = tiles[s.id]; if (dw) { look(dw, { sp: s.sp, color: s.color }); dw.classList.add('born'); setTimeout(function () { dw.classList.remove('born'); }, 450); }
        A.sfx('booster'); toast('Magic Wand! ' + SPNAME[s.sp]); await sleep(380);
      } else if (s.k === 'spell') {
        A.sfx('rainbow'); setSpell(0); toast('Eldrin’s Spell!'); haptic();
        s.list.forEach(function (x) { var dd = tiles[x.id]; if (!dd) return; look(dd, x); dd.classList.add('born'); setTimeout(function () { dd.classList.remove('born'); }, 450); var q = centre(x.r, x.c), z = fxEl('zap', q.x - cell * 0.75, q.y - cell * 0.75, cell * 1.5, cell * 1.5); z.style.setProperty('--zc', '#8A6BFF'); });
        await sleep(600);
      } else if (s.k === 'shield') { toast('Your Magic Shield blocked the attack!'); A.sfx('booster'); await sleep(450); }
      else if (s.k === 'shuffle') {
        toast('No moves left, shuffling!'); A.sfx('booster');
        s.moves.forEach(function (m) { if (tiles[m.id]) setPos(tiles[m.id], m.r, m.c); }); await sleep(450);
      } else if (s.k === 'hud' || s.k === 'ready') setHud(s.hud);
      else if (s.k === 'end') await doEnd(s);
    }
  }
  function fxEl(cls, x, y, w, h, html) {
    var d = el('fx ' + cls, html || ''); d.style.left = x + 'px'; d.style.top = y + 'px'; if (w) d.style.width = w + 'px'; if (h) d.style.height = h + 'px';
    layerF.appendChild(d); setTimeout(function () { d.remove(); }, 1000 * T + 100); return d;
  }
  /* The Rainbow: rainbow rings burst out of the crystal and a glowing light flies to every crystal it clears, each ending in a sparkle. */
  function rainbowBurst(f, cells) {
    var p = centre(f.r, f.c);
    if (document.body.classList.contains('lowfx') || T < 1) return;
    boardEl.classList.remove('rbglow'); void boardEl.offsetWidth; boardEl.classList.add('rbglow'); setTimeout(function () { boardEl.classList.remove('rbglow'); }, 900);
    fxEl('rbcore', p.x, p.y, cell * 1.6, cell * 1.6);
    [0, 90, 180].forEach(function (delay, i) { var r = fxEl('rbring', p.x, p.y, cell * (5 + i * 3), cell * (5 + i * 3)); r.style.animationDelay = delay + 'ms'; });
    Cel.rainbowTargets(cells || [], 28).forEach(function (c, i) {
      var q = centre(c.r, c.c), col = c.color >= 0 ? GLOW[c.color] : '#fff';
      var o = fxEl('orb', p.x - cell * 0.18, p.y - cell * 0.18, cell * 0.36, cell * 0.36); o.style.background = 'radial-gradient(circle,#fff 0%,' + col + ' 55%,rgba(255,255,255,0) 72%)'; o.style.boxShadow = '0 0 10px 3px ' + col;
      setTimeout(function () { o.style.transform = 'translate(' + (q.x - p.x) + 'px,' + (q.y - p.y) + 'px) scale(.8)'; }, 30 + i * 12);
      setTimeout(function () { var z = fxEl('zap', q.x - cell * 0.5, q.y - cell * 0.5, cell, cell); z.style.setProperty('--zc', col); }, 340 + i * 12);
    });
  }
  function showFx(f, cells) {
    var p = centre(f.r, f.c), W = cols * cell, H = rows * cell;
    switch (f.type) {
      case 'lightning': fxEl('beamh', 0, f.r * cell + cell * 0.1, W); A.sfx('lightning'); break;
      case 'thunder': fxEl('beamv', f.c * cell + cell * 0.1, 0, 0, H); A.sfx('lightning'); break;
      case 'bomb': fxEl('ring', p.x, p.y, cell * 3, cell * 3); A.sfx('explosion'); break;
      case 'nova': fxEl('ring', p.x, p.y, cell * 5, cell * 5); fxEl('flash', 0, 0); A.sfx('explosion'); break;
      case 'star': fxEl('beamh', 0, f.r * cell + cell * 0.1, W); fxEl('beamv', f.c * cell + cell * 0.1, 0, 0, H); fxEl('ring', p.x, p.y, cell * 4, cell * 4); A.sfx('lightning'); break;
      case 'rainbow': rainbowBurst(f, cells); A.sfx('rainbow'); break;
      case 'fish': (f.targets || []).forEach(function (t, i) { var q = centre(t[0], t[1]), d = fxEl('fish', p.x - cell / 2, p.y - cell / 2, 0, 0, '<img alt="" src="' + spSrc('fish') + '">'); setTimeout(function () { d.style.transform = 'translate(' + (q.x - p.x) + 'px,' + (q.y - p.y) + 'px) scale(.7)'; }, 20 + i * 60); }); A.sfx('booster'); break;
      case 'super': fxEl('flash', 0, 0); fxEl('ring', p.x, p.y, cell * 8, cell * 8); A.sfx('explosion'); break;
      case 'combo': fxEl('flash', 0, 0); fxEl('ring', p.x, p.y, cell * 6, cell * 6); A.sfx('explosion'); if (f.a === 'rainbow' || f.b === 'rainbow') rainbowBurst(f, cells); break;
      case 'hammer': fxEl('hammer', p.x - cell / 2, p.y - cell / 2 - 4, 0, 0, '<img alt="" src="' + icon('hammer') + '">'); A.sfx('booster'); break;
    }
  }
  /* A word that grows with the size of the blast: Good! Nice! Brilliant! ... Crystal-tastic! About half a second, one at a time, with a soft chime. */
  function showPraise(tier) {
    var word = Cel.wordFor(tier); if (!word || !layerF) return;
    Array.prototype.forEach.call(layerF.querySelectorAll('.praise'), function (x) { x.remove(); });
    var d = el('fx praise t' + tier, '<span>' + word + '</span>');
    d.style.left = (cols * cell / 2) + 'px'; d.style.top = (rows * cell * 0.42) + 'px';
    if (tier >= 2 && T === 1 && !document.body.classList.contains('lowfx')) {
      var n = tier * 2 + 4;
      for (var i = 0; i < n; i++) { var sp = document.createElement('i'); sp.style.setProperty('--a', Math.round(360 / n * i + (i % 2 ? 14 : 0)) + 'deg'); sp.style.setProperty('--d', Math.round(cell * (1.2 + tier * 0.4)) + 'px'); d.appendChild(sp); }
    }
    layerF.appendChild(d); A.chime(tier);
    setTimeout(function () { d.remove(); }, 520 * T + 20);
  }
  /* The moment a level is won: the stars light up one by one with a rising chime each, and confetti bursts from the banner.
     (With "Calmer effects" or reduced motion there is no confetti, only the stars and the chimes.) */
  function celebrate(stars) {
    for (var i = 0; i < stars; i++) (function (k) { setTimeout(function () { A.starChime(k, stars); }, (380 + 380 * k) * T); })(i);
    if (document.body.classList.contains('lowfx') || T < 1) return;
    var box = document.createElement('div'); box.className = 'confetti';
    Cel.confetti(44, Date.now() & 0xffff).forEach(function (p) {
      var e = document.createElement('i');
      e.style.cssText = 'background:' + p.color + ';width:' + p.size + 'px;height:' + (p.round ? p.size : Math.round(p.size * 1.6)) + 'px;border-radius:' + (p.round ? '50%' : '2px') + ';animation-delay:' + p.delay + 'ms;--dx:' + p.dx + 'px;--up:' + p.up + 'px;--dx2:' + p.dx2 + 'px;--rot:' + p.rot + 'deg';
      box.appendChild(e);
    });
    modalEl.appendChild(box); setTimeout(function () { box.remove(); }, 2400);
  }
  function calm() { return T < 1 || document.body.classList.contains('lowfx'); }
  function haptic() { try { if (!calm() && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(15); } catch (e) {} }
  function shake() { if (calm()) return; boardEl.classList.remove('shake4'); void boardEl.offsetWidth; boardEl.classList.add('shake4'); }
  /* six little shards in the colour of the crystal that broke; never more than 120 on screen */
  var shardsAlive = 0;
  function shards(c) {
    if (calm() || shardsAlive + 6 > 120) return;
    var p = centre(c.r, c.c), col = c.color >= 0 ? GLOW[c.color] : '#ffffff';
    for (var i = 0; i < 6; i++) {
      var d = fxEl('shard', p.x, p.y); shardsAlive++;
      d.style.background = col; d.style.setProperty('--a', (60 * i + Math.round(Math.random() * 40)) + 'deg'); d.style.setProperty('--d', Math.round(cell * (0.55 + Math.random() * 0.45)) + 'px');
    }
    setTimeout(function () { shardsAlive -= 6; }, 480);
  }
  async function doClear(s) {
    var n = s.cells.length, big = false;
    s.fx.forEach(function (f) { showFx(f, s.cells); if (f.type === 'nova' || f.type === 'combo' || f.type === 'super') big = true; });
    if (!s.fx.length) A.sfx(n >= 5 ? 'match5' : n === 4 ? 'match4' : 'match3');
    if (big || n >= 5 || s.fx.length) { shake(); haptic(); }
    var sx = 0, sy = 0;
    s.cells.forEach(function (c) { var d = tiles[c.id]; sx += c.c; sy += c.r; shards(c); if (d) { d.classList.add('pop'); setTimeout(function () { d.remove(); }, 270 * T); delete tiles[c.id]; } });
    s.blk.forEach(function (b) {
      var d = blks[b.r + ',' + b.c]; if (!d) return;
      if (b.gone) { d.classList.add('gone'); delete blks[b.r + ',' + b.c]; setTimeout(function () { d.remove(); }, 320 * T); A.sfx(E.BLOCKERS[b.kind].css ? 'select' : 'explosion'); }
      else { updBlk(d, b.hp); d.classList.remove('hit'); void d.offsetWidth; d.classList.add('hit'); }
    });
    if (n) { var p = centre(sy / n, sx / n); fxEl('pts', p.x, p.y, 0, 0, '+' + s.pts); }
    var tier = Cel.tierFor({ cleared: n, cascade: s.cascade, kinds: s.fx.map(function (f) { return f.type; }), combo: s.fx.some(function (f) { return f.type === 'combo' || f.type === 'super'; }) });
    if (tier) showPraise(tier);
    s.makes.forEach(function (m) {
      var d = tiles[m.id]; if (d) { look(d, { sp: m.sp, color: m.color }); d.classList.add('born'); setTimeout(function () { d.classList.remove('born'); }, 450); }
      if (!save.seen.spMade) { save.seen.spMade = 1; persist(); setTimeout(function () { toast(SPNAME[m.sp] + ' made! Swap it to set it off.'); }, 500 * T); }
    });
    setHud(s.hud);
    await sleep(s.fx.length ? 420 : 280);
  }
  async function doFall(s) {
    var colsMoving = [], order = {};
    s.moves.concat(s.spawn).forEach(function (m) { if (colsMoving.indexOf(m.c) < 0) colsMoving.push(m.c); });
    colsMoving.sort(function (a, b) { return a - b; }).forEach(function (c, i) { order[c] = Math.min(i, 5) * 40 * T; });      // each column starts a moment after the one before
    var moved = [];
    s.moves.forEach(function (m) { var d = tiles[m.id]; if (d) { d.classList.add('drop'); d.style.transitionDelay = order[m.c] + 'ms'; setPos(d, m.r, m.c); moved.push(d); } });
    s.spawn.forEach(function (n) { var t = { id: n.id, color: n.color, sp: null }, d = mkTile(t, n.fromR, n.c); d.classList.add('drop'); d.style.transitionDelay = order[n.c] + 'ms'; moved.push(d); });
    void boardEl.offsetWidth;
    s.spawn.forEach(function (n) { var d = tiles[n.id]; if (d) setPos(d, n.r, n.c); });
    await sleep(320 + Math.min(Math.max(colsMoving.length - 1, 0), 5) * 40);
    moved.forEach(function (d) { d.classList.remove('drop'); d.style.transitionDelay = ''; d.classList.add('land'); });
    setTimeout(function () { moved.forEach(function (d) { d.classList.remove('land'); }); }, 180);
  }
  async function doBoss(s) {
    A.sfx('bossAttack'); boardEl.classList.remove('bossshake'); void boardEl.offsetWidth; boardEl.classList.add('bossshake');
    toast(L.boss.name + ' freezes some crystals! Clear them to break the frost.');
    s.cells.forEach(function (p) { var b = eng.blk[p[0]][p[1]]; if (b && !blks[p[0] + ',' + p[1]]) { var d = mkBlk(b, p[0], p[1]); d.classList.add('hit'); } });
    await sleep(500);
  }
  async function doEnd(s) {
    setHud(s.hud);
    if (s.result === 'win') { A.sfx(L.boss ? 'bossDefeat' : 'win'); await sleep(500); showWin(s); }
    else { A.sfx('fail'); await sleep(600); showLose(); }
  }

  /* ---------- win, lose, pause ---------- */
  function addBooster(k, n) { save.boosters[k] = (save.boosters[k] || 0) + n; }
  var TEACH_GIFTS = { 2: 'hammer', 4: 'shuffle', 6: 'strike', 8: 'wand', 10: 'moves', 12: 'rainbow', 14: 's_bomb', 16: 's_shield' };   // the first boosters are earned, one at a time
  var PRIZES = ['hammer', 'strike', 'wand', 'shuffle', 'rainbow', 's_bomb', 's_lightning', 's_rainbow', 's_shield'];
  function stars3(stars) {
    return '<div class="stars" aria-label="' + stars + ' of 3 stars">' + [1, 2, 3].map(function (n) {
      var earn = n <= stars;
      return '<span class="star' + (earn ? ' earn' : '') + '" style="--i:' + (n - 1) + '">' + ic('star_empty') + (earn ? ic('star', 'fill') + '<b></b>' : '') + '</span>';
    }).join('') + '</div>';
  }
  function countUp(elm, to) {
    if (!elm) return; if (calm()) { elm.textContent = I18N.num(to); return; }
    var t0 = performance.now();
    (function step(now) { var k = Math.max(0, Math.min(1, ((now || performance.now()) - t0) / 900)); elm.textContent = I18N.num(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1 && elm.isConnected) requestAnimationFrame(step); })(t0);
  }
  function rewardTile(art, value, label) { return '<div class="rw">' + art + '<b>' + value + '</b><small>' + label + '</small></div>'; }
  function shareText(stars, id) { return 'I earned ' + stars + ' of 3 stars on level ' + id + ' of CRYSTAL QUEST – THE LOST KINGDOM!'; }
  function canShare() { return !!(navigator.share || (navigator.clipboard && navigator.clipboard.writeText)); }
  function share(stars, id) {
    var data = { title: 'CRYSTAL QUEST', text: shareText(stars, id), url: 'https://stratos.games/play/crystal-quest/' };
    try {
      if (navigator.share) { var p = navigator.share(data); if (p && p.catch) p.catch(function () {}); }
      else navigator.clipboard.writeText(data.text + ' ' + data.url).then(function () { toast('Copied! Paste it to a friend.'); }, function () { toast('Could not share here.'); });
      track('share', { level: String(id) });
    } catch (e) { toast('Could not share here.'); }
  }
  function showWin(s) {
    resumeClear();
    var stars = s.stars, id = L.id, lines = [], coinsGain = 20 + stars * 10, firstTime = false, oldStars = save.stars[id] || 0, hero = LV.WORLDS[L.world - 1].hero;
    if (isDailyRun) {
      var dc = save.dc; if (dc.date !== today()) save.dc = dc = { date: today(), best: 0, paid: false };
      dc.best = Math.max(dc.best, eng.score);
      if (!dc.paid) { dc.paid = true; coinsGain = 100; addBooster('hammer', 1); lines.push('Daily bonus: 100 coins and a Hammer!'); } else coinsGain = 0;
      save.coins += coinsGain; persist();
      track('level_complete', { level: String(id), world: L.world, daily: true, score: eng.score, stars: stars });
      A.sfx('reward');
      var c0 = openModal(stars3(stars) + '<h2 class="winbanner">Daily Puzzle done!</h2>' +
        '<div class="winbody"><div class="scorebox"><small>SCORE</small><b id="winScore">0</b><div class="small-text">Best today: ' + dc.best + '</div></div>' +
        '<div class="small-text center">' + (lines.join(' ') || 'Come back tomorrow for a new puzzle!') + '</div>' +
        '<div class="btns"><button class="btn green xl" id="mHome">Home</button></div></div>', { sticky: true, cls: 'win' });
      countUp($('#winScore', c0), eng.score);
      click($('#mHome', c0), home); celebrate(stars); return;
    }
    firstTime = oldStars === 0;
    var world = L.world - 1, gained = (firstTime ? 10 : 0) + 5 * Math.max(0, stars - oldStars);
    if (firstTime) coinsGain += 20;
    var before = save.energy[world]; save.energy[world] = before + gained;
    var oldBest = save.best[id] || 0, had = Object.assign({}, save.boosters), coinsBefore = save.coins;
    save.stars[id] = Math.max(oldStars, stars); save.best[id] = Math.max(oldBest, eng.score); save.coins += coinsGain;
    save.stats.wins++; save.stats.bestCascade = Math.max(save.stats.bestCascade, eng.stats.bestCascade); save.stats.specials += eng.stats.specials;
    if (stars === 3 && oldStars < 3) save.stats.threeStars++;
    if (L.boss) save.stats.bosses[world + 1] = true;
    if (stars === 3) { var prize = PRIZES[id % PRIZES.length]; addBooster(prize, 1); lines.push('3 stars: you found a ' + boost(prize)[2] + '!'); }
    else if (L.num % 5 === 0) { addBooster('hammer', 1); lines.push('Bonus Hammer!'); }
    if (firstTime && TEACH_GIFTS[L.num] && L.world === 1) { addBooster(TEACH_GIFTS[L.num], 1); lines.push('New booster: ' + boost(TEACH_GIFTS[L.num])[2] + '! ' + boost(TEACH_GIFTS[L.num])[5]); }
    if (id === 3 && firstTime) track('tutorial_completed', { level: '3' });
    var restored = false;
    PROJ_T.forEach(function (t, k) { if (before < t && save.energy[world] >= t) { restored = true; save.coins += 50 * (k + 1); lines.push('Restored: ' + LV.WORLDS[world].projects[k] + '! +' + 50 * (k + 1) + ' coins'); } });
    lastRestore = restored ? { w: world, before: before } : null;
    if (L.boss && firstTime) lines.push(L.boss.name + ' is beaten!');
    var newWorld = L.num === 20 && firstTime && world < 4;
    markSeen(hero); persist();
    track('level_complete', { level: String(id), world: L.world, type: L.type, stars: stars, score: eng.score, moves_left: eng.moves, best_cascade: eng.stats.bestCascade, seconds: Math.round((Date.now() - attemptStart) / 1000) });
    if (L.boss) track('boss_beaten', { boss: L.boss.name, world: L.world });
    if (newWorld) track('world_unlocked', { world: L.world + 1 });
    if (lines.length) A.sfx('reward');
    var nextId = id < 100 ? id + 1 : null, say = LV.VICTORY[id % LV.VICTORY.length];
    if (firstTime && nextId && worldOf(nextId) === world) walkFrom = id;
    var gotBoosters = BOOST.filter(function (b) { return (save.boosters[b[0]] || 0) > (had[b[0]] || 0); });
    var tiles_ = rewardTile(U.icon('coin'), '+' + (save.coins - coinsBefore), 'Coins') + (gained ? rewardTile(U.icon('shard'), '+' + gained, 'Energy') : '') +
      gotBoosters.slice(0, 2).map(function (b) { return rewardTile(im(b[1]), '+' + (save.boosters[b[0]] - (had[b[0]] || 0)), b[3]); }).join('');
    var pk = nextProject(world), pname = LV.WORLDS[world].projects[pk < 0 ? 4 : pk];
    var c = openModal('<div class="winsub">Level ' + L.num + '</div>' + stars3(stars) + '<h2 class="winbanner' + (L.boss ? ' boss' : '') + '">' + (L.boss ? 'BOSS DEFEATED!' : 'Level Complete!') + '</h2>' +
      '<div class="winbody"><div class="scorebox"><small>SCORE</small><b id="winScore">0</b>' + (eng.score > oldBest ? '<span class="newbest">New best!</span>' : '<div class="small-text">Best ' + save.best[id] + '</div>') + '</div>' +
      '<div class="rewards">' + tiles_ + '</div>' +
      '<div class="rbox">' + U.icon('kingdom') + '<div class="grow"><div class="rhead"><span>' + esc(pname) + '</span><em>' + restoredCount(world) + ' / 5</em></div><div class="bar"><i id="winBar" style="width:' + Math.round(Math.min(1, before / PROJ_T[4]) * 100) + '%"></i></div></div></div>' +
      charCard(hero, say, { cheer: true, noNew: true }) +
      (lines.length ? '<div class="small-text center notes">' + lines.map(esc).join('<br>') + '</div>' : '') + (newWorld ? '<div class="small-text center"><b>New world unlocked: ' + LV.WORLDS[world + 1].name + '!</b></div>' : '') +
      '<div class="btns"><button class="btn green xl" id="mNext" ' + (nextId ? '' : 'disabled') + '>' + (nextId ? 'NEXT LEVEL' : 'THE END… FOR NOW') + '</button>' +
      (restored ? '<button class="btn violet small" id="mKing">See the kingdom come back!</button>' : '') +
      '<div class="btns two"><button class="btn blue small" id="mAgain">Replay</button>' + (canShare() ? '<button class="btn violet small" id="mShare">Share</button>' : '') + '<button class="btn ghost small" id="mMap">Map</button></div></div></div>', { sticky: true, cls: 'win' });
    countUp($('#winScore', c), eng.score);
    setTimeout(function () { var b = $('#winBar', c); if (b) b.style.width = Math.round(worldFrac(world) * 100) + '%'; }, 500 * T);
    click($('#mNext', c), function () { closeModal(); showIntro(LV.LEVELS[nextId - 1]); });
    click($('#mKing', c), function () { kingdom(lastRestore.w, lastRestore.before); });
    click($('#mAgain', c), function () { closeModal(); track('level_retry', { level: String(id) }); startLevel(LV.LEVELS[id - 1]); });
    click($('#mShare', c), function () { share(stars, id); });
    click($('#mMap', c), function () { map(world); });
    celebrate(stars);
  }
  function showLose() {
    resumeClear();
    if (!lostSent) { lostSent = true; track('game_over', { level: String(L.id), world: L.world, type: L.type, score: eng.score, seconds: Math.round((Date.now() - attemptStart) / 1000) }); }
    var prog = eng.objectiveProgress(), stuck = prog.filter(function (o) { return !o.done; }).length, hero = LV.WORLDS[L.world - 1].hero;
    var names = {}; Object.keys(E.BLOCKERS).forEach(function (k) { names[k] = E.BLOCKERS[k].name; });
    var miss = U.nearMiss(prog, names);
    var line = I18N.lang === 'en' ? U.nearMissText(miss) : 'Do not give up, Guardian! ' + stuck + ' goal' + (stuck === 1 ? '' : 's') + ' left. You were close.';
    var bars = prog.map(function (g, i) { var info = objInfo(L.objectives[i]); return '<div class="prog' + (g.done ? ' done' : '') + '">' + im(info.img) + '<div><b>' + g.cur + ' / ' + g.need + '</b><span class="bar"><i style="width:' + Math.round(g.cur / (g.need || 1) * 100) + '%"></i></span></div></div>'; }).join('');
    var price = null; try { var S = window.Stratos || parent.Stratos; if (stratosOn('continue')) price = S.coins.price('continue'); } catch (e) {}
    var c = openModal('<h2>' + (L.time ? 'Time is up!' : 'Out of moves') + '</h2>' +
      '<div class="miss"><img alt="" src="assets/characters/' + hero + '.svg"><p>' + esc(line) + '</p></div><div class="progs">' + bars + '</div>' +
      (!revived ? '<div class="offer"><span class="plus5">' + (L.time ? '+20' : '+5') + '</span><div><b>' + (L.time ? 'Extra time' : 'Extra moves') + '</b><small>Keep your score and boosters</small></div></div>' : '') +
      '<div class="btns">' + (!revived ? '<button class="btn green xl" id="mSecond">Play on<span class="price">' + (price === null ? 'Free' : U.icon('coin') + price + ' Stratos Coins') + '</span></button>' : '') +
      '<div class="btns two"><button class="btn blue small" id="mAgain">Try again</button><button class="btn ghost small" id="mMap">Give up</button></div></div>', { sticky: true, ribbon: 'blue' });
    click($('#mSecond', c), function () {
      offerReward(function () {
        var st = eng.reviveWithMoves(5); if (!st) return; revived = true; closeModal(); busy = true;
        run(st).then(function () { afterRun(); toast(L.time ? '+20 seconds. Go!' : '+5 moves. Go!'); });
      }, 'second_chance');
    });
    click($('#mAgain', c), function () { closeModal(); track('level_retry', { level: String(L.id) }); if (isDailyRun) startLevel(L, true); else startLevel(LV.LEVELS[L.id - 1]); });
    click($('#mMap', c), function () { if (isDailyRun) home(); else map(L.world - 1); });
  }
  function pauseMenu() {
    if (!eng) return; A.unlock();
    var c = openModal('<h2>Paused</h2>' + soundHtml() +
      '<div class="btns"><button class="btn gold" id="mGo">Resume</button><div class="btns two"><button class="btn blue small" id="mRe">Restart</button><button class="btn ghost small" id="mQ">' + (isDailyRun ? 'Home' : 'Map') + '</button></div></div>');
    bindSound(c);
    click($('#mGo', c), closeModal);
    click($('#mRe', c), function () { closeModal(); track('level_retry', { level: String(L.id) }); if (isDailyRun) startLevel(L, true); else startLevel(LV.LEVELS[L.id - 1]); });
    click($('#mQ', c), function () { if (isDailyRun) home(); else map(L.world - 1); });
  }

  /* ---------- daily reward (7-day streak, one missed day forgiven) and daily puzzle ---------- */
  var DAYS = [{ t: '100 coins', coins: 100, i: 'coin' }, { t: '150 coins', coins: 150, i: 'coin' }, { t: 'Hammer', b: 'hammer', i: 'hammer' }, { t: '200 coins', coins: 200, i: 'coin' },
    { t: 'Lightning Starter', b: 's_lightning', i: 'lightning' }, { t: '300 coins', coins: 300, i: 'coin' }, { t: 'Treasure chest', chest: true, i: 'chest' }];
  function prospectiveStreak() {
    var d = save.daily; if (!d.last) return 1; var gap = dayDiff(d.last, today());
    if (gap <= 0) return d.streak; if (gap <= 2) return d.streak + 1; return 1;      // gap of 2 = one forgiven missed day
  }
  /* today's streak gift: claimed once a day, from the Daily Reward window or from the strip under the wheel */
  function claimDaily() {
    if (!canClaimDaily()) return null;
    var s2 = prospectiveStreak(), d = DAYS[(s2 - 1) % 7];
    save.daily = { last: today(), streak: s2 };
    if (d.coins) save.coins += d.coins; if (d.b) addBooster(d.b, 1); if (d.chest) { save.coins += 500; ['hammer', 'strike', 'wand', 'shuffle', 'rainbow', 's_bomb'].forEach(function (k) { addBooster(k, 1); }); }
    persist(); A.sfx('reward'); track('reward_claimed', { kind: 'daily', day: ((s2 - 1) % 7) + 1, streak: s2 });
    toast('Claimed: ' + (d.chest ? '500 coins and a booster pack!' : d.t));
    return d;
  }
  function streakDays() {
    var can = canClaimDaily(), st = can ? prospectiveStreak() : save.daily.streak, idx = (st - 1) % 7;
    return { can: can, idx: idx, html: DAYS.map(function (d, k) {
      var got = k < idx || (k === idx && !can);
      return '<div class="day' + (k === idx ? ' now' : '') + (got ? ' past' : '') + '">' + ic(d.i) + '<span>Day ' + (k + 1) + '</span><span class="what">' + d.t + (got ? ' ✓' : '') + '</span></div>';
    }).join('') };
  }
  function dailyReward() {
    var st = streakDays(), can = st.can;
    var c = openModal('<h2>Daily Reward</h2><div class="small-text center">' + (can ? 'Come back every day. Miss one day and your streak stays safe!' : 'Claimed today. Come back tomorrow!') + '</div>' +
      '<div class="days">' + st.html + '</div>' +
      '<div class="btns"><button class="btn gold" id="mClaim" ' + (can ? '' : 'disabled') + '>' + (can ? 'CLAIM' : 'Claimed') + '</button></div>', { close: 'mX', ribbon: 'blue' });
    click($('#mClaim', c), function () { if (!claimDaily()) return; if (cur.name === 'home') home(); else if (cur.name === 'spin') spinScreen(); else closeModal(); });
    click($('#mX', c), closeModal);
  }

  var spinning = false;
  /* the website's clock, for the wheel. It is read from the time stamp on a reply for the game's own page and then counted with the
     device's stopwatch, which does not move when somebody changes the date. */
  var siteTime = null, siteMark = 0;
  function readSiteClock() {
    var stop = null, timer = null, opts = { method: 'HEAD', cache: 'no-store' };
    try { stop = new AbortController(); opts.signal = stop.signal; timer = setTimeout(function () { stop.abort(); }, 6000); } catch (e) {}
    var ask; try { ask = fetch(location.pathname + '?clock=' + Date.now(), opts); } catch (e) { ask = Promise.reject(e); }
    return ask.then(function (r) { var t = r.ok ? Spin.timeFrom(r.headers.get('date')) : null; if (t !== null) { siteTime = t; siteMark = performance.now(); } return t; })
      .catch(function () { return null; }).then(function (t) { clearTimeout(timer); return t; });
  }
  function siteNow() { return siteTime === null ? null : siteTime + (performance.now() - siteMark); }
  /* only for the red "1" on the home button; the wheel itself always waits for the website's clock */
  function wheelWaiting() { var t = siteNow(); return Spin.canSpin(save, Spin.utcDay(t === null ? Date.now() : t)); }
  function prizeArt(a) { return a === 'coin' ? U.icon('coin') : a === 'bomb' ? im(spSrc('bomb')) : ic(a); }
  function spinScreen(offline) {
    leaveGame(); closeModal(); setBg('', undefined); A.music('music_01_main_menu');
    offline = offline === true;
    var now = offline ? null : siteNow(), checking = !offline && now === null;
    var can = now !== null && Spin.canSpin(save, Spin.utcDay(now)), st = streakDays();
    var slices = Spin.PRIZES.map(function (p, i) { return '<div class="slice" style="transform:rotate(' + (i * 45 + 22.5) + 'deg)"><div>' + prizeArt(p.art) + '<b>' + p.label + '</b></div></div>'; }).join('');
    var bulbs = ''; for (var i = 0; i < 16; i++) bulbs += '<i class="bulb' + (i % 2 ? '' : ' pink') + '" style="transform:rotate(' + (i * 22.5) + 'deg)"></i>';
    var last = !can && now !== null && save.spin.prize ? Spin.PRIZES.map(function (p) { return p.id; }).indexOf(save.spin.prize) : -1;
    setScreen('spin', 'spinscreen',
      '<div class="rays" aria-hidden="true"></div><div class="topbar">' + sqBtn('bBack', 'back', 'Back') + '<h1 class="title">Crystal Wheel</h1>' + pill('coin', 'coins', save.coins, 'Coins') + '</div>' +
      '<p class="spinsub" id="spinSub">' + (offline ? 'Connect to the internet to spin the wheel.' : 'One free spin every day' + (can || checking ? '' : ' · next in ' + Spin.untilTomorrow(now))) + '</p>' +
      '<div class="wheelbox"><div class="wheel"><div class="rim"></div>' + bulbs + '<div class="rotor" id="rotor"' + (last >= 0 ? ' style="transform:rotate(' + Spin.angleFor(last, 0) + 'deg)"' : '') + '><div class="disc"></div>' + slices + '</div>' +
      '<button class="hub" id="bSpinGo" aria-label="Spin the wheel" ' + (can ? '' : 'disabled') + '>SPIN</button><div class="pointer" aria-hidden="true"></div></div></div>' +
      '<div class="menu"><button class="btn gold xl" id="bFree" ' + (can || offline ? '' : 'disabled') + '>' + (offline ? 'Try again' : checking ? 'Checking the time…' : can ? 'FREE SPIN!' : 'Come back tomorrow') + '</button></div>' +
      '<div class="streak"><div class="rhead"><span>Login streak</span><em>Day ' + (st.idx + 1) + ' of 7</em></div><button class="days strip" id="bStreak" aria-label="Daily reward">' + st.html + '</button></div>');
    click($('#bBack'), function () { if (!spinning) home(); });
    click($('#bSpinGo'), spinNow); click($('#bFree'), offline ? function () { spinScreen(); } : spinNow); click($('#bStreak'), function () { if (!spinning) dailyReward(); });
    if (checking) readSiteClock().then(function (t) { if (cur.name === 'spin' && !spinning) spinScreen(t === null); });
  }
  function spinNow() {
    if (spinning) return; A.unlock();
    spinning = true; $('#bSpinGo').disabled = true; $('#bFree').disabled = true;
    readSiteClock().then(function (now) {                       // ask for the time again at the moment of spinning
      spinning = false; if (cur.name !== 'spin') return;
      if (now === null) { spinScreen(true); return; }
      var res = Spin.claim(save, Spin.utcDay(now), Math.random());
      if (!res) { spinScreen(); return; }
      persist(); track('reward_claimed', { kind: 'spin', prize: res.prize.id }); turnWheel(res);
    });
  }
  function turnWheel(res) {
    spinning = true; $('#bSpinGo').disabled = true; $('#bFree').disabled = true;
    var rotor = $('#rotor'), end = Spin.angleFor(res.index, 6), dur = calm() ? 600 : 4500, t0 = performance.now(), slice = -1, lastTick = 0;
    (function turn(now) {
      if (!rotor.isConnected) { spinning = false; return; }
      var k = Math.max(0, Math.min(1, ((now || performance.now()) - t0) / dur)), a = end * (1 - Math.pow(1 - k, 3.2));
      rotor.style.transform = 'rotate(' + a + 'deg)';
      var s = Spin.sliceAt(a); if (s !== slice) { slice = s; if (now - lastTick > 70) { lastTick = now; A.sfx('select'); } }
      if (k < 1) requestAnimationFrame(turn); else finish();
    })(t0);
    function finish() {
      spinning = false; A.sfx('reward'); haptic();
      var c = openModal('<h2>You won!</h2><div class="center won">' + prizeArt(res.prize.art) + '</div><div class="center wontext">' + Spin.describe(res.prize) + '</div><div class="btns"><button class="btn green xl" id="mOk">Collect</button></div>', { sticky: true });
      click($('#mOk', c), function () { spinScreen(); });
    }
  }
  function dailyChallengeIntro() { showIntro(LV.daily(today()), true); }

  /* ---------- profile and achievements ---------- */
  function profile() {
    var st = save.stats, done_ = 0; for (var i = 1; i <= 100; i++) if (done(i)) done_++;
    var ACH = [['First Crystal', st.wins >= 1], ['Crystal Master', done_ >= 25], ['Combo King', st.bestCascade >= 4], ['Treasure Hunter', st.specials >= 10],
      ['Kingdom Builder', restoredCount(0) >= 5], ['Dragon Slayer', !!st.bosses[5] || !!st.bosses[2]], ['Perfect Guardian', st.threeStars >= 10]];
    var c = openModal('<h2>Crystal Guardian</h2><div class="row" style="justify-content:space-around"><span class="chip">' + ic('star') + totalStars() + '</span><span class="chip">' + ic('map') + done_ + '/100</span><span class="chip">' + ic('heart') + save.daily.streak + ' day streak</span></div>' +
      '<div class="small-text center">Best combo chain: ' + st.bestCascade + ' · Special crystals made: ' + st.specials + '</div>' +
      ACH.map(function (a) { return '<div class="ach' + (a[1] ? ' on' : '') + '">' + ic(a[1] ? 'trophy' : 'lock') + a[0] + '</div>'; }).join('') +
      '<div class="btns"><button class="btn blue small" id="mGems">' + ic('shard') + 'Gem Collection</button><button class="btn ghost small" id="mX">Close</button></div>');
    click($('#mGems', c), collection);
    click($('#mX', c), closeModal);
  }

  /* ---------- the gem collection: every set, locked until the player reaches its world ---------- */
  function collection() {
    leaveGame(); closeModal(); setBg(LV.WORLDS[worldOf(nextLevelId())].bg, 1);
    var open = 0;
    var cards = Sets.SETS.map(function (st) {
      var on = !!save.sets[st.id]; if (on) open++;
      var playable = st.worldNum <= Sets.PLAYABLE_WORLDS;
      var gems = on ? Sets.GEMS.map(function (g, i) { return im(Sets.gemSrc(i, st.id)); }).join('') : '<div class="lockbox">' + ic('lock') + '</div>';
      return '<div class="scard' + (on ? '' : ' locked') + '" data-set="' + st.id + '"><b>' + esc(st.name) + '</b><div class="sgems">' + gems + '</div><small>' + (on ? esc(st.world) : playable ? 'Reach ' + esc(st.world) + ' to unlock' : 'Coming soon') + '</small></div>';
    }).join('');
    setScreen('collection', '', '<div class="map-head">' + sqBtn('bBack', 'home', 'Home') + '<h2>Gem Collection</h2><span class="chip">' + ic('shard') + '<b>' + open + ' / ' + Sets.SETS.length + '</b></span></div>' +
      '<div class="small-text center" style="margin:4px 0">Every world has its own gems. The colours always stay the same.</div><div class="sets">' + cards + '</div><button class="btn gold" id="bOk">Back</button>');
    click($('#bBack'), home); click($('#bOk'), home);
  }

  /* ---------- cover picture for stratos.games (?cover=1) ---------- */
  function coverView() {
    var W = LV.WORLDS[0]; setBg(W.bg, 1);
    var level = JSON.parse(JSON.stringify(LV.LEVELS[10])); level.rows = 8; level.cols = 8; level.holes = []; level.items = 0; level.blockers = [{ r: 2, c: 5, kind: 'wood' }, { r: 4, c: 1, kind: 'cage' }, { r: 5, c: 2, kind: 'path' }, { r: 5, c: 3, kind: 'path' }, { r: 6, c: 6, kind: 'path' }];
    level.objectives = [{ type: 'score', n: 3000 }]; level.time = 0; level.moves = 30;
    eng = new E(level, 77);
    var spec = [[1, 1, 'lightning'], [3, 3, 'rainbow'], [5, 4, 'bomb'], [1, 4, 'star']];
    spec.forEach(function (s) { var t = eng.grid[s[0]][s[1]]; if (t) { t.sp = s[2]; if (s[2] === 'rainbow') t.color = -2; } });
    setScreen('cover', 'cover', '<div class="ctitle"><img alt="" src="assets/ui/logo_emblem.svg"><div><h1>CRYSTAL QUEST</h1><div class="sub">THE LOST KINGDOM</div></div><img alt="" src="assets/ui/logo_emblem.svg"></div><div class="right" id="cvWrap" style="width:min(64vh,92vw);height:min(64vh,92vw)"></div>');
    L = level; buildBoard($('#cvWrap'), eng); sync();
  }

  /* ---------- test hook (used by the automatic check, harmless for players) ---------- */
  window.__cq = {
    info: function () { return eng ? { state: eng.state, moves: eng.moves, score: eng.score, busy: busy, level: L && L.id, time: eng.timeLeft, items: eng.itemsOut } : null; },
    botMove: function () { if (!eng || busy || eng.state !== 'ready') return false; var h = eng.findHint(); if (!h) return false; trySwap(h[0], h[1]); return true; },
    go: function (id, starters) { startLevel(LV.LEVELS[id - 1], false, starters); },
    save: function () { return save; }, screen: function () { return cur.name; },
    intro: function (id) { showIntro(LV.LEVELS[id - 1]); }, kingdom: function (w, f) { kingdom(w, f); }, shop: function (t) { shop(t); }, settings: settings, map: function (w) { map(w); },
    engine: function () { return eng; }, swap: function (r1, c1, r2, c2) { if (!eng || busy || eng.state !== 'ready') return false; trySwap([r1, c1], [r2, c2]); return true; }, praise: showPraise, resync: function () { sync(); }, goWithSet: function (id, setId) { var Lx = JSON.parse(JSON.stringify(LV.LEVELS[id - 1])); Lx.crystalSet = setId; startLevel(Lx); }, collection: collection, curSet: function () { return curSet; }, setStates: function () { var o = {}; for (var k in setLoad) o[k] = setLoad[k].state; return o; }, profile: profile, daily: dailyReward, dailyIntro: dailyChallengeIntro, pause: pauseMenu, home: home, spin: spinScreen, castSpell: onSpell, lose: function () { showLose(); }, i18n: I18N, audio: function () { return A.debug(); },
    unlockAll: function () { for (var i = 1; i <= 100; i++) save.stars[i] = 2; persist(); }
  };

  /* ---------- go ---------- */
  function boot() {
    save.lang = I18N.setLang(I18N.pick(save.lang)); I18N.start(document.getElementById('app'));
    A.init({ music: save.music, sfx: save.sfx, musicVol: save.musicVol, sfxVol: save.sfxVol });
    try { if (save.lowfx || (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 4) <= 1) document.body.classList.add('lowfx'); } catch (e) {}
    document.addEventListener('pointerdown', function () { A.unlock(); }, { once: false, capture: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !modalEl.hidden) { trapFocus(e); return; }
      if (e.key === 'Escape') { if (!modalEl.hidden && !modalEl.querySelector('#mHome,#mNext,#mAgain,#mOk')) dismissModal(); else if (cur.name === 'play' && modalEl.hidden) pauseMenu(); else if (cur.name === 'spin' && modalEl.hidden && !spinning) home(); }
    });
    track('game_start', { returning: totalStars() > 0 });
    if (/[?&]cover=1/.test(location.search)) coverView(); else if (/[?&]nosplash=1/.test(location.search)) home(); else splash();
  }
  boot();
  readSiteClock().then(function (t) { if (t === null) return; var b = $('#bSpin .badge'); if (cur.name === 'home' && b && !wheelWaiting()) b.remove(); });
})();
