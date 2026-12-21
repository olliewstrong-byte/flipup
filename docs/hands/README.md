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

## The second upload (December 2026)

`rt-notes.md` is the owner's second research file: 1,459 breakdowns, 1,324 of them new (the rest are the first
upload's). Only the 721 new ones that ask you something on every street are being turned into hands (the owner's
call: the others would never be offered). They are split by the file's order into `r01.ts` to `r24.ts`, about 30
each; every id ends with its file's number. A batch can be checked on its own with
`HANDS_FILE=r07 npx vitest run src/train/hands`.

Done so far: `r01.ts` to `r08.ts` (246 hands). The rest of the files are empty until their batch is written.

What was changed to fit, batch by batch (stacks the notes didn't give were estimated, suits not shown were filled
in, and where no cards were shown at a showdown `winner` says who won; none of those is listed again):

### r01

Skipped: luxury poker cruise hand 5 (A-A check-raise plan): the river call and result aren't known.
- qj-turn-second-pair-value-r01: winner BB.
- a5s-nut-flush-big-on-four-flush-r01: straddle's stack estimated.
- jj-overpair-three-streets-multiway-r01: UTG (in the pot but acting after you in the notes) limps before your raise; river all-in written as a $460 bet; the notes' "straights and trips" for 6-5 and A-5 corrected (they're trips; 6-3 and A-3 are the straights).
- aqs-check-big-draw-oop-r01: winner HJ.
- ako-ace-high-catch-small-river-r01: HJ raises to $15 so the pot adds up.
- a5s-squeeze-check-raise-nuts-r01: river check-raise all in written as a raise to $950; winner SB.
- kqo-small-flop-turn-overbet-r01: winner UTG+1.
- 74o-trips-check-raise-size-down-r01: limpers' stacks estimated.
- qjo-check-raise-cbettor-give-up-r01: $2/$5 assumed (matches the pot); winner BB.
- 22-turn-set-spr-shove-r01: button straddle with posts; your stack estimated.
- ako-tiny-turn-bet-induce-r01: winner CO.
- kk-check-back-raise-turn-shove-r01: engine pot $162 (notes $167); CO $812.
- ako-check-ace-river-raise-small-r01: engine pot $209 (notes $217); winner SB.
- q9s-sculpt-spr-river-shove-bluff-r01, 86o-..., k4o-3bet-bluff-shove-capped-r01: some stacks estimated; $2/$5 assumed where the pot matches.
- aqs-call-down-polarised-straddle-r01, 77-full-house-check-raise-flush-r01: $2/$5 assumed (matches the pot).
- 55-set-monotone-check-raise-boat-r01: engine pot $325 (notes $340); UTG $6,000.
- 87s-small-bets-river-overbet-bluff-r01: the notes' "a ten at best" corrected (the river 5 also makes straights).
- 77-flop-full-house-raise-overpairs-r01: stacks estimated.
- t9s-straight-shrink-on-flush-river-r01: all stacks $600 (none given); winner MP.
- a8s-two-pair-fold-to-river-bet-r01: the notes' "only J-9 and sets beat aces up" corrected (9-6 and A-T too).

### r02

Skipped: none. Suits of shown hands filled where not given; live pots that left out the small blind kept as the engine counts them; thin preflop reasons from standard theory.
- 64dd-flush-small-river-value-r02: winner BB (not shown); the notes' "six-high flush" is king-high.
- 77-three-street-thin-value-r02: the notes' "overpair to the deuce" isn't an overpair on K-K-2.
- qjdd-backdoor-barrel-flush-overbet-r02: LJ $800; winner MP; the "second-nut flush" is king-high.
- t8hh-multiway-flush-paired-board-r02: CO $185 so $80 is left on the river.
- tt-quads-bait-bet-r02: UTG $685.
- 88-tiny-river-value-paired-board-r02: winner CO.
- jj-check-ace-flop-turned-set-r02: UTG+1 $270.
- t4hh-ten-high-flush-limped-pot-r02: the flop "combo draw" is a flush draw, a gutshot and an overcard.
- 64dd-hidden-straight-shove-r02: HJ $626, you $526.
- qq-4bet-top-set-tiny-bet-r02: SB $1,070; a note for the preflop raise added.
- jj-check-ace-flop-delayed-value-r02: six-handed.
- t8dd-top-pair-check-river-r02: after the river jack it's a pair of eights, not top pair.
- ajo-top-two-small-info-bet-r02: winner BTN.
- 55-turned-full-house-lead-r02: CO $370; a note for calling the river shove added.
- aqo-3bet-pot-split-bets-r02: the river shove is a $140 bet that puts the cutoff all in.
- aa-3bet-plan-river-shove-r02: both $620.
- a4ss-nut-flush-small-bets-r02: winner UTG.

### r03

