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
- Ramps, power-ups and the gold lane are in endless and Daily rides only, not in Lap Race.

## Jumps and power-ups: checks that pass
- A clean jump scores +60; a held backflip +400; a held 360 spin +300; letting go halfway through a flip crashes.
- Jumping over a car is safe; landing on one crashes.
- Shield absorbs one hit; magnet pulls coins from a far lane; score x2 doubles; bullet time runs at half speed; the crate pays out.
- The Daily Run has the same ramps, power-ups and gold lane every time.
- Crash-with-nothing-to-see cases: a car from behind, a rock still in the air and a second chance all behave.

## Heat, police, bosses, abilities, ghosts and the wide lap road: checks that pass
- Heat builds, drops to zero on braking, resets on a crash; zones change the banner, traffic and light.
- A checkpoint adds 15 s; an empty clock shows TIME UP and pays a small amount. A bot finished a full race with traffic on the wide road in 1st with one crash and 46 s left.
- Police: the chase can be escaped at full speed; braking gets you caught. Convoy: the gap lane gets through, the trucks crash you. Duel: reward when ahead at the end.
- Abilities: dash, phase and drift trigger and cool down; the button is hidden on bikes without one.
- Daily Run road, bosses and tunnel are identical when started twice. An old save keeps coins, bikes, upgrades and streak.
- Older checks (hazards, jumps, power-ups, invisible-crash cases, resume, demo, track select) still pass.
- Screens looked at: 794 x 375 (phone, sideways) and desktop sizes.

## Still to try on a real phone
- Whether the controls complaint is gone (it could only be reproduced in parts).
- Frame rate, especially a Lap Race with six full riders.
- Is the Lap Race clock too generous? Is the police chase too easy at full speed? Numbers are in `gameConfig.js`.
- Phone held upright was not rechecked in this round.
- Music pulse and siren loudness.

## Simplified or not built
- Zones follow distance; there are no real forked shortcuts, so a police chase is escaped by staying ahead.
- Ghosts are your own only, on this device. The Daily board is local too (no server); `Board` in the code is the one place to connect a server. No friends' ghosts.
- XP shows a rank but unlocks nothing yet.
- Boss events: one convoy or duel is usually all a road holds.
- A resumed Daily ride has no ghost, because it starts half way.
