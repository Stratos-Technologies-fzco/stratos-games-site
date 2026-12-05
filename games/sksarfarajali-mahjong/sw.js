
const PREFIX = 'stratos-mahjong-';
const CACHE = PREFIX + '709064a1c69f';
const FILES = ["./","./index.html","./manifest.webmanifest","./assets/bot.worker-id8j1Qo2.js","./assets/felt-BSaf6vuv.js","./assets/fredoka-latin-600-normal-C4zohCW5.woff2","./assets/fredoka-latin-700-normal-BOIZVyIN.woff2","./assets/guide-Cpq60cBk.js","./assets/index-N94nzahU.js","./assets/index-wR-pSmBU.css","./assets/lobby-BPE0f2-0.js","./assets/match-BoPlC46M.js","./assets/names-a_0hD0YT.js","./assets/noto-sans-devanagari-devanagari-500-normal-DVtwyDnM.woff2","./assets/noto-sans-devanagari-devanagari-700-normal-v9jliTCB.woff2","./assets/nunito-latin-500-normal-EugFkASW.woff2","./assets/nunito-latin-700-normal-Dort48En.woff2","./assets/nunito-latin-800-normal-Dz8SOQK_.woff2","./assets/online-B2rC7-Wr.js","./assets/protocol-iX94vMgn.js","./assets/relay-Ch3HSlrJ.js","./assets/replay-RFi45RDe.js","./assets/results-BnZLZwef.js","./assets/rulebook-CErS3xfI.js","./assets/rules-BqHFlUwP.js","./assets/setup-Bjjy7tnE.js","./assets/start-B_RgnPVH.js","./assets/table-B-InAJpe.js","./gen/avatars/avatars.json","./gen/avatars/bot_bamboozle.svg","./gen/avatars/bot_blaze.svg","./gen/avatars/bot_lumi.svg","./gen/avatars/bot_miso.svg","./gen/avatars/bot_nova.svg","./gen/avatars/bot_pip.svg","./gen/avatars/bot_ruby.svg","./gen/avatars/bot_sage.svg","./gen/avatars/player_coral_tile.svg","./gen/avatars/player_gold_tile.svg","./gen/avatars/player_ivory_tile.svg","./gen/avatars/player_jade_tile.svg","./gen/avatars/player_mint_tile.svg","./gen/avatars/player_rose_tile.svg","./gen/avatars/player_sky_tile.svg","./gen/avatars/player_violet_tile.svg","./gen/badges/_locked.svg","./gen/badges/all_layouts.svg","./gen/badges/badges.json","./gen/badges/coin_collector.svg","./gen/badges/daily_7.svg","./gen/badges/first_place.svg","./gen/badges/first_riichi.svg","./gen/badges/first_steps.svg","./gen/badges/first_table_win.svg","./gen/badges/full_game.svg","./gen/badges/grand_hand.svg","./gen/badges/no_hint.svg","./gen/badges/self_draw.svg","./gen/badges/speed_clear.svg","./gen/badges/ten_clears.svg","./gen/badges/three_rules.svg","./gen/brand/favicon_180.png","./gen/brand/pwa_192.png","./gen/brand/pwa_512.png","./gen/brand/pwa_maskable_512.png","./gen/favicon.svg","./gen/felt_jade.svg","./gen/icons.svg","./gen/layouts/arrow.svg","./gen/layouts/butterfly.svg","./gen/layouts/crown.svg","./gen/layouts/fortress.svg","./gen/layouts/garden.svg","./gen/layouts/hourglass.svg","./gen/layouts/pyramid.svg","./gen/layouts/snake.svg","./gen/layouts/spiral.svg","./gen/layouts/twin_towers.svg","./gen/mark.svg","./gen/tiles.svg"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function answer(request) {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  const fixed = url.pathname.includes('/assets/');
  const key = request.mode === 'navigate' ? './index.html' : request;
  if (fixed) {
    const hit = await cache.match(key);
    if (hit) return hit;
  }
  try {
    const response = await fetch(request);
    if (response.status === 200) await cache.put(key, response.clone());
    return response;
  } catch (error) {
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.headers.has('range')) return;
  event.respondWith(answer(request));
});
