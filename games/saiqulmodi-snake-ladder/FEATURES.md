# Snake Ladder: game features

**Play (phone):** https://stratos-family-staging.vercel.app/play/snake-ladder/
**Folder:** `stratos-games-site/games/saiqulmodi-snake-ladder/`
**Version:** game commit `9de9c8ef` on `staging` (11 Dec 2026). It goes live on stratos.games at the Saturday release if issue #33 shows ✅.

---

## 1. Goal: a two-player game
- **🔴 Red team vs 🔵 Blue team** on one phone or laptop.
- Each team has **one frog and one live snake** of its own colour.
- Race your frog from **1 to 100**, then on to **200, 300 … with no end**, for as long as both players want to play.
- Playing alone? **🤖 vs Computer** (section 4c). Want the board game you grew up with? **🎲 Classic** rules (section 4d).

## 2. Turns: the hands swap after every roll
- **Player 1 rolls for the 🔴 frog** while **Player 2 steers the 🔵 snake** to catch it.
- After the roll, the dice passes: **Player 2 rolls for the 🔵 frog** and **Player 1 steers the 🔴 snake**.
- The active team is shown by a glowing HUD pill, a coloured dice button and a pulsing ring around its frog.
- Each frog stands on its own half of a square (red on the left, blue on the right), so both always show.

## 3. Dice
- **Two dice**, so the frog moves **+2 to +12** squares.
- Roll with **R / Space**, the **🔴🎲 R** button, or the big **🎲** button on a phone.
- The frog **hops square by square**, so every move is easy to follow.
- Each square moved gives **+25 points**.
- A second press while the frog is still moving is ignored.

## 4. Live team snakes (the hunters)
- At the start of each turn, the **opponent's snake appears just behind the moving frog** (2 squares back).
- It has a **1.2-second head start pause** and then moves at the **same speed as the frog** (one square per dice step).
- **Steering:** hold a **finger or the mouse** on the board (the snake crawls there and stops), or use the **Arrow keys / WASD**.
- **Catch:** if the head reaches the frog during its move, the frog **drops 10 squares** (−25 points per square). Its move stops and the dice passes on.
- Each catch makes that team's snake **3 pieces longer** (it starts at 22 and can reach up to 46).
- The snake takes its team's colour (a red or blue rainbow).
- **More snakes with more points:** for every **500 points** the moving frog's team has, the hunting team gets **1 more live snake** (500 = 2, 1000 = 3 …, at most **5**). Extra snakes start a few squares behind and ahead of the frog. A new one shows **"🔴🐍 Red got a new live snake! 🐍×N"**, even in the middle of a move.
- **Steering several snakes:** one is steered at a time (a pulsing ring around its head). **Q** or the **🐍⇄** button switches to the next one. Any of them catches the frog.
- The 500 and the 5 are `LIVE_SNAKE_EVERY` and `LIVE_SNAKE_MAX` at the top of the script.

## 4b. 🌐 Online: two phones, one room code
- **Phone A** taps **🌐➕** on the home screen and gets a **4-digit room code** (for example 🌐 4821). Phone A is **🔴**.
- **Phone B** taps **🌐🔢**, types the code, and the game starts on both phones. Phone B is **🔵**.
- Each phone **rolls only for its own frog** (the dice is bright only on the phone whose turn it is) and **steers only its own team's snakes** (finger, arrows / WASD, Q / 🐍⇄).
- Phone A runs the game and sends the board to phone B about 20 times a second; phone B sends its taps and steering. The two phones talk directly (PeerJS, file `peerjs.min.js` in this folder, MIT licence). The free PeerJS server is only used to find the other phone by its code. **No account, no key, no sign-up.**
- **🏠** leaves the room; the other phone goes back to the home screen with **📶❌**. The same happens if the link breaks. Same-screen **▶** is always there.
- **🔄 Reset** works from either phone. **⏸ Pause** is off online.
- **No Stratos Coins online** (Stratos rule): no ↩ second chance and no 🎶 flute; the analytics events get an `online_` name (`online_level_start` …), so they never pay coins.
- Online games are **not saved** for Continue, so they never overwrite the same-screen game.
- A strict network (some offices / mobile carriers) can block a direct link between two phones; then 📶❌ shows and the players use same-screen play.

