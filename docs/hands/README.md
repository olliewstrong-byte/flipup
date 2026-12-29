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
| `b12.ts` | Weekly Poker Hand 4 (trips against aces), 85, 2, 1, 57, 46: the eight added in December 2026, less 49 and 44 (below). All are offered (since 28 Dec 2026) |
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
upload's). The 721 new ones that ask you something on every street were written first (the owner's call: until
28 Dec 2026 only those were offered); the other 603 followed in `s01.ts` to `s20.ts`, below. They are split by the file's order into `r01.ts` to `r24.ts`, about 30
each; every id ends with its file's number. A batch can be checked on its own with
`HANDS_FILE=r07 npx vitest run src/train/hands`.

All 24 batches are written: `r01.ts` to `r24.ts`, 712 of the 721 notes. Each note that was skipped is named, with why, in its batch below.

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

### r09

Skipped: EP 5 K-4 of diamonds against a short all-in: the hand turns on the side pot.
Seats placed where not given; straddles with posts.
- kt-two-pair-straight-board-r09: straddles left out (pot 330, notes about 340).
- q9s-multiway-cbet-check-down-r09: callers chosen so the pot is $100.
- qq-top-set-river-shove-r09: your stack $620 to fit the shove.
- kjs-full-house-check-back-r09: MP $450.
- ajs-check-ace-turn-induce-r09, 63s-backdoor-semibluff-paired-river-r09: $1/$2.
- a9hh-flush-flat-fourth-heart-r09: "second-nut flush" softened (7-4 of hearts makes a straight flush).
- kqs-trips-flat-river-block-r09: your stack $1,890.
- 99-set-check-river-shove-r09: straddler $1,650.
- kq-top-pair-three-streets-r09: "only sets of threes or deuces" softened (K-7 too).
- kk-4bet-pot-check-turn-induce-r09: both $2,200.
- 87dd-flat-turn-river-check-raise-r09: five-handed, $40 and $80 straddles.
- aa-3bet-three-streets-low-board-r09: 3-bet $200 (not given).
- kqcc-backdoor-cbet-free-river-r09: straddler $1,600.
- a6s-river-nut-flush-raise-call-r09: pot $130 (notes $135).
- kk-set-4bet-pot-small-bets-r09: your stack $2,350; the big blind's river check added.
- akc-barrel-club-blocker-rivered-flush-r09: "second-nut flush" softened (the 6♣ makes a straight flush).
- aj-top-pair-call-down-aggro-r09: pot $285 (notes $300).
- aq-call-4bet-check-turn-induce-r09: the notes' $80 straddles can't fit a $50 raise, so $10 and $20.
- t8dd-trips-check-raise-river-size-r09: $5/$10 with a $20 straddle.
- a9hh-3bet-small-bets-river-call-r09: four forced bets; T-9 making a straight added on the turn.

### r10

Skipped: none. Straddles with posts; engine pots where the notes were $10 to $70 off; stacks set so the bets and shoves match; seats placed where not given.
- a8o-check-raise-fold-river-jam-r10: villain 3,800.
- qto-nut-straight-raise-turn-r10: four-handed; pot 160 (notes 150).
- jj-check-raise-slowplay-boat-r10: only the $40 straddle, so the pot is 245.
- j6s-trips-size-river-for-call-r10: pot 140 (notes 135).
- aqs-nut-flush-draw-call-turn-r10: your stack 3,300.
- 86s-combo-draw-flush-paired-r10: pot 115 (notes 105).
- qq-turn-set-call-river-lead-r10: pot 875 (notes 800) with the limpers.
- ato-check-back-catch-two-barrels-r10: 5-4 of hearts was a bluff, not a draw, on the turn.
- ako-call-four-flush-river-r10: pot 505 (notes 490).
- ako-check-call-size-river-value-r10: the "$20 blind raise" read as a re-straddle.
- ajs-check-back-nut-straight-r10: the flop 5♠ is the 5♣, so the river flush the notes describe can come.
- 87s-block-bet-flush-paired-r10: the Status line's $175 block bet.
- 86s-light-3bet-turn-flush-r10: river shove $1,575 (notes $1,500).
- ako-fold-river-straights-complete-r10: villain 2,800 (the notes' shove size and "covering you" can't both hold); pot 135 (notes 155).
- jj-squeeze-pot-control-ace-r10: pot 875 (notes 925).
- 75o-nut-straight-short-stack-r10: BB 480.

### r11

Skipped: VLOG #23 J-T c-betting a nut open-ender: the small blind's short all-in makes a side pot whose result isn't given.
Button straddles are written with posts; engine pots where the notes didn't add up.
- ako-3bet-check-turn-value-river-r11: pot $530 with the straddle (notes $515).
- kt-top-two-multiway-river-boat-r11: the expert's $150 turn bet.
- a4s-top-pair-call-river-overbet-r11: the notes' $6 straddle read as your button straddle, so the action can be played.
- aj-raise-flop-lead-thin-river-r11: you had two pair on the flop already; the ace improves it.
- j8s-small-turn-bluff-river-r11: the Status line's $260 river; the turn is a double gutshot, not a gutshot.
- aqhh-nut-flush-flat-raise-r11: your stack $990.
- k8s-float-flush-draw-ace-bluff-r11: you already had the backdoor flush draw on the flop.
- aa-call-flop-raise-small-turn-r11: your seat placed UTG+1 (not given); three-way without the big blind.
- t9s-squeeze-slowplay-trips-r11: $65 squeeze, engine pot $152 (notes $220).
- q5s-turn-trips-river-overbet-r11: six-handed; open size $25 (not given).
- qq-flat-3bet-small-river-value-r11: a 3-bet is fine too (ok).
- j9s-delayed-cbet-river-overbet-bluff-r11: you act first on the river, so his check before your bet is dropped.
- ajo-squeeze-check-back-tiny-river-r11: a flop bet is fine too (ok).
- kk-small-bets-monotone-short-stack-r11: his 8-5 is two pair with the paired jacks, not third pair.
- 99-flopped-boat-small-turn-raise-r11: $2/$5 assumed; the Status line's $125 river; flop and turn alternatives ok.
- j7o-straddle-defend-river-two-pair-r11: $1/$2 with a $5 straddle assumed.
- ako-3bet-peel-flop-fold-river-r11: J-9 and J-T are a pair of jacks, not a straight; T-9 and any jack beat you.
- aa-flat-short-stack-four-flush-r11: villain $250.

### r12

Skipped: none. Button straddles with posts; engine pots where the notes were a few dollars off.
- tt-bb-3bet-small-cbet-ace-r12: engine pot 422 (notes 477).
- kk-squeeze-check-double-ace-r12: "tens and a seven" shown as pocket tens and pocket sevens.
- aa-3bet-geometric-shove-r12: river shove a 280 bet (BTN 510).
- 97s-bb-3bet-barrel-flush-r12: your stack 615.
- 77-set-raise-turn-check-flush-river-r12: villain 1,025; "only loses to aces" corrected (5-4 too).
- q9s-call-leads-river-flush-r12: the flush is ace-high with the A♠ on the board, not queen-high.
- j5h-flopped-flush-cooler-r12: HJ 745.
- 55-delayed-set-big-river-r12: BB 150k assumed.
- a9d-nut-flush-small-turn-shove-r12: BB 224k.
- j8o-sb-limp-small-bets-trips-r12: three-handed.
- 54o-sb-limp-bluff-capped-r12: T-8 is already a straight on Q-J-9-7, not a draw.
- kqo-trips-small-quads-river-r12: "only fours and threes beat you" corrected (two pairs too).
- 22-turned-set-raise-shove-river-r12: SB 215.
- 88-set-flat-turn-boat-raise-river-r12: your seat CO ("in position").
- aa-three-streets-small-river-r12: your seat HJ ("on your right" limper).
- 76o-straddle-disguised-trips-shove-r12: BB 420; "a brick" dropped (the river makes K-T a straight).
- a9s-top-two-small-turn-boat-shove-r12: CO 300.

### r13

Skipped: none. Seats placed where not given; Status-line sizes used; button straddles with posts; engine pots a few dollars off the notes'.
- aqo-float-donk-call-down-r13: MP $260.
- a6hh-raise-tiny-lead-r13: after the ten it's a pair of sixes, not top pair.
- ato-call-down-short-shove-r13: LJ $280; the river price is 5-to-1 (notes 6-to-1).
- aa-check-short-stack-catch-up-r13: CO $80.
- qjo-call-tiny-river-shove-r13: MP $195.
- ktcc-nut-flush-paired-board-r13: it's the ace-high nut flush (the A♣ is on the board), not king-high; J-8 and A-J were full houses by the turn.
- 76dd-cbet-draw-free-card-r13: river bet $60 (not given).
- j9o-triple-barrel-scare-card-r13: BB 40,000 (not shown).
- aqdd-thin-small-river-bet-r13: stakes and preflop sizes not given: $2/$5, a raise to $35 and a call; A-K and trip nines added to what beats you.
- kk-check-ace-flop-plan-two-bets-r13: your stack $400 (notes about $420).
- 77-flat-raise-middle-set-lead-r13: HJ $520; winner UTG+1.
- ato-cbet-low-board-value-r13: "only jacks or queens worry you" corrected.
- aa-connected-board-short-shove-r13: HJ $55 so there's no side pot.

### r14

Skipped: #43 A-K of hearts shoving the turn: all in on the turn, so no river decision.
Stacks not given were set (live $300 max buy-ins where stated); seats placed where not given; Status-line sizes used.
- kjhh-slowplay-jacks-full-r14: CO $600; only pocket kings and the Q-T of diamonds beat you, K-J ties.
- j9o-limped-pot-two-pair-r14, 77-low-straight-small-value-r14: $1/$3 so the pots add up.
- t8hh-flopped-flush-three-streets-r14: "only A-K and A-7 of hearts" corrected to any two bigger hearts.
- kto-trips-river-raise-r14: engine pot $102 (notes about $77).
- 98ss-sb-flat-river-block-r14: six-max with a big blind ante.
- t9o-bb-tiny-lead-thin-value-r14: six-handed assumed; the river king makes your tens second pair, not top pair.
- ak-bb-flat-river-block-nuts-r14: UTG 154,000, you 250,000.
- 97ss-limped-straight-river-overbet-r14: the small blind acts first, so your limp comes first.
- ktcc-two-pair-call-river-lead-r14: 1,250/2,500 with a 2,500 big blind ante (pot 15,750, notes 16,500); K-T on Q-T-6 has only a backdoor straight draw, the gutshot comes on the turn.
- 87cc-thin-turn-value-three-way-r14, a5dd-nut-draw-pot-odds-river-lead-r14: pots a dollar off; only real draws named.

### r15

