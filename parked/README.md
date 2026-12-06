# Parked code

Features that are built but not part of the shipping iPhone app. Nothing here is imported by `native/`, and nothing in
`native/` switches it on or off: App Store Review sees only what is shown. To bring a feature back, move its files
to the same path under `native/` (`parked/native/src/x` -> `native/src/x`) and undo the wiring listed below.

## The eight parked games (November 2026)
In `games/`, with their rules and how to bring them back: see `games/README.md`.

## The parked Live Activity (November 2026)
In `live-activity/`, with its design and how to bring it back: see `live-activity/README.md`.

## Development-only screens and hooks
`(tabs)/(play)/design.tsx` (design catalogue, was linked from Home under `__DEV__`), `(tabs)/(play)/motion.tsx`,
`app/sample-sheet.tsx`, `components/ranges/teaser.tsx` (imports the old Range training game's pieces, now gone) and `components/play-tile.tsx` (unused).

## The old Range training (6 Dec 2026)
In `range-training/`: the one-question-per-hand trainer that was the Train tab (the daily hand, Endless, Sets, Gaps,
the breakdown and How it works sheets, the daily reminder, the Stats page's accuracy bars) and its hands, lessons and
model (`range-training/src/train/ranges/`; the bots still use `src/train/ranges/classify.ts`, which stayed). The
owner asked for every hand to ask a decision on every street, preflop to river, so the Train tab is now Play the hand
(`native/src/components/hands/hands-home.tsx`) and the "Every range hand" Premium perk went with it. To bring it back:
move the files to the same paths, put back `range-session`, `range-breakdown` and `range-how` in `_layout.tsx` and
`status-bar.ts`, the reminder in `_layout.tsx` and Settings, the `range` perk and `training` reason in
`components/premium/perks.ts`, `unlockToTrain()` and `rangeSetNeedsPremium()`, the Stats Training section and the help
answers (commit before this one has them all wired).
