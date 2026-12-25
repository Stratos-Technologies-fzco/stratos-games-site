# Snake Ladder: game features

**Play (phone):** https://stratos-family-staging.vercel.app/play/snake-ladder/
**Folder:** `stratos-games-site/games/saiqulmodi-snake-ladder/`
**Version:** game commit `3369c2d1` on `staging` (12 Dec 2026). It goes live on stratos.games at the Saturday release if issue #33 shows ✅.

---

## 1. Goal: a two-player game
- **🔴 Red team vs 🔵 Blue team** on one phone or laptop.
- Each team has **one 🐭 robot mouse and one 🐱 robot cat** of its own colour (section 4e shows how they look).
- Race your mouse from **1 to 100**, then on to **200, 300 … with no end**, for as long as both players want to play.
- Playing alone? **🤖 vs Computer** (section 4c). Want the board game you grew up with? **🎲 Classic** rules (section 4d).

## 2. Turns: the hands swap after every roll
- **Player 1 rolls for the 🔴 mouse** while **Player 2 steers the 🔵 cat** to catch it.
- After the roll, the dice passes: **Player 2 rolls for the 🔵 mouse** and **Player 1 steers the 🔴 cat**.
- The active team is shown by a glowing HUD pill, a coloured dice button and a pulsing ring at its mouse's feet.
- Each mouse stands on its own half of a square (red on the left, blue on the right), so both always show.

## 3. Dice
- **Two dice**, so the mouse moves **+2 to +12** squares (Classic: one die).
- Roll with **R / Space**, the **🔴🎲 R** button, or the big **🎲** button on a phone.
- A **big dice** tumbles in the middle of the board first (section 4e); then the mouse moves **square by square, 0.45 s a square**, so every move is easy to follow.
- Each square moved gives **+25 points**.
- A second press while the mouse is still moving is ignored.

