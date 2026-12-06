import type { Lesson } from '../model';

export const L8: Record<string, Lesson> = {
  'straight-never-fold-to-river-shove': {
    why: 'Call: they shove full houses, but they also shove A-Q and their overpairs, and there are far more of those. The paired river looks scary, yet of what they shove, only Q-Q, 7-7, 5-5 and quad sixes beat you. You need about 35% and you’re ahead most of the time.',
    streets: [
      { street: 'preflop', text: 'You open 9♦8♥ from second position, the button 3-bets to 7.5, and you call. A button 3-bet against an early open is strong but has bluffs: big pairs, A-K, A-Q, and suited hands it can’t profitably flat. Calling with a suited connector out of position works because it can flop strong hands that beat overpairs.', range: 'Big pairs, A-K, A-Q, suited broadways, some light 3-bets.' },
      { street: 'flop', text: 'On Q♥7♠5♦ you check and they bet small, 3.5 into 17.5. A queen-high board favours the 3-bettor’s big pairs and A-Q, so a small c-bet here is most of their range. At that price you call with a gutshot (a six) and two cards that can make you more.', range: 'Overpairs, A-Q and K-Q, sets, and big cards.' },
      { street: 'turn', text: 'The 6♠ gives you a straight. You check to let them keep betting, they bet 17.5 into 24.5, and you call. The 6 looks harmless to an overpair, so their overpairs and top pairs keep going here, thinking they’re ahead, while a raise would only be called by hands that beat you or have big draws.', range: 'K-K and A-A, A-Q, sets Q-Q, 7-7 and 5-5, some bluffs.' },
      { street: 'river', text: 'The 6♦ pairs the board and they shove 69 into 59.5. Sets just became full houses, but sets are rare in a range that 3-bet before the flop and bet small on the flop. A 3-bettor also shoves A-Q and overpairs here, reading your check-call line as one pair.', range: 'Ahead: Q-Q, 7-7, 5-5, quad sixes. Behind: A-Q, K-K and A-A.' },
    ],
    takeaway: 'A straight on a paired board is still strong when their shove includes many one-pair hands.',
  },
  'aces-full-call-quads-shove': {
    why: 'Call: you have the second nuts. Their kings full and sixes full lose to aces full, and only 7♥6♥ and 6♥5♥, the two hands holding the 6♥, make quads. You need about 30%, and you win nearly every time.',
    streets: [
      { street: 'preflop', text: 'You open A♠A♥ from the cutoff, the small blind 3-bets to 11.5, you 4-bet to 24 and they call. A small blind that calls a 4-bet has a strong but capped range: Q-Q, J-J, A-K and suited broadways; A-A is rare with your two aces, and K-K would often 5-bet.', range: 'Pairs, A-K, A-Q, K-Q and suited connectors.' },
      { street: 'flop', text: 'You flop top set on A♣K♠6♦. You bet tiny, 4.9 into 49: in a 4-bet pot the stacks are short compared to the pot, so a small bet keeps every king, A-K and pocket pair in. They call; they rarely fold top pair here.', range: 'Kings like A-K and K-Q, pairs, and 6-x.' },
      { street: 'turn', text: 'The 6♣ gives you aces full, and they lead small, 14.7 into 58.8. A small lead into the 4-bettor is a block bet or a thin value bet, often a king or a pair that wants a cheap showdown. They’re close to drawing dead, so you just call and let them keep betting.', range: 'A-K, K-K, sixes and pairs.' },
      { street: 'river', text: 'The 6♠ puts trip sixes on the board and they shove 66.4 into 88.2. Every pocket pair and every king is now a full house that feels strong, and every one of them is worse than yours. Only the 6♥ beats you, for quads.', range: 'Quads: 7-6 and 6-5 with the 6♥. Behind you: K-K, A-K and A-Q.' },
    ],
    takeaway: 'With the second nuts and only a couple of combos that beat you, call any bet.',
  },
  'second-pair-river-call-four-handed': {
    why: 'Call: many draws missed, and they bluff with them expecting you to fold a weak made hand. Top pairs, two pair and straights beat you, but you beat every bluff. You need about 29%, and the missed club draws and gutshots get you there.',
    streets: [
      { street: 'preflop', text: 'Four-handed, the button opens to 4 and you defend A♦9♥ from the big blind. Short-handed, the button opens very wide and you defend wide too, so both ranges are full of medium hands.', range: 'Most suited hands, broadways, pairs and connectors.' },
      { street: 'flop', text: 'J♦7♣6♠ checks through. A connected board favours the big blind’s range more than usual, so the button gives up a lot here, including some top pairs keeping the pot small and hands with nothing.', range: 'Weak jacks, middle pairs, straight draws, air.' },
      { street: 'turn', text: 'The 9♣ gives you second pair and makes straights for T-8 and 8-5. You check, they bet small, 3 into 9, and you call. After checking the flop, a small turn bet is wide: pairs, straights, club draws and gutshots taking a stab.', range: 'Jacks, two pair, straights, club draws, gutshots, pairs.' },
      { street: 'river', text: 'The 3♥ misses every draw and they bet 10 into 15. Your check-call looks weak, so the button’s missed club draws and gutshots bluff here a lot, and its jacks bet for value. The size doesn’t separate the two.', range: 'Ahead: top pairs, two pair, sets, straights. Behind: missed club draws and missed straight draws like K-8 and Q-8.' },
    ],
    takeaway: 'When many draws miss and they expect you to fold, call with a hand that beats the bluffs.',
  },
  'queens-full-bet-big-not-overbet': {
    why: 'Bet about ¾ pot: their trip fives call a big bet about as often as a smaller one, so make it big, but not an overbet, which they fold. A queen splits whatever you bet, and marginal pairs and missed draws fold to any size.',
    streets: [
      { street: 'preflop', text: 'The button limps, you complete Q♦J♠ from the small blind, and the big blind checks. In a limped pot every range is wide and nobody has shown strength.', range: 'The limper: any ace, suited kings, connectors, small pairs.' },
      { street: 'flop', text: 'On Q♣5♣5♦ both blinds check, the button bets 1.67 into 3, you call and the big blind folds. A button that limped bets when checked to with a wide range: trips, queens, pairs and club draws, plus some air.', range: 'Fives, queens, pairs, club draws, air.' },
      { street: 'turn', text: 'The 9♠ comes. You lead 2.92 into 6.3 and they call. They hold more fives than you, since a limper plays more small suited fives, but leading gets value from their queens and pairs and keeps the pot growing with your two pair.', range: 'Fives, queens, pairs, club draws.' },
      { street: 'river', text: 'The Q♥ gives you queens full. Their range splits: a five calls a normal bet but rarely an overbet, a queen splits with you, and the pairs and missed club draws fold to anything. Size for the fives.', range: 'Big bet but not an overbet: trip fives. Split: a queen. Fold: marginal pairs, missed draws.' },
    ],
    takeaway: 'Bet big when their calling hands call big, but stop short of an overbet that folds them.',
  },
  'top-pair-small-river-value-bet': {
    why: 'Bet small: their range is weak and you beat most of it. A big bet folds the nines and middle pairs you beat; a small one gets called by them, and weaker aces call either way. If they check-raise, fold: a straightforward player only does that with two pair or better.',
    streets: [
      { street: 'preflop', text: 'A straightforward player limps and calls your raise from the cutoff with A♠J♣. Aces strong enough to raise would have raised first, so a limp-call is capped: weak aces, middle pairs and suited cards.', range: 'Wide and capped: weak aces, pairs, suited connectors, broadways.' },
      { street: 'flop', text: 'You flop top pair on A♣9♥2♦. The board favours you, since you hold all the strong aces. A small bet, 4 into 11.5, keeps their weaker aces, nines and pairs in. They call with any ace, a nine, a pair or a wheel draw.', range: 'Weaker aces, nines, small pairs, the odd set or two pair.' },
      { street: 'turn', text: 'The 3♣ adds club and wheel draws. They check-call again, 7 into 19.5. A big bet would fold the hands you beat, so you keep it small; their calls stay weak aces, nines and draws, since a two pair or set would usually raise.', range: 'Weaker aces, nines, pairs, wheel and club draws.' },
      { street: 'river', text: 'The T♠ comes and they check a third time. Their range is capped: weaker aces, but also lots of nines and middle pairs that only call something small. A big bet folds the pairs; a small one gets them to pay.', range: 'Ahead: two pair, sets, the wheel, a few better aces. Behind: weaker aces (most sizes), Q-9, J-9, 8-8 (small only).' },
    ],
    takeaway: 'Against a weak, capped range, bet small so their middle pairs keep calling.',
  },
  'overpair-check-river-vs-tens': {
    why: 'Check: a bet only gets called by a ten or a flush, and both beat you, while everything you beat folds to any bet. Betting can only lose more, unless they’re an extreme calling station.',
    streets: [
      { street: 'preflop', text: 'A tight player limps and calls your raise with Q♠Q♥. Their biggest pairs and A-K would usually raise first, so their limp-call is capped: middle pairs, suited aces and broadways.', range: 'Pairs, suited aces, broadways, suited connectors.' },
      { street: 'flop', text: 'On T♠T♣2♣ you bet small, 4 into 12.5, and they check-raise to 10. From a tight player, a check-raise on a paired board means a ten or a club draw, sometimes a small pair testing you. Few tight players raise here with nothing.', range: 'Tens, club draws, a few small pairs.' },
      { street: 'turn', text: 'The 4♣ completes the clubs, they check, and you bet small, 6 into 32.5. A check after check-raising the flop says they may not have a ten, or that a ten fears the flush. Their call keeps tens, flushes, pairs and the odd club draw in.', range: 'Tens, club flushes, low pairs with a club, one-club draws.' },
      { street: 'river', text: 'The 8♥ comes and they check again. Think about who calls a bet: a ten never folds and beats you, and so does a flush. Everything else they hold is a weak pair or busted draw that folds to any bet, so a bet only gets called by better.', range: 'Ahead (call): a ten, club flushes. Behind (fold): low pairs, busted draws.' },
    ],
    takeaway: 'When every hand you beat folds and every hand that calls beats you, check.',
  },
  'ace-high-river-bluff-vs-tight-3bet': {
    why: 'Bet about ¾ pot as a bluff: their checks say they have less than top pair. A-K, 8-8 and 7-7 beat your ace high at showdown but fold to a real bet, while a small bet lets them call. Only tens and K-Q got there, so against a tight player this works most of the time.',
    streets: [
      { street: 'preflop', text: 'You open A♦Q♣ from the lojack and a very tight player 3-bets from the cutoff; you call. A very tight 3-bettor has big pairs and A-K, A-Q, with few bluffs.', range: 'Big pairs, A-K, A-Q, A-T, some suited broadways.' },
      { street: 'flop', text: 'On 9♥6♣6♦ you check and they bet small, 3.4 into 14.5. A very tight 3-bettor c-bets a low board like this with everything, since its overpairs and big cards all do well, so many of their hands are ace high and king high that missed. You call with two overcards.', range: 'Overpairs, A-K, A-Q, 8-8, 7-7, big cards.' },
      { street: 'turn', text: 'The J♥ comes and they check back. A very tight player bets top pair or better here for value, so the check says they don’t have it: missed A-K and K-Q, or a medium pair like 7-7 to T-T controlling the pot. Their range is now capped below top pair.', range: 'A-K, 8-8, 7-7, A-T, weaker aces; few overpairs.' },
      { street: 'river', text: 'The T♠ makes K-Q a straight and T-T a full house, and your queen blocks K-Q. Nearly everything else they hold is worse than top pair and can’t stand a real bet, and the scary card gives you a strong story to tell.', range: 'Fold to ⅔, call small: A-K, 8-8, 7-7. Fold: A-T, weaker aces. Split: A-Q. Call: T-T, K-Q.' },
    ],
    takeaway: 'When a tight player’s checks cap their range, bluff with a size that folds their showdown hands.',
  },
  'aces-full-river-overbet-vs-tag': {
    why: 'Overbet: their marginal hands fold to any bet, so don’t size for them. The hands that call, flushes, full houses and aces with a spade, call a big bet as readily as a small one, and with no spade yourself they can hold every flush. Bet as big as you can.',
    streets: [
      { street: 'preflop', text: 'You open A♥A♦ from the hijack, 200 big blinds deep, and a good, tight-aggressive player defends the big blind. A good player 3-bets its best hands, so the defend is wide in the middle: suited broadways, pairs and suited aces.', range: 'Wide: suited hands, pairs, broadways, connectors.' },
      { street: 'flop', text: 'You flop top set on A♠Q♠8♣. The board favours your range, so you bet small, 3.33 into 5.8, which keeps their aces, queens, pairs and spade draws in. They call with a wide range of pairs and draws.', range: 'Aces, queens, eights, spade draws like K♠J♠ and J♠T♠, some two pairs.' },
      { street: 'turn', text: 'The 2♠ puts three spades out. You bet 9.33 into 12.5: their aces and queens without a spade are nearly dead but still pay, and their flushes will raise or call. If they raise, you call it off.', range: 'Flushes, aces and queens, sets, spade draws.' },
      { street: 'river', text: 'The 2♣ gives you aces full. Their range is polar now: their marginal hands fold to almost anything, but flushes, full houses and an ace with a spade feel strong enough to call a huge bet. Size for those.', range: 'Call any size: flushes, full houses. Hero call: aces with a spade. Fold: marginal hands.' },
    ],
    takeaway: 'When the hands that call don’t care about the size, bet as big as you can.',
  },
  'straight-flush-multiway-river-shove': {
    why: 'Shove: you have less than the pot left, and with flushes, straights, sets and two pair around, someone will pay. Two loose players with wide ranges both called the turn, so a small bet to keep them in gains nothing over a shove that gets called this often.',
    streets: [
      { street: 'preflop', text: 'A splashy player limps, a loose, aggressive player raises to 4, and you both call, you on the button with 9♥7♥. Loose players mean wide ranges, and a suited connector in position plays well in a multiway pot.', range: 'Both: very wide, lots of suited hands and connectors.' },
      { street: 'flop', text: 'You flop top pair with a backdoor flush draw on 7♠6♥3♠. The raiser bets 8 into 13.5, and you and the limper call. A multiway c-bet from a loose raiser is wide, and the limper’s call is any pair or draw.', range: 'Pairs, the 5-4 straight, straight draws like 8-5 and 9-8, spade draws, the odd set.' },
      { street: 'turn', text: 'The 8♥ gives you an open-ended straight draw (a five or a ten) and a flush draw. They check to you; you bet 26.67 into 37.5 and both call. The raiser checking caps it a little, and both calls are made hands and draws, often strong ones, which suits a big river.', range: 'Straights, sets, two pairs, pairs, heart and straight draws.' },
      { street: 'river', text: 'The 5♥ gives you a straight flush, and both check to you. With straights, flushes and sets all possible, both players are holding hands that look strong to them, and you have less than the pot behind.', range: 'Call a shove: heart flushes, straights, sets, two pair. Small bets only: one pair. Fold: missed hands.' },
    ],
    takeaway: 'In a multiway pot full of strong hands, shove the nuts: someone pays.',
  },
  'trips-ace-kicker-river-overbet': {
    why: 'Overbet: their turn check capped them at missed draws and low pairs, and you beat all of it. A big bet loses a few of the weakest pairs but wins much more each time it’s called, and the missed draws fold to anything.',
    streets: [
      { street: 'preflop', text: 'You 3-bet A♥K♥ from the small blind over the button’s open and they call. A button that flats a 3-bet has pairs, suited broadways and suited aces; its best hands would 4-bet.', range: 'Pairs, suited broadways and suited aces.' },
      { street: 'flop', text: 'You flop top pair, top kicker on K♣Q♥4♣. You bet small, 7 into 23, and they raise to 25. A raise on this board is club draws, straight draws like J-T, low pairs turning their hand into a bluff, and some strong hands; you call to keep their draws and bluffs in.', range: 'Club and straight draws, pairs, kings, some sets.' },
      { street: 'turn', text: 'The 7♥ gives you the nut flush draw too. You check and they check back. A strong hand would bet in position to build the pot after raising the flop, so the check caps them: no sets or two pair left, just draws taking a free card and low pairs happy to show down.', range: 'Draws and low pairs; few strong hands.' },
      { street: 'river', text: 'The K♠ gives you trips with the best kicker. Their range is low pairs and missed draws: a king would have bet the turn. The missed draws fold to anything, while the pairs, which already decided to show down, will call a bet they think could be a bluff.', range: 'Call even a big bet: low pairs. Normal bet only: the weakest pairs. Fold: missed draws.' },
    ],
    takeaway: 'When a check behind caps their range and you beat all of it, bet big: each call pays more.',
  },
};
