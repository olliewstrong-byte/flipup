import type { Lesson } from '../model';

export const L17: Record<string, Lesson> = {
  'weak-ace-call-lag-river-ace-barrel': {
    why: 'Call: the A♠ scares exactly the hands you look like, a ten or a draw, so a loose, aggressive player fires it to make you fold. Better aces, two pair, 9-8 and sets beat you, but every missed straight and club draw, plus pairs and air turned into bluffs, bets here too. You need about 28%, and you’re ahead far more often.',
    streets: [
      { street: 'preflop', text: 'A loose, aggressive regular opens the button and you defend A♦8♦ from the big blind. A range of about half of all hands misses most flops, so a lot of its later bets are bluffs: any ace, most kings, broadways, connectors and all pairs.', range: 'Very wide: any ace, most kings, broadways, connectors, all pairs.' },
      { street: 'flop', text: 'On a very connected T♣7♠6♥ you check and call a small c-bet with ace high and a gutshot (a nine). This board favours your defending range, but a loose button bets small here with almost everything anyway, so its bet is wide.', range: 'Tens, sevens, sixes, 9-8, sets, straight draws, plenty of air.' },
      { street: 'turn', text: 'The 2♣ adds a club draw. They bet 6 into 12.5 and you call. From their side you look like a ten or a draw, so they keep going with draws and pairs as well as two pairs and sets, while some air gives up.', range: 'Tens and better pairs, two pair, sets, 9-8, straight draws like J-9 and 8-5, club draws, some air.' },
      { street: 'river', text: 'The A♠ pairs your ace, and they bet 16 into 24.5. The ace scares every ten and missed draw you could hold, so it is the perfect card for a loose player to try to buy the pot: its missed draws and air bet here, along with its aces and better hands.', range: 'Ahead: A-K, A-Q, A-J, A-T, A-9, A-7, A-6, 9-8, T-T, 7-7, 6-6. Behind: missed draws, pairs and air bluffing.' },
    ],
    takeaway: 'Against a loose, aggressive player, a river scare card is a bluffing card: call down wider with a hand that beats the bluffs.',
  },
  'top-two-pair-fold-fish-river-lead-flush': {
    why: 'Fold: a loose, passive player calls with everything and bets only when strong. This one called twice, then led 80% of the pot on the one card that completes both the flush and K-T’s straight. Even fish can see three diamonds. You need about 31%, and top two pair is almost never good.',
    streets: [
      { street: 'preflop', text: 'You open A♠Q♠ on the button and a loose, passive player calls from the big blind with almost any two suited cards, connectors, any ace and pairs.', range: 'Very wide: suited hands, connectors, any ace, pairs.' },
      { street: 'flop', text: 'You flop top two pair on A♦3♦Q♥. You bet 5 into 6.5 and they call, which from a calling station only means they found something: aces, queens, threes, diamond draws, broadway draws, small pairs or a set.', range: 'Aces, queens, threes, diamond draws, K-J, K-T, J-T, small pairs, sets.' },
      { street: 'turn', text: 'The 8♣ is a blank. You bet the pot and they call again; a passive player rarely raises even a set, so their range keeps aces, queens, diamond draws, K-T and K-J, sets and weaker two pairs.', range: 'Aces, queens, diamond draws, K-T, K-J, 8-8, 3-3 and other sets, weaker two pairs.' },
      { street: 'river', text: 'The J♦ completes the flush and K-T, and the passive player suddenly leads 40 into 49.5. A calling station who has called twice doesn’t start betting with a pair: when a passive player leads the card that completes its draws, it got there.', range: 'Value: diamond flushes, K-T, 3-3, 8-8, J-J. Rarely: a worse two pair.' },
    ],
    takeaway: 'When a passive caller suddenly leads the card that completes the draws, believe them: even fish can see three of a suit.',
  },
  'set-value-bet-river-calling-station-backdoor-flush': {
    why: 'Bet ¾ pot: a calling station calls with any queen, any nine, tens and even ace high, and a station with a flush would often lead it, so their check doesn’t point to one. Your set beats every one-pair hand they called with. A small bet also works and keeps the missed gutshots calling, but the queens and nines pay more.',
    streets: [
      { street: 'preflop', text: 'You open 7♥7♣ from the cutoff and a typical calling station defends the big blind very wide: suited hands, broadways, any ace, connectors and pairs.', range: 'Very wide: suited hands, broadways, any ace, connectors, pairs.' },
      { street: 'flop', text: 'You flop a set on Q♦9♥7♠. You bet 5 into 6.5 and they call, as a station does, with any pair or straight draw: queens, nines, pairs and draws like K-T, J-T, J-8, T-8 and 8-6.', range: 'Queens, nines, pairs, draws like K-T, J-T, J-8, T-8 and 8-6.' },
      { street: 'turn', text: 'The 3♠ adds a backdoor spade draw. You bet 12 into 16.5 and they call, still on one pair or a draw: a calling station judges its own hand, so a pair keeps calling whatever you bet.', range: 'Queens, nines, tens, straight draws, K♠J♠ and J♠T♠.' },
      { street: 'river', text: 'The 2♠ completes the backdoor flush and they check. Very few of their hands held two spades, so most of their range is a pair that wants to see your cards, and a pair calls a normal bet but not a huge one.', range: 'Normal bet: queens, nines, tens. Small only: missed K-T, J-T, J-8, T-8, 8-6. Beat you: spade flushes, bigger sets.' },
    ],
    takeaway: 'Against a calling station, value-bet your strong hands on the river even when a backdoor draw lands: their pairs still call.',
  },
  'jack-high-probe-river-after-turn-check-back': {
    why: 'Bet ¾ pot: their turn check means they gave up most of the time, and nobody is happy with their hand. A flush is very unlikely for them, their tens and middle pairs don’t want to call a big bet, and jack high can’t win at showdown. A small bet works too, but the bigger one folds more of their pairs.',
    streets: [
      { street: 'preflop', text: 'A tight, aggressive button opens and you defend J♥9♥. They c-bet often and give up when it isn’t working, so their range after a checked turn will be weak.', range: 'Wide: pairs, any ace, broadways, suited kings and queens, suited connectors.' },
      { street: 'flop', text: 'On Q♣T♠5♦ you check and call a c-bet of 3.5 into 6.5 with an open-ended straight draw (an eight or a king). A tight button c-bets most of its range here: queens, tens, kings and aces with draws, middle pairs, ace high and king high.', range: 'Queens, tens, kings and aces with draws, middle pairs, ace high and king high.' },
      { street: 'turn', text: 'The 2♦ checks through. A tight player bets a strong queen again to get value and protect it, so the check takes out most strong hands: they gave up with ace high and king high, or want a cheap showdown with a ten or a weak queen.', range: 'Ace high and king high, a ten or middle pair, a weak queen, a few draws.' },
      { street: 'river', text: 'The 7♦ misses you and puts three diamonds out. They rarely check back a strong diamond draw on the turn, so a flush is unlikely. Their range is capped at weak queens and tens, with lots of ace high and king high that can’t call a bet.', range: 'Fold: ace high, king high, missed draws. Small only: a ten or middle pair. Call: a weak queen.' },
    ],
    takeaway: 'When they check back the turn, they usually gave up: a river bet takes the pot from the hands that can’t call.',
  },
  'ace-high-third-barrel-capped-big-blind': {
    why: 'Bet ¾ pot: their range is capped, with no Q-Q or better, no A-K, probably no A-Q, and no set, which would have raised by now. Their draws all missed, and the K♣ puts an overcard on their jacks; a tight player rarely calls a big third bet with second or third pair. Ace high can’t win at showdown, so bet.',
    streets: [
      { street: 'preflop', text: 'You open A♦3♦ from the small blind and a tight, aggressive big blind calls. Q-Q or better and A-K would 3-bet, so their best hands are gone already: pairs J-J and below, broadways, suited connectors and some suited aces.', range: 'Pairs J-J and below, broadways below A-K, suited connectors and gappers, some suited aces.' },
      { street: 'flop', text: 'On J♣4♦2♦ you c-bet 4 into 6 and they call. You have ace high, the nut flush draw and a wheel gutshot. Their call is jacks, small pairs, diamond draws and broadway hands with backdoors like Q-T and T-9.', range: 'Jacks, small pairs, diamond draws, Q-T, T-9, Q-9, T-7 with backdoors.' },
      { street: 'turn', text: 'The 8♠ comes. You bet 7 into 14 and they call. A set or two pair would usually raise on a board this wet, so what calls twice is a jack, a smaller pair or a draw.', range: 'A jack, eights and small pairs, Q-T, T-9, Q-9, T-7, diamond draws.' },
      { street: 'river', text: 'The K♣ misses every draw and puts an overcard on their jacks. Kings are a small part of what called twice, mostly K-J, while their jacks now fear a king and their eights, fours, deuces and missed draws can’t call another bet.', range: 'Small only: a jack. Fold: eights, fours, deuces, missed draws. Call: a king.' },
    ],
    takeaway: 'When their range is capped and their draws miss, a third barrel on an overcard folds out their pairs.',
  },
  'second-pair-call-maniac-river-ace': {
    why: 'Call: a maniac bets and calls with anything, so their lines don’t mean what a normal player’s would. They’re representing an ace, but aces are a small part of a range this loose, and most of what bets is pairs below yours, missed draws and air. A third-pot bet prices you at about 20%, and you’re ahead far more often.',
    streets: [
      { street: 'preflop', text: 'You open K♣J♣ on the button and a maniac calls from the small blind with almost any two cards. Against a range that wide, any decent hand is ahead, and the maniac will keep betting with the hands it misses with.', range: 'Almost any two cards.' },
      { street: 'flop', text: 'You flop top pair on J♠8♥2♠. They lead the pot, 7 into 7, and you call. A maniac leads anything here, so calling keeps their bluffs in rather than folding them out with a raise.', range: 'Almost anything: jacks, eights, spade and straight draws, pairs, air.' },
      { street: 'turn', text: 'The 4♥ comes. They bet 1 into 21, you raise to 14 for value, and they call. A tiny bet is a maniac’s way of staying in control; a maniac calls raises light too, so their range is still very wide.', range: 'Pairs, draws, two pairs, sets and air: still very wide.' },
      { street: 'river', text: 'The A♣ puts an ace over your jacks and they bet 16 into 49. A maniac bets whenever they can, so pairs, missed draws and air bet here as well as aces, and a third of the pot is a cheap price against that range.', range: 'Ahead: an ace, two pair, sets, better jacks. Behind: smaller pairs, missed draws, air.' },
    ],
    takeaway: 'Against a maniac, read the range, not the story: a small bet on a scare card is still mostly hands you beat.',
  },
  'full-house-overbet-river-passive-caller': {
    why: 'Bet bigger than the pot: you have jacks full and only T-T beats you. A loose, passive player doesn’t fold trips, flushes or weaker full houses, and the river turned their calling range into exactly those, so the biggest bet wins the most. The missed straight draws fold to any bet anyway.',
    streets: [
      { street: 'preflop', text: 'You open J♥J♣ from the cutoff, 150 big blinds deep, and a loose, passive player calls from the big blind with a wide range: pairs, suited hands, broadways, connectors and any ace.', range: 'Wide: pairs, suited hands, broadways, connectors, any ace.' },
      { street: 'flop', text: 'You flop top set on J♠T♦2♠ and bet the pot. On a wet board a pot-size bet makes draws pay the most, and their call says they hold a draw or a ten: K-Q, Q-9, 9-8, spade draws, tens and medium pairs.', range: 'Tens, straight draws like K-Q, Q-9 and 9-8, spade draws, medium pairs, a few sets.' },
      { street: 'turn', text: 'The 5♦ is a blank. You bet the pot again and they call: tens, draws, and now T-5 and 5-5. A passive player keeps calling with what it has, so its range is still tens, draws and stubborn pairs.', range: 'Tens, T-5, 5-5, spade and straight draws, stubborn medium pairs.' },
      { street: 'river', text: 'The T♠ gives you jacks full and completes the spades, and they check. Every ten made trips, every spade draw a flush, and T-5 and 5-5 full houses: their range is suddenly full of hands that call any size.', range: 'Call any size: trip tens, T-5, 5-5, 2-2, spade flushes. Fold: missed K-Q, Q-9, 9-8. Small only: medium pairs.' },
    ],
    takeaway: 'When the river turns their calling range into strong hands that can’t fold, overbet your full house.',
  },
  'ace-king-fold-turn-check-raise-draw-board': {
    why: 'Fold: a turn check-raise on the scariest card says they aren’t afraid of the board; a decent regular never does this with A-J or A-T. What raises here is straights, flushes, sets and two pair, plus a few big draws, and top pair with no diamond can’t get there. You need about 21%, and you win far less.',
    streets: [
      { street: 'preflop', text: 'You open A♥K♥ under the gun and the big blind calls. Big pairs and A-K would 3-bet, so their range is medium and small pairs, suited connectors like 8-7 and 6-5, suited aces and broadways.', range: 'Medium and small pairs, suited connectors like 8-7 and 6-5, suited aces, broadways like K-Q and J-T.' },
      { street: 'flop', text: 'On A♦9♣7♦ you c-bet top pair, top kicker, 5 into 6.5, and they call. This board hits a big blind’s connectors and suited aces, so the call is aces, nines, sevens, two pairs, sets and diamond and straight draws.', range: 'Aces like A-J and A-T, nines, sevens, two pair, sets, diamond and straight draws.' },
      { street: 'turn', text: 'The 8♦ completes J-T, 6-5 and the flush. You bet 8 into 16.5 and they check-raise to 20. A-J and A-T would just call or fold; a raise on the worst card for you is a hand that loves it: straights, flushes, sets and two pairs, with only a few draws as bluffs.', range: 'Value: J-T, 6-5, flushes, 9-9, 8-8, 7-7, A-9, A-8, A-7, 9-8, 8-7. Bluffs: a few K♦ and Q♦ gutshots.' },
    ],
    takeaway: 'When a decent player check-raises the card that completes everything, top pair is a fold.',
  },
  'ace-high-check-turn-loose-passive-button': {
    why: 'Check: a loose, passive player who didn’t fold the flop won’t fold the turn either. Their range is jacks, sevens, other pairs and a huge number of draws, and almost all of it calls another bet. A bluff only works when it gets folds; ace high has some showdown value, so check and keep the pot small.',
    streets: [
      { street: 'preflop', text: 'You open A♥Q♥ from the cutoff and a loose, passive player calls on the button. They call a lot and rarely 3-bet, so their range is wide: pairs, suited hands, broadways, connectors and weak aces.', range: 'Wide: pairs, suited hands, broadways, connectors, weak aces.' },
      { street: 'flop', text: 'On J♦7♠2♦ you c-bet small, 3 into 7.5, and they call. A passive player’s flop call is weak, wide and full of draws: jacks, sevens, pairs, diamond draws, straight draws and overcards.', range: 'Jacks, sevens, pairs, diamond draws, straight draws like T-9, 9-8 and 8-6, overcards.' },
      { street: 'turn', text: 'The 8♠ adds a spade draw and more straight draws, and you act first. This card gave many of their draws more outs, so even fewer of their hands will fold: jacks, sevens, pairs and draws all call, and only the overcards that called once fold.', range: 'Call: jacks, sevens, pairs, diamond, spade and straight draws. Fold: overcards that called once.' },
    ],
    takeaway: 'Don’t bluff a player who doesn’t fold: against a loose, passive caller on a wet board, check ace high.',
  },
  'weak-ace-call-river-shove-three-bet-pot': {
    why: 'Call: a third barrel is often strong, but it also comes from busted spade draws and missed K-J, K-T and 5-4. The paired board takes your kicker away, so every weaker ace splits, while A-K, A-Q, A-6, Q-Q and 6-6 beat you. You need about 27%, and you win or split often enough.',
    streets: [
      { street: 'preflop', text: 'An online regular opens the button and you 3-bet A♥4♥ from the small blind; they call, keeping A-A, K-K and A-K mostly for a 4-bet. Their call is pairs, suited broadways, suited aces, A-Q, A-J and suited connectors.', range: 'Pairs, suited broadways like K-Q, K-J and K-T, suited aces, A-Q and A-J, suited connectors like 5-4.' },
      { street: 'flop', text: 'You flop top pair on A♠6♦3♠ and check-call a small bet, 7 into 21. Your weak kicker calls rather than builds a pot: their range has many aces with better kickers, and a small bet from them is a range bet.', range: 'Aces, sixes, pairs, spade draws, wheel draws like 5-4, broadways betting.' },
      { street: 'turn', text: 'The Q♥ comes. You check and call 25 into 35. A bigger second bet narrows them to better aces, queens, sets and draws: spade draws, K-J, K-T and 5-4 keep going.', range: 'A-K, A-Q and other aces, Q-Q, 6-6, spade draws, K-J, K-T, 5-4.' },
      { street: 'river', text: 'The 3♦ pairs the board, so every ace now plays with the queen kicker, and they shove 50 into 85. Their better aces split with you or beat you, but their busted spade and straight draws can only win by betting.', range: 'Ahead: A-K, A-Q, A-6, Q-Q, 6-6. Split: weaker aces. Behind: busted spade draws, K-J, K-T, 5-4.' },
    ],
    takeaway: 'When their river shove includes every missed draw, top pair calls even when the board takes its kicker away.',
  },
};
