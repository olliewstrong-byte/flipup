# App Store assets

What goes on FlipUp's App Store page besides the text (the text is in `docs/SUBMISSION.md`). Made in November 2026
with the owner, one asset at a time, from Apple's [asset best practices](https://developer.apple.com/app-store/asset-best-practices/).

## Screenshots (`screenshots/6.9/`)

Ten dark slides for 1.0 (28 Dec 2026, the owner's brief: one for each big idea, fun to look at), in upload order, at
1320 x 2868, the 6.9" set (the only size an iPhone-only app needs; Apple scales it for smaller iPhones). Made by
`scripts/slides2.cjs` from real simulator shots in `scripts/sources2/` (taken by `.github/workflows/ios-screens.yml`,
which walks the app with `native/scripts/storeshots/recorder.tsx`), and uploaded by `scripts/asc/listing.mjs` (`shots`).

1. Poker night. On your phones. (Home on Die on the River, game stickers around it)
2. Your friends. One table. (Texas Hold'em, table talk)
3. Play real hands. Get coached. (Play the hand: the coach on the turn, pulled out; Free)
4. Roll the die. Swap the river. (Die on the River; Premium)
5. Nine cards. Pick your line. (Crucifix; Premium)
6. Beat the ghost. Take its bounty. (Haunted Pot's showdown; Premium)
7. A full poker course. In your pocket. (Theory, a worked example's answer pulled out; "2 chapters free")
8. Build your own bots. (Bot Lab's editor, the bots pulled out; Premium)
9. Know your game. Every hand counted. (Stats after 180 hands the engine played in your seat; Free)
10. Share a code. You're playing. (the lobby, its game code pulled out; "Joining is always free")

`screenshots/review/premium.jpg` is the subscriptions' review screenshot (the Premium page, prices as set up in App
Store Connect; a simulator has no App Store, so the shooting build shows them, `install.mjs`).

The November set (nine slides on white, `scripts/slides.cjs`, `screenshots/6.9in-*` and `6.3in-*`) is no longer uploaded.

A slide that shows a Premium game wears a small gold "Premium" tag with a crown above its headline (`premium()` in
`slides.cjs`; the owner's call, 17 Nov 2026), so nobody downloads expecting every game free.

No drop shadows anywhere (the owner, 17 Nov 2026): not under the phone, the pulled-out panels, the chat bubbles, the game tiles or the code card.

Only the first three show in search results. The type is Inter Display (not SF Pro, whose licence covers UI mock-ups,
not marketing headlines). Emoji are only ever cut from real iPhone screenshots, never drawn.

Remake them with `node store/scripts/slides.cjs` (add `CHROMIUM_PATH=/opt/pw-browsers/chromium` in a cloud
session). The layouts are `scripts/slides.cjs` and `scripts/slides.html`; the pictures are in `scripts/sources/`:

- `holdem-yourturn.png`, `pineapple-discard.png`, `pineapple-yourturn.png`, `dice-dice.png`: iPhone 17 Pro simulator
  shots from the old How to Play (gone from the app since 21 Nov 2026), 804 pixels wide, so the slides are a little soft.
- `lobby-sb.png`, `power-sb.png`, `power-panel.png`, `replay-sb.png`, `replay-controls.png`: the owner's own iPhone
  screenshots of the lobby, a Power Cards table and its Fold Tax panel, and a hand replay, with a clean 9:41 status bar drawn over the real one. They show the owner's name on
  their seat.
- `web-hand-sb.png`, `bestplay.png`, `chart.png`: Range training from the app's web build (its icons and font are the
  web's stand-ins), with a drawn status bar.
- `x-*.png` (bubble faces), `discard-row.png`, `rolled.png`, `codecard.png`: pieces cut from those.

Better source pictures, full size from the simulator, would come from `.github/workflows/store-shots.yml`. GitHub
only offers a by-hand workflow on the repository's default branch, which is `claude/main` (9 Nov 2026), not `main`,
so it can't be run until the default branch is changed in the repository's settings.

## Creative assets (`creative/`)

Apple's key art for the product page header and search results (iOS 27 and later; optional, the screenshots stand in
without it). One **universal** image, 16:9, 5244 x 2950 PNG, which Apple crops for both. It is the old Party tab's belts:
rows of game pictures tilted -7 degrees, arranged so a game never sits within 2.7 tiles of itself (checked on screen
by the script).

- `universal-belts-13.png`: the 13 games in 1.0. **Use this one for launch.**
- `universal-belts-22.png`: adds the eight parked games and Imposter (pictures from commit `866d552`, the last with
  all 22). Guideline 2.3: store art must show what is in the app, so switch to it only when the update with those
  games is live. The swap is made in App Store Connect and needs no build.

The header and search placements also take a looping video (5 to 30 seconds). The same script makes them, every row
sliding one full pass in 30 seconds so the loop has no seam (H.264, 30 fps, no sound). They are about 60 MB each, so
they are not kept in git:

```
node store/scripts/belts.cjs store/scripts/games-13.json header-13.mp4 3840 1646 469 0 30
node store/scripts/belts.cjs store/scripts/games-13.json search-13.mp4 2400 1600 347 0 30
node store/scripts/belts.cjs store/scripts/games-13.json store/creative/universal-belts-13.png 5244 2950 640 1141
```

Use `games-22.json` for the 22-game versions. `games-13.json` is written by `npx tsx store/scripts/game-art.ts`
(rerun it after a game's picture changes in `src/design/gameArt.ts`); `games-22.json` was made the same way at
`866d552`.

## App icon

Kept as it is (`scripts/makeAppIcon.mjs`, owner's call 17 Nov 2026). Check the tinted and clear looks on a real
iPhone before submitting, since the layered icon was written by hand, not exported from Icon Composer.

## Not made yet

- App preview video (parked by the owner).
- In-App Event art: a 16:9 card and a 9:16 details page, only when an event runs.
