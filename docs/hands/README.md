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
