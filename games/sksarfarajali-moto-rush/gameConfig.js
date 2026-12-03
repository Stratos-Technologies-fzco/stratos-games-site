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

  slick: { time: 1.1, steerLag: 0.22, drift: 0.5 },   /* oil: seconds of slide, how slowly steering answers, sideways drift */
  sand: { slow: 0.55, time: 0.8 },                    /* sand drift: top speed share while slowed, seconds */

  /* ramps and air tricks (distances in road units) */
  ramps: { first: 52000, gap: [85000, 140000] },
  air: { cleanDeg: 38, crashDeg: 75 },              /* how far off a full turn you may land: clean, sketchy, crash */

  /* power-ups and mystery crates (seconds) */
  power: { first: 65000, gap: [75000, 120000], magnet: 6, shield: 20, x2: 8, bullet: 3.5, nitro: 0, crateCoins: 15 },

  /* the gold lane: an outer lane with double coins and oil; scoreBonus is the extra share of distance score while in it */
  risk: { first: 130000, gap: [150000, 220000], len: [26000, 36000], scoreBonus: 0.5 },

  /* weather zones: rain or fog patches with less sight and less grip */
  weather: {
    first: 90000, gap: [110000, 190000], len: [45000, 80000],
    allow: { 0: [], 1: ['rain', 'fog'], 2: [], 3: ['fog'], 4: ['rain'], 5: [] },
    fogFar: 150, rainFar: 200, grip: 0.45               /* how far you can see, and how much steering response is lost at full strength */
  }
};
