# UI and gameplay improvements (5 December 2026)

Source: `Stratos_Drop_Zone_UI_Gameplay_Improvement_Prompt.md` and the UI redesign mockup.

## A. Input and onboarding
- The game canvas takes focus on load. A **Click to play** card appears at the start of a match (desktop), with a **Play full screen** button.
- The first click on the game is no longer swallowed by the mouse-lock request: it shoots.
- The controls panel appears by itself the first time only and fades after about 10 s. **?** or **F1** (the **?** button on touch) brings it back.

## B. HUD
- Laid out as in the mockup: minimap top left with phase timer and zone name, storm timer and compass top centre, Alive / Kills / Tokens top right with the kill feed below.
- Separate **Shield** and **Health** bars with numbers, flashing on damage.
- Hotbar: gold raised active slot, rarity strip, dimmed empty slots, larger icons. Ammo bottom right with a red pulse at 25% or less and a **Reload** prompt when empty.
- Tips sit above the hotbar, hide after 6 s and show once per match.
- Name and distance above enemies you can see.
- Layouts for 1280x600 and phone landscape.
- **Bug fixed:** since the move to Preact 11, plain numbers in inline styles were ignored, so the crosshair gap, damage numbers and some positions never applied.

## C. Firing feel
- Muzzle flash (60 ms), tracers, ejected shells and impact particles by surface (ground, water, tree, hard surface, enemy). All come from fixed pools (`render/fx.ts`).
- Per-weapon camera kick and shake, rising recoil, dry-fire click, automatic reload on an empty magazine, reload bar under the crosshair.
- Red hit marker and damage numbers for headshots and the final blow, yellow otherwise.
- Aiming zooms, tightens spread and slows movement. New setting: aim assist for mouse and trackpad (off by default).
- The weapon recoil animation, reload animation, enemy hit flash, hit reaction and per-class fire sounds already existed and are kept.

## D. Gameplay
- Every named place has a gun within about 36 m. Three extra guns appear where you land.
- Until you carry a main weapon, a gold arrow with distance and a minimap ring point to the nearest good gun.
- Three bots (two in your first matches) head your way for the first 75 s after landing. A red arrow warns of an enemy within 45 m.
- 55 small clusters of cover in open ground, and more contrast between grass and shadow.
- Pulsing screen edge outside the safe zone; the next safe zone is filled and labelled on the big map.
- The results screen says what Tokens and Shards are for.
- Training: bots are on by default, start 18 to 28 m away, are Easy, and do not fight each other.
- A solo match saved by the previous build cannot be continued, because the island and loot changed.

## E. Quality
- 86 automated tests pass. All six guns were fired in the browser: ammo went down, no console errors, 60 FPS on the desktop used for testing.
- Sniper and marksman rounds now share one shape and material instead of creating new ones per shot.

## Tuning values
All in `src/balance.json`.

`weapons.<id>.feel`

| Weapon | flash | shake | recoil rise | tracer (s) | tracers per shot | ejects shell |
|---|---|---|---|---|---|---|
| Kestrel P9 | 0.55 | 0.12 | 0.04 | 0.07 | 1 | yes |
| Hornet | 0.50 | 0.09 | 0.05 | 0.06 | 1 | yes |
| Scatter-12 | 1.15 | 0.45 | 0.02 | 0.09 | 4 | yes |
| Monsoon AR | 0.70 | 0.15 | 0.075 | 0.07 | 1 | yes |
| Ridgeline DMR | 0.85 | 0.30 | 0.02 | 0.16 | 1 | yes |
| Longwatch | 1.30 | 0.65 | 0 | 0.32 | 1 | yes |

Fire rate (`rpm`), `spread`, `recoil`, `damage`, `mag` and `reload` are on the same weapon lines.

`aim`: aimSpread 0.55, crouchSpread 0.7, moveSpread 1.8, airSpread 2.5, bloom 0.0012 per shot, scopeSpread 0.5, aimShake 0.5, aimRecoil 0.75, aimMoveSpeed 0.65.

## Not completed, or different from the request
| Item | Reason |
|---|---|
| **H** does not reopen the controls panel | H is already Heal. Use ? or F1 |
| Full screen is not automatic | Browsers only allow it after a click, so it is a button on the Click to play card |
| No allocation-free shooting path | Effects are pooled, but the older ballistics maths still creates short-lived vectors for each shot |
| 60 FPS on a mid-range laptop not confirmed | Measured on the development desktop only |
| Phone layout not tried on a real phone | Checked at 844x390 by emulation |
| Sound feel not checked by ear | Tests ran without listening; sounds are synthesised, as before |
| No new hills or ground shapes | Ground variety is colour and added cover; reshaping the terrain would move every building and loot point |
| Shards cannot buy anything | There is no Shard shop or item list yet; the game now says so |

## Natural trees
- Broadleaf trees, palms and bushes are built in code: bent, tapered trunks with bark and limbs, crowns of many leaf-cluster cards with soft shading, and palms with drooping fronds and coconuts. Textures are painted at start-up, so nothing new is downloaded.
- Drawn as instances per 80 m area, with a light version beyond 85 m and on Low quality. They sway in the wind. On the development desktop: about 1.7 ms more per frame, still 60 FPS.
- Sizes match the old models, so hiding and bullet blocking behave as before.

## Walking and character motion
The rigged humanoid, walk / jog / sprint / crouch clips, upper-body aiming and ground foot placement already existed. Added or fixed:
- A pistol carried while moving now hangs from a swinging arm. Before, the gun pose froze the upper body.
- The walk cycle advances by distance travelled, and a planted foot holds its spot until it lifts.
- Hip bob, shoulder counter-twist, stronger lean into starts and stops, smoother blends into crouch and sprint.
- Backpack bounce, deeper idle breathing, wandering head look, idle movements sooner.
- A footstep sound and a puff (grass, sand, water or hard floor) on each real foot contact, also for survivors within 22 m.
- Longer neck, larger head, darker knee pads and sleeve cuffs.

Not done: no new Mixamo or Meshy model or clips (the existing Quaternius rig covers them); footstep puffs only for survivors close enough to have foot placement (25 m); not checked by ear.

## Natural rocks
- The three rock models are replaced by boulders built in code: rounded, broken faces, strata, grain and cracks, moss on the tops, darker at the base. Same size and the same collision as before, so cover is unchanged. A light version is drawn far away.

## Jumping
- Cause 1: the camera rose exactly with the survivor, so a jump barely showed on screen. The camera now follows only part of a jump.
- Cause 2: on the plane, the "Click to play" box covered the JUMP button, so the first click did nothing. The box now waits until you have jumped.
- Added a take-off sound and a small puff.

## Shooting after a reload
- Fixed: after the first magazine reloaded, the gun would not fire, reload or let you switch weapons. The reload timer finished slightly below zero and was read as "still reloading". Bots had the same fault, so they now keep shooting too.
- Fixed with it: firing during a shotgun's shell-by-shell reload now really breaks off the reload.