Skipped: VLOG 003 pocket sevens set: all in on the turn, so no river decision.
Engine pots where the notes differ; seats placed where not given; Status-line sizes used.
- 65o-planned-turn-river-bluff-r15: five-handed; stacks 150,000 assumed.
- kqs-turned-top-pair-small-lead-r15: flushes added to what beats you (three hearts).
- qto-nut-straight-wet-board-r15: "only A-J or K-J" corrected (quads too).
- tt-bottom-set-calling-stations-r15: "A-9 or 9-8" became any ace or nine.
- aks-call-check-raise-small-river-r15: the limper can't be on your left when you're on the button; the check-raiser is UTG.
- aa-top-set-river-shove-plan-r15: stacks $2,740.
- j9o-checked-trips-sb-limp-r15: "some flushes can pay" dropped (a flush beats trips).
- ajo-4bet-river-flush-big-bet-r15: the turn gives a flush draw and a gutshot, not a flush; the river flush is king-high.
- qjs-river-straight-raise-r15: backdoor straight draw on the flop (not a gutshot), a gutshot on the turn (not open-ended).
- qjo-free-card-river-straight-r15: the short stack's side pot left out (you win both); pot $251.
- kk-monotone-flop-call-small-lead-r15: 7-6 of clubs dropped from the river reasoning (it's a flush).
- ajs-check-back-call-tiny-river-bet-r15: the notes' K♦2♦ is impossible (2♦ on the board), shown as K♦2♥.
- a8s-check-back-top-pair-call-check-raise-r15: SB 50,000.
- ato-float-river-bluff-straight-board-r15: the 3♦ turn also gives a wheel gutshot.

### r16

Skipped: none. Stacks guessed where not given; Status-line sizes used; engine pots a few chips off the notes'.
- tt-turned-set-check-river-bet-r16: "only 7-8 beats you" corrected (5-3 had a straight from the flop).
- ajo-raise-small-river-lead-r16: checking the flop is fine too (ok).
- kts-check-call-keep-bluffs-r16: 1,500/3,000 with a 3,000 big blind ante so the pot is 43,500.
- t9s-combo-draw-river-lead-r16: your stack 120,000 (shove 65,500, notes about 61,000).
- ak-top-two-fold-river-donk-r16: "only 8-8 worries you" dropped (2-2 and two pairs too).
- ako-3bet-gutshot-give-up-r16: the notes' result was wrong: Q-J of clubs is two pair, not a straight (it still wins).
- aa-call-check-raise-small-river-r16: not called an overpair (paired board).
- kto-complete-sb-nut-straight-r16, ato-straddle-check-turn-fold-river-r16, aks-flat-tight-iso-lead-flush-r16: Status-line sizes; in the last, you're the big blind with $225, and the flush isn't called the nuts (paired board).
- 77-iso-check-turn-small-river-r16: "overpair to most of the board" reworded (an 8 is on the board).
- aqs-trips-small-bets-every-street-r16: the turn draw is the nut flush draw, not backdoor.
- 99-bet-fold-double-paired-river-r16: CO $180.
- q5s-trips-call-limp-raise-bluff-catch-r16: fives are second pair on 4-9-5, not bottom pair.
- qts-multiway-turned-pair-fold-river-r16: no gutshot on 8-7-5, only backdoor draws.
- j2o-check-back-induce-river-pot-bet-r16: second pair (jacks), not top two pair.

### r17

Skipped: $10k tournament Q-T in the big blind folding the river: the lowjack still had to act and the result isn't given.
Stacks set where not given; suits filled where not given.
- a8o-call-short-shove-with-draw-r17: HJ $50; on the river you have two pair, aces and tens, so any ten, flush or straight beats you.
- a7c-squeeze-pot-control-nut-flush-r17: the Q♣ turn gives the nut flush draw itself, not a backdoor draw.
- aa-plan-turn-size-river-all-in-r17: villain $265; 5-4 makes a straight (the notes said none was possible).
- 66-bb-fold-to-third-barrel-r17: your stack 525,000.
- a5d-nut-flush-draw-then-pot-r17: the 7♣ doesn't make 7-6 a straight; the real straights are 6-3 and 8-6.
- qts-check-monotone-multiway-r17: the open is the spoken 4,000 (the on-screen 3,000 is below a min-raise), pot about 33,000; the SB's Q♦J♦ clashes with the board, shown as Q♣J♦; the turn is a gutshot, not open-ended.
- akc-low-spr-take-free-card-r17: LJ $250, straddler $270.
- 55-slow-set-raise-river-all-in-r17: pot 333,000 from the stacks given (notes 235,000).
- jj-sb-limp-call-river-shove-r17: BB 150,000.
- jj-flopped-boat-call-then-pot-r17: A-Q and Q-9 were already straights on the turn, not draws.
- kqs-gutshot-cbet-nuts-shove-r17: LJ $500.
- jj-3bet-pot-turn-call-shove-r17: CO $240; 9-7 was a made straight on 8-6-T, removed from the draws.
- 77-set-three-streets-boat-r17: UTG+1 $400.
- kjo-fold-two-pair-straight-river-r17: pot $70 (notes about $67); the turn ace gives a gutshot.
- jto-top-two-call-check-raise-boat-r17: your stack $425 (notes about $500) to fit the $317 shove.

### r18

Skipped: none. Suits of shown hands filled in; stacks estimated; engine pots a few dollars off; opens and 3-bets the notes didn't discuss got a note from standard theory.
- 86o-limped-pot-thin-top-pair-r18: 5-3 is already a straight on 6-4-2, dropped from the draws.
- kqo-multiway-check-paired-turn-r18: Q-9 and A-Q are straights on K-J-T, not draws.
- a6o-sb-call-down-keep-bluffs-r18: BB 40,000.
- 99-set-3bet-pot-lead-turn-r18: bottom set on 9-T-K, not middle set; your stack $340 so the bets add up.
- qj-top-two-low-spr-call-call-bet-r18: 9-x straights left out of his river range (his hand wasn't shown).
- 66-turn-check-back-river-overbet-r18: pots $475 and $3,675 (notes $525 and $3,725).
- aa-check-raised-river-nut-flush-shove-r18: T♦7♠ makes a king-high flush (four diamonds on the board), not ten-high.
- kts-open-ender-outs-vs-top-pair-r18: preflop built from the $120 pot; the short stack's all-in is paid as one pot (the big blind won and the short stack's cards weren't shown).
- aks-nut-flush-draw-overcall-price-r18: BTN $193.
- aqo-check-down-ten-high-board-r18: the turn gives a double gutshot, not a gutshot.
- k9s-two-pair-turn-check-raise-short-r18: J-T already a straight on K-Q-9.
- ats-nut-flush-draw-check-raise-multiway-r18: seven-way preflop from the notes' sizes (pot $182, notes $157); the straddler's short all-in paid as one pot (you won both).
- ako-3bet-small-cbet-ace-turn-r18: opponent 90,100.
- 98s-flush-draw-merged-river-bet-r18: the flush is ace-high with the ace on the board, not nine-high, so every flush he'd raise beats you.

### r19

Skipped: vlog 273 Q-T of diamonds flopped flush: a side pot with two winners (the short stack's runner-runner full house won the main pot), which the app can't play.
Stacks estimated; limpers and callers placed so the action order works.
- 76s-combo-draw-fold-missed-river-r19: the small blind completes, pot $33; the notes' later pots don't add up, engine pots used.
- aa-top-set-four-club-board-r19: three limpers, not two, so everyone acts in order.
- 99-3bet-ten-outs-river-straight-r19: your stack $451.
- j9s-charge-draws-check-river-r19: T-8 and 8-5 are straights on 9-7-6, not draws; J-T was a gutshot on the flop, a double gutshot on the turn.
- aj-check-raise-small-turn-bet-r19: your stack $469.
- 88-top-set-charge-flush-draws-r19: "virtual nuts" made exact: only K-K or T-T beats you.
- qt-second-pair-calls-check-raise-r19: open $20 (notes about $15) so the pot is the notes' $61.
- j8s-implied-odds-river-size-r19: the queen-high straight isn't the nuts (K-J beats it).
- 64s-combo-draw-river-raise-nuts-r19: six in the limped pot; CO $100.
- a7s-two-pair-limped-pot-full-house-r19: the limp was a posting mix-up; preflop reason from standard theory.
- 66-overbet-bluff-four-flush-capped-r19: from the small blind you act first, so you bet the river rather than having it checked to you.

### r20

Skipped: none. Three-blind games post two blinds (3/5, or 5/10), the middle blind in the SB seat; stacks estimated; engine pots a few dollars off; moves the notes didn't call decisions got a short note from standard theory; player names dropped.
- ako-backup-equity-check-river-r20: the draw is the nut flush draw (A♠ on the board), not second-nut.
- aa-river-size-for-kings-fold-to-raise-r20: SB 850.
- jj-call-3bet-river-full-house-jam-r20: you 2,250, SB 2,500.
- 85cc-combo-draw-check-raise-r20: a double gutshot plus the flush draw, not open-ended; the SB's fold is assumed.
- jj-check-flop-read-3bettor-r20: a $10 hijack straddle.
- kk-3bet-pot-small-bets-half-pot-jam-r20: stacks 800; 7-4 makes a straight on the river.
- 66-straight-min-raise-fold-to-3bet-r20: the open-ended draw was already there on the flop.
- jj-check-king-turn-value-river-size-r20: turn order fixed (CO folds, then SB calls).
- kk-middle-set-tiny-bet-river-jam-r20: you 1,312.
- 33-full-house-small-river-lead-r20: dead blind left out; A-K makes nines full of kings, not kings full; bigger pocket pairs beat you too.
- qjcc-3bet-pot-check-raise-draw-river-value-r20: a gutshot plus the flush draw, not open-ended.

### r21

Skipped: none. Suits and stacks filled where not given; engine pots count the blinds the notes left out ($2 to $5 more); $2/$5 assumed where blinds weren't given.
- a8hh-check-turn-nut-flush-size-down-r21: the turn draw is the nut flush draw (four hearts), not backdoor.
- 97cc-delayed-two-pair-river-jam-r21: your stack $380.
- 99-tiny-river-bet-jam-over-raise-r21: your stack $715.
- jj-low-paired-flop-short-stack-in-r21: the river "jam" is a $110 bet that puts the limper all in.
- ktcc-check-twice-call-lag-overbet-r21: raise to $75 assumed.
- qtdd-combo-draw-fold-river-lead-r21: the "open-ended" draw's low end only puts a straight on the board, so it's a flush draw and a jack for the nut straight.
- q8hh-3bet-pot-tiny-river-bet-r21: open $15 assumed.
- 88-full-house-small-bets-jam-river-r21: you $2,110, BB $3,000; the flop is two pair, not a set.
- akcc-call-wild-raise-fold-flush-river-r21: straddle $1,800.
- t8dd-check-turn-tiny-river-for-fives-r21: after the river king your tens aren't top pair.
- kjss-nut-straight-raise-lead-jam-r21: SB $870.
- jts-3bet-pot-turn-barrel-give-up-r21: 3-bet to $75 assumed.
- 55-set-3bet-pot-river-jam-r21: your stack $985.
- kk-call-4bet-keep-cold-caller-in-r21: your stack $1,300.
- 33-set-monotone-full-house-bet-big-r21: BB $510; "jacks full" is deuces full of jacks.
- kt-turned-trips-small-river-value-r21: the flop is bottom pair and an open-ended straight draw.

### r22

Skipped: Vegas Ep 10 K-9 trips check-raise: the player says the raise was too small and wanted the money in on the turn, which leaves no river decision.
Three-blind games: the $3/$5 middle blind is the BB seat, the $6/$10 blind UTG, a $12 straddle UTG+1. Engine pots $2 to $15 off the notes'; stacks set where not given.
- jto-straddle-value-checked-flop-r22: the callers are the blinds; pot $500 (notes $525).
- aqhh-overbet-ace-flop-size-paired-turn-r22, t9cc-call-check-raise-fold-missed-river-r22, kqo-3bet-small-paired-turn-overbet-river-r22: stakes not given, $5/$10 assumed.
- jj-3bet-big-turn-small-river-r22: $2/$3.
- a8dd-two-checks-3x-overbet-bluff-r22, ajdd-river-straight-lead-flush-card-r22: the gutshot was already there on the flop.
- kk-half-pot-turn-low-spr-river-r22: LJ $193.
- qjdd-top-two-check-raise-river-jam-r22: K-9 and 9-8 also make straights, so A-K isn't the only one.
- kk-3bet-check-turn-call-river-r22: the $10 ante is a big blind ante; K-K loses to A-K and full houses, not only A-K and 9-9.
- qq-check-monotone-multiway-river-value-r22: the Q♣ also gives you a flush draw.

### r23

Skipped: none. Stacks not given are $1,500; games with no stakes are $5/$5 (Commerce $5/$10); engine pots within a few dollars of the notes'.
- atcc-top-pair-fold-big-river-lead-r23: the $10 ante is a big blind ante (pot $470, notes $495).
- ako-trip-aces-flat-then-jam-river-r23: your stack $2,680.
- kqo-check-aak-multiway-small-river-value-r23: pot $110 (notes $95).
- qq-3bet-aa44-small-bets-split-r23: 3-bet to $200 (not given).
- atss-3bet-draw-river-straight-check-raise-r23, k8hh-turned-straight-fold-river-jam-r23: $5/$5/$10 with posts, you in the middle blind.
- qto-check-turn-inverse-question-river-r23, ajo-call-small-bets-missed-draws-r23: gutshots the notes left out are named.
- qq-multiway-check-down-fold-min-raise-r23: the lojack's fold to the raise is assumed.
- ktss-check-raise-turn-give-up-ace-river-r23: the nut flush draw (ace on the board), not second-nut; a flush draw, not a combo draw.
- ato-check-turn-small-value-river-trips-r23: after the jack your tens are no longer top pair.
- ajo-check-turn-overbet-bluff-flush-river-r23: the turn adds a wheel gutshot.
- a8cc-trips-overbet-call-raise-fold-river-r23: river bet $900.

### r24

Skipped: none. All eight are nine-handed $5/$10; "early position" is UTG; stacks estimated ($1,000 to $2,000).
- a3hh-check-back-call-small-bets-r24: any ace but A-K chops on the river.
- ajo-3bet-call-small-leads-multiway-r24: the notes' turn "heart draws" are impossible (one heart on K-J-6-6), written as straight draws.
- kjdd-check-back-turn-fold-overbet-r24: pot $125 (notes about $120).
- atdd-nut-flush-small-bet-min-raise-r24: "drawing dead" softened to "can't beat you".
- a7cc-check-back-flop-bet-turn-multiway-r24: the river queen completes no straight; reworded.
- kqo-turn-overbet-river-inverse-size-r24: K-Q on the flop is two overcards with backdoor draws, not nothing.

## The shorter hands (28 December 2026)

The owner, 28 Dec 2026: hands that end before the river or skip a street of yours "are still important", so every
hand is now offered (`HANDS` is `ALL_HANDS`). The 603 notes of the second upload that end early or skip a street
were written into `s01.ts` to `s20.ts` (31 a file, the last 14), ids ending `-sNN`, checked on their own with
`HANDS_FILE=s07 npx vitest run src/train/hands`. 580 are in; the rest are named below with why. Two written hands
were then taken out: `aqo-jam-over-light-squeeze-s08` (the notes say A-Q beat A-5 on K-6-5-K-2, which the cards
contradict: A-5 makes two pair, kings and fives) and `33-fast-play-set-wet-board-tourney-s16` (the player calls his
own preflop call a mistake). Each batch's report, as its writer gave it, follows (stacks the notes didn't give were
estimated, suits not shown were filled in, a thin street may be filled from standard theory, and where the notes
don't give the river the board stops at the last card known or a blank river is used).

### s01

1. Wrote 31 hands (every note in the chunk) to src/train/hands/data/s01.ts (export S01).
   `HANDS_FILE=s01 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (suits filled where not shown, stacks estimated where not given, thin preflop reasons from standard theory; not listed again):
- aa-tricky-check-raiser-ace-turn-s01 ← $20k Bankroll Challenge Ep12 hand 3: river not shown, so the board stops at the turn; winner CO.
- kk-four-way-low-board-fold-s01 ← Ep9 hand 6: UTG limps too (needed for him to call the raise; pot unchanged). After you fold, the big blind and UTG fold (not in the notes); the lojack's A♣5♣ is in the result.
- kjs-top-pair-value-four-way-s01 ← Ep10 hand 5: the UTG caller is the $10 straddler (makes the $162 pot).
- ak-top-pair-fold-check-raise-multiway-s01 ← Uri Peleg leaks hand 1: 10-handed played 9-handed (MP1 = MP, MP2 = HJ, late = CO); pot includes the antes ($350); after you fold, MP and HJ fold ("no showdown").
- 77-middle-set-short-stack-check-raise-s01 ← Ep4 hand 9: engine pot $82 pre (notes $92), final $982 (notes $992); turn check-raise written as a raise to $400 (his whole stack); winner BB.
- kk-call-check-raise-wet-board-short-s01 ← Ep4 hand 11.
- kqs-check-back-shove-short-stack-s01 ← Ep3 hand 4: UTG limps first (he calls the raise later); engine pot $122 pre (notes $127); shove written as a raise to $143.
- jj-flopped-boat-size-for-ak-s01 ← Ep3 hand 7: UTG's unknown entry written as a limp.
- kjdd-flush-draw-in-position-small-bets-s01 ← US Poker Vlog hand 8: button straddle as posts.
- kk-flat-utg-raise-back-shove-squeeze-s01 ← Weekly Poker Hand 135 (slowplaying kings): UTG stack 22,005 so his all-in is 21,930 after the ante.
- tt-middle-set-bet-wet-board-short-s01 ← Florida Vlog Ep9 hand 5: winner CO.
- 88-middle-set-slow-play-turn-raise-s01 ← Florida Vlog Ep8 hand 2.
- kk-raise-donk-bet-shove-flush-card-s01 ← Florida Vlog Ep8 hand 5: the notes' "top set" corrected (kings on A-K-6 are a set of kings, second set); BB stack $750 so $300 is left behind after his turn lead.
- qjs-flopped-nut-straight-just-call-s01 ← Toronto Vlog Ep7 hand 1: engine pot $167 pre (notes $157).
- 44-set-mine-turn-raise-straddle-s01 ← Toronto Vlog Ep6 hand 3: the straddler checks first on the flop (acts before the raiser); they ran it twice, the board uses the first river (6♥); UTG+1's stack set so his turn all-in is $569.
- 65s-check-shove-overbet-strong-player-s01 ← Portland Vlog Ep4 hand 5: the notes' "bottom pair" corrected (fives on Q-5-2 are second pair).
- aa-3bet-pot-bigger-cbet-low-board-s01 ← Portland Vlog Ep1 hand 2: $1/$2 with a $10 straddle (makes the $263 pot); the notes' "straight and flush draw" for 8♠6♠ corrected to a flush draw and a gutshot.
- a9s-effective-nuts-4way-3bet-pot-s01 ← Jonathan Little, effective nuts in a 4-way 3-bet pot: maniac in MP, 3-bettor in the CO; river queen given as Q♣; the notes' "pocket twos is the only hand that beats you" left out (9-9 and A-A also beat top two).
- jts-3bet-call-4bet-turn-check-jam-s01 ← Robl's High Stakes Poker hand: straddles as posts; button's stack 1,219,500 so the turn raise to 939,500 puts him all in; run twice, river not given, board stops at the turn, winner BTN; the notes' "the 3♦ gives a gutshot" corrected (the gutshot was there on the flop; the 3♦ adds the flush draw); pot not stated (the notes' $1.74m doesn't add up).
- at-call-check-raise-fold-scare-turn-s01 ← Vlog #61 A-T hand: engine pot $62 pre (notes $60); the flop c-bet you make is quizzed too.
- 88-bottom-set-raise-lead-3bet-pot-s01 ← Vlog #61 pocket eights: the hijack's stack raised from about $236 to $500 so there is no side pot (you scoop either way).
- k4s-limped-pot-overbet-full-house-s01 ← maniac video K-4 suited: cutoff stack $158 ($145 after the flop).
- tt-big-raise-oop-limpers-bet-call-s01 ← maniac video pocket tens.
- j7-straight-fold-to-reraise-chop-s01 ← maniac video J-7: the notes' "jack-high straight" is queen-high (Q-J-T-9-8); the turn check before the check-raise is unquizzed.
- aa-3bet-check-raise-set-up-shove-s01 ← maniac video pocket aces: engine pot $250 pre (notes $244, straddle left out); exact pot-odds figures left out of the result.
- ak-isolate-action-player-check-call-raise-s01 ← 10k a month video, A-K vs the action player: engine pot $157 pre (notes $155); "top pair" worded as an ace with the best kicker (the board is paired).
- ako-sb-3bet-big-fold-equity-s01 ← 10k a month video, A-K in the small blind.
- aqs-3bet-fold-to-tight-4bet-s01 ← 10k a month video, A-Q suited fold to a 4-bet: the small blind folds to the 4-bet (not stated).
- 77-top-set-min-raise-rec-cbet-s01 ← EVERY hand dealt video, top set of sevens.
- kts-cold-call-3bet-turn-semi-bluff-s01 ← EVERY hand dealt video, K-T suited.
- k4s-top-pair-weak-kicker-fold-turn-s01 ← EVERY hand dealt video, K-4 suited top pair fold.

### s02

1. Wrote 29 hands in `src/train/hands/data/s02.ts` (export S02). `HANDS_FILE=s02 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 121 passed (121).

2. Skipped:
- Vlog #58: A-K nut flush draw fold to a raise: the notes don't say what the hijack did after the button's turn raise, so the hand can't be finished and who won isn't known.
- Vlog #57: A-Q offsuit fold to a 4-bet: the notes don't say what the cold-caller in middle position did after the 4-bet, so the hand can't be finished and who won isn't known.

3. Hands (stacks not given were estimated; suits not shown were filled in):
- ats-gutshot-big-open-s02 ← Pro TEACHES ... A-T suited gutshot hand: CO's queens folded-to (no showdown), named in the result without suits.
- aa-4bet-sized-by-stack-s02 ← Vlog #64 pocket aces 4-bet sizing: villain didn't show; winner BTN.
- aks-shove-over-min-3bet-s02 ← Vlog #63 A-K suited vs a min 3-bet: you $500; suits of board and K♠K♣ filled.
- 99-overpair-charge-draws-s02 ← Vlog #63 pocket nines wet-board: flop bet $45, engine pot $145 (notes $140).
- ak-top-two-vs-min-raise-s02 ← Vlog #63 A-K top two vs a min-raise: engine pot $97 (notes $95); run-out not given, so the board stops at the flop with winner LJ; notes' "only pocket sixes beat you" softened (one combo each of A-A and K-K also does).
- ato-barrel-the-scare-card-s02 ← Vlog #63 A-T scare-card barrel: engine pot $67 (notes $65).
- 77-set-overshove-3bet-s02 ← Vlog #63 set of sevens overshove: player not named; the folded K♠8♠ is in the result.
- kjo-draw-fold-paired-turn-s02 ← Vlog #62 K-J semi-bluff fold: engine pot $57 (notes "about $55").
- q9s-top-two-vs-bottom-set-s02 ← Vlog #62 Q-9 suited top two vs check-raise: five-handed with an MP seat played as 6-handed (middle position = HJ); river 7♣, BB 3♠3♣; engine pots $62/$672 (notes $60/$670).
- kqs-straddle-nut-straight-isolate-s02 ← Vlog #62 K-Q suited nut straight: BB $690 so $500 is left on the turn; BB J♥9♦, river 7♥; engine pot $152 (notes $150).
- aqo-bb-3bet-big-oop-s02 ← Vlog #60 A-Q 3-bet from the big blind.
- aa-big-cbet-paired-king-s02 ← Vlog #60 pocket aces on 2-2-K: engine pot $162 (notes $160).
- a8s-nut-draw-two-barrels-s02 ← Vlog #60 A-8 suited semi-bluff.
- 98s-combo-draw-call-check-raise-s02 ← Vlog #45 8-9 suited straight flush draw: thin preflop filled; the notes' "loses only to A♣K♣" corrected (any A-K and K-9 beat the queen-high straight).
- kk-3bet-pot-ignore-flush-draws-s02 ← Vlog #45 pocket kings heads-up 3-bet pot.
- 64s-pair-draw-check-raise-short-s02 ← Vlog #59 4-6 suited check-raise semi-bluff: BTN $644 so his shove is $209 more; your turn check is unquizzed (X).
- kk-multiway-cbet-paired-deuce-s02 ← Vlog #59 pocket kings multiway c-bet: engine pot $77 (notes $75).
- 64s-bottom-two-raise-out-of-turn-s02 ← Vlog #59 4-6 suited bottom two pair: the hijack's out-of-turn call is put in setup and played in turn order after your raise; the notes' turn "backdoor diamond draw" corrected to a flush draw (four diamonds).
- 67s-trips-raise-the-overbet-s02 ← Vlog #59 6-7 suited trips vs an overbet: thin note for the preflop isolation raise added.
- kqs-top-pair-shove-short-s02 ← Vlog #59 K-Q suited top pair shove: the all-in written as a $150 bet that puts the button ($225) all in; the notes' turn "backdoor flush draw" corrected to a flush draw; winner MP.
- 99-flat-3bet-fold-small-bet-s02 ← Vlog #58 pocket nines facing a 3-bet: five-handed.
- ako-paired-board-give-up-s02 ← Vlog #58 A-K on a paired board.
- kts-check-raise-represent-nuts-s02 ← Vlog #58 K-T suited turn check-raise: button $375 ($325 on the turn); your flop and turn checks unquizzed (X).
- aa-tiny-bets-induce-raise-s02 ← Vlog #57 pocket aces small bets to induce: LJ $323 ($290 on the turn).
- aqo-3bet-pot-top-pair-stack-off-s02 ← Vlog #57 A-Q offsuit 3-bet pot stack-off: winner BTN (cards not shown).
- a5s-flopped-nut-flush-small-bet-s02 ← Vlog #57 A-5 suited flopped nut flush: thin preflop filled.
- 77-set-raise-wet-board-s02 ← Vlog #57 pocket sevens set on a wet board.
- ato-top-pair-size-down-queen-s02 ← Vlog #56 A-T offsuit top pair value raise.
- aa-paired-board-sizing-s02 ← Vlog #56 pocket aces on a paired board: engine pot $45 (notes $40, small blind left out); the notes' turn "backdoor flush draw" for diamond hands corrected to a flush draw.

### s03

1. Wrote 30 hands in `src/train/hands/data/s03.ts` (export S03). `HANDS_FILE=s03 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 117 passed (117).

2. Skipped (3), all because other players were still to act after your fold and the notes don't say how the hand ended (same rule as the earlier "lowjack still to act" skip):
- Vlog #54, pocket fours fold to a 3-bet: after your fold "the others got all-in" (K♥T♥ beat aces), but who held which hand and who won isn't said.
- Vlog #52, pocket sevens multiway 3-bet pot fold: after the big blind's flop bet and your fold, the small blind and the hijack (the 3-bettor) still had to act; the result isn't given.
- Vlog #48, K-J offsuit small-blind fold: after your fold the lojack called and later 4-bet all in with kings; the rest of the hand and the winner aren't given.

3. Hands (stacks the notes didn't give estimated at $500 for $1/$3 and $1,500 for $2/$5; every `X` is a check the notes don't treat as a decision):
- ako-squeeze-from-straddle-s03 ← Vlog #56 A-K squeeze from the straddle: BB stack $1,000 estimated.
- k8s-check-raise-low-board-s03 ← Vlog #54 K-8 suited check-raise bluff on a low board.
- ajs-fold-to-button-3bet-s03 ← Vlog #54 A-J suited fold to a 3-bet: the open is quizzed too (standard reasoning).
- 64s-turn-check-raise-semi-bluff-s03 ← Vlog #54 4-6 suited turn check-raise: engine pot $152 after the flop (notes $150); the turn check and raise are both quizzed.
- tt-flat-10x-raise-check-turn-value-s03 ← Vlog #54 pocket tens against a 10x raise: MP stack $1,000.
- kts-turn-thin-value-fold-check-raise-s03 ← Vlog #52 K-T suited fold to a turn check-raise.
- a3s-lead-paired-board-flush-draw-s03 ← Vlog #52 A-3 suited lead on a paired board.
- 99-3bet-bottom-set-call-shove-s03 ← Vlog #52 pocket nines set to quads: the opener placed in the lojack (position not given); the 3-bet has `ok: ['call']` (the player was torn).
- 99-call-short-stack-shove-s03 ← Vlog #52 pocket nines calling a short-stack shove: K-K's suits filled (K♥K♣); the open is quizzed too.
- a6s-semi-bluff-raise-turn-call-shove-s03 ← Vlog #52 A-6 suited semi-bluff raise: MP $275; winner CO (the villain's hand wasn't shown).
- 99-big-iso-raise-short-stack-s03 ← Vlog #52 pocket nines isolation raise against a short stack.
- ako-small-cbet-min-check-raise-s03 ← Vlog #51 ace-king against a small check-raise: six-handed, so "middle position" is the hijack (first after the straddle); engine pot $77 (notes $75); straddle's stack $1,000.
- 52s-squeeze-bluff-three-step-plan-s03 ← Vlog #50 5-2 suited squeeze with a three-street plan.
- 52s-combo-draw-raise-multiway-s03 ← Vlog #50 5-2 suited combo-draw semi-bluff raise multiway: every stack $500.
- jj-big-iso-top-set-check-raise-s03 ← Vlog #50 pocket jacks isolation raise and top set check-raise: engine pot $90 (notes $93); hijack $103 so about $50 is left behind her bet.
- qq-top-set-small-lead-reraise-s03 ← Vlog #50 pocket queens top set re-raise.
- qq-spr-spacing-bets-overpair-s03 ← Vlog #50 pocket queens on 7-4-8: engine pot $107 (notes $104); lojack $445 so his last $250 goes in on the turn (written as a $250 bet).
- kqo-fold-to-tight-3bet-s03 ← Vlog #49 K-Q offsuit fold to a conservative 3-bet: the raise is quizzed too.
- 97s-range-cbet-double-ace-s03 ← Vlog #49 7-9 suited range c-bet and turn barrel: engine pot $50 (notes $40).
- 54s-two-pair-fold-turn-reraise-s03 ← Vlog #49 4-5 suited folding two pair: the flop c-bet is quizzed too (standard reasoning); BB $1,700.
- aqo-call-squeeze-fold-strong-cbet-s03 ← Vlog #49 A-Q folding to a 3-bet-pot c-bet: engine pot $215 (notes $225); the open is quizzed too.
- kqs-raise-draw-dark-bet-turn-shove-s03 ← Vlog #48 K-Q of clubs semi-bluff raise and turn shove: the dark bet is written as a flop bet (said in setup); BB $240 so the turn shove is $150 (150 of 481 as the notes say).
- ako-fold-ace-high-turn-shove-s03 ← Vlog #48 ace-king folding ace high: engine pot $53 (notes $56); the shown K♦T is told in the result (folded hand).
- 77-set-mine-fold-second-barrel-s03 ← Vlog #48 pocket sevens set-mining.
- aa-trap-dry-paired-board-s03 ← Vlog #48 pocket aces trapping on a dry paired board: engine pot $51 (notes $54).
- 64o-double-gutshot-semi-bluff-s03 ← Vlog #48 6-4 offsuit double gutshot.
- 88-3bet-weak-raise-over-limpers-s03 ← Vlog #48 pocket eights 3-bet from the big blind.
- a4s-top-pair-fold-tight-turn-bet-s03 ← Vlog #48 ace-four of spades folding top pair: the flop check is quizzed with the call.

### s04

1. Wrote 31 hands (all 31 notes) to src/train/hands/data/s04.ts (export S04).
   `HANDS_FILE=s04 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (all from the live $2/$5 and $1/$3 vlog notes; suits filled where missing, stacks not given estimated; where a pot was a couple of dollars off from a folded small blind or limp, the engine's pot is used):
- `ak-small-lead-kqj-3bet-pot-s04` ← #47 A-K 3-bet from the small blind, small lead on K-Q-J. Added that A-K also has a gutshot (a ten).
- `t9cc-multiway-cbet-flush-draw-s04` ← #47 T-9 of clubs six-way c-bet.
- `99-iso-3bet-fold-to-flop-raise-s04` ← #47 nines 3-bet iso, fold to flop raise. Pot 387 (notes 385). The notes say "the big blind showed tens" but you are the big blind: written as the straddler folding and showing tens.
- `qj-top-two-multiway-charge-draws-s04` ← #47 Q-J top two multiway. Pot 92 (notes 90). Left out the notes' unclear "a six could give someone two pair".
- `qq-fold-to-4bet-and-shove-s04` ← #47 queens fold to a 4-bet and an all-in. No board given: shown SB A♦J♦, UTG K♠K♦ (suits filled), winner UTG. The 3-bet to $50 is quizzed too (filled from standard theory).
- `kt-lead-turn-multiway-flush-draw-s04` ← #47 K-T leading the turn multiway. Seven players placed at UTG (straddle), MP, HJ, CO, BTN, SB, BB. Flop check is an unquizzed X. "Second-nut flush draw" worded as a flush draw that only the ace of hearts beats.
- `99-raise-weak-turn-stab-s04` ← #44 nines raising a weak turn stab. Six-handed; pot 102 (notes 100).
- `79hh-turn-overbet-flush-draw-s04` ← #44 9-7 of hearts turn overbet.
- `t9o-gutshot-implied-odds-turned-straight-s04` ← #44 T-9 gutshot implied odds, turned straight. MP 475 gives exactly the notes' $350 behind and $1,005 pot.
- `ats-raise-top-pair-short-stack-s04` ← #43 A-T of spades vs a short straddler. Straddler's stack 165 (notes "about $145" but also "leaving about $25", which needs 165). Pot 61 (notes 60). Chop.
- `99-iso-3bet-small-bets-paired-board-s04` ← #43 nines on 2-T-2. Corrected: on the 2♦ turn you have a full house (twos full of nines), not second pair as the notes say; text says the last two, any ten and bigger pocket pairs beat you.
- `kqdd-checkraise-weak-cbet-s04` ← #43 K-Q of diamonds check-raise. The flop check is quizzed (the notes explain it).
- `ak-double-barrel-overcards-gutshot-s04` ← #43 A-K double barrel with overcards and a gutshot.
- `77-top-set-3bet-pot-small-bets-s04` ← #41 sevens top set in a 3-bet pot.
- `kk-4bet-third-pot-dry-board-s04` ← #41 kings 4-bet, third-pot bets.
- `kqhh-3bet-top-pair-monotone-s04` ← #41 K-Q of hearts on a monotone board. With a $10 straddle the straddler is UTG, so the opener "under the gun" sits at UTG+1 (described as the player after the straddle). Pot 257 (notes 255).
- `tt-delayed-checkraise-turned-set-s04` ← #40 tens, turned set check-raise. Turn check is an unquizzed X. Avoided the notes' "one overcard" (it's the board's card above your tens).
- `ak-check-paired-flop-delayed-cbet-s04` ← #39 A-K check paired flop, delayed small c-bet.
- `ak-5bet-shove-dead-money-s04` ← #39 A-K shove over a big 4-bet. UTG shows Q♥Q♠ (suits filled).
- `kq-pot-committed-call-short-shove-s04` ← #39 K-Q pot-committed call. Straddle and $20 blind raise written as `posts`. The raise to $60 is quizzed too (filled from standard theory). CO shows 8♥8♦.
- `77-set-mine-protect-multiway-s04` ← #39 sevens set-mining, middle set multiway.
- `qq-fold-big-checkraise-multiway-s04` ← #36 queens fold to a check-raise. Notes say eight-handed but name middle position; played at a 9-seat table so MP exists. Pot 112 (notes 110).
- `55-set-mine-limp-raise-checkraise-s04` ← #36 fives set-mine vs limp-raise. Seven-handed; flop check is an unquizzed X; UTG's 1,200 all in, your extra returned. UTG shows Q♠Q♥.
- `ak-call-3bet-ip-cbet-low-flop-s04` ← #36 A-K calling a 3-bet in position. Pot 310 (notes 305).
- `ajdd-call-checkraise-shove-turn-s04` ← #36 A-J of diamonds call check-raise, shove turn. Kept UTG at the stated $1,200 (the notes' "$800 behind" doesn't fit it; text says less behind him than the pot). Added that the 4♦ gives you the nut flush draw. Pots 127/477 (notes 125/475).
- `ak-top-pair-call-short-shove-s04` ← #37 A-K top pair calls a short shove. Button's stack 460 so his $430 shove and the $1,045 pot match.
- `ak-shove-over-short-3bet-s04` ← #37 A-K 4-bet shove over a short 3-bet. Eight-handed; the button's cards weren't given, so `winner: 'HJ'`.
- `jj-middle-set-protect-wet-board-s04` ← #37 jacks middle set on a wet board.
- `aks-shove-top-pair-nut-draw-s04` ← #32 A-K of spades shove with top pair and the nut flush draw. Pot 112 before the flop bet (notes 110). Your river flush isn't called "nut" (a straight flush was possible).
- `kk-kc-monotone-call-shove-s04` ← #34 kings with the K♣ on a monotone flop. "The lojack posts" left out (a posted blind can't be placed without changing who acts when); pot 82 (notes 85). Button 470 so he has about $400 behind on the turn. He shows T♥T♦.
- `76dd-checkraise-weak-cbet-s04` ← #34 7-6 of diamonds check-raise. The preflop limp is quizzed too; the flop check is an unquizzed X. Pot 62 (notes 60).

### s05

1. Wrote 30 hands in `src/train/hands/data/s05.ts` (export S05). `HANDS_FILE=s05 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 125 passed (125).

2. Skipped:
- Vlog #31, pocket nines set-mining a limp-raise, then folding to two all-ins: after you fold, the cutoff and under the gun are all in with no board given, and the notes never say who won (A-A against A-Q), so there's no known result.

3. Hands (stacks the notes didn't give were estimated; unshown suits filled in):
- q9cc-nut-straight-bvb-s05 ← Q-9 of clubs nut straight blind versus blind: BB $1,220. The turn check is quizzed as part of the check-raise. Engine pot is $40, matching the notes.
- ktdd-cbet-turn-combo-draw-s05 ← K-T of diamonds c-bet then turn semi-bluff.
- aa-3bet-monotone-small-raise-s05 ← A-A 3-bet at $1/$3, min-raising a monotone flop: engine pot $139 (notes $135). The flop raise is described as a small raise to $135, not a min-raise.
- kk-3bet-shove-over-4bet-s05 ← K-K 3-bet then shove over a 4-bet: HJ $850. The 100-big-blind wording was dropped (your stack is $500).
- kqo-top-pair-oesd-wet-s05 ← K-Q top pair plus open-ender: engine pot $260 on the turn (notes "about $240").
- 76o-lead-turn-check-raise-s05 ← 6-7 open-ender lead, then turn check-raise: the turn check is quizzed.
- a5hh-nut-draw-turn-shove-s05 ← A-5 of hearts nut flush draw check-raise then shove: LJ's cards aren't shown, so the winner is set to MP (you).
- ajo-overbet-short-stack-s05 ← A-J overbetting a short stack: UTG $280. Engine pot $82 (notes $80).
- t9dd-bottom-two-jam-3bettor-s05 ← 9-T of diamonds bottom two pair jam.
- qq-3bet-call-short-shove-s05 ← Q-Q 3-bet from the BB, calling a shove: UTG $595, shown as 8♣8♠.
- 66-bottom-set-raise-3bet-pot-s05 ← 6-6 bottom set in a 3-bet pot.
- aqo-squeeze-fold-two-shoves-s05 ← A-Q squeeze, folding to two all-ins: no board is dealt; LJ's J♣J♠ is given as the winner; LJ's extra $100 comes back.
- jj-overpair-wet-turned-set-s05 ← J-J overpair, turned top set: 5-handed with a $10 straddle.
- a5cc-double-gutshot-raise-s05 ← A-5 of clubs double gutshot raise then turn barrel.
- 77-middle-set-tiny-induce-s05 ← 7-7 3-bet, middle set, tiny bet to induce:
  - Your $6 call of the short stack's $41 all-in is added and quizzed (the notes leave it out).
  - The real hand had a side pot (the BB is all in for $41). You win both pots, so the engine's single pot pays the same.
- aqo-call-blind-3bet-ip-s05 ← A-Q calling a blind 3-bet in position.
- aa-iso-tight-caller-cbet-s05 ← A-A isolation raise and targeted c-bet: the read is in setup.
- jj-call-3bet-turn-shove-s05 ← J-J calling a 3-bet then turn semi-bluff shove: the notes list a three or an eight as your outs. Either card puts a straight on the board, which gives at best a split against an overpair, so the text says "outs" only for the heart flush draw. The flop check is quizzed.
- qjdd-check-trips-raise-lead-s05 ← Q-J of diamonds checking back trips, then raising a small lead.
- tt-3bet-big-wide-opener-s05 ← T-T 3-bet big against a frequent opener: new theme "3-bet sizing".
- ako-4bet-light-3bettor-s05 ← A-K 4-betting a light 3-bettor: theme "3-bet sizing".
- jj-call-cold-4bet-top-set-s05 ← J-J calling a cold 4-bet, set, min-raise: the notes have the hijack opening and the lojack calling after it, which can't happen (the lojack acts first). The opener is the lojack and the caller the hijack here; your seat is unchanged. BB 9♣9♠.
- aqhh-fold-nut-draw-paired-board-s05 ← A-Q of hearts folding the nut flush draw on a paired board.
- qq-check-raise-wet-flop-s05 ← Q-Q check-raising a wet flop for information: the flop check is quizzed.
- 44-middle-set-3bet-turn-raise-s05 ← 4-4 middle set, small bets then 3-betting the turn check-raise: engine pot $47 (notes $45). The first turn bet's note is filled from standard theory.
- ajss-4bet-shove-pair-nut-draw-s05 ← A-J of spades 4-bet then shoving pair plus nut flush draw: BB $350, so the shove is about $170 more as the notes say. The river isn't given, so the board stops at the turn and the winner is set to UTG (you).
- qq-iso-short-limper-shove-s05 ← Q-Q isolating a short limper then shoving the turn: UTG $295. The limper's cards aren't shown, so the winner is set to UTG1 (you).
- 87dd-check-raise-weak-turn-bet-s05 ← 7-8 of diamonds semi-bluff check-raise: the flop and turn checks are quizzed. The preflop open's note is filled from standard theory. Engine pot $192 (notes $190).
- aa-4bet-bb-top-full-house-s05 ← A-A 4-bet from the BB, calling a shove with the top full house: the winner is set to BB (you).
- 77-club-fold-turn-raise-s05 ← 7-7 with the 7♣ on a monotone board, folding to a turn raise: 6-handed. The cutoff's 4♦4♥ is named in the result, not in `shown`.

In all hands, every preflop open or raise of yours before the decision the notes discuss has a short note, filled from standard theory where the notes give none.

### s06

1. Wrote 31 hands (every note in the chunk) in `src/train/hands/data/s06.ts` (`export const S06`).
   `HANDS_FILE=s06 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (all live $2/$5, 9-handed unless said; stacks the notes didn't give were estimated, suits of shown/board cards as given):
- 88-ace-flop-cbet-fold-turn-lead-s06 ← Vlog #23 pocket eights c-betting an ace-high flop: notes' "against a set you're drawing dead" corrected to two outs.
- qjo-squeeze-weak-button-raise-s06 ← Vlog #23 Q-J squeezing a weak button raise: $10 straddle; the button's K-J (shown after folding) is in the result.
- 55-call-weak-3bet-deny-turn-s06 ← Vlog #23 pocket fives calling a weak 3-bet: the small blind's fold comes after your call (real turn order); open added as a quizzed move.
- qq-call-4bet-fold-ace-king-s06 ← Vlog #23 pocket queens calling a 4-bet: the 3-bet is quizzed (standard reasoning); turn check unquizzed (X); the turn gutshot is yours (a ten). Engine pot $382 (notes ~$375).
- qjcc-3bet-cbet-ace-fold-flush-s06 ← Vlog #23 Q-J of clubs 3-bet: the turn check and the fold are both quizzed.
- ako-3bet-barrel-gutshot-overcards-s06 ← Vlog #23 A-K offsuit barrelling with a gutshot.
- 88-middle-set-3bet-pot-min-raise-s06 ← Vlog #28 pocket eights middle set: open added as a quizzed move; the table-talk read is put as "it looks like A-K".
- aqo-3bet-top-pair-turn-shove-short-s06 ← Vlog #22 A-Q 3-bet: turn shove written as a $220 bet that puts him all in.
- 44-bottom-set-small-check-raise-s06 ← Vlog #20 pocket fours bottom set: limp and call quizzed separately; flop check, check-raise and shove quizzed; the lojack's shown seven is in the result. Engine pot $77 (notes $75).
- akhh-flat-big-open-half-pot-cbet-s06 ← Vlog #20 A-K of hearts flatting a big open. Engine pot $112 (notes $110).
- qq-big-4bet-oop-min-3bet-s06 ← Vlog #20 pocket queens 4-betting a min 3-bet: open added as a quizzed move.
- tt-small-turn-bet-straddle-s06 ← Vlog #19 pocket tens over a button limp: $10 straddle (UTG). Engine pot $122.
- tt-sb-3bet-call-short-shove-s06 ← Vlog #19 pocket tens calling a short-stack shove: middle position's sixes given as 6♠6♣.
- akdd-cbet-low-paired-3bet-pot-s06 ← Vlog #17 A-K of diamonds on a low paired flop. Engine pot $232.
- akhh-cold-4bet-big-blind-s06 ← Vlog #17 A-K of hearts cold 4-betting.
- 45hh-cbet-ace-king-flop-air-s06 ← Vlog #16 4-5 of hearts c-betting A-K flop: the button acts after you on the flop (notes said everyone checked to you); the "gutshot" is a wheel gutshot (a deuce). $10 straddle.
- qjss-top-pair-oesd-fold-turn-overbet-s06 ← Vlog #16 Q-J of spades: your flop and turn checks before the bets are unquizzed (X).
- t9ss-second-pair-small-bets-fold-raise-s06 ← Vlog #15 T-9 of spades: the turn bet and the fold to the raise are quizzed separately.
- kjdd-cold-4bet-blind-vs-blind-s06 ← Vlog #15 K-J of diamonds cold 4-bet.
- tt-3bet-short-button-flop-shove-s06 ← Vlog #15 pocket tens vs short button: $10 straddle; flop shove written as a $200 bet (his stack); winner SB (cards not shown). Engine pot $335 (notes ~$320).
- a5ss-check-raise-weak-turn-stab-s06 ← Vlog #14 A-5 of spades: 7-handed; turn check before the check-raise unquizzed.
- qq-top-set-check-raise-wet-flop-s06 ← Vlog #14 pocket queens top set: flop check, check-raise and call of the shove quizzed; the earlier read is in setup.
- kqo-turned-nuts-check-raise-shove-s06 ← Vlog #14 K-Q turning the nut straight: flop check and call quizzed; turn check unquizzed. Notes' "drawing at best to a chop" corrected: Q-9 was drawing dead. Engine pot $47 (notes $45).
- aa-3bet-shove-over-pot-lead-s06 ← Vlog #13 aces shoving over a pot lead: UTG+1's folded 5♣6♣ is in the result as 6-5 suited.
- ajo-float-barrel-paired-turn-s06 ← Vlog #13 A-J barrelling a paired turn.
- aa-5bet-shove-shorter-4bettor-s06 ← Vlog #13 aces 5-bet shove: only the 7♠ was known, so no `shown`; winner BTN and "a weak hand with a seven" in the result.
- 55-multi-stack-set-mine-check-raise-s06 ← Vlog #13 pocket fives set-mining: big blind $393 so his all-in is $293; kings given as K♠K♦; notes' "tiny set" is a full house on the 2-5-2 flop, said so.
- a4ss-nut-draw-down-bet-nuts-s06 ← Vlog #13 A-4 of spades: UTG+1 $200; his ten not shown, winner UTG. Engine pot $37 (notes $35).
- ako-cold-4bet-squeeze-call-shove-s06 ← Vlog #12 A-K cold 4-betting a squeeze: button $820.
- akcc-3bet-short-stack-paired-flop-s06 ← Vlog #11 A-K of clubs: flop shove written as a $220 bet; villain mucked, winner SB.
- kqo-lead-wet-flop-call-short-shove-s06 ← Vlog #10 K-Q leading a wet king-high flop.

### s07

1. Wrote 30 hands in `src/train/hands/data/s07.ts` (export S07). `HANDS_FILE=s07 npx vitest run src/train/hands --fsModuleCache=false`: `Test Files 2 passed (2) · Tests 125 passed (125)`. The file also type-checks on its own with tsc.

2. Skipped (1):
- Vlog #60, pocket nines calling a squeeze and a short-stack jam, then folding to a flop bet: the big blind is all in for the main pot and the notes never say who won it. The engine needs a winner, so the only way to keep the hand would be to make one up.

3. Hands:
- `ak-3bet-small-bets-k88-s07` ← Vlog #10 A-K 3-bet, K-8-8. Stacks estimated.
- `akhh-cbet-wet-flop-plan-s07` ← Vlog #7 A♥K♥ 3-bet, wet flop.
- `kk-big-3bet-tight-opener-s07` ← Vlog #7 K-K big 3-bet against a tight opener.
- `jj-isolate-loose-limper-s07` ← Vlog #7 J-J isolating a reckless limper. The engine's pot is $77, where the notes say about $85.
- `kts-raise-small-turn-lead-s07` ← Vlog #6 K♠T♠ raising a small turn lead.
- `ako-4bet-blinds-short-handed-s07` ← Vlog #6 A-K 4-bet against the blinds, five-handed. The button open is quizzed too.
- `55-turned-set-raise-tiny-lead-s07` ← Vlog #6 5-5 turned set, five-handed.
- `77-top-set-connected-four-handed-s07` ← Vlog #6 7-7 top set, four-handed. The straddler sits in the cutoff, the first seat at a 4-handed table. Pot $85 against the notes' $80.
- `a2o-trips-check-raise-tight-s07` ← Vlog #6 A-2 trips in the big blind. The flop check is X; the check-raise and the turn lead are quizzed.
- `aks-raise-limper-a33-flop-s07` ← Vlog #5 A♣K♣ raising a limper. The limper is put in the hijack.
- `kk-value-cbet-dry-jack-s07` ← Vlog #5 K-K c-bet on a jack-high flop.
- `67s-call-maniac-raise-two-pair-s07` ← Vlog #5 6♠7♠ against a maniac. The limp and the call of the raise are quizzed separately; the flop and turn checks are X.
- `ako-cbet-charge-draws-two-tone-s07` ← Vlog #5 A-K top pair, charging draws.
- `k9hh-gutshot-turned-straight-s07` ← Vlog #4 K♥9♥ gutshot to a turned straight. "Early position" is UTG+1, after the straddle. Both checks are quizzed. The cutoff's stack is $355 ($300 behind before the turn).
- `a9s-fold-top-pair-check-raise-s07` ← Vlog #3 A♣9♣ folding to a check-raise. The callers are put in the hijack, cutoff, button and big blind. The notes don't say what the button did after the check-raise; here he folds. Pot $77 against the notes' $75.
- `97s-flopped-nuts-flat-short-shove-s07` ← Vlog #3 9♣7♣ nut straight, flatting the short shove. Stacks: the hijack 771, the button 194. The real hand had a side pot (the button was short). Stacks were left as they are because you win every pot, so one pot pays exactly the same. The button's hand is given as 8♥ with "another heart": A♥8♥ was used. The hijack mucked, so `winner` is BB.
- `jj-fold-overpair-889-raise-s07` ← Vlog #2 J-J folding on 8-9-8. The late-position caller is put in the cutoff. The notes don't say what the cutoff did after the raise; here he folds. The button's 7♦8♦ is in the result.
- `67hh-call-4bet-flush-wins-s07` ← Vlog #2 6♥7♥ calling a 4-bet. Stacks were set so the notes' numbers add up: you $1,629 (so the last call is $899), the big blind $1,329 (shoves to $999 on the turn), early position $1,700. That gives about $4,600, as in the notes. "Early position" is UTG. The big blind's Q-T offsuit is Q♠T♦, and the set of eights is 8♠8♦. The big blind is short, so there is a side pot, but you win everything, so the one pot is exact.
- `ajs-fold-overcards-paired-flop-s07` ← Vlog #2 A♠J♠ folding to a lead. "Under the gun" with a straddle on is UTG+1, the first to act after the straddler (same seat, the engine's name). The small blind's 6♥8♥ is in the result.
- `jj-bottom-set-monotone-stab-s07` ← Vlog #1 J-J set on A♣K♣J♣. The caller is put on the button.
- `qq-middle-set-charge-draws-s07` ← Vlog #1 Q-Q middle set. You were put in the cutoff (the notes don't give your seat). Middle position's stack is $600, so his shove is $450 on the turn: the notes' $450 total stack couldn't shove over your $400. No river was given, so the 2♣ was added; it changes nothing. 5♠5♦ is shown.
- `77-isolate-straddle-lead-set-s07` ← Vlog #1 7-7 raising a straddle lead, then a turned set. The straddler's stack is $1,190. Pot $107 against the notes' $100. 8-6 is 8♦6♣. The notes' "only 9-T or 4-5 beats you" was corrected: 9-5 (a straight) and 8-8 (a bigger set) beat you too. The text now says "only straights and bigger sets".
- `tt-jam-over-3bet-50bb-s07` ← $5/10 T-T jam over a 3-bet. K-K is K♣K♥. The open is quizzed too.
- `jj-4bet-straddle-committed-s07` ← $5/10 J-J 4-bet from the straddle. The opener is put in the cutoff. A-Q offsuit is A♣Q♦.
- `76hh-overcall-check-raise-combo-s07` ← $2/5 7♥6♥ overcall, then a check-raised combo draw. The opener is put in the hijack. Pot $120 against the notes' $105 (the notes left out the dead blinds and straddle). The turn check is X. K-K is K♣K♦.
- `aa-check-shove-multiway-s07` ← $2/5 A-A check-shove. "Early position" is UTG. The big blind's cards weren't shown, so `winner` is SB.
- `jj-raise-limper-middle-set-ace-s07` ← $1/2 J-J raising a limper, middle set.
- `tt-3bet-turned-set-call-jam-s07` ← $1/2 T-T turned set, calling a jam. The cutoff's stack is $280. They ran it twice, but the engine deals one board: it uses the first river (4♥), and you won both runs. The result names only that river.
- `kk-jam-over-bb-3bet-s07` ← $1/2 K-K jam over the big blind's 3-bet. J-J is J♥J♦.
- `qt-raise-limpers-two-pair-shove-s07` ← $1/2 Q-T raising limpers, top two pair. The lojack's stack is $170. Your shove is all in for $280, which covers his $125.

### s08

1. Wrote 31 hands (all 31 notes in the chunk) to src/train/hands/data/s08.ts (S08). `HANDS_FILE=s08 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129). `tsc -b` reports nothing for s08.

2. Skipped: none.

3. Hands (stacks the notes didn't give were estimated; suits not shown were filled in):
- qq-4bet-isolate-maniac-dry-flop-jam-s08 ← vlog 314, Q-Q 4-bets a maniac. Opener and callers put in LJ/HJ/CO. Turn and river aces are A♥ A♣. Engine pot $442 (the notes say about $437).
- aqo-jam-over-light-squeeze-s08 ← vlog 314, A-Q jams over a squeezer. The notes say the big blind's A-5 offsuit lost to your queen kicker on K-6-5-K-2, but A-5 makes kings and fives there and would win. So no cards are shown: the result says "a weaker ace", with winner UTG1. The open is quizzed too (standard theory). Callers are MP/HJ/CO/BTN.
- ajo-top-pair-jam-over-small-raise-s08 ← vlog 314, A-J top pair jams over a small raise. Limpers are UTG and LJ (LJ folds, which makes the $86 pot). The turn seven is 7♣.
- jtdd-check-bad-king-turn-fold-jam-s08 ← vlog 128, J-T of diamonds checks the turn king. The other caller is CO. On the turn the tens are second pair with a gutshot (a queen), not top pair. HJ's K♣J♠ is named in the result only.
- ako-3bet-tiny-cbet-size-up-turn-s08 ← vlog 313, A-K small then bigger.
- akhh-short-4bet-flop-jam-nut-draw-s08 ← vlog 59, A-K of hearts short 4-bet. The button mucked, so the hand uses winner BB.
- 98hh-top-two-monotone-small-bet-s08 ← vlog 59, 9-8 of hearts top two pair on a monotone flop. Stacks $300.
- t9cc-top-pair-fold-paired-board-raise-s08 ← vlog 59, T-9 of clubs folds to the check-raise and jam. The preflop call has ok: raise ("calling or raising both work").
- aqo-straddle-raise-limpers-cbet-s08 ← vlog 59, A-Q raises a limped straddle pot. You are UTG with the straddle.
- aa-raise-limper-bigger-multiway-cbet-s08 ← vlog 59, aces in a four-way pot.
- aqdd-call-sb-3bet-fold-whiff-s08 ← $5/10 session, A-Q of diamonds folds the flop. You are CO and the caller is BTN. Posts are SB 5, BB 5, UTG 10 (engine pot $495). The run-out after the BTN all in isn't known, so winner is SB (the A-K is named in the result). The open is quizzed (standard theory).
- ajhh-fold-to-live-4bet-s08 ← $5/10 session, A-J of hearts folds to a 4-bet. The notes give no seats or open size: the button opens to $50 and you 3-bet from the small blind. The 3-bet's reasoning comes from standard theory.
- aqo-check-jam-top-pair-capped-flatter-s08 ← $5/10 session, A-Q top pair jams over a lead. The opener is HJ. Your stack is $1,380, so $1,200 is left after the preflop action. Engine pot $730 (notes $720).
- kqss-straddle-3bet-check-fold-low-flop-s08 ← $5/10 session, K-Q of spades check-folds. You are UTG1 with the $20 straddle. The flop check and the fold are quizzed separately.
- 66-bottom-set-check-raise-wet-board-s08 ← $5/10 session, 6-6 check-raises bottom set. The limper is HJ. Engine pot $190 (notes $180).
- at-double-gutshot-call-loose-jam-s08 ← $5/10 session, A-T double gutshot calls the jam. The opener is LJ. Engine pot $345 (notes $335).
- kk-3bet-short-opener-flop-jam-s08 ← vlog 312, K-K against a short stack. The limper is UTG and the opener UTG1 ($115).
- 99-bottom-set-check-raise-reshove-s08 ← vlog 312, 9-9 bottom set re-shoves. Seats: limpers UTG ($250) and MP ($191, the shover), opener CO. The notes skip MP's flop check; it is added. The flop check is an unquizzed X. K-T and A♠K♦ are named in the result.
- jj-big-multiway-cbet-isolate-short-jam-s08 ← vlog 58, J-J isolates a short-stack shove. Stacks are as in the notes. No side-pot change was needed because your jacks win every pot. The lojack mucked: winner UTG1.
- kk-4bet-small-induce-loose-sb-s08 ← vlog 58, K-K 4-bet sized to induce. They ran it twice; with one board the hand stops after the all in and the pot is split (winner UTG and SB). Your stack is $512, the SB's $800.
- kk-straddle-3bet-dry-flop-half-pot-s08 ← vlog 58, K-K 3-bets a min-raise. The table is five-handed, so the "middle position" limper sits in CO.
- kqo-check-ace-paired-flop-value-turn-s08 ← vlog 58, K-Q checks A-9-9 and bets the king.
- kqdd-nut-draw-cbet-barrel-s08 ← vlog 58, K-Q of diamonds nut flush draw, two barrels. Straddle $5 posted by UTG; you are MP.
- kk-squeeze-flop-overbet-short-sb-s08 ← vlog 58, K-K squeezes and overbets the flop. The limper is MP ($550). The SB calls all in for $143 and the rest of your bet comes back. The notes call the SB's 3♣4♣ "bottom pair plus a gutshot", but 3-4 on 5-T-4 has no gutshot (it needs two cards for a straight). The result says bottom pair, then a straight on the river.
- qthh-oesd-fold-turn-barrel-price-s08 ← vlog 58, Q-T of hearts folds the open-ender. Theme "Pot odds".
- a3cc-fold-utg-short-stacks-s08 ← vlog 311, A-3 of clubs folds preflop. Only one decision.
- 33-set-mine-fold-to-short-jam-s08 ← vlog 311, 3-3 folds to a short shove. The opener is HJ and the caller CO. The notes say only "the next player folds". The $109 pot at your decision means nobody had called the shove, so the opener and the caller both fold and the big blind wins. The opener's K-J suited is named as folded.
- j8cc-straight-flush-draw-call-jam-s08 ← vlog 311, J-8 of clubs calls a jam. The six players are UTG (raiser to $15, the short-stacked leader), you, HJ (the jammer, $135), BTN, SB and BB. The jammer's fives are 5♠5♦.
- qjo-top-pair-two-street-value-s08 ← vlog 127, Q-J two streets of value.
- 66-bottom-set-check-raise-turn-s08 ← vlog 127, 6-6 check-calls the flop and check-raises the turn. Both checks are unquizzed X.
- qtdd-top-pair-fold-turn-jam-s08 ← vlog 126, Q-T of diamonds folds to the turn jam. The $10 kill blind is posted by the big blind (posts SB 3, BB 10), which makes the $175 pot. The LJ has $420, so $285 is left on the turn.

### s09

1. 31 hands written in `src/train/hands/data/s09.ts` (export S09), every hand in the chunk. `HANDS_FILE=s09 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (suits filled where not given; stacks not given were estimated):
- 99-range-cbet-give-up-jack-s09 ← Vlog 126, pocket nines c-bet then give up: 7-handed so there's a lojack, straddle as UTG; engine pot $118 (notes ~$110); the check and the fold are both quizzed.
- tt-check-short-stack-bet-turn-s09 ← Vlog 126, pocket tens around a short stack: lojack $125 so he has $60 left after preflop; 7-handed, UTG straddle.
- 75dd-middle-pair-flush-draw-jam-s09 ← Vlog 126, 5-7 of diamonds jam: no straddle (pot $148 matches without it); you $1,000, hijack $860.
- 75ss-flush-draw-fold-two-shoves-s09 ← Vlog #57, 5-7 of spades folding to two all-ins: the flop check is not quizzed (X); button's uncalled excess comes back, one pot; LJ 9♥9♦, BTN 3♣3♦.
- kjss-check-wet-multiway-fold-turn-s09 ← Vlog #57, K-J of spades on a wet board: turn check unquizzed (X), fold quizzed.
- qtcc-top-pair-size-up-turn-s09 ← Vlog #57, Q-T of clubs: the opener (a big blind who acted first because of a bought button) is seated as UTG so he can act first preflop; heads-up the postflop order is the same. Setup explains it.
- k7dd-raise-second-nut-draw-s09 ← Vlog #57, K-7 of diamonds in the straddle: $6 straddle; "second-nut flush draw" worded as "a flush draw to the king, second only to the ace".
- qq-top-set-small-bets-low-spr-s09 ← Maybe the comments are right, Q-Q button straddle: posts SB 5, BB 5, UTG 10, BTN 100; your stack $2,450 for the ~$5,000 pot; river queen is the Q♦; SB's cards not shown, winner BTN; turn bet has ok: check.
- 99-4bet-top-set-monotone-s09 ← Worst $5/10 session, 9-9 top set: $5/$10 without straddles (the $30 open fits); CO 8♦8♣.
- kthh-check-jam-combo-draw-s09 ← Worst $5/10 session, K-T of hearts: posts SB 5, BB 10, BTN 100; you in the cutoff (seat not given); your stack $2,000 so the shove is $1,700 and the pot ~$4,600; turn K♣, river 2♠, BTN J♣8♠; preflop call has ok: raise.
- jj-3bet-pot-fold-overcard-s09 ← Vlog 125, J-J fold to a queen: the two callers are UTG+1 and MP; UTG's Q♥ only in the result.
- j2ss-check-raise-bottom-pair-draw-s09 ← Vlog 125, J-2 of spades: flop check unquizzed (X); engine pot $26 (notes ~$27).
- aa-lead-jam-over-small-raise-s09 ← vlog 310, A-A lead then jam: $1/$2 assumed, three limpers; engine pot $137 (notes ~$143).
- aa-small-4bet-invite-shove-s09 ← vlog 309, A-A small 4-bet: $1/$3 (the $3 limp); you HJ, villain CO; board Q♠4♥4♦2♣3♠; winner HJ; the open raise is quizzed too.
- 96ss-two-pair-protection-raise-s09 ← vlog 309, 9-6 of spades two pair: $1/$2 (pot $61 exact); opener LJ, caller HJ, you CO; the result leaves out "almost $300" (your raise was mostly returned).
- a5dd-fold-ace-high-to-shove-s09 ← Vlog 124, A-5 of diamonds: $2/$3, open to $12 (pot $85 exact); flop check unquizzed; the fold's note adds the true wheel gutshot (a deuce) the notes don't mention; MP's kings in the result.
- qq-4bet-thin-field-jam-low-spr-s09 ← Vlog 124, Q-Q 4-bet: UTG opens, UTG+1 calls; MP $457 so $292 is left; engine pot $387 (notes ~$375).
- 55-flat-shove-middle-set-side-pot-s09 ← Vlog 124, pocket fives: four limpers before you (the notes say five; only four seats act before the hijack); the side-pot bet is uncalled and returned, so one pot; winner HJ (button's cards not shown); call has ok: raise.
- a3ss-nut-draw-check-raise-3bet-pot-s09 ← Vlog 124, A-3 of spades: $1/$2 (pot $93 exact); flop check unquizzed.
- 33-bottom-set-raise-cbet-s09 ← Vlog 124, 3-3 bottom set: $3/$6 with $12 straddle (pot $108 exact); flop check unquizzed; turn 7♣, river 2♥, LJ K♣K♥.
- 88-fold-overpair-paired-board-s09 ← Vlog 124, 8-8 fold: callers BB and the two limpers; engine pot $62 (notes ~$75); BB's 7♥5♥ in the result.
- 87dd-call-4bet-raise-flush-draw-s09 ← 200 Hours EP 6, 8-7 of diamonds: ran it twice, one board here (9♠, 2♣) and he won it, as he won both; flop check unquizzed; 3-bet has ok: call; the notes' "at worst against top pair" corrected (aces would be a set).
- jj-bottom-set-jam-flush-turn-s09 ← 200 Hours FINALE, J-J bottom set: you on the button (seat not given); BB $1,400; river 3♣; winner BTN.
- 88-set-check-raise-turn-bet-s09 ← 200 Hours FINALE, 8-8 set: $25 straddle (the $25 limps); late-position caller is the button; "coolered by J-T" extended to "J-T and bigger sets".
- aj-squeeze-check-top-pair-s09 ← $40,000 in 2 months, A-J squeeze: callers HJ, CO, BTN; river 8♠, UTG J♣J♠.
- ak-tiny-block-bet-aces-up-s09 ← 200 Hours EP 4, A-K block bet: 5-handed $5/$5 with $20 straddle; ran twice, the river isn't dealt here (board stops at the turn), winner SB; title says aces and threes (the notes' "top two pair" is aces and threes).
- j9dd-check-raise-combo-small-flush-s09 ← 200 Hours EP 4, J-9 of diamonds: 5-handed $10/$25 with $50 straddle; ran twice, one river (2♣) used; the turn also made you a straight, which the says note; CO A♦Q♣; preflop call has ok: raise.
- ak-call-jam-narrow-range-s09 ← 200 Hours EP 2, A-K calls a turn jam: $5/$5 with $10 straddle, you CO; the notes' "straight draw" named as a gutshot (a queen); ran twice, one board (6♥, 2♣), SB J♥T♠ won.
- aa-small-cbet-paired-call-off-s09 ← 200 Hours EP 3, A-A on T-T-5: $5/$5 with $10 straddle, you on the button; river 3♦; CO K♠9♣.
- a3dd-turned-wheel-check-raise-s09 ← 200 Hours EP 1, A-3 of diamonds wheel: posts SB 5, BB 5, UTG 10, UTG+1 20 (two straddles), the friend is UTG+1; flop "gutshot to the worst straight" named as a wheel gutshot (a deuce); the call of the shove is quizzed; winner BB.
- aqss-call-check-raise-small-turn-s09 ← Craziest Game, A-Q of spades: 5-handed $5/$10/$20, you on the button; both stacks $4,000; the open raise is quizzed too.

### s10

1. Wrote 30 hands in `src/train/hands/data/s10.ts` (export S10), from the chunk's 31 notes. `HANDS_FILE=s10 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 125 passed (125).

2. Skipped:
- Crushing Texas Cash Game VLOG #21, A-K top two raising a strange multiway lead: the cutoff's short all-in makes a side pot with two different winners (the big blind took the side pot, the cutoff chopped the main pot), which the app can't play; it also needs the Status line's sizing change.

3. Hands (suits of unshown cards filled; stacks the notes didn't give estimated; engine pots a few dollars off where the notes left out the blinds; none of that is listed again):
- kk-multiway-3bet-turn-value-s10 ← pocket kings, multiway 3-bet pot. Raiser placed in the HJ, cousin in the SB; stacks $3,500.
- qjhh-checked-two-pair-shove-s10 ← Q-J of hearts checking turned two pair. Your seat put in the SB (out of position to both), straddle $20, limper UTG+1, raiser CO; ran twice, so one river (2♣) and winner SB.
- qq-flat-tight-3bet-set-vs-aces-s10 ← queens flatting a small-blind 3-bet. $5/$5/$10 as posts (SB 5, BB 5, UTG 10); you in the HJ, caller CO, limper UTG+1; river 2♥ (not shown); aces as A♥A♦.
- kq-3way-3bet-give-up-draw-s10 ← K-Q c-betting a paired flop 3-way. Posts 5/5/10 plus the $20 straddle.
- aa-call-lead-connected-board-s10 ← aces calling a lead on 8-7-6. Raiser HJ, you BTN; posts 5/5/10.
- aa-flat-lead-charge-two-draws-s10 ← aces flatting a big lead in position. Played as $5/$10 with no straddle (the notes' $450 pot has none); limper UTG+1.
- ako-4bet-squeeze-avoid-multiway-s10 ← A-K 4-betting a squeeze. Squeezer placed in the SB (he acts first after the flop), caller in the CO.
- ak-top-pair-call-check-shove-s10 ← A-K calling a check-shove. Villain placed in the SB opening to $40 and you in the BB, so he acts first ("check-shove"); ran twice (Q and 2), one river 2♦; his Q-T as Q♣T♥.
- k7hh-3bet-bluff-check-shove-draw-s10 ← K-7 of hearts 3-bet bluff. You in the SB, cold-caller BB; your shove written as a raise to $1,200 (his whole stack).
- ak-straddled-pot-equity-get-in-s10 ← A-K in a straddled splash pot. Straddles 20/40/80/160 as posts (the pot adds up to $2,010 exactly); ran twice and chopped, so the hand stops after the all-in with the pot split (SB and LJ).
- jj-sb-4bet-cbet-overpair-s10 ← jacks 4-betting from the SB. Straddle $20 (the $1,925 pot adds up exactly).
- k2o-call-shove-top-pair-blocker-s10 ← K-2 against a blind raiser. $5/$5 with $10 and $20 straddles and his $125 blind raise as posts (pot $640 exactly); river 7♦.
- 66-set-flat-raise-call-turn-shove-s10 ← sixes set, board pairs. Straddles and blind raises as posts (2/5/10/20/40); the river wasn't given, so the hand stops at the turn with winner UTG+1.
- akcc-3bet-turn-shove-flush-draw-s10 ← A-K of clubs shoving a turned flush draw. Raiser UTG+1, you in the UTG straddle.
- 54ss-overlimp-turn-flush-call-shove-s10 ← 5-4 of spades overlimping. The $20 blind raise as a straddle; raiser's stack $1,320 so $1,000 is left on the flop and shoved on the turn; winner BTN (he mucked).
- 44-bottom-set-multiway-vs-bigger-set-s10 ← fours into a bigger set. Both opponents' stacks set to $1,400 so there's no side pot (under the gun wins everything either way); turn and river 2♣ 7♠ filled; kings K♠K♣, the hijack's flush draw 9♥8♥.
- qq-flat-bb-3bet-call-flop-shove-s10 ← queens calling a flop shove. "Under the gun" with a straddle is UTG+1; ran twice, one run-out 2♥ 3♣; kings K♥K♦.
- akss-3bet-fold-ace-high-to-shove-s10 ← A-K of spades folding to a shove. You in the UTG straddle.
- aa-4bet-short-get-in-k-high-s10 ← aces 4-betting short. Winner HJ (cards not shown).
- a4cc-flat-trips-value-turn-s10 ← A-4 of clubs flatting with trips.
- akdd-check-raise-nut-draw-multiway-s10 ← A-K of diamonds check-raising the nut flush draw.
- jtdd-call-4bet-shove-nut-straight-s10 ← J-T of diamonds shoving the turned nut straight. Both stacks $1,040 so the turn shove is $780 and he calls all in; aces as A♣A♦.
- jj-top-set-wet-board-deny-free-card-s10 ← jacks top set, five-handed. Status line's sizes: flop $50 (half pot), turn $115 (his whole stack).
- 22-bottom-set-check-raise-big-s10 ← deuces bottom set check-raise. Status line's $225 raise; the flop check is unquizzed (X); his call of the shove quizzed; Q-J as Q♠J♦; pot "almost $1,000" is about $1,086 by the engine.
- 77-flopped-boat-slow-play-multiway-s10 ← sevens flopping a full house. Button straddle as posts, so the button calls before the blinds; ran twice, one river 2♣; Q-J as Q♦J♥.
- a3cc-3bet-bluff-shove-over-lead-s10 ← A-3 of clubs shoving over a small lead. The engine plays the button straddle before the limpers can call the $15 raise, so they fold to your 3-bet instead (pot $173, not about $198); her stack $865 so your $675 shove is her whole stack.
- aq-call-min-3bet-flop-raise-s10 ← A-Q against a min 3-bet. The notes' "A-K of diamonds" can't be (the A♦ is on the flop); his hand is A♠K♦. The button straddle calls your raise before the big blind's 3-bet, then calls that.
- a3hh-straddle-double-barrel-multiway-s10 ← A-3 of hearts double barrel. Middle position folds the flop (the notes only name the two callers).
- 33-bluff-raise-capped-caller-s10 ← threes bluff-raising. Stakes not stated: $2/$5 used (the $87 pot adds up exactly).
- 77-turned-set-fold-to-two-shoves-s10 ← sevens set folding to two shoves. The 3-bettor placed on the button; the notes' "two pairs like K-J, K-T and A-K" corrected (A-K is one pair; written as two pairs like K-J and K-T, and A-K); a preflop note added for the call of the 3-bet.

### s11

1. I wrote all 31 hands in `src/train/hands/data/s11.ts` (`S11`). `HANDS_FILE=s11 npx vitest run src/train/hands --fsModuleCache=false` passes: `Tests  129 passed (129)`.

2. No hands were skipped.

3. One line per hand (stacks not in the notes were estimated and missing suits were filled in; neither is listed again):
- `kqdd-squeeze-check-shove-flush-s11` ← VLOG #17, K-Q of diamonds squeeze. Played as plain $2/$5 with no straddle: the notes' "$5 straddle" in a $2/$5 game makes no sense, and the pot doesn't add up with one. Card fix: the notes call the turned flush the second nuts, but the A♦ is on the board, so K♦Q♦ is the nut flush (only full houses and quads beat it). No cards were shown, so `winner` is the big blind.
- `qq-3bet-multiway-top-set-call-shove-s11` ← How I Made $14,000, queens 3-betting five ways.
- `77-utg-check-raise-bluff-ak-board-s11` ← $14,000, sevens check-raise bluff. The button straddle is `posts`. The 4th caller is the straddler, who folds to the flop bet. The A-T he showed after folding is in `result`.
- `66-set-flat-short-shove-s11` ← $14,000, sixes flatting a short shove. The small blind's short all-in made a side pot in the real hand. It was kept, because you win every pot anyway (one pot pays the same). Not shown, so `winner` is HJ.
- `j4ss-check-raise-semi-bluff-barrel-s11` ← VLOG #16, J-4 of spades check-raise. You posted the straddle under the gun. The 3rd caller (the cutoff) folds to the flop bet.
- `tt-4bet-squeeze-avoid-multiway-s11` ← VLOG #16, tens 4-bet.
- `aa-3bet-king-flop-turn-shove-s11` ← VLOG #16, aces shove the turn. The turn "shove" is a bet of the villain's $180 stack. His 6-5 offsuit (named, not shown) is in `result`.
- `a5o-sb-3bet-bluff-bubble-s11` ← VLOG #15, A-5 offsuit 3-bet bluff. Seven-handed, so UTG+1 is the lojack. Stacks were estimated. The folded A-6 suited is in `result`.
- `54dd-3bet-flopped-nuts-four-way-s11` ← VLOG #14, five-four of diamonds. The notes' "blocks no pocket pairs" was dropped (the 5 and 4 do block 5-5 and 4-4); kept "holds no club".
- `99-middle-set-flat-short-shove-s11` ← VLOG #14, nines flatting a short shove.
- `j9dd-3bet-barrel-flush-draw-s11` ← VLOG #13, J-9 of diamonds. Button straddle as `posts`. Turn bet $250, as the Status line says.
- `jthh-call-turn-shove-big-draw-s11` ← VLOG #13, J-T of hearts calls a turn shove.
- `44-bottom-set-shove-over-shove-s11` ← VLOG #12, bottom set shoves. You are the cutoff. The lojack's short all-in side pot was kept, because the hijack won everything. The hijack's hearts weren't given, so no `shown`; `winner` is HJ.
- `aqcc-shove-over-lead-paired-ace-board-s11` ← VLOG #12, A-Q of clubs. Button straddle as `posts` (the engine has the button act before the blinds). Five limpers: UTG to CO. A-J shown as A♥J♣.
- `ako-sb-3bet-barrel-paired-board-s11` ← VLOG #11, A-K barrels a paired board.
- `tt-3bet-call-flop-shove-chop-s11` ← VLOG #11, tens call a flop shove. They ran it twice and chopped. The engine deals one board, so the hand stops after the flop all-in and the pot is split (as with `88-top-set-straight-board`).
- `55-bottom-set-shove-over-min-reraise-s11` ← VLOG #10, fives against a min-reraise. They ran it twice and he won both, so the hand stops after the flop all-in and `winner` is the lojack (9♥9♦ shown).
- `jj-overpair-call-turn-shove-chop-s11` ← VLOG #8, jacks call a turn shove. They ran it twice and chopped, so the hand stops at the turn with the pot split. K-T shown as K♥T♦.
- `a4dd-squeeze-cbet-multiway-s11` ← VLOG #8, A-4 of diamonds squeeze. The notes don't give your seat; you are the cutoff.
- `aa-bet-oop-bigger-turn-s11` ← VLOG #7, aces bet out of position. The notes don't give your seat; you are middle position, after an UTG limp.
- `aq-3bet-top-pair-bigger-wet-turn-s11` ← VLOG #6, A-Q 3-bets a blind raise. The blind raiser is UTG. Turn bet $140, as the Status line says.
- `a8cc-top-pair-fold-check-shove-s11` ← VLOG #6, A-8 of clubs folds to a check-shove. The pocket fours he showed are in `result`.
- `jj-4bet-small-cbet-paired-flop-s11` ← VLOG #5, jacks 4-bet a min-raise. The folded tens are in `result`.
- `t9hh-full-house-size-down-s11` ← VLOG #4, T-9 of hearts. Button straddle as `posts`. The preflop call has `ok: ['raise']` (the notes say a 3-bet is fine sometimes).
- `kt-two-pair-fold-check-shove-s11` ← VLOG #3, K-T folds two pair. The notes' "can't be bluffing with a king-high club draw" was reworded to "fewer club draws to bluff with" (you holding the K♣ doesn't rule out the ace-high club draw).
- `t9dd-utg-check-raise-flush-draw-s11` ← VLOG #2, T-9 of diamonds check-raise.
- `aqss-trips-half-pot-turn-s11` ← VLOG #2, A-Q of spades trips. The notes don't give your seat; you are the cutoff. "Top pair, top kicker" became "top pair with a queen kicker", because the K is on the board.
- `aqss-call-turn-shove-nut-flush-draw-s11` ← VLOG #1, A-Q of spades calls with the nut flush draw. Button straddle as `posts`. Your turn check is an unquizzed `X`. Queens shown as Q♥Q♣.
- `qq-check-raise-overpair-dry-flop-s11` ← VLOG #1, queens check-raise. Button straddle as `posts`. The 3rd caller is the big blind, who folds to the flop bet. The jacks the button folded are in `result`.
- `kk-check-back-short-stack-small-turn-s11` ← VLOG #1, kings check back. Played with no button straddle: an open to $7 over a $5 straddle is below the minimum raise, and the notes' $70 pot only adds up without the straddle.
- `qq-flat-short-shove-turn-bet-s11` ← VLOG #1, queens trap a short shove. Button straddle as `posts`. The "player on your left" is UTG+1. The notes say you won a side pot, but with the sizes given nothing goes past the $101 shove (your turn bet was folded to and came back), so the small blind's straight takes the one pot.

### s12

1. Wrote 31 hands (all 31 notes) in src/train/hands/data/s12.ts (export S12). `HANDS_FILE=s12 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (stacks not given were estimated; suits of shown hands filled where not given):
- qq-raise-tiny-donk-paired-flop-s12 ← Vlog #1 pocket queens raising a tiny donk bet: positions not given; limpers MP and HJ, you CO, button straddler calls ($5 button straddle as posts).
- qq-3bet-five-way-top-set-s12 ← Vlog #1 pocket queens 3-betting five ways: callers MP/HJ/CO; MP stack 505 so his flop shove is the notes' $425 and the pot is ~$1,250; winner BTN (MP's cards not shown).
- jt-check-oesd-turn-nuts-raise-s12 ← Vlog #1 jack-ten checking back an open-ended draw: they ran it twice; one board used (first run, 7♠); HJ stack 270, so his "shove" is a call all in for less than your raise; villain K-Q as Kd Qh.
- aa-3bet-plan-turn-shove-s12 ← Vlog #56 pocket aces 3-betting big: winner CO (mucked).
- 66-middle-set-charge-flush-draw-s12 ← Vlog #56 pocket sixes flopping middle set: flop bet has ok size (bigger also reasonable).
- kj-cbet-dry-turn-top-pair-s12 ← Vlog #56 king-jack c-betting a dry flop: notes' "two overcards and a backdoor straight draw" kept (true).
- 76s-fold-turned-oesd-three-flush-s12 ← Vlog #55 seven-six of clubs folding a turned open-ender: turn check before the bet is unquizzed X; button's A♥ flash in result.
- jts-flush-draw-call-then-fold-s12 ← Vlog #55 jack-ten of clubs calling then folding: you are the straddle (UTG); checks before facing bets unquizzed.
- ajo-squeeze-cbet-paired-board-s12 ← Vlog #54 ace-jack squeezing: notes' "an overcard and backdoors" written as an overcard and a backdoor straight draw (no flush backdoor).
- kjs-top-pair-turn-put-short-stack-in-s12 ← Vlog #54 king-jack of spades shoving the turn: your shove written as a $100 bet (his whole stack); the turn 8♠ also gives you a flush draw (as the notes say).
- kq-call-donk-oesd-turn-straight-s12 ← Vlog #54 king-queen calling a donk bet: BB stack 181 so the turn all-in is $131; your all-in written as a raise to 131; villain Q-J as Qh Js.
- jj-overpair-size-up-turn-s12 ← Vlog #53 pocket jacks betting an overpair.
- 98s-bottom-two-small-bet-wet-board-s12 ← Vlog #53 eight-nine of hearts bottom two pair: cutoff's Q♠J♠ in the result.
- a5s-cbet-weak-top-pair-turn-nfd-s12 ← Vlog #53 ace-five of clubs.
- ako-flat-3bet-fold-multiway-s12 ← Vlog #52 ace-king offsuit calling a light 3-bet: your open raise quizzed too (a note added); flop check unquizzed; winner HJ (9-8 suited, per the notes; turn and river not played out).
- 55-set-turn-size-deny-flush-s12 ← Vlog #51 pocket fives set, five-handed: flop bet has ok size.
- aqo-3bet-check-dry-turn-queen-s12 ← Vlog #51 ace-queen 3-betting, six-handed.
- aa-slowplay-top-set-induce-raise-s12 ← Vlog #51 pocket aces checking a dry flop: LJ stack 136 (turn all-in $124, so the pot is the notes' $286); your $14 call of his shove is quizzed (a note added); villain 9-4 as 4s 9h.
- 88-check-raise-top-set-plan-stacks-s12 ← Vlog #50 pocket eights check-raising top set: side pot removed: the hijack's stack raised from ~$95 to $328 (same as the cutoff), so he calls the turn rather than going all in for $23; you still win; the flop check is quizzed; hijack's 2-2 shown, winner SB (cutoff's two pair not shown).
- k8s-lead-limped-pot-fold-raise-s12 ← Vlog #49 king-eight of hearts: $1/$3, no straddle in this hand (pot $10 adds up); button's aces in result.
- qq-sb-cbet-ace-flop-barrel-pair-s12 ← Vlog #49 pocket queens from the small blind: $1/$3.
- kjo-second-pair-nfd-turn-shove-s12 ← Vlog #49 king-jack offsuit on an all-heart flop: $1/$3; winner CO (mucked).
- kqo-top-pair-second-nut-draw-monotone-s12 ← Vlog #48 king-queen offsuit flatting an early open: preflop call has ok fold.
- kqo-flopped-trips-half-pot-s12 ← Vlog #47 king-queen flopping trips six ways: the notes call you "under the gun" but the first player raised before you and "the plus one" called after; you are seated UTG+1 (second to act, as the action says), callers MP/LJ/HJ/SB; pot $93.
- kqo-3bet-free-card-turn-nuts-shove-s12 ← Vlog #47 king-queen 3-betting, free card, nut straight: ran it twice, first run (7♥) used; shove written as a raise to $150 (his stack); winner CO (mucked).
- ajo-top-two-shove-isolate-s12 ← Vlog #47 ace-jack top two pair: ran it twice, first run (3♦ 9♥) used; shove written as a raise to $192 effective; flop check quizzed; notes' "a set of jacks is only one combo" reworded as one combo of pocket jacks.
- qq-check-top-set-raise-tiny-lead-s12 ← Vlog #46 pocket queens checking top set: BB stack 108 ($96 behind on the turn, pot $217); villain 3-3 as 3c 3d.
- 99-3bet-check-back-turn-oesd-s12 ← Vlog #46 pocket nines 3-betting a lojack open.
- aa-3bet-top-set-call-shove-s12 ← Vlog #46 pocket aces top set on A-Q flop: both stacks 548 (pot $1,103); winner HJ (A-K not shown).
- 88-call-limp-3bet-middle-set-cooler-s12 ← Vlog #45 pocket eights calling a limp-3-bet: MP stack 240; jacks as Jh Js.
- qts-flat-3bet-check-raise-flush-draw-s12 ← Vlog #45 queen-ten of hearts check-raising: your open raise and the flop check quizzed (notes added).

### s13

1. 29 hands written in `src/train/hands/data/s13.ts` (export `S13`), from 31 notes. `HANDS_FILE=s13 npx vitest run src/train/hands --fsModuleCache=false` passes: `Tests  121 passed (121)`.

2. Skipped (2):
- SplitSuit VLOG 002, A-J squeeze folding to a big raise and a shove: you fold on the flop, then under the gun (7-7, a set) and the short stack (all in) go to a showdown. The note doesn't say who won.
- SplitSuit VLOG 006, A-T of spades folding at 7 to 1: you fold the flop, and the button and the small blind play on. The note doesn't say who won.

3. Hands:
- `q8s-trips-raise-lead-s13` ← Vlog #45, Q-8 of hearts trips raising a lead
- `kjs-top-pair-checked-to-s13` ← Vlog #45, K-J of diamonds top pair when checked to (the big blind folds preflop, so the pot is $48)
- `jj-3bet-ak-flop-fold-turn-s13` ← Vlog #45, jacks on an A-K flop (your checks before each bet are not quizzed)
- `98s-combo-draw-barrel-s13` ← Vlog #45, 9-8 of spades combo draw
- `55-set-shove-over-raise-s13` ← Vlog #44, fives set over a check-raise. Blinds posted as $1/$3/$6 plus the $12 double straddle (UTG, UTG+1). The opener is put in the hijack. The engine's pot is $167, not $217. Corrected the note's "only a set of sixes beats you": 7-4 and 4-2 make straights too.
- `97s-check-monotone-stab-ace-s13` ← Vlog #44, 9-7 of diamonds stabbing the ace turn (the double straddle is UTG+1)
- `44-3bet-deep-ace-turn-barrel-s13` ← 2021 tournament part 1, fours 3-betting deep (six-max; the UTG+1 player is the hijack)
- `qq-shove-over-flop-lead-s13` ← SplitSuit VLOG 001, queens shoving over a lead. Your seat isn't given, so the cutoff is used and the limper is under the gun. The run-out isn't given: the board is the flop only, K-K is shown as Kc Ks, and the winner is set.
- `kk-top-set-wet-board-s13` ← SplitSuit VLOG 001, kings top set. Eight-handed with a $5 button straddle. You're the hijack and the cutoff is the player to your left. Sizes are the Status line's ($60, $125). To afford them, your stack is raised from about $200 to $250. The button calls the flop.
- `ato-check-raise-four-way-s13` ← Vlog #43, A-T check-raise four ways (the check is quizzed, with bet also OK). The engine's pot is $52, not $51.
- `t9s-top-pair-fold-check-shove-s13` ← Vlog #42, T-9 of spades folding to a check-shove. The small blind's stack is $136, so his flop shove is $121, as the pot in the note needs.
- `88-set-bet-ace-turn-s13` ← SplitSuit VLOG 003, eights set. Sizes are the Status line's ($35, $68). Engine order: the small blind calls the flop, then the big blind folds. The turn makes your full house, so it isn't called a set there.
- `87s-flush-draw-fold-turn-shove-s13` ← Vlog #41, 8-7 of spades folding on pot odds. The blinds' stacks are $130 and $150, so they have $80 and $100 at the turn. Suits filled: hijack T♥9♣, small blind A♥K♣, river 2♠. The preflop call has raise as OK.
- `98o-bb-stab-trips-board-s13` ← Jonathan Little $5/$10, 9-8 stab on a trips board
- `87s-3bet-turned-flush-s13` ← Jonathan Little $5/$10, 8-7 of clubs turned flush
- `a3s-bottom-pair-fold-turn-s13` ← Low Stakes, A-3 of clubs bottom pair (your checks are not quizzed; the call and the fold are)
- `ak-top-pair-paired-turn-s13` ← Low Stakes, A-K betting a paired turn
- `aa-3bet-thin-turn-value-s13` ← Low Stakes, aces three-way. The note's "overpair with the A♠" is written as a backdoor nut flush draw, since only two spades are on the board.
- `ak-3bet-low-spr-shove-s13` ← SplitSuit VLOG 006, A-K shove at a stack-to-pot ratio under one. You're the cutoff, and the opener's stack is $105 (about $70 behind).
- `aq-3bet-small-cbet-akt-s13` ← SplitSuit VLOG 006, A-Q on A-K-T. The small raiser is in the hijack. You also have a gutshot (a jack), which is now named.
- `qq-3bet-third-pot-three-way-s13` ← Vlog #39, queens c-betting a third of the pot three ways
- `qjs-top-pair-charge-spade-draw-s13` ← Vlog #39, Q-J of clubs (sizes are the Status line's: $35, then $60)
- `kto-oesd-low-spr-shove-s13` ← SplitSuit VLOG 007, K-T shove with the open-ended draw. The big blind's stack is $114 ($94 behind). The turn is the 7♦. The river isn't given, so the winner is set to the big blind.
- `t9s-call-short-turn-shove-s13` ← SplitSuit VLOG 007, T-9 of hearts calling a short shove. Six-handed. The note's "both check to you" and "middle position checks" can't happen with you under the gun and first to act, so you bet first. The villain's stack is $81, so his turn shove is $65 total ($45 more for you), matching the note's pot of $171 and 3 to 1 (the note's "$85 at the start of the turn" doesn't fit).
- `qjs-check-raise-multiway-draw-s13` ← SplitSuit VLOG 007, Q-J of spades check-raise. The cutoff and button stacks are $150. Suits filled: K♣K♦ shown, river 8♦. Engine order: the button folds after the cutoff's shove. Your check and your call of the shove are quizzed too.
- `kts-sb-cbet-backdoors-fold-turn-s13` ← WSOP Europe day 1, K-T of diamonds (the turn check and the fold are both quizzed)
- `kqs-top-pair-flush-draw-turn-bet-s13` ← WSOP Europe day 1, K-Q of spades. Blinds 400/800 with an 800 big blind ante (the note gives none), so the pot is 6,600, not 7,600, and the flop bet reads as about half the pot. The note's "nut flush draw" is corrected to a king-high flush draw: the A♠ is still out.
- `qq-squeeze-call-shove-paired-s13` ← Vlog #38, queens calling a shove. The villain's stack is $295 ($240 on the flop). He mucked, so the winner is you.
- `tjs-flush-draw-fold-turn-odds-s13` ← Vlog #38, T-J of clubs folding on pot odds (the turn check is not quizzed)

### s14

1. Wrote 31 hands (every note in the chunk) to `src/train/hands/data/s14.ts` (`export const S14`).
   `HANDS_FILE=s14 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 129 passed (129).

2. Skipped: none.

3. Hands (stacks not given were estimated; suits not shown were filled in; no other note applies unless listed):
- `87ss-discount-outs-fold-turn-s14` ← Poker Vlog #38: seven-eight of spades folding an open-ended draw
- `akdd-fold-top-pair-multiway-shove-s14` ← Poker Vlog #38: ace-king of diamonds folding top pair to a multiway donk shove. Pot is $84 with the big blind's $3 dead; the shown Q-9 is in `result` (no showdown).
- `j9ss-flush-draw-price-fold-s14` ← Poker Vlog #38: jack-nine of spades c-bet, call min-raise, fold turn
- `kto-sb-limp-min-bet-paired-flop-s14` ← WSOP Canada Day 2: king-ten small-blind limp, one big blind bet. Played 9-handed with a 2,500 big blind ante.
- `atss-squeeze-small-cbet-3bet-pot-s14` ← SplitSuit VLOG 008: ace-ten of spades squeeze and small c-bet. Stacks not given ($250-300 used).
- `t9dd-nut-straight-flat-then-shove-s14` ← Vlog #37: ten-nine of diamonds nut straight. Big blind's stack $300 (side pot left as one pot: the big blind loses both, so the chop between you and the lowjack is unchanged); lowjack's stack $1,500.
- `98hh-light-3bet-semi-bluff-barrel-s14` ← Vlog #37: nine-eight of hearts light 3-bet. Call also counted fine preflop (notes: both acceptable).
- `jtss-trips-check-to-trap-s14` ← Vlog #37: jack-ten of spades trips trap. Big blind's stack $101 so the turn shove is $86; preflop squeeze also counted fine (notes: both viable).
- `aq-top-pair-multiway-two-barrels-s14` ← Vlog #37: ace-queen c-betting top pair multiway
- `kk-squeeze-oop-charge-draws-s14` ← Vlog #37: pocket kings squeeze from the big blind. The notes' "backdoor heart draw" on the turn is a plain flush draw for two hearts (two hearts on the board); worded that way.
- `kjcc-raise-limpers-top-two-turn-s14` ← Vlog #37: king-jack of clubs raising two limpers
- `atdd-charge-short-stack-flush-card-s14` ← Vlog #37: ace-ten of diamonds against a short stack. Villain's stack $110 so the turn bet of $75 puts him all in.
- `jj-call-3bet-bet-after-check-back-s14` ← Vlog #37: pocket jacks calling a 3-bet. The open under the gun is quizzed too (from standard theory).
- `aq-3bet-fold-top-pair-check-raise-s14` ← Vlog #37: ace-queen folding to a big check-raise. Turn and river weren't given: the hand stops on the flop with J-J and the button's A-K shown and `winner` HJ, as the notes say.
- `q9o-delayed-cbet-straddle-s14` ← SplitSuit VLOG 009: queen-nine delayed c-bet. Button straddle written as `posts` (SB 1, BB 2, BTN 5), so the small blind acts first preflop.
- `akdd-flat-induce-check-raise-multiway-s14` ← VLOG 009: ace-king of diamonds flat, then check-raise five-way. The three callers placed in MP, CO and BB (the pot of $51 adds up with the big blind calling); 3-bet also counted fine preflop.
- `ktcc-call-short-shove-fold-big-shove-s14` ← VLOG 009: king-ten of clubs call short shove, fold to big shove. Big blind $51 and hijack $265 (shoves of $45 and $259 on the flop); no turn or river given, so `winner` HJ with his sixes shown.
- `qjhh-3bet-cbet-paired-flop-s14` ← Vlog #36: queen-jack of hearts 3-bet, c-bet. The button's A-K face-up fold is in `result`.
- `ato-iso-size-up-turn-s14` ← Vlog #36: ace-ten c-bet, size up on the turn. The notes' "backdoor spade draw" means a spade draw now possible for him; worded so.
- `jj-flat-3bet-raise-flop-protection-s14` ← Vlog #36: pocket jacks raising the flop for protection
- `86dd-top-pair-oesd-two-bets-s14` ← Vlog #36: six-eight of diamonds. Notes say "top pair plus draw" on the turn, but the K♦ makes your eights second pair (and gives you a flush draw): the turn line says second pair.
- `kk-flat-squeeze-low-spr-s14` ← SplitSuit VLOG 010: pocket kings flatting a huge squeeze. Squeezer put in the big blind (pot $165 adds up); villain mucked, so `winner` UTG. The open under the gun is quizzed too.
- `86ss-flush-draw-fold-to-shove-s14` ← Poker Vlog #35: eight-six of spades folding a flush draw. Six-handed "middle position" played as the hijack; small blind's stack $165 (a $140 turn shove).
- `akdd-cbet-gutshot-shove-turn-s14` ← SplitSuit VLOG 011: ace-king of diamonds shoving the turn. Button straddle as `posts`. Your stack is $196, not "about $166", so the $131 turn shove and the $402 pot add up. The turn J♦ gives you the nut flush draw (the notes say "a flush draw").
- `ajo-call-flop-check-raise-trips-s14` ← Poker Vlog #34: ace-jack offsuit turned trips. Checks before facing the bets aren't quizzed (X).
- `k4hh-defend-check-raise-top-pair-s14` ← Vlog #34: king-four of hearts check-raising top pair
- `aqo-big-squeeze-jam-low-spr-s14` ← Vlog #34: ace-queen squeeze and flop jam. Villain's K♦T♦ face-up fold is in `result`.
- `qq-raise-limpers-call-short-shove-s14` ← Poker Vlog #33: pocket queens calling a flop shove. Button's stack $103 (an $83 shove).
- `aqo-fold-third-nut-flush-draw-s14` ← Poker Vlog #32: ace-queen folding the third-nut flush draw. The turn card isn't given, so the hand stops on the flop with the big blind's A♠J♠ shown and `winner` BB. The open is quizzed too.
- `akss-squeeze-call-shove-count-combos-s14` ← Vlog #32: ace-king of spades squeeze, call a flop shove. Under the gun's stack $290 ($230 shove on the flop); A-Q shown as A♣Q♦.
- `aqo-defend-check-raise-top-pair-s14` ← Vlog #32: ace-queen defending the big blind, check-raise. 3-bet also counted fine preflop (the player usually 3-bets).

### s15

1. Wrote 26 hands in `src/train/hands/data/s15.ts` (export S15). `HANDS_FILE=s15 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 109 passed (109).

2. Skipped (5), all because other players were still in the hand after your fold and the notes don't say who won:
- WSOP Paradise Day 1, pocket fours fold to a 3-bet and a 4-bet: after your fold the button shoved kings and the big blind called with tens; no board, no winner.
- WSOP Vlog 4, K♥Q♥ folds top pair to a multiway check-raise: the lojack (Q-J) called under the gun's (K-T) check-raise; the hand stops on the flop with no winner.
- WSOPE Day 2, Q♦J♦ folds to a 3-bet and a cold call: the lojack and big blind went to a flop that isn't given; no winner.
- $2/$5 Wynn, A♣T♣ folds turned top pair to a bet and a raise: the big blind and the lojack still had to act; result not given.
- $2/$5 Wynn (biggest loss), 9-2 folds bottom two pair: the small blind's action and the rest of the hand (6-2 suited against 7-7) aren't given; no winner.

3. Hands (stacks the notes didn't give were estimated; suits as given; preflop reasons for opens the notes skip filled from standard theory; not listed again):
- kj-big-cbet-dynamic-ace-flop-s15 ← WSOP Paradise Day 1, K-J big c-bet on A-J-6.
- q9o-check-back-low-flop-fold-turn-s15 ← WSOP Paradise Day 1, Q-9 checks back 5-4-3, folds turn.
- at-squeeze-semi-bluff-call-shove-s15 ← Vlog #31, A-T squeeze and call. Button $255 so the shove is $195 as the notes say. They ran it twice (split, then you won); the engine stops after the flop all-in and gives you the pot (winner BB), the result explains the two runs and the three-quarters. Tens shown as T♠T♥.
- qq-3bet-overpair-charge-draws-s15 ← Vlog #30, Q-Q 3-bet, c-bet, turn bet.
- qjs-iso-cbet-multiway-top-pair-s15 ← Vlog #30, Q-J of spades over limpers.
- aa-4bet-cbet-size-for-pairs-s15 ← Vlog #27, A-A 4-bet and half-pot c-bet.
- jj-turned-set-raise-donk-lead-s15 ← Vlog #27, J-J turns top set and raises the lead.
- kk-paired-flop-small-then-bigger-s15 ← Vlog #24, K-K on 8-4-4.
- aq-3bet-top-pair-charge-flush-s15 ← Vlog #24, A-Q 3-bet on 8-2-Q.
- kk-middle-set-size-up-ace-flop-s15 ← $10,000 tournament, K-K middle set on A-K-8.
- qto-iso-gutshot-double-barrel-s15 ← SplitSuit vlog 005, Q-T double barrel.
- kk-4bet-squeeze-low-spr-shove-s15 ← Vlog #23, K-K 4-bet and flop shove. SB stack $387 so the shove is $277 effective; your extra $21 comes back.
- qtcc-overcards-cbet-bluff-low-board-s15 ← WSOP Canada, Q-T c-bet bluff on 8-4-2.
- 86hh-bb-bet-turn-after-check-back-s15 ← WSOP Canada, 8-6 of hearts bets the turn.
- qq-iso-call-limper-check-shove-s15 ← Vlog #21, Q-Q calls a limper's shove. Your flop bet ($35) is quizzed too (filled from standard theory); MP stack $193. Engine pot $426 (notes $424).
- jj-fold-overpair-lead-and-shove-s15 ← Vlog #21, J-J folds to a lead and a shove. HJ stack $130.
- kqo-fold-top-pair-cold-caller-overbet-s15 ← Vlog #20, K-Q folds to the turn overbet.
- ak-3bet-top-pair-low-spr-shove-s15 ← Vlog #18, A-K shoves the flop. MP stack $160.
- q4hh-turned-two-pair-shove-multiway-s15 ← Vlog #16, Q-4 of hearts shoves turned two pair. The lojack (not mentioned on the turn) folds.
- ajo-call-tiny-bet-fold-turn-s15 ← WSOPE Day 2, A-J calls a 1bb bet then folds. The notes' "7.5 to 1" is 7 to 1 with the engine's pot.
- aqdd-size-up-multiway-wet-ace-s15 ← WSOPE Day 2, A-Q three-way c-bet. With the stated 3,000 big blind ante the pot is 21,000 (notes 18,000), so the 15,000 bet is said as "bet big" rather than 80%.
- 77-stab-fold-check-raise-blockers-s15 ← $2/$5 Wynn, 7-7 stabs and folds. Villain's aces named in the result.
- aa-5bet-pot-shove-flop-s15 ← $2/$5 Wynn, A-A 5-bet pot. Winner LJ (villain's cards not shown).
- ato-3bet-call-short-shove-wet-s15 ← Vlog #15, A-T calls a short shove. UTG+1 stack $190. Notes' range "straight draws (J-8, 8-6)" corrected: on T-9-7 those are made straights.
- q8ss-cbet-paired-board-give-up-s15 ← $2/$5 biggest loss, Q-8 of spades gives up on the king. Turn check and fold both quizzed.
- 77-bb-multiway-fold-turn-s15 ← $2/$5 biggest loss, 7-7 folds the turn multiway. Your checks are unquizzed (X).

### s16

1. Wrote 29 hands in `src/train/hands/data/s16.ts` (`export const S16`). `HANDS_FILE=s16 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 121 passed (121). Nothing committed. No other repo file was edited.

2. Skipped hands:
- Big Swings And Coolers, poker vlog 307 (pocket tens check-raising an overpair and calling the shove): the player says he would usually raise preflop and only called because he was in a conversation. That move was a slip, not a choice he stands by.
- Mistake After Mistake, poker vlog 294 (pocket jacks calling three all-ins): the small blind won the main pot and you won the side pots. The engine pays one pot, and no stack change keeps both winners.

3. Hands (suits were filled where the notes didn't give them, unknown stacks were estimated, and the engine's pot was used where the notes' pot was rounded):
- jto-bb-top-pair-ace-turn-fold-s16 ← MY BIGGEST $2/$5 LOSS EVER (J-T five-way). After your fold, the lojack, hijack and button are assumed to fold, so the small blind takes the pot.
- 86o-bb-turned-open-ender-stab-s16 ← I Flew ACROSS THE WORLD to Play The WSOP Europe (8-6 BB). Nine-handed was assumed.
- ajo-iso-fold-dry-check-shove-s16 ← Poker Vlog #10... Texas Card House (A-J vs check-shove). The flop c-bet's why was filled in from standard theory.
- jj-low-board-cbet-k-turn-barrel-s16 ← Playing Low Stakes Poker With Daniel Negreanu (J-J). The solver mention was dropped.
- 98ss-sb-limp-combo-draw-overbet-s16 ← same video (9-8 of spades). For the limp, raise counts as ok.
- akhh-nut-flush-draw-call-short-shove-s16 ← Poker Vlog #10: Crazy night at 101 Poker Club (A-K of hearts). The engine pot is $87 preflop, not $84. Winner CO (the small blind mucked).
- qtcc-check-wet-flop-small-turn-bet-s16 ← My TRICKS Won't Work (Q-T of clubs). Corrected: Q-T on J-T-9 is middle pair plus an open-ended straight draw (a king or an eight), not a gutshot.
- 22-limped-pot-fold-low-straight-draw-s16 ← My TRICKS (2-2 on 5-4-3). Corrected: a two gives you a set, not trips, and it loses to an ace or a six. The blinds' folds after yours are assumed.
- a9o-bb-limped-check-raise-two-pair-s16 ← My TRICKS (A-9). Corrected: on A-Q-9 this is top and bottom pair, not top two pair.
- kjss-check-raise-top-two-short-stack-s16 ← My TRICKS (K-J of spades). The turn and river weren't given, so the board stops at the flop and the winner is given (BB). The flop check is X.
- kk-four-way-turn-shove-before-river-s16 ← Big Pairs, Can They Hold? 315 (K-K). The turn check before the shove is X. The button's 5-6 is the spades.
- tt-top-set-small-bet-multiway-s16 ← Big Pairs 315 (T-T top set). Corrected: 5-4 on T-3-2 is an open-ended draw, not a gutshot; it's called a "wheel draw" here.
- 54dd-nut-straight-small-bet-shove-s16 ← Big Swings And Coolers 307 (5-4 of diamonds).
- tt-middle-set-size-up-turn-s16 ← Help Find A Killer 306 (T-T middle set).
- tt-overpair-call-straddler-check-shove-s16 ← Is The Downswing Over? 305 (T-T vs straddler). The straddler's stack is $215, so the call is $150 as in the notes.
- 22-bottom-set-call-lead-shove-raise-s16 ← Downswing 305 (2-2 bottom set). The short leader's stack is under the button's, so a side pot exists. You win both pots, so the engine's one pot is still right. Winner HJ is given because the leader's cards weren't shown.
- kqhh-fold-top-pair-turn-lead-multiway-s16 ← Downswing 305 (K-Q of hearts). The cutoff's stack was raised from $100 to $130, so his turn call matches the $85 bet and no side pot goes to the wrong player. The same player (the cutoff, with a straight) wins.
- qq-call-linear-4bet-fold-ace-flop-s16 ← I Do Better When I Bluff 304 (Q-Q).
- tt-big-bet-short-stacks-call-shove-s16 ← I Do Better When I Bluff 304 (T-T big bet). The engine pot is $126 preflop.
- 33-bottom-set-raise-action-lead-s16 ← Hero Call 303 (3-3 bottom set). The big blind's ten-six is T♠6♠, which gives the spade draw on the turn.
- 55-overpair-big-bet-low-paired-board-s16 ← Hero Call 303 (5-5).
- 33-fast-play-set-wet-board-tourney-s16 ← How To Run DEEP In The WSOP Main Event (3-3). The player calls his preflop call loose in theory but right in live play, so fold counts as ok. The engine pot is about 4.9 million, not 6.2 million. The big blind's stack is estimated.
- 55-turned-full-house-size-for-queens-s16 ← Down But Not Out 301 (5-5 full house).
- ajo-check-back-turned-double-gutshot-s16 ← Look At That Sweet Baby There! 299 (A-J double gutshot). The flop gutshot is named (a queen).
- kk-call-lead-shove-blank-turn-s16 ← Sweet Baby 299 (K-K vs A-4 of spades).
- k7hh-bb-check-raise-turned-two-pair-s16 ← Handling Downswings 298 (K-7 of hearts). The notes have the flop order wrong (the small blind acts before you). The flop check is quizzed and the turn check is X. "Behind only K-J and 3-3" is corrected to "only K-J and sets beat you".
- 87dd-call-deep-3bet-fold-miss-s16 ← Picking Your Spot 296 (8-7 of diamonds). Pocket kings are mentioned only in the result (no showdown).
- tt-isolate-short-all-in-big-raise-s16 ← Some Days Are A Grind 291 (T-T isolating). The board is filled as K♦8♣4♠2♣6♥, with a club on the flop and the turn, as in the notes.
- tt-check-then-call-loose-shove-s16 ← Some Days Are A Grind 291 (T-T vs loose shove). The loose player sits on the button, and the river jack is the J♦.

### s17

1. 28 hands written to `src/train/hands/data/s17.ts` (export S17). `HANDS_FILE=s17 npx vitest run src/train/hands --fsModuleCache=false`: **Tests 117 passed (117)**.

2. Skipped (3):
- vlog 287, pocket jacks set-mining a 3-bet then folding to the flop bet: after your fold the others got it all in with side pots and a split main pot (runner-runner full house), which the engine can't play.
- vlog #284, pocket tens re-raising over a short-stack all-in: the notes say A♦9♦ beat your tens, but on 9♣5♥3♣8♣J♦ a pair of tens beats a pair of nines; the result contradicts the cards.
- vlog 274, A♠T♠ folding top pair to a lead and a call: after your fold two players carry on and who won isn't given.

3. Hands:
- aqhh-3bet-shove-nut-flush-draw-s17 ← vlog 290 A♥Q♥ 3-bet then shove: six-handed, the lowjack seated as CO; his call is all in for less ($70 back); engine pot $949.
- tt-raise-middle-set-wet-multiway-s17 ← vlog 290 tens set: stacks estimated; engine pot $81 (notes $76).
- j9cc-top-two-isolate-short-stack-s17 ← vlog 290 J♣9♣: the straddler checks then folds (not in the notes); opener $150, engine pot $341 (notes $313); opener's second card not shown, winner BB.
- qj-top-pair-fold-ace-turn-shove-s17 ← vlog 290 Q-J fold to the ace.
- 98cc-flopped-flush-short-stack-s17 ← vlog 289 9♣8♣: the notes' "nine-high flush" is queen-high (the Q♣ plays); J♣J♦ filled from "jacks with the jack of clubs".
- aa-check-connected-flop-bet-pair-s17 ← vlog 289 aces checking 8-7-6.
- 77-set-mine-3bet-turn-shove-s17 ← vlog 289 sevens set-mining; callers placed CO/BTN; winner HJ.
- kjcc-check-raise-isolate-short-s17 ← vlog 288 K♣J♣: the big blind calls preflop and checks/folds (the notes' pot includes him); opener $107 so he has $96 on the flop; winner SB.
- jt-check-flop-bet-ace-turn-s17 ← vlog 288 J-T; the notes' "overcard to the eight" dropped (J and T are under the queen).
- qq-shove-over-nit-min-check-raise-s17 ← NIT min-check-raise; BB $145, your shove written as a raise to $135 (his stack).
- k8dd-check-raise-combo-draw-shove-s17 ← vlog 281 K♦8♦; winner BB.
- ajo-check-turn-shove-over-bet-call-s17 ← vlog 280 A-J; the extra caller folds the flop.
- a8ss-call-3bet-top-two-check-raise-s17 ← vlog 276 A♣8♣; the limper folds to the bet before your raise.
- aa-fold-to-turn-shove-connected-s17 ← vlog 276 aces fold; the small blind is the calling blind (pot adds up).
- 98hh-straight-flush-draw-jam-flush-s17 ← vlog 273 9♥8♥; the small blind checks first, the others fold to the raise.
- kjo-thin-value-inelastic-fold-jam-s17 ← $25/$50 ego death K-J: stacks estimated; T-9 dropped from the "pair plus gutshot" list (it's two pair); on the turn J-T has only a gutshot, so only 9-8 and J-8 are said to pick up more draws.
- 76hh-small-turn-stab-3bet-pot-s17 ← Ep 25 7♥6♥: three blinds played as $5/$10, the middle blind as BB.
- 44-set-big-check-raise-spr-s17 ← Ep 24 fours: $50 ante as a big blind ante (pot adds up to $825).
- kk-raise-multiway-lead-call-jam-s17 ← Ep 24 kings: three blinds as $5/$10, middle blind = SB; SB $840.
- ajo-turn-overbet-inelastic-call-jam-s17 ← Ep 24 A-J: blinds $5/$5 with a $10 straddle give a $110 pot (notes $155), so the pot-sized flop bet is $110 and the turn overbet $650 (about twice the pot as in the notes); straddler $2,260.
- a6cc-slowplay-nut-flush-raise-overbet-s17 ← Ep 23 A♣6♣: the $10 straddle played as the big blind ($5/$10) so your check preflop works and the pot is $40; winner BB.
- ak-check-jam-turn-deny-equity-s17 ← vlog 272 A-K.
- a7cc-turn-check-raise-jam-draw-s17 ← vlog 272 A♣7♣: three callers as in the notes, engine pot $61 (notes $50); raiser $390.
- 66-middle-set-call-then-overbet-s17 ← Ep 22 sixes: three blinds as $2/$5.
- tt-fold-turn-barrel-limp-raiser-s17 ← Ep 22 tens: three blinds as $2/$5.
- aqo-3bet-pot-size-up-turn-s17 ← Ep 21 A-Q: three blinds as $2/$5.
- kk-4bet-small-cbet-jam-turn-s17 ← Ep 21 kings: $3/$5/$10 as $5/$10; you $1,350, button $1,500; river 4 is the 4♦.
- j9dd-call-check-raise-bet-flush-s17 ← Ep 20 J♦9♦: turn bet $350 per the Status line; three blinds as $2/$5 plus a $10 straddle; a say added for the flop c-bet.

### s18

1. 30 hands written in src/train/hands/data/s18.ts (export S18). `HANDS_FILE=s18 npx vitest run src/train/hands --fsModuleCache=false`: "Test Files 2 passed (2), Tests 125 passed (125)".

2. Skipped:
- "How I Cracked the Code on Texas Poker | Ep 12: jack-ten folding top pair and an open-ended draw to a turn donk bet": the notes stop at your fold, and the early-position raiser still had to act on the turn. Who won the pot isn't known, and the engine needs that move.

3. Hands (stacks the notes left out were estimated. Where the notes gave no size for your preflop open, or listed it as no decision, the open is quizzed with a standard reason):
- `ako-call-tight-4bet-check-narrows-s18` ← Ep 19, ace-king calling a tight player's 4-bet. Your 3-bet is quizzed too.
- `akcc-top-two-sized-for-river-shove-s18` ← Ep 18, ace-king of clubs, top two in a 3-bet pot.
- `tt-middle-set-small-turn-bet-s18` ← Ep 18, pocket tens middle set. The open is quizzed. A♣Q♥ is the suit fill for "ace-queen offsuit".
- `kjo-call-short-flop-jam-draws-s18` ← Doug McCusker vlog 270, K-J calls a flop jam. The limpers are set as UTG, MP (the regular) and HJ, plus the BB calling. The regular's stack is 303, so his jam is 278. No river action, and `winner` CO.
- `a3cc-check-twice-then-check-raise-s18` ← Ep 17, ace-three of clubs check, check, check-raise. "Early position" is UTG. The flop gives you the nut flush draw, as the turn note says.
- `kqo-nut-straight-overbet-s18` ← Ep 17, K-Q turns the nut straight. Early position is UTG. A-T is two pair on the turn, so the text doesn't call it a top pair.
- `kk-big-flop-overbet-turn-queens-s18` ← Ep 17, pocket kings high-low flop. The notes' stakes, $5/$5, are kept.
- `86hh-straight-on-flush-card-sizing-s18` ← Ep 16, 8-6 of hearts. Correction: on Q♣5♣4♥, 8-6 is a gutshot (a seven), not open-ended as the notes say. The isolation raise is set at $28 so the pot is $86.
- `a5o-fold-when-board-pairs-s18` ← Ep 16, A-5 calls a check-raise, then folds when the board pairs. The flop c-bet is quizzed with a standard reason.
- `98hh-multiway-bluff-ace-pairs-s18` ← Ep 15, 9-8 of hearts turn bluff. Early position is UTG.
- `kqo-3bet-pot-overbet-inelastic-s18` ← Ep 15, K-Q 3-bet pot turn overbet. You also have a gutshot (a ten) on the turn; the text doesn't say so.
- `a6ss-top-pair-multiway-charge-draws-s18` ← Ep 15, A-6 of spades. The small blind folds before the big blind calls, which is the order seats act in.
- `a3dd-big-check-raise-monster-draw-s18` ← Ep 15, A-3 of diamonds check-raise. The flop check is not quizzed (X).
- `jtdd-small-bets-paired-board-s18` ← Ep 15, J-T of diamonds, $1/$2 with a $4 straddle.
- `99-full-house-target-flatters-s18` ← Ep 14, pocket nines. Correction: the turn gives you a full house (tens full of nines), not trips. The text adds that the button's smaller pairs also hold a full house. The open to $40 is quizzed.
- `kqo-call-short-straddle-jam-s18` ← Ep 14, K-Q calls a short straddle's jam. Your raise is set at $50 so the pot is $157, and the straddle starts with 555. The river isn't given, so 8♦ is used; it changes nothing. 4♦3♥ is the suit fill. The notes' "queen of spades" in his range is dropped, because you hold Q♠.
- `ajcc-small-turn-bet-then-fold-s18` ← Ep 14, A-J of clubs, small turn bet, then a fold to the check-raise. Early position is UTG.
- `jto-straddle-check-raise-paired-turn-s18` ← Ep 14, J-T in the straddle check-raises a paired turn. The turn check is not quizzed (X).
- `qjhh-nut-straight-check-raise-jam-s18` ← Ep 14, Q-J of hearts, nut straight. Your stack is 1,095, so the turn jam is about $650. The flop check is not quizzed (X), and `winner` HJ.
- `ako-check-raise-bet-into-two-s18` ← Ep 14, A-K check-raises from the small blind. Your stack is 1,050, so about $500 is left on the turn. `winner` SB.
- `kk-middle-set-4bet-pot-check-call-s18` ← Ep 13, pocket kings middle set in a 4-bet pot. You are UTG+1. The hijack's stack is 1,375, so his jam is $870. 4♦3♠ is the suit fill for "a three with a four". The turn check is not quizzed (X).
- `a5cc-turn-check-raise-small-bet-s18` ← Ep 13, A-5 of clubs. Correction: on 9-7-4-3 the hand is a double gutshot (a six or a two), not an open-ended draw. The turn check is not quizzed (X).
- `jthh-value-bet-flush-card-s18` ← Ep 13, J-T of hearts. Your small blind open to $30 is quizzed.
- `a3cc-overbet-nut-flush-draw-capped-s18` ← Ep 13, A-3 of clubs, turn overbet.
- `aa-small-4bet-jam-turn-s18` ← Ep 13, pocket aces, small 4-bet. Your stack is 1,437, so the turn jam is $1,037. The open is quizzed.
- `akhd-3bet-pot-turn-overbet-blockers-s18` ← Ep 12, A-K turn overbet. The $2/$5/$10 blinds are posted as BTN 2, SB 5 and BB 10, so the "middle blind" is the SB.
- `aa-bet-flop-check-raise-paired-turn-s18` ← Ep 12, pocket aces check-raise. The stakes weren't stated, so the posts are BTN 2, SB 5 and BB 10. You are the SB ("middle blind"), the limpers are LJ and HJ for $10, and your stack is $2,800, which leaves a $2,300 jam on the turn. The pot is $630 against the notes' $632.
- `q8ss-call-check-raise-fold-turn-s18` ← Ep 12, Q-8 of spades. The stakes weren't stated, so $2/$5 with a $10 straddle is used. The hijack starts with 1,375, so the turn jam is $1,000. The flop c-bet is quizzed with a standard reason.
- `qq-fold-5bet-pot-ace-flop-s18` ← Ep 12, pocket queens fold in a 5-bet pot. The stakes weren't stated, so $2/$5 with a $10 straddle is used. The flop check is not quizzed (X).
- `kqhh-cold-4bet-tiny-flop-bet-s18` ← Ep 11, K-Q of hearts cold 4-bet, then a tiny flop bet. $2/$5/$10 is set as a $10 straddle, so the pot is $647.

### s19

1. Wrote 31 hands (every note in the chunk) in `src/train/hands/data/s19.ts` (`export const S19`). `HANDS_FILE=s19 npx vitest run src/train/hands --fsModuleCache=false`: `Tests  129 passed (129)`.

2. Skipped: none.

3. Hands. Stacks the notes didn't give are estimates, and unshown suits were filled in. In the $2/$5/$10 three-blind games, the $5 middle blind is `BB` and the $10 blind is `UTG` (`straddle: 10`), as in r22. Unstated Hustler stakes are $5/$5. Where a short street had no reasoning (an open, a flop c-bet), a line from standard theory fills it.
- `kk-big-4bet-call-flop-jam-s19` ← Ep 11 kings 4-bet big, call flop jam. Turn 7♣ and river 3♠ filled in; queens shown as Q♥Q♣.
- `33-flop-bluff-3bet-pot-s19` ← Ep 11 pocket threes bluff in 3-bet pot. The 3-bettor is the middle blind (`BB`).
- `aq-3bet-pot-paired-turn-pot-bet-s19` ← Ep 11 A-Q overbet paired turn. Hero's 3-bet size isn't given; 125 makes the $267 pot. The opener is UTG1 (UTG is the $10 blind).
- `99-fold-to-lead-on-flush-turn-s19` ← Ep 11 nines fold to lead. The flop check is unquizzed. The folded Q♠ and the button's A♠ are in the result, in words.
- `tt-set-check-raise-big-bet-s19` ← Ep 11 tens set in squeezed pot. Hero posts the $10 blind, which is the UTG seat in the engine; the setup explains it. Added a quizzed call of the jam. Cutoff stack 2,510.
- `33-turned-set-raise-multiway-s19` ← Ep 10 threes turn set multiway. Pot is 80, not about 75.
- `55-top-set-charge-draws-s19` ← Ep 10 fives flop set.
- `ak-sb-3bet-pot-ace-paired-flop-s19` ← Ep 10 A-K 3-bet pot on A-5-5. The turn "about the pot" is 240. The notes' "top pair, top kicker" isn't repeated, because on the paired board it is two pair.
- `akdd-nut-straight-check-raise-turn-s19` ← Ep 10 A-K diamonds nut straight. The turn check is unquizzed. Pot is 47, not about 42.
- `qj-3bet-small-iso-turn-size-s19` ← Ep 9 Q-J 3-bets the tiny isolation. Added that the turn 9♥ gives an open-ended draw (a king or an eight); the notes only named the flop gutshot.
- `kk-4bet-squeeze-big-flop-bet-s19` ← Ep 9 kings 4-bet squeeze. Hijack stack 920, so the flop jam is 645 and the pot is $1,870 as in the notes. Added a quizzed call of the jam.
- `44-bottom-set-turn-overbet-s19` ← Ep 9 fours bottom set.
- `ak-3bet-pot-low-spr-turn-jam-s19` ← Ep 9 A-K low SPR. Both stacks are 400.
- `aa-small-4bet-limp-raiser-s19` ← Ep 9 aces small 4-bet. Stakes $2/$3 with a $5 straddle, which makes the $685 pot. The limper is UTG1, stack 1,010. Queens shown as Q♥Q♠.
- `kk-check-raise-half-pot-stab-s19` ← Ep 8 kings check-raise the button. The check is quizzed, and so is the call of the jam. The button's 9-8 is shown as 9♦8♣.
- `jj-fold-to-flop-overbet-3bet-pot-s19` ← Ep 8 jacks fold to overbet. The check is unquizzed. The button's set of threes is in the result in words; there was no showdown.
- `jtdd-nut-straight-big-turn-bet-s19` ← Ep 8 J-T diamonds nut straight.
- `aq-3bet-pot-turn-bluff-size-s19` ← Ep 8 A-Q turn sizing.
- `qj-small-turn-bet-caps-range-s19` ← Ep 7 Q-J small turn bet. Pot is 55, not 50.
- `65ss-small-bet-paired-turn-s19` ← Ep 7 6-5 spades small bet on paired turn.
- `ak-fold-to-limper-check-raise-s19` ← Ep 7 A-K folds to check-raise. Added a quizzed flop bet.
- `at-trips-jam-best-kicker-s19` ← Ep 7 A-T trips jam. The river isn't given; 3♣ changes nothing. Villain is Q♥T♠, and the pot is split (`winner` is both). The result says both made tens full of nines, rather than "counterfeited kickers".
- `ak-big-turn-bet-multiway-s19` ← Ep 7 A-K straight-completing turn.
- `kq-check-check-raise-turn-stab-s19` ← Ep 7 K-Q check twice. The flop check is quizzed; the turn check is not.
- `aqss-nut-flush-turn-size-s19` ← Ep 7 A-Q spades nut flush. The limper's stack is 810 so the jam is $700. Villain is 7♦6♥. Added a quizzed call of the jam, which says only full houses and quad sixes beat you.
- `ak-overbet-ace-high-flop-s19` ← Ep 7 A-K overbets ace-high flop.
- `aa-flat-3bet-shallow-call-jam-s19` ← Ep 7 aces flat a 3-bet. Villain is K♥Q♣.
- `t8ss-check-raise-paired-ace-flop-s19` ← Ep 7 T-8 spades check-raise. Hero is the straddler (UTG). The check is unquizzed.
- `aa-big-3bet-huge-open-s19` ← Ep 6 aces 3-bet a huge open. Villain's cards weren't shown (`winner` BTN); his claim of jacks is in the result.
- `jtdd-3bet-pot-turn-size-bluff-s19` ← Ep 6 J-T diamonds turn sizing. $5/$5/$10 is played as a $10 straddle; pot is 320, not about 315.
- `aa-check-jam-short-stack-s19` ← Ep 6 aces check-jam. At $5/$5 the small blind "completes" by checking. Hijack stack 315, to match the $630 pot. The check is quizzed. Villain is K♥9♦.

### s20

1. 14 hands written in src/train/hands/data/s20.ts (export S20). `HANDS_FILE=s20 npx vitest run src/train/hands --fsModuleCache=false`: Test Files 2 passed (2), Tests 61 passed (61).

2. Skipped: none.

3. Hands:
- 99-set-raise-flop-overbet-s20 ← Ep 5: pocket nines flopping a set and raising a flop overbet. Stakes not stated: $5/$5 used (pot $210 matches). SB starts with $1,025; your stack $2,000. Suits for AA filled in (A♣A♦). The jam call is quizzed too.
- a8cc-raise-multiway-donk-paired-s20 ← Ep 5: A♣8♣ raising a tiny multiway donk bet. $5/$5 used; the engine pot is $145 (notes $110, which doesn't add up with four players at $35). The lowjack calls the $15 lead (not stated; "everyone folds" after the raise implies he was still in).
- 87dd-fold-turn-one-card-s20 ← Ep 5: 8♦7♦ pair plus gutshot, turn fold. $5/$5 with a $10 straddle; engine pot $150 (notes $140). Stacks $1,500.
- ajo-call-sb-jam-two-pair-s20 ← Ep 5: A-J calling a small blind's flop jam. The engine pot is $330 (notes $325). You act before early position on the jam (real turn order). The notes' "only a set of eights is ahead" corrected: sets of aces and jacks also beat you; the text says they're rare with your blockers and would have raised preflop. The SB's 5♦4♦ is a flush draw only (the notes' "combo draws" is his range).
- ajhh-raise-multiway-donk-deny-s20 ← Ep 5: A♥J♥ raising a multiway donk bet. SB stack $300; winner BTN (K-J mucked, said in the result). Jam call quizzed.
- jj-fold-second-barrel-3bet-s20 ← Ep 5: J-J folding to a second barrel in a 3-bet pot. Straddle $10; engine pot $375 (notes $370). The notes' "if a jack comes he's in trouble" dropped (a jack would give you a full house). Straddle's A-K shown in the result as A♠K♥ (suits filled).
- ako-fold-big-turn-overpair-s20 ← Ep 5: A-K calling a recreational 3-bet, folding to a big turn bet. Engine pot $230 (notes $225). Flop check written as an unquizzed X. J♠J♣ suits filled.
- 88-turned-set-monotone-value-s20 ← Ep 5: 8-8 turning a set on a monotone board. Engine pot $160 (notes $155).
- qjo-check-call-check-raise-nuts-s20 ← Ep 4: Q-J check-raising the turned nuts. $5/$10; engine pot $75 (notes $70). Stacks $1,500 each, so the jam is a call for both. Button's Q-J given Q♠J♦ (no flush possible).
- qq-check-raise-capped-multiway-s20 ← Ep 4: Q-Q check-raising a third-pot multiway bet. Engine pot $165.
- qq-fold-4bet-pot-whole-line-s20 ← Ep 4: Q-Q folding in a 4-bet pot. Engine pot $505 (notes $500). Flop and turn checks unquizzed (X). Hijack stack $1,600 so the jam is $1,045.
- kjhh-fold-oesd-big-multiway-bet-s20 ← Ep 4: K♥J♥ folding an open-ender to a big multiway bet. Engine pot $605 (notes $600). The cutoff's flop fold isn't in the notes (needed to end the hand); your flop check unquizzed (X).
- qjdd-check-back-overbet-turn-s20 ← Ep 3: Q♦J♦ checking back A-A-K, overbetting the turn. Engine pot $115 (notes $110).
- a4cc-wheel-check-raise-multiway-s20 ← Ep 3: A♣4♣ flopping the wheel and check-raising. Engine pot $215 (notes $210). The notes' "flopped the nuts" corrected: 6-4 has a bigger straight, so the text says only 6-4 beats you. Button stack $1,350 (jams $1,300). Jam call quizzed.
