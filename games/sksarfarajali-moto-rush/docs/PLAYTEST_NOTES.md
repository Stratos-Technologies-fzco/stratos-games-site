# Playtest notes

All checks so far ran in headless Chrome (software graphics) at a phone portrait size (500 x 900), a phone landscape size (640 x 360) and a desktop size (900 x 560 and larger). Nobody has played this on a real phone yet.

## Checks that pass
- **Same road:** the Daily Run plan is identical when started twice; a normal run gets a different plan each time.
- **Fairness:** 30 000 random hazard layouts, none left every lane blocked.
- **Oil:** the bike slides sideways for about a second and does not crash. Steering answers slowly.
- **Sand:** top speed drops to about 55 per cent, no crash.
- **Barricade and cones:** crash if you ride into it, safe if you steer round. A rock in your lane crashes you once it has landed.
- **Weather:** fog cuts sight from 262 to about 100; rain adds streaks and spray; steering gets slower inside a zone.
- **Quality button:** auto, low, high cycle and are saved.
- **Regression:** endless, Daily, the demo, track select, Lap Race (full 3 laps), crash and revive, resume, and the earlier effects all run with no console errors. Draw calls stay around 65 to 71.

## Known issues and things to look at on a real phone
- Oil and sand patches are drawn flat on the road and look thin from far away; they grow as you get close.
- The hazard timing and the oil slide strength are first guesses. Change them in `gameConfig.js`.
- Frame rate on a mid-range phone has not been measured; auto quality will drop the effects on a slow phone.
- Not built yet: tunnel sections inside other tracks, ramps and stunts, power-ups, crates, shortcuts, the heat meter and zones, police chase and boss events, bike personalities, leaderboard and ghosts.
