# Saga UI: plan and result

The brief was "make Crystal Quest look and feel like a top saga match-3" using the saga-redesign screens.
The brief assumed React, Phaser and a server. This game is plain HTML, CSS and JavaScript with no server, so the
**current game was restyled** rather than rewritten. Level data, move rules and shop prices are unchanged.

## Screen to code

| Design screen | Where it lives |
|---|---|
| Home | `home()` in `js/game.js`; `.home`, `.rails`, `.hero`, `.luma`, `.nav` in `saga.css` |
| Saga map | `map()` in `js/game.js`; road maths `sagaPoints` / `sagaPath` in `js/ui.js`; `.saga`, `.node`, `.pin`, `.worldbanner` |
| Level start | `showIntro()`; `.ribbon`, `.trio`, `.goaltiles`, `.strow` |
| Gameplay | `startLevelNow()`, `setHud()`, `layout()`; `.hud`, `#board`, `.t`, `.spell`, `.boosters` |
| Level complete | `showWin()`; `.card.win`, `.winbody`, `.rewards` |
| Out of moves | `showLose()`; `nearMiss` in `js/ui.js`; `.miss`, `.progs`, `.offer` |
| Crystal Wheel and streak | `spinScreen()`, `spinNow()`; rules in `js/spin.js`; `.wheel`, `.streak` |
| Components and icons | `openModal()`, `pill()`, `sqBtn()`; inline SVG icons in `js/ui.js`; buttons, pills, popups in `saga.css` |
| Home and map scenery | `js/scenery.js`: castle, mountains, moon, hills and plants drawn as SVG, with its own colours and plants for each of the five worlds; `.scene`, `.sky`, `.deco` |
| Praise words | `js/celebrate.js`: Good, Nice, Brilliant, Amazing, Dazzling, Crystal-tastic (smallest to biggest) |
| Crystals v2 | `assets/crystals_v2/`, `GEM_ART_VERSION` in `js/sets.js`, `extras/tools/gen_crystals_v2.py` and `gen_crystal_sets.py` |

Fonts (Lilita One, Nunito) are self-hosted in `assets/fonts/` with their OFL licences.

## Eldrin's Spell (new rule, in `js/engine.js`)

- Meter 0 to 100. Only the player's own swaps charge it: +8 per cascade step, +12 per special crystal set off, +10 per special crystal made. Boosters do not charge it.
- When full, the star button turns up to 3 plain crystals into Lightning, Thunder or Bomb crystals. It costs no move.
- Choices use the level's seeded random numbers, so the same seed and actions give the same board. It is saved with a resumed level.
- Shown from level 3 and in the daily puzzle. A tip appears the first time it fills.
- Measured with a bot that plays the hint (levels 3 to 100, 6 seeds): it casts about once every two games, and the win rate moved from 35.5% to 38.8%.

## Crystal Wheel (new, in `js/spin.js`)

- One free spin a day. The day is the website's clock (the time stamp on a reply for the game's own page), counted in UTC, so it changes at 05:30 in India and 04:00 in the UAE. Changing the phone's date or time zone gives nothing.
- The wheel needs the internet. Without it, it says so and offers Try again; the rest of the game works as before.
- The game has no server of its own, so the prize is still picked on the device, and someone who edits the saved game by hand could cheat. The daily gift, streak and daily puzzle still use the phone's date.
- The prize is saved before the wheel turns, so reloading cannot give a second spin.
- Chances out of 100: 30 coins 24, 50 coins 20, 100 coins 12, Hammer 14, Shuffle 13, Lightning Strike 11, Ruby Starter 4, Jackpot (250 coins and a Magic Wand) 2.
- Average about 34 coins a day plus under half a booster.

## Where it differs from the brief

- No React, Phaser, Tailwind, texture atlas, typed event bus or `ENGINE_API.md`.
- No lives: the top bar shows stars and coins.
- Home side buttons show only features that exist (Free spin, Daily gift, Daily puzzle, Gems). No Trail, Royal Path or Leaders.
- The brief has four praise words and the game has six steps, so Good and Amazing were kept beside Nice, Brilliant, Dazzling and Crystal-tastic.
- Out of moves keeps the existing second chance (free, or Stratos Coins). There is no new rewarded-video button.
- The saga map scrolls inside its own box. The page itself does not scroll.
- The scenery is drawn for this game in the style of the mock-ups, not copied from them.

## Checks

- `node tests/*.test.js` (one file at a time), including `tests/saga.test.js` for the spell, wheel, road and near-miss line.
- `tests/browser/layout.js`, `celebrate.js`, `sets-e2e.js` with a local web server (`GAME_URL`).
