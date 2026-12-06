import type { Lesson } from '../model';

export const L4: Record<string, Lesson> = {
  'two-pair-vs-maniac': {
    why: 'Call: you beat almost everything a maniac bets for value here. Of the hands he bets, only K-Q, 8-7 and A-J are ahead; A-9, T-9, A-6 and one-pair aces all lose to you, and a range this wide still holds odd bluffs. A half-pot bet asks you to be right one time in four, and you’re right far more often. Raising earlier would have been even better, because he pays with worse.',
    streets: [
      { street: 'preflop', text: 'The cutoff opens, a maniac who plays about 80% of hands calls on the button, and you defend A♥T♦ from the big blind. Against a player who plays nearly any two cards, the value of a solid hand goes up: his range is full of weaker aces, broadways and junk that will pay you off.', range: 'The maniac: nearly any two cards.' },
      { street: 'flop', text: 'You flop top two pair on A♠T♥9♣. The cutoff bets half the pot, the maniac calls, and you call. Raising was better: on a wet board top two pair wants money in now, and the maniac’s wide calling range has plenty of worse aces, two pairs and draws that would pay. Just calling lets cheap cards change the board.', range: 'Any ace, any ten or nine, two pairs, straight draws like K-Q, Q-J, J-8 and 8-7, and floats.' },
      { street: 'turn', text: 'The 6♠ makes T-9-8-7-6 for 8-7 and adds a spade draw. The cutoff checks, the maniac bets 12.5 into 27.5, you call and the cutoff folds. The cutoff’s check-fold says it was a one-pair hand. The maniac bets this whenever he’s checked to, so his range stays wide; a raise was good here too, since he calls with weaker aces and draws.', range: 'Aces, two pairs, 8-7, straight and spade draws, and air that keeps firing.' },
      { street: 'river', text: 'The J♥ makes broadway for K-Q and gives A-J a better two pair. The maniac bets half the pot, which from him is just a normal bet: value, marginal hands and air alike. Against a player who bets every river, a bet tells you almost nothing, so your two pair should be judged against his whole range, not against the hands that got there.', range: 'Ahead of you: K-Q, 8-7 and A-J. Behind you: A-9, T-9, A-6, A-K, A-Q and weaker aces, plus odd bluffs.' },
    ],
    takeaway: 'Against a maniac, widen what you call with: two pair is an easy call when they bet so many worse hands.',
  },
  'middle-pair-thin-value': {
    why: 'Bet small: your sixes are ahead of nearly everything that checks here. They’d have bet every ten and most nines, so the check leaves sixes, fours, small pairs and overcards. A third-pot bet gets called by the sixes, fours and some small pairs, and of what checks, only 7-7 and 8-8 beat you. Checking wins nothing more.',
    streets: [
      { street: 'preflop', text: 'You open A♣6♣ from the cutoff and the small blind flats. Its best hands would usually 3-bet, so the flat is a middling, capped range, and you have position for the whole hand.', range: 'Pairs, suited aces, broadways and suited connectors.' },
      { street: 'flop', text: 'On 4♦T♣6♠ you c-bet small, 2.2 into 7, with middle pair and a backdoor flush draw. A small bet works because your range has more big pairs here; it gets called by worse sixes, fours and draws and folds out the hands with nothing. Their call is a ten, a six, a four or a draw.', range: 'Tens, sixes and fours, small pairs, straight draws like 8-7 and 5-3, overcards.' },
      { street: 'turn', text: 'The 9♦ adds diamond and straight draws and doesn’t help you. They check and you check behind: your pair wants a showdown, not to be raised off its hand. Checking some medium hands also keeps your checks from being only weak hands, so they can’t bluff you off every river.', range: 'Tens, nines, sixes, fours, small pairs, and draws.' },
      { street: 'river', text: 'The T♥ pairs the board and they check again. After your turn check, a ten or a strong nine would usually bet to get value, so their check caps their range at medium pairs and missed draws. Many of those medium pairs, like fours and weaker sixes, will call a small bet.', range: 'Sixes like 7-6 and 6-5, fours like A-4 and 5-4, A-6 (split), small pairs, 7-7 and 8-8, overcards.' },
    ],
    takeaway: 'When a capped range checks to you and you’re ahead of most of it, a small bet gets paid by weaker pairs.',
  },
  'top-pair-ace-river': {
    why: 'Fold: the ace hit exactly the hands they were betting with. Their aces, overpairs, sets, two pair and K-Q all beat you, and many of their draws now have a pair of aces, so few missed draws are left to bluff. You need 29%, and you win far less often.',
    streets: [
      { street: 'preflop', text: 'Under the gun opens in a tournament and you call on the button with K♥J♥. An early open is strong and tight: big pairs, A-K to A-T, K-Q and suited broadways. Calling in position with a suited broadway is fine, but your hand is often dominated when it pairs.', range: 'Big pairs, A-K to A-T, and suited broadways.' },
      { street: 'flop', text: 'You flop top pair on a dry J♦6♥3♠. They c-bet 4 into 5.9. A dry board like this favours the early opener’s overpairs, so they bet much of their range. You call and keep their whole range in: top pair beats their missed broadways and suited aces, and only overpairs and better jacks have you.', range: 'Overpairs, A-J, big aces with overcards, some sets.' },
      { street: 'turn', text: 'The T♥ gives you a flush draw (king high) and adds straight draws, and they bet bigger, 11 into 13.9. A bigger turn bet narrows them: overpairs keep going, and big cards like K-Q and A-Q that picked up a draw bet too. Your king removes some of those draws, and you have a pair and a draw, so you call.', range: 'Overpairs, A-J, sets, and big cards with a draw like A♥Q♥ and K-Q.' },
      { street: 'river', text: 'The A♠ pairs their big aces, makes broadway for K-Q and gives the ace-high draws a pair. They bet 25 into 35.9. Three growing bets from a tight player on a river that hits their range so hard is value: A-K, A-Q, A-J, K-Q and sets all bet here, and their bluffs are few because the ace gave most of their missed hands a pair.', range: 'Value: overpairs, A-A to A-T, K-Q, sets and two pair, heart draws with an ace. Bluffs: a few missed draws.' },
    ],
    takeaway: 'When the river improves exactly the hands that were betting, top pair becomes a fold.',
  },
  'passive-overbet-limped': {
    why: 'Fold: ace-seven beats only a bluff, and a passive player who suddenly overbets has almost none. Their bet is a queen they slow-played or a spade draw that got there. With no bluffs to catch, a bluff catcher folds whatever the price.',
    streets: [
      { street: 'preflop', text: 'A weak, passive player limps, a loose button limps, the small blind completes, and you check A♣7♦. Nobody has shown strength, so every range is wide and uncapped: limpers sometimes hold big hands they chose not to raise.', range: 'Any two cards that wanted a cheap flop.' },
      { street: 'flop', text: 'Q♣6♠3♦ checks round. A passive player checks almost everything here, even some queens, so the check tells you little; the aggressive button checking is more telling, since it would often stab with any queen or air.', range: 'Wide: queens slow-playing, sixes and threes, pairs and air.' },
      { street: 'turn', text: 'The Q♠ pairs the board and adds a spade draw. You bet 3 into 4 and only the passive limper calls. A passive player calls with any pair, a spade draw or a queen; folding was never in their nature, so the call doesn’t narrow them much.', range: 'Queens, sixes and threes, spade draws, ace high.' },
      { street: 'river', text: 'The A♠ completes the spades and gives you aces and queens. The player who never raised now bets 15 into 10, one and a half times the pot. An overbet is polarised, very strong or a bluff, and passive players rarely bluff: when the player who only called suddenly overbets, it is almost always a flush, a queen or a full house.', range: 'Value: slow-played queens and spade draws that got there. Bluffs: almost none.' },
    ],
    takeaway: 'When a passive player suddenly overbets, they almost always have it: fold a bluff catcher.',
  },
  'top-pair-all-in-and-call': {
    why: 'Fold: when a shove gets called with you still to act, both hands are strong. The shover has sets, straights and two pair; the caller is mostly a straight, from all the A-3, 5-3, 4-3 and 3-2 a loose limper holds. Top pair is nearly drawing dead. You need 30%, and you’re nowhere near.',
    streets: [
      { street: 'preflop', text: 'Seven players limp at a live table, and you complete A♠T♠ from the small blind. In a limped pot every range is wide and full of suited aces, small connectors and pairs, the hands that love a low board.', range: 'Everyone: suited aces, small connectors and pairs.' },
      { street: 'flop', text: 'You flop top pair on A♣4♦2♥ and bet 4.5 into 7. Against six players one pair is rarely good for big money, because someone often has two pair, a set or a strong draw. Two players call: calling into a crowd takes an ace, two pair, a set, the 5-3 wheel, or a straight draw like 6-5 or 6-3.', range: 'Aces, two pairs like A-4 and A-2, sets, the 5-3 wheel, straight draws like 6-5 and 6-3.' },
      { street: 'turn', text: 'The 5♣ makes a straight for any three. You check, under the gun overbets all in, 60.5 into 20.5, and the button calls. An overbet shove into two players is face-up strength, a straight or a set, and a cold call of it, with you still to act, is stronger still: the caller expects to beat a shove.', range: 'Shover: straights, sets and two pairs. Caller: A-3, 6-3, 5-3, 4-3 and 3-2, sometimes a set.' },
    ],
    takeaway: 'When a shove gets called before you act, both ranges are strong: fold one pair.',
  },
  'kings-turn-overbet-shove': {
    why: 'Call: a 60-big-blind shove is much weaker than a deep stack’s overbet. They shove worse pairs like T-T to Q-Q, eights, and club and straight draws. Kings beat every made hand in there, and the draws usually miss with one card to come. You need 40%, and you’re comfortably above.',
    streets: [
      { street: 'preflop', text: 'You open K♥K♠ from middle position; the hijack and the big blind call. With 60 big blinds, the big blind 3-bets or shoves its best hands and flats a wider range of pairs, suited aces and connectors.', range: 'The big blind: pairs, suited hands and connectors, few premium pairs.' },
      { street: 'flop', text: 'On a wet 8♣7♣2♥ you c-bet 7 into 11 with your overpair. The board hits the big blind’s connectors and small pairs, so a solid bet charges its draws. The hijack folds and the big blind calls with pairs, draws and two pairs.', range: 'Eights, pairs like T-T to Q-Q, club draws, straight draws like T-9 and 6-5.' },
      { street: 'turn', text: 'The 3♥ changes little, and the big blind shoves 49.5 into 25, its whole stack. With a short stack, an overbet shove is the natural play for one pair and draws that want to end the hand now and use their fold equity; a set or two pair would often check-raise or bet smaller to keep you in.', range: 'T-T, J-J, Q-Q; eights like A-8, K-8, 9-8, 8-6 and 8-5; club draws; T-9 and 6-5.' },
    ],
    takeaway: 'A short stack’s shove is wider than a deep stack’s overbet: an overpair calls.',
  },
  'turned-nuts-river-check-raise': {
    why: 'Call: full houses beat you, but his line almost never holds one: A-5, A-4 and A-6 would have played the turn differently. The hands that check-raise the turn like this are pair-plus-draw hands, and everything else that shoves, smaller straights and missed hands, loses to you or splits. You need 36%, and you win most of the time.',
    streets: [
      { street: 'preflop', text: 'You open 8♣7♣ in a big live game; the cutoff and the straddle call, 400 big blinds deep. Getting a great price, the straddle defends almost anything, so its range is very wide and uncapped.', range: 'The straddle: nearly any two cards.' },
      { street: 'flop', text: 'On A♠5♥4♣ you c-bet small, 2.5 into 10.8. Your range has more aces here, so a small bet works with everything; the cutoff folds and the straddle calls with an ace, a pair, a wheel draw or a gutshot. You have a gutshot (a six) and a backdoor flush draw.', range: 'Aces, small pairs, the 3-2 wheel, straight draws like 7-6 and 8-6.' },
      { street: 'turn', text: 'The 6♠ gives you the nut straight, and the straddle check-raises 8 to 26. On this card the strongest check-raises are straights, sets and pair-plus-draw hands; a fearless player also check-raises a wide range of draws and aces to pressure you.', range: 'Smaller straights (7-3, 3-2), 8-7 (split), pair-plus-draw hands like 8-6 and 7-5, and air.' },
      { street: 'river', text: 'The A♥ pairs the board. You bet 80 into 67.8 and he check-raises all in for over four times the pot. He’s representing a full house, but sets and two pair would have played the turn differently or folded to your bet, and A-5 or A-4 was rare in a straddle that check-raised a straight card.', range: 'Value: a rare full house, 7-3 and 3-2. Split: 8-7. Bluffs: missed 8-6 and 7-5, and air like T-2.' },
    ],
    takeaway: 'Judge a huge bet by the hands that would really take that line, not by its size.',
  },
  'ace-seven-river-give-up': {
    why: 'Check and give up: every hand they have beats ace-seven, and this player doesn’t fold. Their pairs are full houses and their big aces outkick you. A bluff works only if better hands fold, and here they call, so an overbet shove would just burn chips.',
    streets: [
      { street: 'preflop', text: 'You open A♣7♣ from the hijack, a strong cutoff 3-bets, you 4-bet and they call. Folding to the 3-bet was best; the 4-bet put you against big pairs and big aces, with A-A and K-K mostly 5-betting, so their call is Q-Q to 9-9, A-K, A-Q and suited broadways.', range: 'Pairs 9-9 to Q-Q, A-K, suited A-Q and A-J, some A-A and K-K.' },
      { street: 'flop', text: '5♦5♠3♦ checks through. A low paired board hits neither range much, but their pocket pairs are all ahead of your ace high. Out of position with no real draw against a strong calling range, giving up is the plan, and checking avoids putting more chips into a pot you’re behind in.', range: 'Unchanged: big pairs and big aces.' },
      { street: 'turn', text: 'The 5♣ checks through too. A third five changes nothing: their pairs became full houses, their big aces still outkick you, and they know a 4-bettor rarely holds the last five. Their check behind is pot control with hands that win at showdown, not weakness.', range: 'Unchanged: 9-9 to Q-Q, now full houses, and big aces.' },
      { street: 'river', text: 'The 6♠ and you act first. Every hand they hold beats you: pocket pairs are full houses and A-K or A-Q outkick your seven. A bluff needs them to fold, and this player doesn’t fold good hands, so there is no hand you can make them lay down.', range: 'All better than you: 9-9 to Q-Q, some A-A and K-K, A-K, A-Q and A-J.' },
    ],
    takeaway: 'Bluff only when better hands fold; against a range of overpairs that never folds, give up.',
  },
};