Skipped: Vlog #52 A-J offsuit bluff-catching in position: the river bet was never made (villain folded as chips were reached for).
- 98o-range-cbet-paired-board-r03: A-K suits filled. Pot $92 not $90.
- kjo-broadway-thin-river-value-r03: cutoff's cards not shown; winner BB.
- a3s-nut-flush-max-value-r03: 9-handed for an MP seat; thin preflop filled.
- aa-top-set-passive-table-r03: 9-handed for an MP seat.
- a3s-top-pair-fold-river-r03: the river bettor is the big blind (not said); thin preflop filled.
- j7s-combo-draw-raise-multiway-r03: limpers placed UTG and MP.
- jj-set-to-full-house-shove-r03: stack $2,632; corrected "loses only to Q-J, Q-T and quads" to Q-J, Q-T, Q-5 and pocket queens.
- a2s-trips-flat-then-shove-r03: UTG $280.
- 99-set-wet-board-multiway-r03: LJ $362, river bet puts him all in; pocket queens added to what beats you on the turn.
- ako-sb-4bet-defensive-river-r03: winner SB (cards not shown).
- qq-aa-board-river-value-r03: a straight flush also possible, so no "only".
- 65s-multiway-turn-semi-bluff-r03: the note's open-ender is a gutshot plus a flush draw.
- aa-small-bets-vs-short-stack-r03: MP $530; winner LJ.
- aa-4bet-trap-top-set-r03: BTN $1,650.
- 88-call-turn-raise-double-paired-r03: BTN $340; winner LJ.
- a8s-trips-value-missed-draw-r03: "only T7 of diamonds beats you" corrected to the jack making straights for T-7 and Q-T.
- qq-sb-check-fold-overbet-r03: A-4 was fours full, not trips; 5-3 made the wheel.
- 77-set-mine-shove-over-bluff-r03: engine pot $247 (note $255).
- 98s-sb-implied-odds-open-ender-r03: BB $403.
Other hands: suits filled where not shown; no other change.

### r04

Skipped: none. Pots follow the blinds and straddle where the notes were a couple of dollars off; suits filled where not shown.
- kk-top-set-small-bet-trap-r04: CO 1,225; you call all in for 1,025.
- t9o-check-back-then-raise-trips-r04: five-handed with a straddle; SB about $1,000.
- qto-call-down-three-barrels-r04: the turn's "only A-5 makes a straight" corrected (6-5 too).
- a9s-slow-play-straight-raise-river-r04: winner BTN.
- ako-gutshot-free-card-river-call-r04: "he only fears K-T" corrected (T-9 and two pairs like A-J too).
- k8s-full-house-big-river-bet-r04: the river bet is the expert's $1,000 (the Status line); his call of it is assumed (he called $300 in the real hand).
- t2s-check-raise-pair-and-flush-draw-r04: BTN $765.
- kk-three-bet-check-back-scary-river-r04: turn range reworded (8-9 was already a straight).
- t9o-trip-tens-limped-pot-control-r04: "A-T or sixes" corrected to any better ten or 6-6.
- 66-set-mine-3bet-thin-value-r04: "loses only to jacks" corrected (sets of kings and sevens too).
- aa-small-bets-paired-board-r04: "only nines worry you" reworded.
- tt-check-back-turned-set-value-r04: six-handed.
- 44-middle-set-multiway-raise-turn-r04: MP $2,000.
- kjs-small-check-raise-check-down-r04: winner you (he folded at showdown).
- kjo-thin-river-value-raise-r04: "loses to A-Q" corrected (sets and the straights for A-Q, Q-9, 9-8).
- 99-call-down-fold-small-river-bet-r04, qto-check-back-flop-two-streets-thin-value-r04: played nine-handed so the named seats exist.

### r05

Skipped: none. Engine pots where the notes left out a few dollars; suits filled.
- a6dd-checked-top-pair-nut-draw-r05: BTN $250; river corrected (the board jack plays, so A-7 to A-T split).
- jt-call-down-odd-min-raise-r05: five-handed; the river is two pair, not "second pair".
- kj-flopped-trips-flat-r05: T-J is open-ended on K-K-8-9, not a gutshot.
- ath-top-pair-give-up-river-r05: on T-9-6-3-J, Q-J and J-8 aren't straights; the river text names the real ones (K-Q, Q-8).
- 33-set-check-raise-river-bet-r05: river shove written as a $265 bet.
- at-semi-bluff-turn-give-up-r05: the notes' "Q-T is the nuts" dropped (not true on the paired board).
- j8cc-two-pair-raise-multiway-r05: "only T-7 or Q-T" corrected (7-5 too).
- a9dd-lead-then-check-call-river-r05: 7-8 is a gutshot, not open-ended; the notes' made flush dropped (no flush possible).
- jtss-river-pot-odds-call-r05: missed-blind post left out (plain $2/$5); "K-J makes the nuts" corrected.
- 77-full-house-raise-small-lead-r05: BB $330 (notes about $300).
- 85hh-button-limp-two-pair-r05: five-handed.
- aq-count-outs-river-nuts-r05: SB $1,025; winner given.
- akss-three-streets-river-overbet-r05: "only Q-3 or K-3" corrected (sets and two pairs too).

