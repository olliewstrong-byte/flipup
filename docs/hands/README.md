# Play the hand: where the hands come from

Not shipped. The app never shows a hand's source: no coach, channel, player, show or event name, and no link
(`hands.test.ts` fails on the common names, and on "hero"). This folder is the only place the origins are kept.

## How a hand is written

- `src/train/hands/data/*.ts`, one `PlayHand` each, played through by `playHand()` in `src/train/hands/play.ts`.
  Run `npx vitest run src/train/hands` after any change: it plays every hand, checks the chips, the choices and the
  lengths, and the rules below.
- The seats, action, board and result are the breakdown's. The `says` lines are the expert's reasoning in our own
  words, second person ("you"), one per decision you make in the hand. Every street you act on is quizzed.
- The owner's rules (November and December 2026):
  - Made-up teaching hands are fine.
  - Skip any hand where the expert says the player made a wrong move.
  - Keep early folds, straddles and antes, tournament and bubble hands.
  - When the player was unsure, both moves count as fine (`ok`).
  - A thin street may be filled from standard theory.
  - When the expert's only criticism is a bet size, use the size the expert prefers, and keep every later bet at the
    same fraction of the pot (the upload's Status lines say where; the owner: "Don't worry about it changing hands").
- Where a breakdown didn't show suits, they were filled in so no card is dealt twice and nothing changes who wins.
  Where a pot didn't add up exactly (an ante left out, a rounded number), the blinds and antes that make it add up
  were used.
- A live read ("he looked uncomfortable") goes in `setup`, so you know it before you decide.

## The upload

`upload-notes.md` is the research file the owner's other session made (135 breakdowns, with links, channels and
the expert's reasoning). The hands were turned into data in the file's order:

| File | Hands |
| --- | --- |
| `b1.ts` to `b6.ts` | The upload from its start up to the hand before Weekly Poker Hand 86 (Hungry Horse, Crush Live Poker, Upswing Poker, Charlie Carrel, Jonathan Little) |
| `b7.ts` | Weekly Poker Hand 86, 84, 78, 77, 69, 67, 60, 58, 56, 55 |
| `b8.ts` | Weekly Poker Hand 47, 41, 39, 38, 36, 33, 30, 54, 53, 48 |
| `b9.ts` | Crush (top pair and the nut flush draw), Carrel's review of Jonathan Little (two hands), Weekly Poker Hand 194, 214, 25, Upswing (Rezaei's A-5 shove), Crush (running into top pair, pocket aces on the flush card), Weekly Poker Hand 188, 186, Crush (top set multiway) |
| `b10.ts` | Weekly Poker Hand 22, Crush (Q-Q check-raised, overbetting the river), Weekly Poker Hand 175, Crush (A-K three streets), Upswing (Blom's final table hand), Weekly Poker Hand 17, 163, 16, 160, 12, Crush (bottom set, Garrett's K-K bluff, trips sizing) |
| `b11.ts` | Crush (K-Q bluff, three-street bluff, A-Q board-changing turn), Upswing (ten-high all in, Spasov's final table hand), Weekly Poker Hand 138, 10, 95, 9, Crush (J-J overpair raised), Weekly Poker Hand 8, 94, 7, Crush (river donk bet) |
| `b12.ts` | Weekly Poker Hand 4 (trips against aces), 85, 2, 1, 57, 46: the eight added in December 2026, less 49 and 44 (below). Only Weekly Poker Hand 1 asks on every street, so it's the only one offered |
| `t1.ts` | The first test hand, from before the upload (Weekly Poker Hand 134; the upload's copy was skipped) |

## Left out

- Weekly Poker Hand 166 (K-2 offsuit): the breakdown doesn't say how the all-in ended.
- Weekly Poker Hand 140 (the 6-6 lead): the result isn't shown.
- Weekly Poker Hand 134: the same hand as `t1.ts`.
- Weekly Poker Hand 49 (A-Q folded to a check-raise): the hijack called the check-raise and the breakdown stops there,
  so who won isn't known.
- Weekly Poker Hand 44 (tens shoved over a flop raise): the result is blank in the upload.

## Changed to fit the engine

- Crush, top set multiway (`88-top-set-straight-board`): they ran it twice. The engine deals one board, so the hand
  stops after the all-in and the pot is split, as it was over the two runs.
- Crush, bottom set against two all-ins (`88-bottom-set-double-all-in`): the big blind's stack is raised from 780 to
  1,200 so there's no side pot (the engine pays one pot). The same player wins it.
- Weekly Poker Hand 138 (`qq-cold-4bet-call-off`): the board isn't shown; a board that gives 6-6 a set is used.
- Spasov's hand (`tt-slow-play-full-house-ft`): the breakdown deals the ten of clubs twice; the flop's ten is the ten of
  hearts here.
- Weekly Poker Hand 38 (`ato-ace-high-paired-board`): the turn jack is a diamond, so the board never offers a flush
  draw, as the breakdown says.
- Weekly Poker Hand 1 (`jj-thin-value-tight-limpers`): the upload's river is the queen of diamonds, which puts three
  diamonds on the board, yet the breakdown calls J-9 the nuts. The river is the queen of hearts here, so no flush is
  possible and J-9 really is the nuts. Sizes follow the expert's preferred flop bet, as the Status line says.
- Weekly Poker Hand 4 (`j8s-trips-look-like-a-draw`): the river isn't given; the two of clubs changes nothing.
