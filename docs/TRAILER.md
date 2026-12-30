# The launch trailer (30 Dec 2026, the owner's plan)

A vertical (9:16) video of about 50 seconds that shows every feature in turn, for social media, the website and
the App Store preview. The owner's notes: open on Home swiping through the games (no single game first), Die on the
River among the quick game cuts, Bot Lab with every slider moving, Theory scrolling the whole chapter list then one
chapter's worked examples, and Stats with every tile filled (made-up numbers, never anyone's real play).

| Time | On screen | Text |
|---|---|---|
| 0–4s | Home, swiping through the game cards | Poker night. Reinvented. |
| 4–8s | Premium card (the owner's ask) | Everything you're about to see: unlock it all with Premium. Only $6.99 a month, first month just $1. Or $49.99 a year, save 40% |
| 8–16s | Die on the River, Haunted Pot, Crucifix, Power Cards, Crazy Deuces | 13 ways to play (each game's name) |
| 12–17s | The lobby: the code, seats filling | Friends join with a code |
| 17–22s | The table: bots talking, an all-in | Bots fill the empty seats, and they talk back |
| 22–27s | Bot Lab, every slider moving | Build your own bots |
| 27–33s | Play the hand: a decision and the coach | Play real pro hands. Get coached. |
| 33–38s | Theory: every chapter, then a worked example | A full poker course |
| 38–41s | Stats, scrolled top to bottom | Track every hand |
| 41–45s | App icon and wordmark | FlipUp · Free · Coming soon |

## Footage

Recorded on a cloud iPhone simulator: Actions > iOS screenshots > Run workflow with **trailer** ticked. It builds
the app with `native/scripts/storeshots/trailer.tsx` mounted (`TRAILER=1 node scripts/storeshots/install.mjs`,
never committed), which walks the scenes and asks `host.mjs` to start and stop `xcrun simctl io recordVideo` for
each, noting moments (the die landing, the all-in) in `marks.json`. The clips are the run's `trailer-clips`
download. The shipping app has none of it.
