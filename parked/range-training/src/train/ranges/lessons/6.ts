import type { Lesson } from '../model';

export const L6: Record<string, Lesson> = {
  'fours-full-check-behind': {
    why: 'Check and give up: your full house loses to every hand that called the turn, and none of them fold to a shove. Every king, queen and big pair now has a bigger full house than sixes full. A bluff here should come from hands that block their calls, like A-J or A-5, and sixes block nothing, so a shove just loses another stack and a half.',
    streets: [
      { street: 'preflop', text: 'You open 6♣6♥ from the cutoff, the button calls, a strong small blind 3-bets, and you call. A squeeze over an open and a call is strong, because it has to get through two players: big pairs, A-K, A-Q and some suited bluffs. Calling with a small pair out of the blinds’ reach plays for a set.', range: 'Big pairs, A-K, A-Q, A-J, K-Q, some suited bluffs.' },
      { street: 'flop', text: 'On K♣4♦4♥ they c-bet 14 into 31.5. A dry, king-high paired board favours the squeezer, who has every K-K, A-K and big pair, so they bet much of their range at this size. You call with sixes and fours: ahead of their missed A-Q and air, behind every king and overpair.', range: 'Kings, big pairs, big aces and some air.' },
      { street: 'turn', text: 'The Q♠ comes, they check, and you bet 35 into 59.5. Their check after betting the flop caps them a little; your bet asks their weaker pairs and air to fold. A check-call against that size drops their weak hands: kings, queens and big pairs stay, the hands that beat your sixes.', range: 'Kings (A-K, K-Q, K-J), queens (A-Q, Q-J), big pairs, A-4 slow-playing.' },
      { street: 'river', text: 'The 4♣ puts trip fours on the board, which gives every king, queen and pocket pair above sixes a bigger full house than yours. Your hand now plays as a bluff, and a poor one: their range is full of strong hands that will call, and your sixes block none of them.', range: 'All better than you: kings, queens and big pairs (full houses), A-4 (quads).' },
    ],
    takeaway: 'When your hand beats nothing that calls, it’s a bluff: bluff with hands that block their calls, or give up.',
  },
  'king-high-overbet-bluff': {
    why: 'Overbet: checking wins only when they have nothing, but a big overbet wins almost every time. Their range is capped at a suited A♦x or K-T, and even those can’t call a huge bet. The river ace helps your story: the worst you can look like is a better ace. Play their range, not your cards.',
    streets: [
      { street: 'preflop', text: 'You open K♠7♠ from the cutoff; a weak small blind who calls too much and a passive big blind call. Their strongest hands would 3-bet, so both are capped, and a passive player who calls too much ends up with a range full of medium hands.', range: 'Wide and capped: suited hands, connectors, pairs and broadways; few premiums.' },
      { street: 'flop', text: 'On T♦4♦4♣ both check and you c-bet big, 8 into 9. A paired, dry board favours your opening range, and a big bet makes their medium hands pay or fold. The small blind calls and the big blind folds: tens, small pairs and diamond draws continue.', range: 'Tens, small pairs, diamond draws, some floats.' },
      { street: 'turn', text: 'The 3♣ adds club and wheel draws. You keep betting, 17 into 25, and they call quickly. A quick call is a medium hand or a draw: a strong hand would raise or think about it, so their range is now tens, small pairs and draws, with very few fours or full houses.', range: 'Tens, small pairs, diamond and club draws, wheel draws.' },
      { street: 'river', text: 'The A♥ scares every ten and small pair they hold, and they check. Their range is capped at one pair and missed draws: the ace pairs only the few weak aces a flatter keeps, and their tens and pairs now look weak on an ace-high board against a player who bet every street.', range: 'Normal bet but not an overbet: A♦x and K-T. Small only: tens and small pairs. Fold: missed draws.' },
    ],
    takeaway: 'Against a capped range, a big overbet can fold even their best hands: play their range, not your cards.',
  },
  'middle-set-river-raise': {
    why: 'Raise all in: flushes are possible, but overpairs, top pairs and smaller sets all bet this river for value and call a raise, and together they outnumber the flushes and wheels by plenty. You need only 29% to call, but raising wins more because so many worse hands are betting.',
    streets: [
      { street: 'preflop', text: 'Under the gun opens in a tournament and you cold-call with 9♠9♣ and 60 big blinds. An early open is tight: big pairs, strong aces and suited broadways.', range: 'Big pairs, strong aces, suited broadways, some suited aces like A-4.' },
      { street: 'flop', text: 'On J♥5♠2♦ they c-bet small, 2.4 into 6.1. A dry, jack-high board favours the early opener’s overpairs and jacks, and a solver-like player bets small here with nearly everything, so the bet doesn’t narrow them. Your nines are a bluff catcher against their many missed broadways.', range: 'Nearly everything: overpairs, jacks, A-K and A-Q, some suited aces.' },
      { street: 'turn', text: 'The 9♥ gives you a set and puts two hearts out. They bet small again, 4.36 into 10.9. Small second barrels keep their range wide: overpairs, jacks, and big cards with a heart draw. You just call so their overpairs and top pairs keep betting.', range: 'Overpairs, jacks, sets, heart draws, A-4 with a wheel draw.' },
      { street: 'river', text: 'The 3♥ completes the hearts and gives A-4 and 6-4 a straight. They bet 13.15 into 19.6, two-thirds. From a player who bets thin, that is a merged range: flushes and straights, but also overpairs, top pairs and smaller sets that still think they’re good.', range: 'Ahead: flushes, A-4, top set. Behind: smaller sets, overpairs, top pairs, missed big cards.' },
    ],
    takeaway: 'When their value range is wide, a set can raise even on a scary card: count the calling hands you beat.',
  },
  'nines-full-small-river-bet': {
    why: 'Bet small: a big bet only gets called by kings, which beat you. The hands you beat, ace high, Q-J, Q-T and pairs above nine, only call something small, so a quarter to a third of the pot gets value from them. Sevens full calls any size too.',
    streets: [
      { street: 'preflop', text: 'You open T♠9♠ from second position with about 30 big blinds, and the big blind defends wide against the min-raise. Getting a great price, the big blind’s range is full of suited, connected and weak hands, and it rarely holds a king it wouldn’t 3-bet.', range: 'Wide: suited hands, broadways, pairs and connectors.' },
      { street: 'flop', text: 'On K♣K♠9♦ your range has more strong kings than the big blind’s, so you bet small, 1.71 into 4.5, with much of your range. A small bet on a dry paired board makes their pairs and backdoor draws pay and still folds the air. They call with nines, small pairs and the odd king.', range: 'Kings, nines, pocket pairs, ace high, Q-J and Q-T drawing.' },
      { street: 'turn', text: 'The 7♦ adds a diamond draw. You check behind with kings and nines: few worse hands call a second bet on this board, the better hands stay anyway, and a free card is fine. Checking also keeps your range balanced, so your checks aren’t only weak hands.', range: 'Kings, nines, sevens, pairs, ace high and draws.' },
      { street: 'river', text: 'The 9♣ gives you nines full, and they check. Their range splits three ways: a king beats you and never folds, underpairs fold to any bet, and in between sit the sevens, nines and weak pairs that pay a small bet but not a big one.', range: 'Beat you: kings. Split: nines. Calls any size: sevens full. Small only: ace high, Q-J, Q-T, pairs above nine. Fold: pairs below nine.' },
    ],
    takeaway: 'When only better hands call a big bet, bet small enough for the weak hands you beat to call.',
  },
  'aces-crying-call-vs-min-raise': {
    why: 'Call: the min-raise prices you at about one in five, and a loose-aggressive player bluffs more often than that, with paired tens and nines and pocket pairs that block the full houses. Full houses and trips beat you, but you don’t need many bluffs at this price. Fold only if they see you as a player who never folds.',
    streets: [
      { street: 'preflop', text: 'You open A♥A♦ under the gun to 2 and a loose-aggressive big blind defends very wide against a min-raise.', range: 'Wide: suited hands, pairs, connectors and broadways.' },
      { street: 'flop', text: 'On 9♣7♠3♦ you c-bet small, 2.67 into 4.5, and they call: a loose big blind calls a small bet with any piece of this board, every pair, gutshot and backdoor draw.', range: 'Pairs, nines and sevens, straight draws like T-8 and 8-6, sets.' },
      { street: 'turn', text: 'The 7♦ pairs the board and they lead small, 2.67 into 9.8. A small lead from a loose player is a block bet or a probe: trips sometimes, but mostly draws and pairs taking a cheap shot. Aces are well ahead of the draws, so you just call and keep their bluffs in.', range: 'Trips with a seven, full houses, draws and pairs.' },
      { street: 'river', text: 'The T♥ makes straights for J-8 and 8-6, and they check. A ten or a nine would check here, so you bet big, 15 into 15.2, for value, and they min-raise to 30. A river min-raise is full houses and trips, or a loose player’s bluff with a missed draw that can’t win any other way.', range: 'Value: full houses and trips. Bluffs: paired tens and nines, pocket pairs turned into bluffs.' },
    ],
    takeaway: 'A min-raise offers a huge price: call with a strong one-pair hand unless they never bluff.',
  },
  'two-pair-river-call-not-raise': {
    why: 'Call: you beat the kings and queens that make up most of this bet, so folding is out. But a king or a queen won’t call a raise, and the better two pairs would. Calling wins against the hands you beat and loses least when you’re behind. You need 29%, and you’re well above it.',
    streets: [
      { street: 'preflop', text: 'You open K♥2♥ on the button in a high roller, and both blinds call. Blinds defending against a button open play wide, and their best hands would 3-bet.', range: 'Wide: suited hands, broadways and pairs.' },
      { street: 'flop', text: 'On Q♠9♥2♦ both blinds check and you c-bet bottom pair, 4 into 9. The board favours your opening range, so a smallish bet works with many hands; the small blind calls with queens, nines, draws and pairs, and the big blind folds.', range: 'Queens, nines, straight draws like J-T and K-J, pairs.' },
      { street: 'turn', text: 'The A♠ adds broadway draws and they check. You check behind: bottom pair doesn’t want to be raised off its equity, and checking keeps the pot small. It also makes your range look weak, which invites the small blind to bet worse hands on the river.', range: 'Queens, nines, aces, broadway draws.' },
      { street: 'river', text: 'The K♦ gives you kings and twos and makes broadway for J-T. They lead 12 into 17. After your turn check, a lead is mostly a king, a queen or an ace that thinks it’s good against your check, with some better two pairs and the straights; their bluffs are few on a card this good for them.', range: 'Behind: K-J, K-T, Q-J, Q-T. Ahead: A-K, A-Q, K-Q, J-T, 9-9, Q-Q. Some pairs bluffing.' },
    ],
    takeaway: 'When a raise would only be called by better hands, call and let the worse hands keep betting.',
  },
  'ten-high-overbet-jam': {
    why: 'Shove: their range is capped and marginal, and you could easily have a flush or a straight. A shove puts their stack on the line with pairs and weak kings, and most of those fold; a small bet just gets called. Ten high never wins at showdown, so this is your only way to the pot.',
    streets: [
      { street: 'preflop', text: 'The lojack opens, the cutoff calls, and you defend T♠8♣ from the big blind with about 30 big blinds. At this depth the openers’ best hands 3-bet or shove, so the cutoff’s flat is capped: pairs, suited broadways and suited aces.', range: 'The cutoff: pairs, suited broadways, suited aces and connectors.' },
      { street: 'flop', text: 'K♦7♣5♦ checks round three ways. When nobody bets, most of the strong hands that would have bet are gone from every range: no one is likely to hold a strong king, a set or a big draw, and the cutoff’s check behind caps it further.', range: 'Weak kings, middle pairs, draws and air; few sets or strong kings.' },
      { street: 'turn', text: 'The 6♦ hits your range hard: big blind defends are full of 8-4, 4-3 and suited connectors that make straights, flushes and two pairs here. You lead small, 3.33 into 7.5, with an open-ended straight draw (a four or a nine); the lojack folds and the cutoff calls.', range: 'Pairs below the king, kings that checked, 8-7, 9-8 (a straight), the odd set.' },
      { street: 'river', text: 'The J♠ misses you. The cutoff checked the flop and only called the turn, so it is capped at pairs, weak kings and missed draws: a flush or straight would have raised the turn. Its hands are medium strength that fold to big pressure.', range: 'Normal bet but not a shove: pairs below the king, kings, 8-7. Call anything: J-J and 9-8.' },
    ],
    takeaway: 'Against a capped range, a shove folds the marginal hands that would call a small bet.',
  },
  'set-of-sevens-river-jam': {
    why: 'Shove: the missed spade draws fold to any size, so size for the hands that call. A calling station calls a big bet with tens, kings and even underpairs, and you beat them all. All in is only a little more than the pot and gets the most from those hands; only a bigger set beats you.',
    streets: [
      { street: 'preflop', text: 'Under the gun opens; you call with 7♥7♣ and three more call, including a big blind who is a calling station. Multiway pots like this are where a small pair wants to be: when you flop a set, someone usually pays you.', range: 'The big blind: very wide, any pair, lots of suited hands.' },
      { street: 'flop', text: 'You flop a set on T♠7♠2♦. It checks to you, you bet 8 into 13.5, and only the calling station calls. Calling stations call bets with any pair and any draw, so their range is tens, sevens, small pairs and spade draws.', range: 'Tens, pairs, spade draws, the odd set.' },
      { street: 'turn', text: 'The K♣ adds kings. You bet big, 19 into 29.5: a calling station hates to fold, so tens and kings pay and the spade draws pay too. Against a player who never folds, the bet size is what wins money, not deception.', range: 'Tens, kings, underpairs, spade draws, sets.' },
      { street: 'river', text: 'The 3♣ misses the spades and they check. Their range splits: the busted draws fold to anything, while every pair they hold calls whatever you bet, because calling stations judge their own hand, not your size.', range: 'Call any size: tens, kings, underpairs. Fold: missed spade draws. Sometimes raise: bigger sets.' },
    ],
    takeaway: 'Against a calling station, size for the hands that call, and that usually means bigger.',
  },
  'top-set-turn-check-raise-all-in': {
    why: 'Check-raise all in: their range is overpairs, A-Q and K-Q, and you beat everything but Q-Q. A tight, passive player won’t bet three streets for you, so the money has to go in while they’re still putting chips in. Their overpairs and top pairs call the last 15 big blinds; calling and hoping for a river bet risks a check behind.',
    streets: [
      { street: 'preflop', text: 'Three players limp, a tight, passive player raises to 5 over them, and six of you call, you with T♠T♣ in the big blind. A tight raise over limpers is narrow, big pairs and strong aces, and a passive player rarely raises without one.', range: 'Big pairs J-J to A-A, and A-K, A-Q and K-Q.' },
      { street: 'flop', text: 'You flop top set on a dry T♥6♠4♣. It checks to the raiser, who bets 15 into 31.5, and only you call. A low, dry board misses a tight raiser’s range except for its overpairs, which bet here for value; you call to let them keep betting.', range: 'Overpairs, and A-K and A-Q betting.' },
      { street: 'turn', text: 'The Q♦ makes top pair for A-Q and K-Q and a set for Q-Q. They bet 30 into 61.5 again. The second bet keeps their overpairs and queens in, and a passive player often checks the river with one pair, so this street is your best chance to get their stack in.', range: 'J-J, K-K, A-A, A-Q, K-Q and Q-Q.' },
    ],
    takeaway: 'Against a passive player who won’t keep betting, get your value in while they’re still putting chips in.',
  },
  'kings-vs-aggressive-turn-shove': {
    why: 'Call: an aggressive player shoves many pairs below yours, plus draws like 5-5, A-5 and A-3. Kings are far ahead of that range. You need about 35% and have much more; folding an overpair here would let them shove you off every hand.',
    streets: [
      { street: 'preflop', text: 'An aggressive middle-position player opens; you 3-bet K♥K♠ on the button and they call. Their best hands would 4-bet, so their calling range is pairs, suited aces and suited broadways and connectors.', range: 'Pairs, suited aces and big cards, few A-A or K-K.' },
      { street: 'flop', text: 'On 2♣4♠6♥ you c-bet small, 6.5 into 21.5, and they check-raise to 20. This low board hits a calling range of pairs and connectors, but an aggressive player check-raises it with pairs below yours, wheel draws and overcards too, not only sets and two pair.', range: 'Pairs 8-8 to Q-Q, sets, and 5-5, A-5, A-3 and 7-5.' },
      { street: 'turn', text: 'The 7♠ puts a spade draw out and makes straights for 5-3 and 8-5. They shove 70 into 61.5. An aggressive player shoves pairs below kings, draws that want you to fold, and the straights and sets, so the shove covers both value and pressure.', range: 'Value: 8-8 to Q-Q. Semi-bluffs: 5-5, A-5 and A-3.' },
    ],
    takeaway: 'Against an aggressive player, an overpair calls a shove when their range is full of smaller pairs and draws.',
  },
};