## 4c. 🤖 vs Computer: play alone (added 11 Dec 2026)
- Home screen: **▶ 🤖 vs Computer** (the default) and **▶ 👥 2 Players** (the same-screen game, unchanged) on one row.
- You are **🔴 Red**; the computer is **🔵 Blue**, called **"Computer"** in toasts, the dice text and the result card. Online play stays Red vs Blue.
- **Its turn:** it rolls by itself about **1.1 s** after its turn starts. The dice button is dimmed (opacity 0.35) and shows **🤖🎲**; tapping it or pressing R / Space does nothing. You steer your 🔴 snake to catch its frog.
- **Your turn:** its blue snake hunts your frog (`cpuSteer()`, hooked into `steerInput()`, which returns a target and a speed multiplier `mul`):
  - re-aims every **0.35 s** at your frog with a small miss (about ±0.35 of a square);
  - your frog standing still: no movement for the first **2.5 s** of the turn, then **15%** speed;
  - your frog hopping: **78%** speed, faster when you lead and slower when you are behind, kept between **60% and 92%**;
  - with several live snakes it switches to the one closest to your frog every **0.8 s**; you cannot use 🐍⇄ while it hunts.
- **Fair play:** second chance, shield and flute are never offered for the computer's frog. The daily challenge counts only your moves (catches only by your snake). When the computer reaches a hundred it sends `cpu_hundred`, not `level_complete` (no Stratos Coins), and is not saved in Top 5.
- Events in this mode send `players: 1, mode: 'cpu'`. Save and Continue remember the mode (`cpu: true`); the Continue button shows 🤖 instead of 🔵.

## 4d. 🎲 Classic rules (added 11 Dec 2026)
- A small **✨ Stratos / 🎲 Classic** switch above the Play buttons; **Stratos** (the game above) is the default. On a sideways phone it is one button that flips with a tap.
- **One die** (1 to 6). A **6 gives another roll**.
- A **fixed board** of snakes and ladders that never moves (the classic layout). No live snakes, stars, boss snake, lily pads, swap star, flute or bought shield.
- You must **land exactly on 100**: a roll that goes past it **bounces back** by the extra squares.
- The **first frog on 100 wins** and the game **ends** with a winner card (**▶ Play again** keeps Classic, **🏠 Home**). No endless hundreds.
- Works with both **vs Computer** (the computer just rolls) and **2 Players**. Not online.
- Events: `level_start` with `mode: 'classic'`. A human win sends `game_over` with `won: true` (pays Stratos Coins); a computer win sends `game_over` with `won: false` (no coins). No `level_complete` in Classic.
- The daily challenge and Top 5 are for Stratos rules only. Continue remembers Classic (`classic: true`, the button shows 🎲 Classic); the save is cleared when someone wins. The second chance after a long snake slide is still offered.

## 5. Idle snakes: enemies of both frogs
- **9 snakes** show a **clear, outlined head with eyes and small fangs** in the middle of their square; the short body under it is faded and the tail is hidden.
- Landing on a snake head **slides the frog down to the tail square** (−25 points per square lost).
- **Moving snakes:** every **3 seconds**, one snake sinks and pops up somewhere new.

## 6. Ladders: friends of both frogs
- Ladders are **short (10 to 20 squares, 1 to 2 rows)** and drawn as a **faint thin sketch**, so they never cover the board.
- Landing on a ladder's foot (green ring with ⬆) **climbs it** with a chime and **+200 points**.
- **Wobbly ladder:** every **7 seconds**, one ladder grows into a new spot.

## 7. ⭐ Bonus stars 1 to 6
- **8 colourful stars** sit on random squares, each showing its **value from 1 to 6**. Bigger values make bigger stars.
- Landing on a star **or hopping over it** during a dice move pays **value × 100** (⭐1 = +100 … ⭐6 = +600).
- **🔗 Chain:** two or more stars in one move pay +25% extra for each further star.
- A collected star bursts, and a new one appears somewhere else, so there are always 8.

