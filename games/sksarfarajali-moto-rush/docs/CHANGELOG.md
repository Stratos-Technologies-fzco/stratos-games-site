# Changelog

## Heat, zones, checkpoints, police, bosses, bike abilities and ghosts
- **Heat meter:** builds while you ride fast, with near misses and stunts; braking cools it, a crash clears it. Four levels pay x1, x1.25, x1.5 and x2, with busier traffic and a soft pulse when sound is on.
- **Zones:** every 1500 m a banner, busier road, more hazards and light that slides toward night. One tunnel section on endless and Daily roads.
- **Lap Race:** a wider road with all six riders side by side on the grid, a countdown clock topped up at three checkpoints a lap, rival personalities (aggressive, cautious, nitro), light rubber-banding, a ghost of your best lap, and XP ranks.
- **Police chase:** can start at heat level 4. Stay ahead for 18 seconds for a large reward. Caught: the shield goes first, otherwise the run ends.
- **Boss events:** a truck convoy with one gap, or a 15 second duel with a rival who also has to get round traffic.
- **Bikes:** Rover has a wider near-miss window, Falcon R a lane dash, Viper S a short invincible burst, Phantom X more top speed with heavier steering, MotoRush RR a drift and a longer nitro tank. Abilities use one button or the E key.
- **Daily Run:** today's top scores and a ghost of your best run, kept on this device.
- **New daily missions:** jumps, heat, police escape, boss events. Confetti for new bests, streaks and finishing all missions.
- **Fix:** nitro and left/right sometimes not answering. A held finger now survives a respawn, nothing stays stuck after switching away, nitro works from low speed, oil and rain take away less steering, and the screen says when left and right are tricks (in the air).
- **Fix:** the end screen and the garage no longer sit under the top buttons.

## Jumps, tricks, power-ups and the gold lane (staging)
- **Fix:** crashes with nothing to see. Traffic no longer rear-ends you, a falling rock only hits once it has landed, a second chance or a resumed ride starts on a clear road, hazards stay readable in fog, and items just behind the start line no longer count as hit on the first frame.
- **Ramps and air tricks:** hold left for a backflip, right for a 360 spin, NITRO for an air wheelie. Clean landings pay points and refill nitro; stunt chains stack with near-miss combos. Let go close to a full turn and the bike finishes it. Landing badly or on a car crashes you. Big jumps play in slow motion.
- **Power-ups:** magnet, shield (one hit, separate from the second chance), score x2, bullet time, nitro refill and a mystery crate. Each has its own shape as well as colour, and a timer chip on screen.
- **Gold lane:** an outer lane with double coins and oil that pays more while you stay in it (a simple form of a shortcut: this road has no separate branch).
- **Risky coins:** double coins beside some hazards, and coins hanging over ramps.

## Adventure update (staging)
- **Config file:** `gameConfig.js` holds the numbers for hazards, weather, slide, sand and boosts.
- **Same road for everyone:** boost pads, coin trails, hazards and weather are now planned from the run's seed at fixed places. A Daily Run is the same road for every player.
- **New road hazards:** oil slicks (the back steps out for about a second), sand drifts (slow you, never crash you), barricades with cones (lane blocking, a gap is always left), and falling rocks in the Alpine Pass (a red ring shows where the rock will land). A fairness rule always leaves at least one open lane.
- **Weather zones:** rain and fog patches on Neon Night, Alpine Pass and Rainy Harbour. You see less and steer with less grip. Rain adds streaks and spray.
- **Particles:** tyre smoke and sparks on hard steering and braking, dust on the desert road, snow spray on the alpine pass, wet spray in rain.
- **Sound:** a soft whoosh on near misses and on nitro, a low thump at nitro start, skid and sand sounds, a rock thud, and a quiet ambience for each environment.
- **Nitro:** a quick red and blue colour split when nitro starts.
- **Quality setting:** auto, low or high, saved in `moto.qual`.

## Earlier updates
- Redesign (race bikes, riders, road, HUD, menus), six riders, six tracks, speed effects (nitro burst, near-miss slow motion, slipstream, boost pads and coin trails, crash cam), Lap Race with five rivals, realistic wipeout, About button, Lap Race missions.
