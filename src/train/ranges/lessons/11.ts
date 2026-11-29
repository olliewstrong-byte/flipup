import type { Lesson } from '../model';

export const L11: Record<string, Lesson> = {
  'eights-polarised-river-call': {
    why: 'Call: facing a half-pot bet you need to be good only a quarter of the time. They check-called a monotone flop with lots of single big spades, and those all missed, so their range holds plenty of bluffs. Raising does nothing: the bluffs fold and the value doesn’t.',
    streets: [
      { street: 'preflop', text: 'Under the gun opens and you call on the button with 8♠8♦, 75 big blinds deep. An early open is big pairs, big aces and suited broadways, so many of their hands hold one big card in each suit, which matters on a monotone board.', range: 'Big pairs, big aces and suited broadways.' },
      { street: 'flop', text: 'On a monotone 7♠3♠2♠ they check and call your bet of 3.33 into 7.5. A low monotone board doesn’t favour the opener much, so it checks often; plenty of players check-call here with an overpair or any big single spade, hoping for a fourth. Your overpair has a flush draw (eight high) too.', range: 'Overpairs, flushes, sets, big cards with one big spade.' },
      { street: 'turn', text: 'The 6♣ adds straight draws and both check. Checking back keeps the pot small with a hand that wants a showdown, and a check from them keeps their range wide: overpairs, single big spades, straight draws like 8-5, with the odd flush, set or 5-4 straight slow-playing.', range: 'Overpairs, flushes, sets, single big spades, the 5-4 straight, straight draws like 8-5.' },
      { street: 'river', text: 'The 5♥ makes a straight for any four and for 9-8, and they bet 6.67 into 14.2, about half the pot. After two checks, a river bet is a strong hand that waited, or one of the many single-spade hands that missed and can only win by betting. Your check on the turn made you look weak, which invites exactly those bluffs.', range: 'Value: 9-9 to A-A, sets, flushes, 4-4, A-4, 9-8. Bluffs: missed hands with one big spade.' },
    ],
    takeaway: 'When they check-call a monotone flop with single high cards of the suit, the river bet holds plenty of missed draws.',
  },
  'queens-block-bluffs-fold': {
    why: 'Fold: your two queens remove many of the K-Q and Q-J hands they’d bluff with, and leave every ace and set. You need about 30% and you’re ahead less often. A hand good enough to call the turn isn’t always good enough on a blank river.',
    streets: [
      { street: 'preflop', text: 'A regular opens the hijack and calls your 3-bet from the small blind with Q♦Q♠. A hijack flat of a 3-bet is pairs, broadways like K-Q, K-J and Q-J, A-Q, A-J and suited aces; its best hands would 4-bet.', range: 'Pairs, broadways like K-Q, K-J and Q-J, A-Q, A-J, suited aces.' },
      { street: 'flop', text: 'On a monotone A♦T♦4♦ you check and call a small bet. A board this high and suited favours their broadways and suited aces, and in position they bet small with everything. Your Q♦ blocks some flushes and your queens beat their missed broadways.', range: 'Aces, tens, flushes, big diamonds, broadways, sets.' },
      { street: 'turn', text: 'The 7♣ is a blank. They bet 17 into 45 again and you check-call, though queens now sit near the bottom of your range. A second small bet keeps their aces, two pairs, sets and the odd flush, plus broadways still betting without a pair.', range: 'Aces, two pairs, sets, the odd flush, broadways still betting.' },
      { street: 'river', text: 'The 2♠ is a blank and they move all in. Their value is aces, two pair and sets; their natural bluffs are the missed broadways like K-Q, K-J and Q-J, and your two queens remove most of those, which leaves far fewer bluffs than the price needs.', range: 'Value: A-K, A-Q, A-J, A-5, A-T, A-4, T-T, 7-7, K♦J♦. Bluffs: K-Q, K-J and Q-J, mostly blocked.' },
    ],
    takeaway: 'Check what your cards remove: blocking their bluffs makes a call worse.',
  },
  'kj-full-house-fold-river-shove': {
    why: 'Fold: your full house beats only a bluff. Every pair they’d call a 4-bet with, queens, kings, aces and jacks, now makes a bigger one, and a regular rarely checks back the turn and then turns a missed hand into a river shove. You need 25%, and you’re short.',
    streets: [
      { street: 'preflop', text: 'You open K♣J♣ from the small blind, the big blind 3-bets, you 4-bet and they call. Calling a 4-bet that size takes a big hand: Q-Q to A-A, J-J, A-K, A-Q and K-Q, very few bluffs.', range: 'Q-Q to A-A, J-J, A-K, A-Q and K-Q.' },
      { street: 'flop', text: 'On T♦8♠T♣ you bet small, 18 into 56. A paired, low board misses both ranges, and in a 4-bet pot a small bet does the work. They call: big pairs and A-K are happy to call, and a ten would call to trap.', range: 'Big pairs, A-K, A-Q, K-Q, the odd ten.' },
      { street: 'turn', text: 'The J♦ gives you jacks and tens. You check and they check behind: big pairs that fear a ten keep the pot small, and A-K, A-Q and K-Q take a free card with their broadway draws. Their check caps them a little, but their big pairs are still there.', range: 'Big pairs, A-K and A-Q with a broadway draw, K-Q.' },
      { street: 'river', text: 'The T♥ gives you tens full of jacks. You bet 48 into 92 and they raise all in. Every big pair they called the 4-bet with, Q-Q, K-K and A-A, is now a bigger full house, and J-J is jacks full; a shove over a bet on this card is those hands.', range: 'Value: Q-Q, K-K, A-A, J-J, A♠T♠. Bluffs: rare A-Q and K-Q.' },
    ],
    takeaway: 'A full house only counts if it beats their range: when every pair they hold made a bigger one, fold.',
  },
  'ace-ten-hero-call-paired-board': {
    why: 'Call: the weak pairs that beat you would check here, so this bet is a jack, a bigger hand or a bluff, and an aggressive player has plenty of busted straight draws. You need about a quarter, and you’re ahead more often. Raising only folds the bluffs and gets called by better.',
    streets: [
      { street: 'preflop', text: 'You open A♥T♣ from the lojack; both blinds call. The small blind is very active and aggressive, so its flat is very wide.', range: 'The small blind: very wide.' },
      { street: 'flop', text: 'On 4♥3♦3♣ the small blind leads 5 into 8.1. A lead on a low paired board takes the initiative from the raiser; this player leads made hands and draws alike, so the bet is wide. Ace high is ahead of much of that range, so you call and the big blind folds.', range: 'Threes, fours, pairs, straight draws, big cards.' },
      { street: 'turn', text: 'The J♠ and they bet again, 8.33 into 18.1. The jack hits your range more than theirs, and an aggressive player keeps betting it with air and draws. Folding to every second barrel lets an aggressive player run you over, so you call.', range: 'Jacks, threes, pairs, straight draws, air.' },
      { street: 'river', text: 'The 8♣ and they bet 16.67 into 34.8, nearly putting you all in. With a weak pair like an eight or a four they’d check for a cheap showdown, so the bet skips the weak pairs that beat you: it is jacks and better, or busted straight draws and K-Q.', range: 'Value: A-J, K-J, Q-J, J-T, J-9, some pairs and full houses. Bluffs: busted straight draws, K-Q.' },
    ],
    takeaway: 'When a bet skips the weak pairs that beat you, it’s strong or a bluff; against an aggressive player, ace high can call.',
  },
  'second-pair-call-small-lead-vs-limper': {
    why: 'Call: their bet is only half the pot, and a typical live player usually bets bigger when they have you beat. After you checked the turn, their missed T-8, Q-T, K-T and spade draws have no other way to win. You need about a quarter, and those bluffs get you there.',
    streets: [
      { street: 'preflop', text: 'The cutoff limps, you raise Q♥9♥ on the button and they call. A typical live limp-call is loose and capped, with few big pairs: suited hands, connectors, small pairs, weak aces and broadways.', range: 'Suited hands, connectors, small pairs, weak aces, broadways.' },
      { street: 'flop', text: 'You flop second pair on J♠9♠2♣, and they call your small c-bet. A wet board hits a limper’s range, so its call is jacks, nines, straight draws like T-8, Q-T and K-T, and spade draws.', range: 'Jacks, nines, straight draws like T-8, Q-T and K-T, spade draws.' },
      { street: 'turn', text: 'The 4♦ checks through: you take a cheap showdown with your nines. Checking back shows weakness, which invites a river bluff from the many draws in their range.', range: 'Jacks, nines, and every draw.' },
      { street: 'river', text: 'The 6♥ misses every draw and they lead half the pot. A worse nine wouldn’t bet, and live players usually bet their top pairs bigger, but their missed draws can only win by betting, and a typical player bluffs small.', range: 'Value: top pair and better, usually bet bigger. Bluffs: missed T-8, Q-T, K-T, 8-7 and spade draws.' },
    ],
    takeaway: 'After you show weakness, a small river bet from a typical player is often a missed draw: call with a pair.',
  },
  'middle-pair-call-button-triple-barrel': {
    why: 'Call: you don’t beat their value, but against a half-pot bet you only need to be good a quarter of the time. A button that bets this wide still has lots of 9-7, 6-5, J-9, Q-9, K-Q and missed hearts, and those can only win by betting.',
    streets: [
      { street: 'preflop', text: 'A typical live player opens the button and you defend 8♣5♣ from the big blind. This player opens wide and keeps betting wide after the flop too.', range: 'Most suited hands, broadways, pairs and connectors.' },
      { street: 'flop', text: 'You flop middle pair on T♥8♥4♠. They c-bet small, 4 into 10.5, with almost everything. Against a small bet you defend wide: middle pair is ahead of their overcards and draws.', range: 'Tens, overpairs, heart draws, straight draws like J-9, 9-7 and 7-6, overcards.' },
      { street: 'turn', text: 'The 3♦ and they bet small again, 8 into 18.5. You’ve only called, so they keep firing with draws and missed overcards along with their tens and overpairs: a small second bet doesn’t narrow a wide range much.', range: 'Tens and better, draws, air still betting.' },
      { street: 'river', text: 'The 3♣ pairs the board, and they bet 17 into 34.5 a third time. Their value beats you, but a range this wide still holds lots of hands that missed: straight draws like 9-7, 7-6 and J-9, missed hearts and K-Q, and half-pot bets give you a good price against them.', range: 'Value: top pairs, overpairs, sets, two pair, trips. Bluffs: 9-7, 7-6, 6-5, J-9, Q-9, K-Q, K-J, missed hearts.' },
    ],
    takeaway: 'Against a wide range that keeps betting small, a middle pair can call a half-pot bet: it only has to be good a quarter of the time.',
  },
  'two-pair-call-polar-ace-river': {
    why: 'Call: against a polarised bet you’re a pure bluff catcher, losing to all their value and beating all their bluffs, and they have enough missed Q-J, K-J and J-8 to make the call pay. Weak aces would check here, so the bet isn’t one-pair value. Raising only folds the bluffs you beat.',
    streets: [
      { street: 'preflop', text: 'A typical live player opens the button and you defend T♠8♠ from the big blind. A button open is wide, and a live player’s is wider.', range: 'Suited hands, broadways, pairs and connectors.' },
      { street: 'flop', text: 'On a paired 6♣6♠9♥ they c-bet 5 into 10.5 and you call with a gutshot (a seven) and an overcard. A paired board favours the raiser’s overpairs, so the button bets most of its range here.', range: 'Nines, overpairs, sixes, big cards.' },
      { street: 'turn', text: 'The T♣ gives you tens and sixes. They bet 12 into 20.5, with value like tens, nines and overpairs, and plenty of straight draws like Q-J and J-8 that picked up outs. You call.', range: 'Tens, nines, sixes, overpairs, straight draws.' },
      { street: 'river', text: 'The A♦ and they bet 24 into 44.5. Weak aces would check and take a showdown, so the bet is polarised: strong aces and better, or a missed straight draw that can only win by betting.', range: 'Value: A-K, A-Q, A-T, A-9, trips, straights, full houses. Bluffs: Q-J, K-Q, K-J, J-8, J-7, Q-8, 8-5, 7-5.' },
    ],
    takeaway: 'Against a polarised bet, a bluff catcher just calls: raising only folds the bluffs.',
  },
  'jacks-river-overbet-bluff-vs-reg': {
    why: 'Overbet as a bluff: checking gives up, because your jacks beat almost nothing they’d call twice with. A huge bet makes a decent player fold A-9 down to A-3 and K-Q nearly every time, and your two jacks make K-J, their one common strong hand, unlikely.',
    streets: [
      { street: 'preflop', text: 'You open J♠J♥ from the cutoff and a decent regular defends the big blind. They’d 3-bet most A-Q, A-A, Q-Q and T-T, so their defend is wide and has few of the hands that crush high boards.', range: 'Wide, with few A-Q, A-A, Q-Q or T-T.' },
      { street: 'flop', text: 'On A♣Q♦T♥ you bet 6 into 6.5 with a gutshot (a king) and they call. The board looks like theirs, but they rarely have A-Q or sets after not 3-betting; plenty of K-J and broadway draws call, and your jacks block K-J.', range: 'Aces, queens, tens, K-J, Q-T, broadway draws.' },
      { street: 'turn', text: 'The 2♣ is a blank. You overbet 25 into 18.5 and they call, which narrows them to aces, two pair and K-J, plus some K-Q and K-T. An overbet tells them you hold the strongest hands, so their weaker pairs fold here.', range: 'Aces, Q-T, K-J, some sets and A-Q, K-Q and K-T.' },
      { street: 'river', text: 'The 6♠ and they check. Your jacks beat almost nothing that called twice, but their weak aces and K-Q can’t call another huge bet, and an overbet tells the same story you told on the turn.', range: 'Call: K-J (rare), Q-T, sets, A-Q, A-K, A-J. Normal bet, not an overbet: weaker aces, K-Q, K-T.' },
    ],
    takeaway: 'Bluff with a hand that can’t win at a showdown, when your cards block their strongest calls and the size folds their medium hands.',
  },
  'ace-high-call-half-pot-river-lead': {
    why: 'Call: a half-pot bet after the turn checks through leans to missed draws like T-8, Q-T, K-T and spades, and your ace beats all of them. Typical live players bet bigger with trips or top pair. You need to win only a quarter of the time.',
    streets: [
      { street: 'preflop', text: 'You open A♥7♥ on the button in a live game and a typical player defends the big blind. Wide against wide: a button open is about half of all hands, and a live big blind defends most suited and connected hands, so both players reach the later streets with plenty of nothing.', range: 'Suited hands, connectors, pairs and broadways.' },
      { street: 'flop', text: 'On J♠9♠2♣ you c-bet small, 5 into 10.5, and they call with any piece of a board full of draws: jacks, nines, small pairs, straight draws and spades.', range: 'Jacks, nines, small pairs, straight draws like T-8, Q-T, K-T and 8-7, spade draws.' },
      { street: 'turn', text: 'The 4♦ checks through. Your ace high beats their draws, so you take the free card toward a cheap showdown. Checking back also leaves their draws with no way to win except by betting the river.', range: 'Jacks, nines, small pairs, every draw.' },
      { street: 'river', text: 'The 2♦ and they lead 10 into 20.5. After a checked turn, live players with trips or top pair tend to bet bigger, wanting value, so a half-pot bet carries more missed draws: the size tells you what the bet is made of.', range: 'Value: top pair, trips, full houses, usually bet bigger. Bluffs: missed T-8, Q-T, K-T, 8-7 and spade draws.' },
    ],
    takeaway: 'Small river bets after a checked turn lean toward missed draws: bluff catch more against small sizes.',
  },
  'ace-high-fold-pot-size-river-lead': {
    why: 'Fold: same hand, bigger bet. Above about 60% of the pot, a typical live player’s range is weighted to jacks, trips and full houses, and they bluff less. You need a third now, and you’re ahead far less often.',
    streets: [
      { street: 'preflop', text: 'You open A♥7♥ on the button in a live game and a typical player defends the big blind. Wide against wide: a button open is about half of all hands, and a live big blind defends most suited and connected hands, so both players reach the later streets with plenty of nothing.', range: 'Suited hands, connectors, pairs and broadways.' },
      { street: 'flop', text: 'On J♠9♠2♣ you c-bet small, 5 into 10.5, and they call with any piece of a board full of draws: jacks, nines, small pairs, straight draws and spades.', range: 'Jacks, nines, small pairs, straight draws like T-8, Q-T, K-T and 8-7, spade draws.' },
      { street: 'turn', text: 'The 4♦ checks through. Your ace high beats their draws, so you take the free card toward a cheap showdown. Checking back also leaves their draws with no way to win except by betting the river.', range: 'Jacks, nines, small pairs, every draw.' },
      { street: 'river', text: 'The 2♦, and this time they bet the whole pot. In theory big bets carry more bluffs, but most live players bluff less the bigger they go, and bet their top pairs and trips bigger for value. The size tells you this bet is mostly made hands.', range: 'Value: top pair, trips, full houses. Bluffs: a few missed straight and spade draws.' },
    ],
    takeaway: 'Against typical live players, big bets are under-bluffed: fold bluff catchers.',
  },
};