## 7b. 🪷 Shield lily pads
- **3 lily pads** sit on free squares (no snake, ladder, star or frog).
- **Landing** on one gives that frog **1 🛡 shield** (max 1), shown as a **glowing green ring** around the frog.
- The shield **blocks the next snake hit**: an idle snake head, a live snake or the boss snake. Then the pad that gave it moves to a new free square.
- `SHIELD_PAD_COUNT` and `SHIELD_MAX` at the top of the script.

## 7c. 🟣⭐ Swap star
- **Every 8 turns** a purple ⇄ star appears on a free square and stays **3 turns** (dots under it count down).
- Landing on it **or hopping over it** swaps the two frogs' squares when the move lands, with a **Swap!** message. Scores and shields stay with each frog.
- `SWAP_STAR_EVERY` and `SWAP_STAR_TURNS` at the top of the script.

## 7d. 👑🐍 Boss snake
- Lives on **squares 90 to 99** (tinted red), drawn like the idle snakes but bigger, with a crown and a red ring.
- **Moves 1 to 2 squares by itself every turn**, back and forth.
- If it lands on a frog, or a frog lands on it, that frog goes to **square 70** (−25 points per square). A 🛡 shield blocks it.
- `BOSS_MIN`, `BOSS_MAX`, `BOSS_SEND_TO`, `BOSS_STEP_MIN`, `BOSS_STEP_MAX` at the top of the script.

## 7e. 🎯 Daily challenge and streak
- One goal a day (`DAILY` in the script): stars, ladders, snakes hopped over, catches or lily pads. Counted on this phone, same-screen games only.
- Done on days in a row = 🏅 streak. **One missed day is forgiven** per streak. It gives no points and no coins.

## 7f. 🏁 Result card after each 100
- Shows who leads and, for both frogs: square, points, stars collected, snakes dodged, times caught, plus the best score to beat.
- Same screen: the game waits for **Keep going**. Online: it shows 5 seconds on both phones and the game goes on.

## 7g. 🛡+ Buy a shield
- Costs one Stratos Coins `boost` (the site sets the price). For the frog whose turn it is, max 1 shield. Never online.

## 8. Endless hundreds
- Reaching **100 pays +1000** and fireworks. The frog then hops on to **101** (square 1 of the next hundred).
- The **first frog into a new hundred brings a fresh board** of snakes and ladders, which grows in for both frogs.
- The square numbers follow the active frog's hundred (101 … 200, 201 … 300 …).
- **No game over.**

## 9. 🔄 Reset: fresh game, scores kept
- A **🔄** button in the top bar.
- **Tap twice:** the first tap shows 🔄❓ for 2.5 seconds, the second tap resets. A stray tap does nothing.
- Both frogs go back to **square 1** on a **brand-new random board** with new stars. **Both scores are kept** and red rolls first.

## 10. Board
- **Daily board:** today's date sets the 7 ladders and 9 snakes, the same for every player (each new hundred has its own daily layout).
- The board fills the screen on a phone and on a laptop, with **no scrolling**.
- A frog's square is tinted in its team colour.

## 11. Controls
| Action | Laptop | Phone |
|---|---|---|
| Roll dice (active frog) | R / Space or 🎲 R | 🎲 button |
| Steer your snake (other player) | Arrow keys / WASD or mouse | Hold a finger on the board |
| Switch to your next live snake | Q or 🐍⇄ | 🐍⇄ button (next to 🎲) |
| Online: make a room / join a room | 🌐➕ / 🌐🔢 on the home screen | same |
| Reset (scores kept) | 🔄 twice | 🔄 twice |
| Pause | P or ⏸ | ⏸ |
| Mute | M or 🔊 | 🔊 |
| Save and go home | H / Esc or 🏠 | 🏠 |

## 12. Teaching while playing, symbols only
- The dice button **pulses** until the first roll.
- **One-time picture tips** cover rolling, steering the snake, turn swaps, catches, stars and hundreds.
- No sentences on the screens, only symbols and numbers.
- The home screen goal reads **🔴🐸 🆚 🔵🐸 ➜ 🏁 100 ➜ 200 ➜ ♾️**, with picture cards for each rule.

## 13. Saving and coming back
- Everything saves after every move: both frogs' squares, hundreds and scores, the turn, the board and the stars.
- **▶ 🔴 N · 🔵 M** on the home screen continues exactly where you left off.
- **🏆 Top 5** scores (one row per frog per game, updated at each hundred) and a **🔥 daily streak**.