### r06

Skipped: none. Six-handed UTG+1 is HJ, four-handed first seat CO, five-handed UTG+1 is CO, a straddler is UTG; engine pots where the notes were approximate; `winner` where no cards were shown.
- ako-three-streets-safe-runout-r06: opener $990.
- a5s-flopped-flush-four-spades-r06, 75o-limp-oesd-implied-odds-r06: a player folds the flop where the notes don't say, so the pot adds up.
- qq-turned-full-house-shove-river-r06: river all in, as the Status line says.
- k5s-short-handed-nut-flush-shove-r06, 98s-flat-oesd-turned-nuts-r06, ajs-multiway-tptk-shove-river-r06: river shoves written as bets of the caller's whole stack.
- tt-raise-weak-river-lead-set-r06: "8-9 of spades" written as 9-8.
- ajs-multiway-tptk-shove-river-r06: "only 3-5 beats you" corrected.
- jj-call-4bet-fold-river-r06: queens added to what beats you.
- qjs-oesd-call-check-raise-r06: 3-5 is a pair of fives by the river, not bottom pair.
- kjh-turned-nut-flush-call-check-raise-r06: "still the nuts" on the paired river corrected to "almost certainly best".
- kqo-bb-call-down-lead-river-r06: sets added to what beats you.
- 88-check-flop-small-river-straight-r06: your turn flush draw named; Q-8 added to what beats you.
- aqs-call-3bet-shove-paired-ace-river-r06: sets added to what beats you on the flop.

### r07

Skipped: none. Stacks estimated where not given (mostly $1,000 to $1,500); suits filled where not shown.
- ako-seven-way-gutshot-check-down-r07: winner given (HJ not shown).
- k9dd-call-check-raise-turn-straight-r07: pot $57 (notes $55).
- a8o-trip-threes-fold-river-king-r07: "loses only to an overpair" corrected (the last three and pocket eights too).
- 22-bvb-full-house-lead-reraise-r07: "only 9-T, A-A or A-T" corrected to any bigger full house or quads; winner SB.
- jj-bb-3bet-lead-wet-flop-straight-r07: six-handed; the river shove written as a $320 bet.
- jj-paired-board-check-turn-value-river-r07: CHECK: your seat moved from the big blind to UTG, since the notes' "small blind bought the button" order can't be played.
- k9ss-turned-straight-raise-river-lead-r07: the big blind's "limp" played as posting and folding.
- tjdd-call-down-backdoor-flush-bet-big-r07: the river flush is king-high, not jack-high.
- kk-lead-turn-test-for-set-r07, kqo-isolate-limpers-give-up-short-stack-r07, kqo-call-tiny-leads-fold-river-king-r07, aa-4bet-min-3bet-river-raise-r07, 88-two-streets-fold-bad-river-r07: seats not given were placed.
- kjcc-raise-small-turn-lead-value-r07: "top pair, top kicker" corrected (A-J beats it); the turn's "backdoor flush draw" is a flush draw.

### r08

Skipped: none. Stacks guessed where not given; `winner` where no cards were shown; suits filled.
- aa-top-set-dry-check-raise-turn-r08: the $10 straddler is UTG, you UTG+1.
- q9s-trips-lead-name-your-price-r08: the unnamed fourth caller is the cutoff; "eights, 8-9 suited" written as full houses like 8-8 or 9-8.
- aa-top-set-short-stack-check-flop-r08: raiser UTG+1 $630; pot 170 (notes about 185).
- kto-straddle-check-raise-river-bluff-r08: flop bet 135 (not 120) so it stays pot-size.
- kts-3bet-sb-call-flop-raise-r08: opener placed in the cutoff.
- qjs-nut-straight-small-bets-check-river-r08: the notes' straight-flush draw is only a flush draw (the T♦ is on the board).
- aq-nut-flush-draw-monotone-small-bet-r08: your stack $1,080 (notes about $830) to fit "about $600 left".
- kk-check-paired-flop-call-down-short-stack-r08: MP $133 (notes about $170); BB folds to the shove (not said).
- kjo-limped-straddle-fold-to-raise-r08: UTG+1 $375.
- atss-stab-check-turn-value-river-r08, 98o-raise-oesd-straddle-pot-jam-river-r08, a8s-isolate-check-down-raise-river-flush-r08: three-blind 5/5/10 games with posts.
- 98o-raise-oesd-straddle-pot-jam-river-r08: "any nine chops" corrected (J-9 makes a higher straight).
- qq-size-up-drawy-turn-river-set-r08: engine pot 81 (notes $66).
- qjo-check-flush-turn-bluff-catch-river-r08: pot 60 (notes about 82).
- 86s-river-bluff-six-blocks-straights-r08: the turn draw is a flush draw, not backdoor.
- a9s-delayed-bet-multiway-top-two-r08: CO and SB fold the turn (not said).
