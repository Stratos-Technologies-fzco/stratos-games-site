/* Moto Rush: tunable numbers. Change a value here and reload; no code changes needed.
   Distances are in road units: 200 units is one road segment (2 m), a normal ride runs at about 6 000 to 11 000 units a second. */
window.MR_CFG = {
  version: 1,

  /* speed effects (Phase 1 of the effects work) */
  fx: {
    slipFill: 1.5,      /* seconds to fill the slipstream bar */
    slipBurst: 0.9,     /* length of the slingshot burst, seconds */
    slipCooldown: 4,    /* wait before the next slingshot, seconds */
    padBurst: 1.0,      /* length of a boost-pad burst, seconds */
    boostCap: 1.18      /* top speed during a burst, as a share of normal top speed */
  },

  /* road hazards: planned once per track from the run's seed, so a Daily Run is the same road for everyone */
  hazards: {
    firstAt: 60000,          /* road units before the first hazard */
    gap: [16000, 30000],     /* units between hazards */
    tighten: 0.4,            /* the gap shrinks by up to this share over one lap of the track */
    activateAt: 14000,       /* a hazard picks its type when it is this far beyond the view */
    rockWarnM: 170,          /* metres away when the falling-rock marker appears */
    rockFallM: 130,           /* metres away when the rock starts to fall */
    rockFallS: 0.8,          /* seconds the rock takes to land */
    /* what can appear on each theme: 0 Sunset Coast, 1 Neon Night, 2 Desert Highway, 3 Alpine Pass, 4 Rainy Harbour, 5 Tunnel Run */
    weights: {
      0: { oil: 2, cones: 4, rock: 0, sand: 0 },
      1: { oil: 4, cones: 3, rock: 0, sand: 0 },
      2: { oil: 1, cones: 3, rock: 0, sand: 5 },
      3: { oil: 2, cones: 2, rock: 5, sand: 0 },
      4: { oil: 4, cones: 3, rock: 0, sand: 0 },
      5: { oil: 2, cones: 4, rock: 0, sand: 0 }
    }
  },

  slick: { time: 1.1, steerLag: 0.45, drift: 0.5 },   /* oil: seconds of slide, how slowly steering answers, sideways drift */
  sand: { slow: 0.55, time: 0.8 },                    /* sand drift: top speed share while slowed, seconds */

  /* ramps and air tricks (distances in road units) */
  ramps: { first: 52000, gap: [85000, 140000] },
  air: { cleanDeg: 38, crashDeg: 75 },              /* how far off a full turn you may land: clean, sketchy, crash */

  /* power-ups and mystery crates (seconds) */
  power: { first: 65000, gap: [75000, 120000], magnet: 6, shield: 20, x2: 8, bullet: 3.5, nitro: 0, crateCoins: 15 },

  /* the gold lane: an outer lane with double coins and oil; scoreBonus is the extra share of distance score while in it */
  risk: { first: 130000, gap: [150000, 220000], len: [26000, 36000], scoreBonus: 0.5 },

  /* the heat meter: builds while you survive, with near misses and stunts; braking cools it, a crash resets it */
  heat: { levels: [25, 50, 75], mult: [1, 1.25, 1.5, 2], survive: 1.1, near: 6, chain: 1.2, stunt: 14, brake: 12, shieldHit: 40, traffic: [1, 1.07, 1.15, 1.25] },

  /* zones by distance (metres): busier road, more hazards, and the light slides from day toward night */
  zones: { len: 1500, traffic: [0.9, 1, 1.07, 1.14, 1.2], hazards: [0.65, 0.85, 1, 1, 1], night: 0.16, maxNight: 0.45 },

  /* one tunnel section per lap of the road, outside the Tunnel Run track */
  tunnels: { first: 215000, len: [20000, 26000] },

  /* Lap Race: countdown clock (seconds) topped up at every checkpoint (three a lap), light rubber-banding, XP by finishing place */
  race: { roadWidth: 1.5, clock: 34, add: 15, rubber: 0.045, timeUpCoins: 20, xp: [120, 90, 70, 55, 40, 30], xpPerRank: 500 },

  /* police chase: starts at high heat; stay ahead for `escape` seconds. Being caught costs your shield first, otherwise it ends the run */
  police: { level: 3, minSpeed: 0.8, cooldown: 45, gap: 40, copSpeed: 0.95, escape: 18, reward: 800, coins: 60 },

  /* rare boss events, planned from the seed: a truck convoy with one gap, or a 15 second duel with a rival */
  boss: { first: 160000, gap: 200000, convoyReward: 600, convoyCoins: 30, duelSeconds: 15, duelSpeed: 0.96, duelReward: 700, duelCoins: 40 },

  /* bike personalities: abilities are used with the ABILITY button or the E key; cooldown in seconds */
  abilities: { 1: { name: 'DASH', cd: 6, text: 'Hop a whole lane in a blink' }, 2: { name: 'PHASE', cd: 14, dur: 1.5, text: 'An invincible burst: pass through anything' }, 4: { name: 'DRIFT', cd: 8, dur: 2.2, text: 'Sharper steering and nitro back while you slide' } },
  bikeTraits: { roverNearMiss: 0.05, phantomSpeed: 1.05, phantomHandling: 0.9, rrTank: 1.33 },

  /* weather zones: rain or fog patches with less sight and less grip */
  weather: {
    first: 90000, gap: [110000, 190000], len: [45000, 80000],
    allow: { 0: [], 1: ['rain', 'fog'], 2: [], 3: ['fog'], 4: ['rain'], 5: [] },
    fogFar: 150, rainFar: 200, grip: 0.25               /* how far you can see, and how much steering response is lost at full strength */
  }
};