## 14. Stratos Coins
- **Earn:** automatic from the Stratos events (first play, and each hundred finished counts as a level).
- **Spend, always the player's choice:**
  - **↩ Second chance** (`continue`): offered once after a drop of 10 or more squares; it takes that frog back up.
  - **🎶+ Flute** (`boost`): the next snake head is harmless.
- Without Stratos the game plays normally.

## 15. The 6-second rule (hover clip, Stratos rule #71)
- Every Stratos game must have a **6-second silent clip of real play** (`preview.mp4`, 480 × 300). It plays when a mouse rests on the game's tile on stratos.games.
- **No clip, no launch:** the staging check holds back a game without one.
- The clip must show **only real play**: no menus, loading screens or "game over".
- Snake Ladder's clip shows both frogs rolling and the team snakes hunting, with the short faint ladders (remade 22 Nov 2026). It was made with:
  `python tools/make_clip.py saiqulmodi-snake-ladder --steps "click:▶; wait:3000; key:r; hold:ArrowUp:1300; mark; …"`
  (`mark` = where the 6 seconds start; it was moved later so the menu is not in it).
- Remake the clip after any big change to how the game looks.

## 16. Stratos rules met
- Analytics: `level_start`, `level_complete` (each hundred) and `game_over`, plus `reward_offered` / `reward_taken`; vs Computer adds `mode: 'cpu'` and `cpu_hundred`; Classic adds `mode: 'classic'` and `game_over` with `won`.
- Soft sounds with a mute button. No sign-up, no outside scripts, works offline.
- Glow effects switch off on slow phones.
- Real cover (800 × 500, from play), the 6-second clip, and a 300-word page text in `game.json`.
- `tools/check_games.py`: **✅ goes live**, every column ✅.

## 17. Change history
| Date | Commit | What changed |
|---|---|---|
| 21 Nov 2026 | `2a94fe0` | One frog, steering, hop, gems, hunting snake (the old single-player game) |
| 22 Nov 2026 | `d4bdd6b` | Two-player redesign: 🔴/🔵 frogs, two dice, live team snakes (hands swap every roll), idle snake heads only, ⭐1-6 stars, endless hundreds, 🔄 Reset with scores kept, new page text, cover and clip |
| 22 Nov 2026 | `30a727f` | This features file added to the game folder |
| 22 Nov 2026 | `21f5d87` | Ladders short (10-20 squares) and faint thin lines; idle snake heads bigger, outlined and on the square centre with a faded body; new cover and clip |
| 23 Nov 2026 | `a7b37f5` | 9 idle snakes instead of 7 (`IDLE_SNAKE_COUNT`); a moving snake never lands on a star |
| 23 Nov 2026 | `a678262` | Extra live snakes: +1 per 500 points of the moving frog's team, max 5; Q / 🐍⇄ switches the steered snake |
| 23 Nov 2026 | `f0bbcbb` | 🌐 Online on two phones with a 4-digit room code (PeerJS, no account); no coins and no save online; page text updated (9 snakes, extra snakes, online) |
| 24 Nov 2026 | (published 2 Dec) | 🪷 shield lily pads, 🟣⭐ swap star, 👑🐍 boss snake (90-99 ➜ 70); "Red/Blue got a new live snake!" message; stars never on a snake square; `ONLINE-PLAN.md` (PeerJS vs Firebase vs Supabase) |
| 3 Dec 2026 | (#115) | Rules, tips and buttons in words, big bright board numbers, every button 44 px or more, Top 5 behind a 🏆 button; daily challenge with streak, result card after each 100, shield for Stratos Coins |
| 11 Dec 2026 | `605ac81c` | 🤖 vs Computer mode: the computer rolls for 🔵 and steers its snake at your frog; fair-play rules; Continue remembers the mode |
| 11 Dec 2026 | `9de9c8ef` | 🎲 Classic rules option: one die, fixed board, a 6 rolls again, exactly 100 wins, winner card; ✨ Stratos / 🎲 Classic switch on the home screen |
| 12 Dec 2026 | (this commit) | Both modes added to this features file |
