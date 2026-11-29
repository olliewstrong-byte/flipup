import type { Lesson } from '../model';

export const L14: Record<string, Lesson> = {
  'nines-call-polarized-river-bet-low-stakes': {
    why: 'Call: a big river lead from this player is polarised, and your nines block half of their value. The only straight that fits their line is T-9 suited, and with two nines in your hand just two combos of it are left. Missed heart draws are far more common, and they all lose to you. You need 26%, and you’re ahead most of the time.',
    streets: [
      { street: 'preflop', text: 'A limper calls, you raise 9♣9♠ to 6 from middle position, and the big blind and the limper call. The big blind defends wide at a good price, with suited hands, connectors and pairs.', range: 'The big blind: wide, suited hands, connectors and pairs.' },
      { street: 'flop', text: 'On 8♥6♥6♣ it checks to you and you bet 12.5 into 18.5; only the big blind calls. A paired, two-heart board with connected cards hits a defending range, and against two players a call here is often a heart draw or a straight draw like T-9 or 7-5, along with sixes, eights and pairs.', range: 'Heart draws, sixes, eights, straight draws like T-9 and 7-5, pairs.' },
      { street: 'turn', text: 'The 7♦ makes straights for 9-5 and T-9 and gives you an open-ended straight draw (a five or a ten). They check, you bet 23.25 into 43.5, and they call: heart draws, sixes, eights, the straights and pairs.', range: 'Heart draws, sixes, eights, 9-5 and T-9, pairs.' },
      { street: 'river', text: 'The 8♦ double-pairs the board and misses the hearts, and they lead 50 into 90. A medium hand like T-T or J-J would bet small or check, so a lead this big is polarised: a straight with T-9 suited, half of which your nines block, or a missed heart draw with no other way to win.', range: 'Value: T-9 suited, half of it blocked by your nines. Bluffs: missed heart draws.' },
    ],
    takeaway: 'When your cards block their few value hands, a polarised bet is mostly bluffs: call.',
  },
  'top-pair-fold-calling-station-river-bet': {
    why: 'Fold: a player who has only called all hand now leads big. Calling stations rarely raise their sets early, but on the river they bet their strong hands, afraid you’ll check behind. Very few hands you beat would lead like this, so you win far less than the 28% you need.',
    streets: [
      { street: 'preflop', text: 'A weak-tight calling station limps under the gun and calls your raise on the button with A♦K♥. A weak-tight player raises its big hands and limps the rest: pairs, suited aces, suited connectors and broadways.', range: 'Pairs, suited aces, suited connectors and broadways.' },
      { street: 'flop', text: 'On J♠3♠2♥ you bet 9 into 11.5 and they call, as calling stations do, with pairs, draws and sets alike: they rarely raise, so a call tells you little about how strong they are.', range: 'Jacks, pairs, spade and wheel draws, sets they won’t raise.' },
      { street: 'turn', text: 'The K♦ gives you top pair, top kicker. You bet 20 into 29.5 and they call again. A calling station’s range barely narrows: kings, jacks, sets, two pairs, spade and wheel draws.', range: 'Kings, jacks, sets, two pairs, spade and wheel draws.' },
      { street: 'river', text: 'The 6♦ makes 5-4 a straight, and for the first time they lead out big, 44 into 69.5. A player who only ever calls doesn’t suddenly bluff: when a calling station bets, it is the strong part of its range, sets, two pairs and the straight.', range: 'Value: J-J, 6-6, 3-3, 2-2, 5-4 suited, K-J, K-6, K-3, K-2. Sometimes K-Q or K-T.' },
    ],
    takeaway: 'When a player who only ever calls suddenly bets big, they have it.',
  },
  'nines-call-river-bluffer': {
    why: 'Call: against this player, a river bet after the turn checks through is often a hand that gave up on the turn. Your nines beat all of those plus every small pair and seven. You need 33%, and you’re ahead far more often.',
    streets: [
      { street: 'preflop', text: 'You open 9♠9♥ on the button and an aggressive player who likes to bluff calls from the big blind: suited hands, connectors, pairs and broadways.', range: 'Suited hands, connectors, pairs and broadways.' },
      { street: 'flop', text: 'On 4♠4♦7♥ you c-bet 6.4 into 8.5 and they call. An aggressive player would often check-raise a four or a strong draw, so their call is pairs, sevens, straight draws and floats.', range: 'Pairs, sevens, fours, straight draws, floats.' },
      { street: 'turn', text: 'The K♥ checks through. Your nines are a bluff catcher now, and checking keeps the pot small and lets their floats and draws keep their bluffing hands for the river.', range: 'Pairs, sevens, kings, floats that gave up.' },
      { street: 'river', text: 'The J♦ and they bet 20 into 21.3. This player bluffs the river more often than it calls the turn with something real, so a near-pot bet holds lots of misses: queen high, ten high and small connectors, along with sevens and small pairs turned into bluffs.', range: 'Ahead: a four, some kings and jacks. Behind: sevens, small pairs, missed queen-high, ten-high and small connectors.' },
    ],
    takeaway: 'Against a known bluffer, a river bet after a checked turn is often a hand that gave up: call with a medium pair.',
  },
  'top-pair-call-small-river-bet-loose-player': {
    why: 'Call: you need only about 25% against this half-pot bet. A loose, weak player bets worse aces like A-J and A-T for value and turns missed heart draws into bluffs, and you beat all of those; only A-Q and sets beat you.',
    streets: [
      { street: 'preflop', text: 'You open A♦K♥ from the cutoff and a loose, weak player calls on the button with a wide range: aces, broadways, suited hands and pairs.', range: 'Wide: aces, broadways, suited hands and pairs.' },
      { street: 'flop', text: 'You flop top pair, top kicker on A♥Q♥7♠. You bet 7 into 9.5 and they call: aces, queens, heart draws, sets and two pairs; a loose player calls with any piece.', range: 'Aces, queens, heart draws, sets and two pairs.' },
      { street: 'turn', text: 'The 8♦ adds a diamond draw. You bet 16 into 23.5 and they call with any ace, queens and draws, including K-J with a gutshot.', range: 'Aces, queens, heart draws, sets, K-J drawing.' },
      { street: 'river', text: 'The 2♦ comes, you check, and they bet 28 into 55.5, half the pot. A loose player bets worse aces for value here and missed draws as bluffs, and at half the pot you get a good price against that mix.', range: 'Ahead: A-Q, Q-Q, 8-8, 7-7, 2-2. Behind: A-J, A-T, A-9 suited, missed heart draws, K-J.' },
    ],
    takeaway: 'Against a loose, weak player, top pair, top kicker calls a half-pot bet easily.',
  },
  'top-pair-fold-passive-river-raise': {
    why: 'Fold: a raise from a player who almost never bluffs is a strong hand: trips, a full house, the 6-5 straight or a backdoor diamond flush, and you beat none of them. You need about 27% and never win, so calling just pays them off.',
    streets: [
      { street: 'preflop', text: 'You open A♦K♥ from the cutoff and a very passive player calls on the button: pairs, suited hands, broadways and connectors.', range: 'Pairs, suited hands, broadways and connectors.' },
      { street: 'flop', text: 'On 4♥4♦7♠ you bet 7 into 9.5 and they call with pairs, sevens, fours, draws and overcards. A passive player rarely raises, so their strong hands are still in there.', range: 'Pairs, sevens, fours, draws.' },
      { street: 'turn', text: 'The 8♦ adds draws, and it checks through. A passive player who checks behind has a pair, a draw, or a strong hand waiting to call: passivity hides strength as well as weakness.', range: 'Pairs, sevens, eights, fours, draws.' },
      { street: 'river', text: 'The K♦ gives you top pair, top kicker, and puts a third diamond out. You bet 17 into 23.5 and they raise to 52. A very passive player almost never raises the river as a bluff: this is fours, full houses, sets of sevens and eights, straights and backdoor flushes.', range: 'A-4, 5-4, 7-7, 8-8, A-A, 6-5, backdoor diamond flushes.' },
    ],
    takeaway: 'A river raise from a player who almost never bluffs is strong: fold one pair.',
  },
  'aces-fold-flush-river-shove': {
    why: 'Fold: an overbet all in from a good player on the flush card is almost always a flush or a set. Top pair doesn’t shove here, and the hands that could bluff, like 9-9 or 8-7, mostly won’t. You need about 34%, and you win far less.',
    streets: [
      { street: 'preflop', text: 'You open A♠A♣ from first position; a strong player in middle position and both blinds call. The strong player’s flat is pairs, suited broadways, suited aces and connectors.', range: 'The strong player: pairs, suited broadways, suited aces, connectors.' },
      { street: 'flop', text: 'On K♥8♥2♦ you bet 7.5 into 13.1 and only the strong player calls. A strong player raises some sets and calls with others, so the call is kings, eights, sets, heart draws and pairs.', range: 'Kings, eights, sets, heart draws, pairs.' },
      { street: 'turn', text: 'The 3♠ is a blank. You bet 13 into 28.1 and they call again, still kings, sets, two pairs, heart draws and pairs.', range: 'Kings, sets, two pairs, heart draws, pairs.' },
      { street: 'river', text: 'The 6♥ completes the flush. You check and they move all in, 56.5 into 54.1. An overbet shove is polarised: heart flushes and sets for value, and only the odd 9-9 or 8-7 as a bluff. A strong player doesn’t shove kings here: they can’t beat the hands that call.', range: 'Value: heart flushes, 8-8, 6-6, 3-3, 2-2. Bluffs: 9-9 and 8-7 suited, sometimes.' },
    ],
    takeaway: 'An overbet shove from a good player on the card that completes the draw is a flush or a set: fold even aces.',
  },
  'trip-aces-weak-kicker-call-lag': {
    why: 'Call: you hold an ace, so they can have only one ace left, which cuts their value a lot. A loose, aggressive player bets the flop and turn with plenty of spade and broadway draws, and those all missed. You need about 30%, and the bluffs outnumber the better hands.',
    streets: [
      { street: 'preflop', text: 'A loose, aggressive player opens the cutoff, the short-stacked small blind calls, and you call from the big blind with A♥7♦. The cutoff’s range is wide: suited hands, broadways, aces and connectors.', range: 'The cutoff: suited hands, broadways, aces and connectors.' },
      { street: 'flop', text: 'You flop top pair on A♠K♠5♣. You check and call 3.4 into 7.3; a loose player bets lots of hands here: aces, kings, spade draws, broadway draws like Q-J, and air.', range: 'Aces, kings, spade draws, broadway draws like Q-J, air.' },
      { street: 'turn', text: 'The A♦ gives you trips with a weak kicker. You check and call 7.65 into 14.2. The loose player keeps betting its whole range, aces, kings, draws and air, so the second bet doesn’t narrow it much.', range: 'Aces, kings, spade and broadway draws, air.' },
      { street: 'river', text: 'The 6♦ and they bet 21.9 into 29.5. Their value is better aces and full houses, and a loose player has plenty of missed spade and broadway draws to bluff with: Q-J, Q-T and J-T can only win by betting.', range: 'Ahead: A-K, A-6, K-K, 6-6, 5-5, A-Q down to A-8. Behind: A-4 to A-2, missed spade draws, Q-J, Q-T, J-T.' },
    ],
    takeaway: 'Holding a card their value hands need makes that value rare: against a loose player, call.',
  },
  'nines-call-down-loose-small-blind': {
    why: 'Call: this player bets any pair, any gutshot and some pure bluffs, and rarely has two pair or better. Your nines beat every smaller pair and every miss and lose only to the occasional king, two pair or straight. You need about 30%, and you’re ahead most of the time.',
    streets: [
      { street: 'preflop', text: 'A loose, aggressive small blind who tries to win every pot calls your cutoff open with 9♦9♥ in your hand. Their range is almost any suited hand, pairs, broadways and connectors.', range: 'Almost any suited hand, pairs, broadways and connectors.' },
      { street: 'flop', text: 'On K♥6♠2♦ they lead small, 5 into 7, and you call. This player leads any king, any pair, gutshots and plenty of misses, so the lead tells you little.', range: 'Kings, any pair, gutshots, air.' },
      { street: 'turn', text: 'The 8♠ and they bet 15 into 17. You call: the same player, the same wide range, now with spade draws added.', range: 'Kings, any pair, spade draws, gutshots, air.' },
      { street: 'river', text: 'The 4♣ and they bet 35 into 47. Two pair and better rarely play like this against a call-call line; most of what they hold is a smaller pair, a missed gutshot or nothing.', range: 'Ahead: some kings. Behind: sixes, eights, twos, 3-3 to 7-7, missed gutshots, pure bluffs.' },
    ],
    takeaway: 'Against a player who bets every pot, call down with medium pairs.',
  },
  'sevens-call-turn-shove-three-bet-pot': {
    why: 'Call: you need to win only about a quarter of the time. Their value is big pairs and top pair, but a world-class player also shoves A-K, A-5, A-2 and suited connectors that picked up draws, and you’re ahead of all of those for now, with your own straight draw to a five.',
    streets: [
      { street: 'preflop', text: 'You open 7♣7♥ from first position with 25 big blinds, and a world-class player 3-bets from the small blind; you call. Their 3-bet is big pairs, big aces, suited aces and suited connectors.', range: 'Big pairs, big aces, suited aces and suited connectors.' },
      { street: 'flop', text: 'On Q♥4♠3♦ they bet small, 4.33 into 16, with their whole range. A small c-bet with range advantage asks you to defend wide; your sevens are ahead of their unpaired aces and suited connectors.', range: 'Overpairs, queens, aces and suited connectors with backdoors.' },
      { street: 'turn', text: 'The 6♦ gives you a gutshot (a five) and they move all in, 13.67 into 24.7. The range is strong, overpairs and queens, but a world-class player shoves A-K and draws like A-5, A-2, 5-4 and diamond draws here too, and the price is good.', range: 'Value: A-A, K-K, Q-Q, A-Q, K-Q. Overcards and draws: A-K, A-5, A-2, 5-4 and suited hands with draws.' },
    ],
    takeaway: 'When you need to win only a quarter of the time and you’re ahead of their draws, call a short shove.',
  },
  'queen-jack-call-four-flush-lead': {
    why: 'Call: marginal flushes would rather check, so this lead is strong or a bluff. The value is strong flushes and straights; the bluffs are hands like J-T and small pairs, and a good player bluffs more when the scary card comes. You beat all the bluffs and need only about 27%.',
    streets: [
      { street: 'preflop', text: 'You open Q♥J♥ from the cutoff; a good young player in the small blind and a tighter big blind call. The small blind’s flat is pairs, suited broadways, suited aces and connectors.', range: 'The small blind: pairs, suited broadways, suited aces, connectors.' },
      { street: 'flop', text: 'K♣T♣4♣ checks round; you have an open-ended straight draw (an ace or a nine) and no club. A monotone board slows everyone down, so the checks keep every range wide: clubs, kings, tens, broadway draws and air.', range: 'Clubs, kings, tens, broadway draws, air.' },
      { street: 'turn', text: 'The Q♠ gives you a pair and keeps your open-ender. You bet 4.5 into 8.5; the small blind calls and the big blind folds. Their call is clubs, kings, queens, tens, A-J and J-9, and pairs.', range: 'Clubs, kings, queens, tens, A-J and J-9, pairs.' },
      { street: 'river', text: 'The 6♣ puts four clubs out and the small blind leads 10 into 17.5. Most players won’t lead a marginal flush into a four-flush board, so the lead is polarised: strong flushes and straights for value, or a pair with no club trying to represent one.', range: 'Value: strong flushes, A-J, J-9. Bluffs: J-T, T-9, small pairs, A-T and A-Q with no club.' },
    ],
    takeaway: 'When marginal hands would check, a lead on a scary card is strong or a bluff: call if you beat the bluffs.',
  },
};