## 4. Robot cats (the hunters)
- At the start of each turn, the **other team's cat appears just behind the moving mouse** (2 squares back).
- It has a **head start pause of about 3.4 s** (1.2 s × `SLOW`) and then moves at the **same speed as the mouse** (one square per step, `MOVE_STEP` = 0.45 s).
- **Steering:** hold a **finger or the mouse** on the board (the cat runs there and stops), or use the **Arrow keys / WASD**.
- **Catch:** if the cat reaches the mouse during its move, the mouse **drops 10 squares** (−25 points per square). Its move stops and the dice passes on.
- Each catch makes that team's cat's **tail longer** (the rule underneath is unchanged: the team's length starts at 22 and grows by 3, up to 46).
- **More cats with more points:** for every **500 points** the moving mouse's team has, the hunting team gets **1 more cat** (500 = 2, 1000 = 3 …, at most **5**). Extra cats start a few squares behind and ahead of the mouse. A new one shows **"🔴🐱 Red got a new cat! 🐱×N"**, even in the middle of a move.
- **Steering several cats:** one is steered at a time (a pulsing ring at its feet). **Q** or the **🐱⇄** button switches to the next one. Any of them catches the mouse.
- The 500 and the 5 are `LIVE_SNAKE_EVERY` and `LIVE_SNAKE_MAX` at the top of the script (the code still calls the cats "hunters" / "snakes").

## 4b. 🌐 Online: two phones, one room code
- **Phone A** taps **🌐➕** on the home screen and gets a **4-digit room code** (for example 🌐 4821). Phone A is **🔴**.
- **Phone B** taps **🌐🔢**, types the code, and the game starts on both phones. Phone B is **🔵**.
- Each phone **rolls only for its own mouse** (the dice is bright only on the phone whose turn it is) and **steers only its own team's cats** (finger, arrows / WASD, Q / 🐱⇄).
- Phone A runs the game and sends the board to phone B about 20 times a second; phone B sends its taps and steering. The two phones talk directly (PeerJS, file `peerjs.min.js` in this folder, MIT licence). The free PeerJS server is only used to find the other phone by its code. **No account, no key, no sign-up.**
- **🏠** leaves the room; the other phone goes back to the home screen with **📶❌**. The same happens if the link breaks. Same-screen **▶** is always there.
- **🔄 Reset** works from either phone. **⏸ Pause** is off online.
- **No Stratos Coins online** (Stratos rule): no ↩ second chance and no 🎶 flute; the analytics events get an `online_` name (`online_level_start` …), so they never pay coins.
- Online games are **not saved** for Continue, so they never overwrite the same-screen game.
- A strict network (some offices / mobile carriers) can block a direct link between two phones; then 📶❌ shows and the players use same-screen play.

## 4c. 🤖 vs Computer: play alone (added 11 Dec 2026)
- Home screen: **▶ 🤖 vs Computer** (the default) and **▶ 👥 2 Players** (the same-screen game, unchanged) on one row.
- You are **🔴 Red**; the computer is **🔵 Blue**, called **"Computer"** in toasts, the dice text and the result card. Online play stays Red vs Blue.
- **Its turn:** it rolls by itself about **1.1 s** after its turn starts. The dice button is dimmed (opacity 0.35) and shows **🤖🎲**; tapping it or pressing R / Space does nothing. You steer your 🔴 cat to catch its mouse.
- **Your turn:** its blue cat chases your mouse (`cpuSteer()`, hooked into `steerInput()`, which returns a target and a speed multiplier `mul`):
  - re-aims every **0.35 s** at your mouse with a small miss (about ±0.35 of a square);
  - your mouse standing still: no movement for the first **2.5 s** of the turn, then **15%** speed;
  - your mouse hopping: **78%** speed, faster when you lead and slower when you are behind, kept between **60% and 92%**;
  - with several cats it switches to the one closest to your mouse every **0.8 s**; you cannot use 🐱⇄ while it hunts.
- **Fair play:** second chance, shield and flute are never offered for the computer's mouse. The daily challenge counts only your moves (catches only by your cat). When the computer reaches a hundred it sends `cpu_hundred`, not `level_complete` (no Stratos Coins), and is not saved in Top 5.
- Events in this mode send `players: 1, mode: 'cpu'`. Save and Continue remember the mode (`cpu: true`); the Continue button shows 🤖 instead of 🔵.

## 4d. 🎲 Classic rules (added 11 Dec 2026)
- A small **✨ Stratos / 🎲 Classic** switch above the Play buttons; **Stratos** (the game above) is the default. On a sideways phone it is one button that flips with a tap.
- **One die** (1 to 6). A **6 gives another roll**.
- A **fixed board** of snakes and ladders that never moves (the classic layout). No cats, stars, boss snake, lily pads, swap star, flute or bought shield.
- You must **land exactly on 100**: a roll that goes past it **bounces back** by the extra squares.
- The **first mouse on 100 wins** and the game **ends** with a winner card (**▶ Play again** keeps Classic, **🏠 Home**). No endless hundreds.
- Works with both **vs Computer** (the computer just rolls) and **2 Players**. Not online.
- Events: `level_start` with `mode: 'classic'`. A human win sends `game_over` with `won: true` (pays Stratos Coins); a computer win sends `game_over` with `won: false` (no coins). No `level_complete` in Classic.
- The daily challenge and Top 5 are for Stratos rules only. Continue remembers Classic (`classic: true`, the button shows 🎲 Classic); the save is cleared when someone wins. The second chance after a long snake slide is still offered.

## 4e. 🎨 The new look (added 12 Dec 2026, in 4 parts)
- **Part 1, big dice** (`fb07e87a`): every roll (tap, R / Space or the computer) shows a big dice in the middle of the board, about 40% of its width: it tumbles **0.8 s**, lands and shows the number (two dice in Stratos, one in Classic), stays **0.7 s**, then shrinks into the dice box, and only then does the move start. Red dice for Red, blue for Blue / Computer, soft ticks and a soft clack. A tap on the board, the dice button or R / Space skips it. The cats wait while it shows, so it changes nothing in the rules. Online, the other phone plays the same animation.
- **Part 2, slow moves** (`0fccbc5f`): like a hand moving the piece. Each square takes **0.45 s** (`MOVE_STEP`, was 0.16 s): the piece lifts a little (its shadow stays on the board), moves over, and is put down with a small wobble and a soft tap. Ladder climbs go rung by rung along the ladder and snake slides follow the snake's body, at 0.45 s per square of length (at least 1.5 s). **Fair:** the cats' speed is one square per step and their head start and catch pause are scaled by the same factor (`SLOW`), so catching is no easier or harder; the lift is drawn only. Same for the computer.
- **Part 3, watercolour snakes and ladders** (`f8bda450`): full snake bodies from head to tail and full ladders, painted as soft watercolour (about **25%** opacity, a soft bleed edge, a darker dried rim, gentle colours). A snake or ladder **wakes up** (full colour and a glow, the snake shows its tongue) **only when a mouse lands on it and climbs the ladder or slides down the snake**: it glows while the mouse moves along it, **2 to 3 s** in full colour (`GLOW_MIN` / `GLOW_MAX`, at least 2 s even for a short one), then fades softly back to watercolour (about 0.6 s). Hopping over a ladder foot or a snake head, or a cat crossing the board, never makes anything glow, and only one glows at a time (changed `7e65247e`). Same in Stratos and Classic, vs Computer and 2 Players; online, the host's phone sends each glow so the other phone shows the same single glow. The slide follows the exact body that is drawn. Square numbers are drawn last, on top, with a soft dark edge.
- **Part 4, robot mouse and robot cat** (`3369c2d1`): game pawns with robot details (panel lines, bolts, a chest light). The **🐭 mouse** has big round ears with pink insides, whiskers, a thin swishing tail, an antenna with a blinking light and LED eyes. The **🐱 cat** has pointy ears, glowing cat eyes with slit pupils, whiskers, a curly tail, cheek bolts and forehead panel lines. Team colours stay (red mouse and cat, blue mouse and cat), drawn in the canvas and sized to the squares. Words changed: 🐸 frog ➜ 🐭 mouse and live snake ➜ 🐱 cat in the HUD, rule cards, tips, toasts, result and winner cards and `game.json`; board snakes stay 🐍. New cover and new clip.
- **Slow phones:** the dice shadow and shine, the watercolour bleed, rim and glow, and the cat's eye glow switch off by themselves when frames get slow (`lowFx`).

## 5. Idle snakes: enemies of both mice
- **9 snakes**, each a **full watercolour body from head to tail** in its own gentle colour, quiet at about 25% until a mouse slides down it (section 4e).
- Landing on a snake head **slides the mouse down along the snake to the tail square** (−25 points per square lost).
- **Moving snakes:** every **3 seconds**, one snake moves to a new spot and grows out from its head (Classic: the board never moves).

## 6. Ladders: friends of both mice
- Ladders are **short (10 to 20 squares, 1 to 2 rows)** and painted in **soft watercolour wood**, quiet until a mouse lands on the foot and climbs it (section 4e).
- Landing on a ladder's foot (green ring with ⬆) **climbs it** with a chime and **+200 points**.
- **Wobbly ladder:** every **7 seconds**, one ladder grows into a new spot.

## 7. ⭐ Bonus stars 1 to 6
- **8 colourful stars** sit on random squares, each showing its **value from 1 to 6**. Bigger values make bigger stars.
- Landing on a star **or hopping over it** during a dice move pays **value × 100** (⭐1 = +100 … ⭐6 = +600).
- **🔗 Chain:** two or more stars in one move pay +25% extra for each further star.
- A collected star bursts, and a new one appears somewhere else, so there are always 8.

## 7b. 🪷 Shield lily pads
- **3 lily pads** sit on free squares (no snake, ladder, star or mouse).
- **Landing** on one gives that mouse **1 🛡 shield** (max 1), shown as a **glowing green ring** around the mouse.
- The shield **blocks the next snake hit**: an idle snake head, a cat or the boss snake. Then the pad that gave it moves to a new free square.
- `SHIELD_PAD_COUNT` and `SHIELD_MAX` at the top of the script.

## 7c. 🟣⭐ Swap star
- **Every 8 turns** a purple ⇄ star appears on a free square and stays **3 turns** (dots under it count down).
- Landing on it **or hopping over it** swaps the two mice's squares when the move lands, with a **Swap!** message. Scores and shields stay with each mouse.
- `SWAP_STAR_EVERY` and `SWAP_STAR_TURNS` at the top of the script.

## 7d. 👑🐍 Boss snake
- Lives on **squares 90 to 99** (tinted red), drawn like the idle snakes but bigger, with a crown and a red ring.
- **Moves 1 to 2 squares by itself every turn**, back and forth.
- If it lands on a mouse, or a mouse lands on it, that mouse goes to **square 70** (−25 points per square). A 🛡 shield blocks it.
- `BOSS_MIN`, `BOSS_MAX`, `BOSS_SEND_TO`, `BOSS_STEP_MIN`, `BOSS_STEP_MAX` at the top of the script.

## 7e. 🎯 Daily challenge and streak
- One goal a day (`DAILY` in the script): stars, ladders, snakes hopped over, catches or lily pads. Counted on this phone, same-screen games only.
- Done on days in a row = 🏅 streak. **One missed day is forgiven** per streak. It gives no points and no coins.

## 7f. 🏁 Result card after each 100
- Shows who leads and, for both mice: square, points, stars collected, snakes dodged, times caught, plus the best score to beat.
- Same screen: the game waits for **Keep going**. Online: it shows 5 seconds on both phones and the game goes on.

## 7g. 🛡+ Buy a shield
- Costs one Stratos Coins `boost` (the site sets the price). For the mouse whose turn it is, max 1 shield. Never online.

## 8. Endless hundreds
- Reaching **100 pays +1000** and fireworks. The mouse then hops on to **101** (square 1 of the next hundred).
- The **first mouse into a new hundred brings a fresh board** of snakes and ladders, which grows in for both mice.
- The square numbers follow the active mouse's hundred (101 … 200, 201 … 300 …).
- **No game over.**

## 9. 🔄 Reset: fresh game, scores kept
- A **🔄** button in the top bar.
- **Tap twice:** the first tap shows 🔄❓ for 2.5 seconds, the second tap resets. A stray tap does nothing.
- Both mice go back to **square 1** on a **brand-new random board** with new stars. **Both scores are kept** and red rolls first.

## 10. Board
- **Daily board:** today's date sets the 7 ladders and 9 snakes, the same for every player (each new hundred has its own daily layout).
- **Board shape** (12 Dec 2026, your words: "on wide screens (computer, sideways phone), keep the board SQUARE"): **square on wide screens**, the smaller of the free width and free height, centred, so snakes and ladders keep their shape. **No scrolling.**
  - **Wide screens** (computer, sideways phone): the board takes the full height in the middle; the scores sit in a **left column** with the dice box under them, and the buttons (🎲 R, 🔄, 🏠, 🔊, ⏸, coin buttons) sit in a **right column** with the big 🎲 under them on a phone. Columns of 200 px or more get bigger text and buttons. Sizes: 1280x720 → 708 px board (71 px squares), 1920x1080 → 1068 px, 667x375 → 363 px.
  - **Portrait phones** (changed 12 Dec 2026, your words: "let the board grow taller to use the empty space. Squares may be up to 1.35x taller than wide"): HUD on top and dice box / 🎲 at the bottom as before; the board is as wide as the screen and grows taller to fill the space between, each square at most **1.35x taller than wide** (`PORTRAIT_STRETCH`). Sizes: 375x667 → 367x495 px board, 320x568 → 312x420, 390x844 → 382x515.
  - Rule in the code: `layoutBoard()` (`EDGE`, `SIDE_MIN` = 116 px, the narrowest side column); everything on the board (pieces, snakes, ladders, big dice, steering) reads the same `BOARD` box.
- A mouse's square is tinted in its team colour.

## 11. Controls
| Action | Laptop | Phone |
|---|---|---|
| Roll dice (active mouse) | R / Space or 🎲 R | 🎲 button |
| Skip the big dice | R / Space, 🎲 R or a click on the board | 🎲 button or a tap on the board |
| Steer your cat (other player) | Arrow keys / WASD or mouse | Hold a finger on the board |
| Switch to your next cat | Q or 🐱⇄ | 🐱⇄ button (next to 🎲) |
| Online: make a room / join a room | 🌐➕ / 🌐🔢 on the home screen | same |
| Reset (scores kept) | 🔄 twice | 🔄 twice |
| Pause | P or ⏸ | ⏸ |
| Mute | M or 🔊 | 🔊 |
| Save and go home | H / Esc or 🏠 | 🏠 |

## 12. Teaching while playing, symbols only
- The dice button **pulses** until the first roll.
- **One-time tips in words** (since #115) cover rolling, steering the cat, turn swaps, catches, stars and hundreds.
- **Tips and messages never cover the board rows, and never cover each other** (12 Dec 2026, `placeMessages()`, `placeToast()`, `placeCoach()`):
  - **Wide screens:** messages (dice result, "Red rolls / Blue steers", "new cat" …) show at the bottom of the **left column**, just above the dice box; the tip box uses the column with the most room left.
  - **Portrait phones:** the turn banner ("Red rolls / Blue steers") is not shown, because the dice box under the board says the same. The tip box sits in a free gap, or else over the top buttons for a moment (taps still reach them). Other messages sit just above the board; if the tip is there, above the tip, else just below the board.
- **A tip about a turn goes away when the turn passes** (12 Dec 2026, your words: "A tip about your own turn ("Your turn: tap the dice") must disappear when the turn passes to the other side"): `roll2p` ("Your turn: tap the dice") and `six` ("roll again"), see `TURN_TIPS` / `dropTurnTips()`.
- The home screen goal reads **"Roll the dice, climb ladders, dodge snakes. Race to 100, then keep going!"**, with rule cards (🎲 Your turn, 🐱 Their turn, 🪜, 🐍, ⭐, 🪷).

## 13. Saving and coming back
- Everything saves after every move: both mice's squares, hundreds and scores, the turn, the board and the stars.
- **▶ 🔴 N · 🔵 M** on the home screen continues exactly where you left off.
- **🏆 Top 5** scores (one row per mouse per game, updated at each hundred) and a **🔥 daily streak**.

## 13b. 🔊 Sound and music (added 12 Dec 2026, issue #121)
- Your words: "make the game's sound clearly audible on a phone, and add soft background music".
- **One master volume:** every sound goes effect or music ➜ **master** ➜ a soft compressor (loud but never harsh) ➜ speaker. **🔊 / 🔇** (or **M**) turns the master down, so everything goes quiet at once. The choice is **remembered on this device** (`stratos_snake_ladder_mute`).
- **Effects** (`SFX` in the script), about **5x louder** than before (peaks 0.32 to 0.5 at the master), soft layered tones above 400 Hz so small phone speakers play them, plus short soft noise for taps and clacks:
  - big dice: a soft tick while it tumbles, a wooden clack per die when it lands;
  - each step of the hand: a soft wooden tap;
  - ladder climb: a rising four-note run; snake slide: a falling glide with a soft whoosh;
  - a cat catches a mouse: a soft pounce and two falling notes;
  - a star: a bright two-note chime (higher for a chain);
  - reaching 100 and the Classic winner card: a warm rising chord that rings.
  - The older small sounds (shield, swap star, boss snake, flute …) keep their notes, made 5x louder and above 400 Hz.
- **Background music**, made in code (no outside files): a slow loop (72 beats a minute) of soft chords (Cmaj7, Am7, Fmaj7, G) and a gentle bell tune, about **10x quieter** than the effects. It **starts on the first tap** (Play or dice), **pauses** when the game is paused, the tab is hidden or the player goes Home, and follows mute.
- **Online:** the host's phone sends the effect names, so the other phone plays the same effects.
- Tested with a hooked AudioContext: no audio before the first tap, music after it, all 8 effects ≥ 0.3 at the master, pause / hidden tab / Home stop the music, mute stops everything and is kept after a reload.

## 14. Stratos Coins
- **Earn:** automatic from the Stratos events (first play, and each hundred finished counts as a level).
- **Spend, always the player's choice:**
  - **↩ Second chance** (`continue`): offered once after a drop of 10 or more squares; it takes that mouse back up.
  - **🎶+ Flute** (`boost`): the next snake head is harmless.
- Without Stratos the game plays normally.

## 15. The 6-second rule (hover clip, Stratos rule #71)
- Every Stratos game must have a **6-second silent clip of real play** (`preview.mp4`, 480 × 300). It plays when a mouse rests on the game's tile on stratos.games.
- **No clip, no launch:** the staging check holds back a game without one.
- The clip must show **only real play**: no menus, loading screens or "game over".
- Snake Ladder's clip shows the big dice, the red robot mouse moving with cats around it, snakes waking up and a ladder climb (remade 12 Dec 2026 for the new look). It was made with:
  `python tools/make_clip.py saiqulmodi-snake-ladder --steps "click:▶ 🤖 vs Computer; taps:r:2500:50000; mark; taps:r:2500:7000"`
  (about 50 s of play first, so the pieces spread out and most one-time tips are already used; `mark` = where the 6 seconds start).
- Remake the clip after any big change to how the game looks.

## 16. Stratos rules met
- Analytics: `level_start`, `level_complete` (each hundred) and `game_over`, plus `reward_offered` / `reward_taken`; vs Computer adds `mode: 'cpu'` and `cpu_hundred`; Classic adds `mode: 'classic'` and `game_over` with `won`.
- Soothing sounds and soft music (section 13b) with a clear mute button that is remembered. No sign-up, no outside scripts, works offline.
- Glow effects switch off on slow phones.
- Real cover (800 × 500, from play: the red mouse chased by a blue cat, 12 Dec 2026), the 6-second clip, and a 540-word page text in `game.json`.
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
| 12 Dec 2026 | `aa1ccdc0` | Both modes added to this features file |
| 12 Dec 2026 | `fb07e87a` | New look 1: big dice in the middle of the board before every move (tap to skip) |
| 12 Dec 2026 | `0fccbc5f` | New look 2: slow moves like a hand (0.45 s a square, lift, wobble, soft tap); slow climbs and slides; cats scaled so catching is unchanged |
| 12 Dec 2026 | `f8bda450` | New look 3: watercolour snakes (full bodies) and ladders that wake up in full colour; numbers on top |
| 12 Dec 2026 | `3369c2d1` | New look 4: robot mouse and robot cat pawns; frog ➜ mouse and live snake ➜ cat in all words and `game.json`; new cover and clip |
| 12 Dec 2026 | `4e626f2a` | The new look added to this features file (section 4e) and old lines brought up to date |
| 12 Dec 2026 | `ca51dd20` | Square board on every screen; wide screens put the HUD in side columns; the tip box never covers the top two rows (section 10 and 12) |
| 12 Dec 2026 | `fa839219` | Portrait phones: board grows taller (squares up to 1.35x taller than wide); no turn banner on the board; "your turn" tips go away when the turn passes |
| 12 Dec 2026 | `4e6ad871` | Wide screens: messages in the left column above the dice box; portrait phones: messages never overlap the tip box; this file updated for all three changes |
| 12 Dec 2026 | `af166cf1` | 🔊 Sound (#121): master volume and soft compressor, effects about 5x louder, soft background music made in code, mute remembered |
| 12 Dec 2026 | `23271887` | Sound and music added to this features file (section 13b) |
| 12 Dec 2026 | `e9b3f031` | ❓ How to Play (#122): 4-page walkthrough with pictures drawn by the game, opens by itself on the first visit; rule cards always on the home screen, Top 5 in its own panel |
| 12 Dec 2026 | `82cfce61` | How to Play page 3: looping animation of a cat catching a mouse; new hover clip (dice roll, hops, a cat catch) |
| 12 Dec 2026 | `7e65247e` | Only the snake or ladder being used glows: a mouse climbing or sliding, 2 to 3 s, one at a time; hops and cats never cause a glow |
| 12 Dec 2026 | `6ee49fcf` | The glow change added to this features file (section 4e, 5, 6) |
| 12 Dec 2026 | (this commit) | History rows added for How to Play (`e9b3f031`, `82cfce61`) |
| 25 Dec 2026 | (this commit) | Online play: when the other phone closes the page or loses its network, the game goes back to the home screen (at once, or in about 13 s) instead of waiting for ever |
