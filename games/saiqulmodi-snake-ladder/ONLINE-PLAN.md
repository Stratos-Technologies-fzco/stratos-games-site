# Snake Ladder: online 2-player plan (room code)

**Note:** a room-code mode built on PeerJS is already in the game (commit `f0bbcbb`, 23 Nov 2026: 🌐➕ / 🌐🔢 on the home screen).
This page compares the three choices so you can keep it or move to another one. Nothing new is built here.

## How a room-code game works (same for all three)
1. Phone A taps 🌐➕ and gets a 4-digit code. It is 🔴 and runs the game.
2. Phone B types the code. It is 🔵.
3. Phone A sends the board about 20 times a second. Phone B sends its dice taps and snake steering.
4. If a phone leaves, the other goes home with 📶❌.

## The three choices

| | **PeerJS** (phone to phone) | **Firebase Realtime Database** | **Supabase Realtime** |
|---|---|---|---|
| How data travels | Directly between the phones (WebRTC). A free lookup server only finds the other phone by code | Through Google's servers | Through Supabase's servers (broadcast channels) |
| Speed | Fastest (no server in the middle) | Good, about 50-150 ms | Good, about 50-150 ms |
| Works on every network | No: some office / mobile networks block direct links (needs a TURN relay server, which costs money) | Yes | Yes |
| Free limit | Free public lookup server, no stated limit, no guarantee it stays up | Spark plan: 100 players at once, 10 GB/month download | Free plan: 200 players at once, 2 million messages/month; project pauses after 1 week with no use |
| 20 updates/second fits the free limit | Yes (the data never touches a server) | Tight: a board is about 3 KB, x 20/s = ~0.2 GB per hour of play: free limit gone after ~45 hours of games a month | Tight: 20 msg/s x 2 phones = ~144,000 messages per hour of play: free limit gone after ~14 hours a month |
| Cheating | Host phone decides everything | Host phone decides; database rules can lock rooms | Host phone decides; channel keys can lock rooms |
| Extra file in the game | `peerjs.min.js` (93 KB, already in this folder) | Firebase SDK (~100 KB) | supabase-js (~50 KB) |
| Stratos rule | OK: no tracking, no sign-up | ⚠️ CLAUDE.md says "Never add your own Firebase": needs Sahil's OK, or the shared Stratos Firebase project | OK if Sahil agrees to an outside service |

## Recommendation: keep PeerJS
- It is already built and tested, needs **no account, no key and no money**, and it is the only one whose free limit fits 20 board updates a second.
- Firebase is off the table unless Sahil allows it (Stratos rule against our own Firebase).
- Move to **Supabase Realtime** only if many players report 📶❌ (blocked direct links). Then also cut updates to ~10 a second to stay inside the free limit.
- Free-plan numbers above are from the providers' pricing pages as last known; check them before switching.

## Accounts and keys you would need

| Choice | Account | Keys to put in the game | Where |
|---|---|---|---|
| PeerJS (now) | None | None | - |
| PeerJS + own TURN relay (for blocked networks) | Metered.ca or Twilio (paid after a small free amount) | TURN username + credential | in the `new Peer(...)` options |
| Supabase Realtime | supabase.com account (free), one project | Project URL + `anon` public key | top of the script |
| Firebase | Only through Sahil / Sahariar (Stratos Firebase project `stratos-analytics-497908`) | `apiKey`, `authDomain`, `databaseURL`, `projectId` + database rules | asked from Sahil |

Rules for any choice: no Stratos Coins online (two friends can farm them), online games are not saved for Continue, same-screen ▶ always stays.
