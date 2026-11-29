import type { Lesson } from '../model';

export const L3: Record<string, Lesson> = {
  'top-two-four-straight': {
    why: 'Check: a bet only gets called by hands that beat you. Any jack has broadway, A-K and sets are ahead, and the weaker two pairs you’d want paid by will fold. Nothing better folds either, so a bet has no bluff value. Check to a cheap showdown, and if a live player then shoves, believe them.',
    streets: [
      { street: 'preflop', text: 'You open A♠Q♦ under the gun and the hijack calls, 100 big blinds deep. Cold-calling an early raise with six players behind, a live player 3-bets only the very best, so its calls are broadways, suited aces, pairs and jacks: hands that connect with high, straightening boards.', range: 'Pocket pairs, suited aces, broadways like K-J, Q-J and J-T, suited connectors.' },
      { street: 'flop', text: 'You flop top two pair on A♣Q♠T♦. The board hits both ranges, but the caller’s broadways love it: every jack has a straight draw and K-J already has a straight. You bet 6 into 9.5 for value and protection; small pairs and low connectors fold, and the call is an ace, a ten, a straight or a straight draw.', range: 'Aces, queens, two pairs like A-T and Q-T, sets, the K-J straight, K-T with a gutshot, and jacks drawing.' },
      { street: 'turn', text: 'The 8♣ puts two clubs out and makes Q-J-T-9-8 for J-9. You bet 14 into 21.5, two-thirds, and they call again. On a board this wet a second call means a hand happy to keep going: straights and sets slow-playing, two pairs, and strong draws like K-J, J-9 and the club draws.', range: 'K-J and J-9, jacks drawing, sets, A-K, two pairs, club draws.' },
      { street: 'river', text: 'The K♠ puts four to a straight out: any jack makes broadway, and A-K now beats your two pair. You act first. Think about who calls a bet: every jack, A-K and the sets call or raise, while the weaker two pairs you’d love paid by fold to a four-straight. Their missed draws fold too, and they have no reason to bluff into you if you check.', range: 'Ahead of you: any jack, A-K and sets. Behind you: A-T, Q-T, K-T, A-8, A-9 and Q-9, which fold to a bet.' },
    ],
    takeaway: 'Bet only when worse hands will call: on a four-straight board, take two pair to a cheap showdown.',
  },
  'second-nuts-capped-range': {
    why: 'Bet about ¾ pot: their range is capped at two pair, so size for the hands that can pay. A player who led twice and then checks the river rarely holds a straight; that hand would keep betting or check-raise. Two pair and the best top pairs call a solid bet but fold to an overbet. A third of the pot also works, a little less well.',
    streets: [
      { street: 'preflop', text: 'You open A♦Q♠ from the lojack and the big blind defends. In a tournament with an ante, the big blind gets a great price and defends very wide, full of suited and connected hands that hit middle boards. Its strongest hands would 3-bet.', range: 'Very wide: suited aces and kings, broadways, pairs, lots of connectors.' },
      { street: 'flop', text: 'On J♥T♣8♣ the big blind leads 4 into 5.7, about two-thirds. A lead on a board this connected is the defender claiming the nut advantage: its range has more two pairs, straights and combo draws than yours. Leads here are made hands and draws, rarely air. You call with two overcards and a double gutshot (a nine or a king).', range: 'Jacks, tens and eights, two pairs like J-T, T-8 and J-8, straight draws, club draws.' },
      { street: 'turn', text: 'The 4♦ is a blank and they lead ⅔ pot again. Two strong leads keep their range made hands and draws. Your ace high with a double gutshot beats their draws, and a raise would only fold out the hands you beat, so calling keeps the pot under control and their bluffs in.', range: 'Two pairs, top pairs like A-J and K-J, tens and eights, club and straight draws.' },
      { street: 'river', text: 'The 9♦ gives you the second-best straight; only K-Q beats it. Now they check. Lead, lead, check is a capped line: a straight would bet again or check-raise, and the missed draws give up, so the check is mostly one or two pair that wants to show down.', range: 'Two pairs (J-T, J-9, T-9, J-8, T-8), top pairs like A-J and K-J, tens and eights, missed club draws, rarely a straight.' },
    ],
    takeaway: 'Against a capped range, choose a value bet their best one-pair and two-pair hands can still call.',
  },
  'top-pair-river-shove': {
    why: 'Shove: worse tens, eights and pairs with a diamond will call, and your stack is about the size of the pot. Checking often wins the pot but wins less, because those hands won’t bet. With so little behind, a smaller bet just leaves chips on the table. A-T and the odd slow-played flush or set beat you, but the worse hands that call are far more common.',
    streets: [
      { street: 'preflop', text: 'You open K♣T♣ from the lojack with about 28 big blinds; the cutoff and the big blind call. At this stack depth players shove or 3-bet their best hands rather than flat, so the callers are capped: middle pairs, suited broadways and suited connectors.', range: 'Pairs, suited broadways, suited aces and connectors.' },
      { street: 'flop', text: 'T♥8♦5♦ checks round three ways. You check top pair to keep a multiway pot small on a wet board, where a bet can get raised by draws and two pair. Nobody showed strength, so the ranges stay wide and medium, and no one is committed yet.', range: 'Wide: tens, eights and fives, diamond and straight draws, overcards, a few slow sets.' },
      { street: 'turn', text: 'The 3♦ completes the diamonds. You bet 4.3 into 7.7; the cutoff calls and the big blind folds. Short-stacked tournament players raise a flush or a set on a board this wet, both to get the chips in and to stop draws, so a plain call is mostly one pair, often with a diamond, or a straight draw like 7-6.', range: 'One pair: A-T, Q-T, J-T, T-9, eights, smaller pairs, many with a diamond; rarely a flush or set.' },
      { street: 'river', text: 'The 4♥ completes 7-6, which might have called with its open-ender, but little else in a turn-calling range. You act first with about a pot behind. Their range is mostly worse tens, eights and pairs with a diamond, hands that won’t bet if you check but will call one more bet, so checking catches nothing.', range: 'Ahead: A-T and the odd flush or set. Behind and calling: Q-T, J-T, T-9, 9-8, 8-7, smaller pairs. Big cards fold.' },
    ],
    takeaway: 'When your stack is about the size of the pot and worse hands will call, shove.',
  },
  'trips-sizing-river': {
    why: 'Bet about ¾ pot: size it for the hands that pay. Pocket pairs call a medium bet and fold to an overbet, the missed draws fold to anything, and their better kings call any size, so a huge bet gains nothing. Against mostly missed draws and medium hands, a medium bet earns the most.',
    streets: [
      { street: 'preflop', text: 'You open K♣J♣ from second position and both blinds call. The small blind’s flat out of position leaves out its best hands, which would 3-bet, and the big blind defends wide at a good price.', range: 'Pairs, suited aces, suited broadways and suited connectors.' },
      { street: 'flop', text: 'On 5♣4♣2♦ both blinds check and you bet small, 2.67 into 7, with a king-high flush draw. This low board hits the blinds’ suited connectors and small pairs more than your range, so a small bet is right: multiway, a small size gets called by more worse hands and keeps you in control. Both call: pairs, straight draws and club draws.', range: 'Pairs, A-5 and A-4, club draws, straights with 6-3 and A-3, straight draws like 8-7, some sets.' },
      { street: 'turn', text: 'The K♦ gives you top pair and keeps your flush draw. You bet small again, 6.67 into 15; the small blind calls and the big blind folds. The king favours your range, since the blinds rarely hold one without 3-betting, so their check-calls are medium pairs wanting a showdown and draws.', range: 'Pocket pairs, A-5 and A-4, kings like A-K, K-Q and K-T, club and straight draws, slow sets.' },
      { street: 'river', text: 'The K♥ gives you trips and they check. Every draw missed. Their range now splits three ways: pocket pairs that call a medium bet, the odd better king or full house that calls anything, and missed draws that fold to any size. The size you pick decides how much of the middle you get paid by.', range: 'Medium bet only: pocket pairs. Small only: A-5, A-4. Beat you: A-K, K-Q. Calls: K-T. Folds: missed draws.' },
    ],
    takeaway: 'Size for the hands that pay: when their callers are medium pairs, a medium bet wins more than an overbet.',
  },
  'trips-check-fold': {
    why: 'Check: a bet gets called by every hand that beats you and folded by the pairs you beat. The A♥ completed broadway for K-J and filled up A-Q, exactly the hands that kept calling. A tight player won’t bluff into a hand that check-raised the flop, so a bet from them is real: check, and fold to a big one.',
    streets: [
      { street: 'preflop', text: 'A tight button raises and you defend Q♠J♣ from the big blind. A tight button’s range is broadways, pairs and strong aces, exactly the hands that hit high boards, so your queen-jack will often be dominated when it pairs.', range: 'Broadways like K-Q, K-J, Q-T and J-T, pairs, strong aces.' },
      { street: 'flop', text: 'You flop trips on Q♥Q♣T♦. They c-bet small, 2.5 into 5.7, which a button does with much of its range on a board it has the advantage on. You check-raise to 6.5 and they call. A tight player doesn’t call a check-raise with nothing: they have a queen, a ten, or a strong straight draw like K-J or A-K.', range: 'Queens like K-Q, Q-T and Q-9, tens like T-T, A-T and J-T, A-Q, and K-J and J-9 drawing.' },
      { street: 'turn', text: 'The 8♠ gives J-9 a straight and you a gutshot (a nine). You bet 9.67 into 18.7 and they call. Nothing weak calls a check-raise and then another bet, so the range is now queens, tens with a good kicker, full houses, straights and the big draws.', range: 'J-9, queens and full houses, tens, and K-J drawing.' },
      { street: 'river', text: 'The A♥ completes broadway for K-J and fills A-Q. You act first. Think about who calls a bet: every straight and full house calls or raises, while the worse hands, A-K, A-J and tens, won’t put in more on this card. A tight player also won’t bluff into someone who check-raised the flop.', range: 'Ahead: K-J, J-9, A-Q, Q-T, T-T, Q-8 and K-Q. Split: Q-J. Behind: Q-9, A-K, A-J, kings and A-T, which fold except Q-9.' },
    ],
    takeaway: 'Ask who calls: if only better hands do, check, and believe a tight player who then bets.',
  },
  'nines-full-check-raise': {
    why: 'Fold: almost everything that check-raises all in here beats you. Every king is quads, A-A down to T-T are bigger full houses, and 9-9 splits; you beat only 2-2 and a rare bluff. You need 29%, and you’re far short. The board made better hands easy to hold, and this is the strongest line there is.',
    streets: [
      { street: 'preflop', text: 'The hijack opens and you call in the cutoff with A♣9♣. In a deep tournament an open from the hijack is solid: big pairs, broadways and suited aces, and it will 4-bet only the very top if you 3-bet.', range: 'Pairs including A-A to T-T, suited aces, broadways and suited connectors.' },
      { street: 'flop', text: 'K♣K♦2♠ checks through. A dry paired board favours the raiser, who has more kings and big pairs, and the raiser often checks those to trap or keep the pot small. So the check isn’t weakness, and your check behind keeps the pot small with ace high.', range: 'Big pairs and kings taking it slow, plus the hands that missed.' },
      { street: 'turn', text: 'The 9♥ gives you kings and nines, and the hijack leads 4.33 into 6.9. Betting the turn after checking the flop is often a hand that wanted to trap and now wants value, or one that picked something up. You call: your two pair beats their bluffs and many of their pairs.', range: 'Kings, big pairs, 9-9 and some bluffs.' },
      { street: 'river', text: 'The K♥ gives you kings full. They check, you bet 16.67 into 15.6, and they check-raise all in. Any king is now quads and every pair above nines is a bigger full house. A check-raise all in is the strongest line there is, and a bluff would just bet or give up, not check-raise into a pot-size bet.', range: 'Value: any king, A-A, Q-Q, J-J and T-T. Split: 9-9. Smaller: 2-2, sometimes. Bluffs: rare.' },
    ],
    takeaway: 'A river check-raise all in is value almost every time; when the board makes better hands easy, even a full house can fold.',
  },
  'ak-hearts-river-raise': {
    why: 'Fold: your two hearts are exactly the cards their bluffs need. They raise full houses, quads and K-Q for value and missed heart draws as bluffs, and holding the A♥ and K♥ removes the best of those draws. You block their bluffs and none of their value. You need 33% and you’re short; the same A-K without hearts would call.',
    streets: [
      { street: 'preflop', text: 'You open A♥K♥ from second position; the cutoff and the big blind call. Facing an early open, strong regulars flat with pairs and suited broadways and 3-bet their best hands, so the cutoff is capped and wide in the middle.', range: 'Pairs, suited broadways, suited aces, A-J and better, K-Q.' },
      { street: 'flop', text: 'You flop top pair, top kicker on A♠J♥T♦ with a gutshot (a queen), where K-Q already has a straight. You c-bet small, 1.5 into 7.5: your range has every big ace, and a small bet makes their weak aces and draws pay while keeping the pot manageable. The big blind folds and the cutoff calls with an ace, a jack, a ten or a draw.', range: 'Aces, K-Q, sets, two pairs like A-J and J-T, straight draws.' },
      { street: 'turn', text: 'The 5♥ puts a heart draw out and gives you the nut flush draw. You bet small again and they call. Heart draws join their range, but you hold the A♥ and K♥, the two best cards for one, so their heart draws are weaker ones that can be beaten.', range: 'Aces, K-Q, sets, two pairs, and heart draws without the ace or king.' },
      { street: 'river', text: 'The J♠ makes T-T, J-T and A-J full houses. You bet 6.25 into 17 and they raise to 33.75. A big raise over a small river bet is polarised, very strong or a bluff. Their value is full houses, K-Q and A-J; a strong regular’s natural bluffs here are the missed heart draws, and those are exactly what your two hearts remove.', range: 'Value: T-T, J-T and A-J, J-J, K-Q. Bluffs: missed heart draws, most of which your A♥K♥ blocks.' },
    ],
    takeaway: 'Check which bluffs your cards remove: holding the cards their bluffs need makes a call worse.',
  },
  'aq-overbet-shove': {
    why: 'Call: against a shove for more than the pot you have to keep about 45% of your range, and A-Q is near the top of it. Their value is Q-9, and your queen removes some of it; their bluffs are every missed diamond draw plus J-T, K-J and K-T, none of which you block. You need 36%, and you’re well above that.',
    streets: [
      { street: 'preflop', text: 'You open A♥Q♠ from the small blind and the big blind defends. Blind against blind, both ranges are very wide, and the big blind has position for the whole hand, which lets it play aggressively with many hands.', range: 'Very wide: suited hands, connectors, broadways and pairs.' },
      { street: 'flop', text: 'On 9♠Q♦4♦ you c-bet 3.56 into 5 and the aggressive big blind check-raises to 10.08. A check-raise on a two-tone board from a wide range is value and draws: two pairs, sets, Q-9, and diamond and straight draws like J-T. Your top pair, top kicker is well ahead of that range’s draws and bluffs.', range: 'Q-9, sets, diamond draws, and straight draws like J-T, K-J and K-T.' },
      { street: 'turn', text: 'The 5♠ changes little and you check; they bet 17.94 into 25.2, about ¾ pot. Their value keeps betting, and their diamond and straight draws keep firing because you showed weakness by checking. Your top pair still beats every draw, so you call.', range: 'Q-9 and sets, diamond draws, J-T, K-J and K-T.' },
      { street: 'river', text: 'The 5♥ pairs the board and misses every draw. You check and they shove 75 into 61. A medium hand like a queen would check behind for showdown, so an overbet is polarised: two pair and better, or a missed draw. This river bricked a lot of draws, which can only win by betting.', range: 'Value: Q-9, fewer because of your queen. Bluffs: missed diamond draws, some J-T, K-J and K-T.' },
    ],
    takeaway: 'Against a polarised overbet, keep enough strong hands in to stop them bluffing profitably; top pair top kicker is one of them.',
  },
  'ak-four-straight-call': {
    why: 'Call: they hold the straights, but they also bet two pairs below yours, and your hand is too high in your range to fold. The ¾-pot lead prices you at 30%. With mostly straights a good player would overbet; a normal size says it’s mixed with weaker two pairs that think they’re good.',
    streets: [
      { street: 'preflop', text: 'You 3-bet A♦K♦ on the button over a hijack open and they call. A-A, K-K and most A-K would 4-bet, so their calling range is capped: pairs, suited broadways and suited aces.', range: 'Pairs, suited broadways like K-Q, Q-J and J-T, A-Q, suited aces; few A-K.' },
      { street: 'flop', text: 'On J♣3♠Q♦ they check and you c-bet half the pot. This high board favours you as the 3-bettor, with more big pairs and A-K. They call with a queen, a jack or a straight draw like K-T. Your ace and king remove some of their best one-pair hands, and you have a gutshot (a ten).', range: 'Queens (A-Q, K-Q, Q-J), jacks (A-J, K-J, J-T), Q-T drawing, pairs like T-T.' },
      { street: 'turn', text: 'The A♣ gives you top pair, top kicker. They check and you check behind: their range is mostly one pair and draws that won’t call two more bets, and checking keeps their weaker hands in, the pot small, and gives them room to bluff the river.', range: 'Queens and jacks, A-Q and A-J (now two pair), Q-T and J-T drawing to a ten.' },
      { street: 'river', text: 'The K♥ gives you aces and kings but makes broadway for any ten. They lead 26.6 into 35.5, ¾ pot. Q-T and J-T got there, but A-Q, K-Q, A-J and K-J also have two pair now and will bet it. A lead into the 3-bettor this size says value, but not only straights: with mostly straights a good player would overbet.', range: 'Value: Q-T and J-T. Thinner: A-Q, K-Q, A-J and K-J, below your two pair.' },
    ],
    takeaway: 'When the river completes a straight, ask how often they really hold it and whether their bet size looks like the nuts.',
  },
  'aces-multiway-shove': {
    why: 'Call: you need only 18%. Calling 70 into 315.5 needs very little, and a loose player raises the turn with plenty of missed draws and weaker made hands that you beat. Sets, two pair, J-T and Q-Q are ahead, but at this price folding would be a big mistake.',
    streets: [
      { street: 'preflop', text: 'You open A♥A♣ from second position at a loose live table, 185 big blinds deep; middle position and the big blind call. Loose players cold-call and defend wide here, so both ranges are full of suited and connected hands.', range: 'Wide: suited hands, pairs, connectors and broadways.' },
      { street: 'flop', text: 'On 9♦8♦3♠, a very wet board, you bet 9 into 18.5 and both call. A wet board hits wide calling ranges hard, and two callers means many pairs and draws continue, so your aces are ahead but far from safe.', range: 'Flush and straight draws, pairs like 9-x and 8-x, two pairs and sets.' },
      { street: 'turn', text: 'The 2♣ is a blank. You bet big, 37.5 into 45.5; middle position raises to 100 and the big blind folds. A loose player raises sets and two pair, but also big draws and hands like A-9 or T-T. With 70 left behind, the rest goes in on the river anyway, so you call.', range: 'Sets and two pair, big draws, and weaker hands like A-9, T-T and J-J.' },
      { street: 'river', text: 'The Q♥ misses every draw except J-T. You check and they put in their last 70 into 245.5, a huge price. A loose player who raised the turn has plenty of missed draws and weaker made hands that can’t win any other way, and at this price you need to win only rarely.', range: 'Value: sets, two pair, J-T, Q-Q. Worse: A-9, T-T, J-J, kings. Bluffs: missed flush draws, 7-6.' },
    ],
    takeaway: 'When the price is tiny, call with any hand that beats a fair part of their range; you don’t need to be sure.',
  },
};
