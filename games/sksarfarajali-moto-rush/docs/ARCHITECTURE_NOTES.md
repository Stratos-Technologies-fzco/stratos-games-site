# Moto Rush: architecture notes

## What it is
A plain-JavaScript web game in one page. No bundler, no framework.

- `index.html`: all game code (one script), the HTML for every screen, and the CSS.
- `gameConfig.js`: every tunable number for the newer systems (hazards, weather, slide, sand, boosts). Change a value and reload.
- `vendor/three.min.js`: Three.js r152 (global build). Colour management is off, so colours are used as written.
- `fonts/`: Barlow and Barlow Condensed, bundled so the game works offline.
- `riders/`, `tracks/`: small pictures used by the rider and track screens.

## How the game runs
- `frame()` is the loop. Each frame: `fxFrame(dt)` (eases, weather, time scale), then the simulation in fixed 1/60 s steps (`stepSim`), then `render()` and the 2D overlay (`fxDraw`).
- The road is one long looping list of segments (`segs`). The player's position is `pos`, which wraps at `L`. The 3D road, the fence, the scenery and the traffic are redrawn every frame from the player's point of view.
- `stepSim(dt, rdt)`: `dt` can be slowed for slow motion, `rdt` is always the real step. Anything that must follow the real clock (time, missions, lap timing) uses `rdt`.
- Traffic: 44 pooled cars. Rival riders (Lap Race) are baked meshes, one draw call each near the player and one instanced mesh far away.
- Saving: `store` writes `moto.*` keys in localStorage. New keys so far: `reduceFx`, `qual`, `track`, `tracks`, `trackBest`, `lap.best.<theme>`, `lap.pos.<theme>`. No old key was renamed.

## The road plan (the important idea)
`fxPlan(seed)` runs when a run starts. It lays out boost pads, coin trails, hazards and weather zones at fixed places along the loop, using a random generator seeded from the run's seed. For the Daily Run the seed comes from the date, so everybody gets the same road. Nothing is spawned from the player's speed or timing.

A hazard picks what it is when it comes into range (`hzResolve`), using the current theme's weights, and obeys `fairBlock()`: at least one of the four lanes is always free.

## Where new features hook in
| Feature | Where |
| --- | --- |
| New hazard type | `gameConfig.js` weights, `hzResolve`, `hzStep`, a mesh in `init3D` and a block in `render` |
| Power-ups, crates, ramps | add items in `fxPlan`, check them in `fxStep`, draw them next to the hazard meshes |
| Heat meter, zones | `heatStep`, `zoneTraffic`, `zoneTheme`; numbers in `gameConfig.js` |
| Police, bosses | `policeStep`, `bossStep` (bosses are planned in `fxPlan`) |
| Bike abilities | `useAbility`, `CFG.abilities` |
| Daily board and ghost | `Board` (swap its two functions for a server), `dGhost*` |
| Lap clock, rivals, ghost | `lapStep`, `lapGhost*`, `roadFit` (wide road) |
| New sound | `sfxNoise` / `sfxBass` helpers next to `thump()` |
| New particle | `fxSpawn` and the draw loop in `fxDraw` |

## Quality and accessibility
- Quality setting (button on the menu): auto, low, high. Auto drops to low on a slow phone by itself; low and high stay put.
- "Reduce effects" switches off slow motion, flashes, colour split and extra shake, and cuts the particles.
- Sounds are quiet and soft on purpose, and sound starts off.

## Decisions
- The game stays a single `index.html` plus one config file. Splitting it into modules would be a big risky change; the systems are separated by functions and comments instead.
- Tests run in headless Chrome through a small hook (`window.__moto`, used only for checks). There is no test runner in the repo.
- The documents live in `docs/` inside the game folder, because only this folder may be changed.
- Police: being caught uses the shield first; without one the run ends (the usual second chance is still offered).
- Lap Race road is 1.5 times wider. `playerX` stays in road halves, and `lk` converts body widths, so endless rides are unchanged.
- Save version 2 (`moto.v`): only new keys were added (`xp`, `ghost.<track>`, `dghost`, `board`); nothing old is rewritten.
- Self-test: `docs/selftest.js`, pasted into the browser console (Daily road, free road, checkpoint clock, time up, save version).
