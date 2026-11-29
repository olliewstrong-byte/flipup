import type { Lesson } from '../model';

export const L7: Record<string, Lesson> = {
  'kings-full-shove-short-stack': {
    why: 'Raise all in: they bet every ace here, and you beat nearly all of them; only A-K, the last aces, A-5 and A-3 have you. With under 5 big blinds left behind, any ace calls the rest, so just calling leaves chips they would have paid.',
    streets: [
      { street: 'preflop', text: 'A 17-big-blind stack opens under the gun, and you call on the button with K♣K♦. A short stack that opens rather than shoves from the earliest seat is strong, and its range is narrow: big pairs, big aces and the odd suited broadway. Calling keeps its weaker hands in and the pot small enough to play.', range: 'Big pairs, A-K to A-T, suited broadways.' },
      { street: 'flop', text: 'You flop kings full on A♥A♠K♠. They check, and you check behind. On a board this dry a bet folds everything but an ace, while a check lets their pairs and draws catch up a little or bluff, and their aces will put the chips in later anyway, since the short stack is nearly committed.', range: 'Every ace, big pairs, broadways with nothing.' },
      { street: 'turn', text: 'The 5♥ comes and they bet small, 2.94 into 6.9. Trip aces, pairs that read your check as weakness, and spade draws all bet this size. A raise would only get called by aces, so you call and let their weaker hands keep betting.', range: 'Trip aces, pairs, 5-5, spade draws.' },
      { street: 'river', text: 'The 3♦ fills only A-3 and 3-3, and they bet 7.37 into 12.8, leaving under 5 big blinds behind. That bet commits them: with so little left they will call any raise with every ace, and probably with some pairs too, so there is no reason to fear a raise getting folded.', range: 'Behind you: A-Q, A-J and other aces, 5-5 and 3-3. Ahead of you: A-K, A-A, A-5 and A-3.' },
    ],
    takeaway: 'When a short stack bets most of what’s left, raise all in with any hand that beats most of their bets.',
  },
  'kings-call-multiway-lead-shove': {
    why: 'Call: count the combos. A set might lead to protect itself, but there are only nine set combos, against far more combos of the two flush draws, which a weak player shoves all the time. You need about 30%, and kings win far more often.',
    streets: [
      { street: 'preflop', text: 'A weak player limps, you raise K♣K♦ to 4, and three players call, including the limper. A limp-call from a weak player is wide and capped: suited cards, small pairs and broadways that didn’t want to raise.', range: 'The limper: pairs, suited cards and connectors.' },
      { street: 'flop', text: 'On 9♦7♣3♣ you bet small, 6 into 18.5, and only the limper calls. A small bet multiway still asks something; calling a raiser with two players behind is usually a pair, a draw like 8-6, a club draw, or sometimes a set. Their check was natural: limpers rarely lead into the raiser.', range: 'Pairs, nines and sevens, club and straight draws, sets.' },
      { street: 'turn', text: 'The 5♦ adds a second flush draw and makes straights for 8-6 and 6-4, and the limper leads all in, 23.33 into 30.5. Weak players love to shove draws: an all-in feels like a way to win now. Two pair and sets would more often check-call or check-raise, so this lead is weighted toward draws and pairs.', range: 'Value: sets 9-9, 7-7 and 3-3, and the odd 8-6 or 6-4 that got there. Shoving with outs: diamond and club draws.' },
    ],
    takeaway: 'Count combos: a few sets can’t outweigh two whole flush draws.',
  },
  'aces-up-raise-small-river-bet': {
    why: 'Raise: you beat almost everything that bets this small. Every weaker ace, pocket pair and bluff loses to aces up; only trip deuces or a full house beat you. Their aces find it hard to fold even to a big raise, so calling leaves chips behind.',
    streets: [
      { street: 'preflop', text: 'Under the gun limps, the next player raises to 3.75, and you call on the button with A♦T♦, 200 big blinds deep. Raising over a limper takes a strong range, and calling in position with a suited ace is fine at this depth.', range: 'Big pairs, A-K to A-J, suited aces and suited broadways.' },
      { street: 'flop', text: 'On a dry 5♦2♥2♠ they c-bet 6.25 into 11. This board misses both ranges, but the raiser has more overpairs, so it bets with almost everything. You call with two overcards and a backdoor flush draw: ahead of their missed A-K and K-Q, behind their pairs.', range: 'Overpairs, big cards that missed, fives, a deuce now and then.' },
      { street: 'turn', text: 'The T♠ gives you a pair, and it checks through. A raiser with a big pair usually keeps betting a dry board to get value, so their check looks weak: A-K, K-Q and other big cards that gave up, or a medium pair playing for a cheap showdown.', range: 'Big cards, medium pairs, some slow overpairs.' },
      { street: 'river', text: 'The A♣ gives you aces and tens, and they bet a third of the pot, 8.75 into 23.5. A small bet after a turn check is thin value from a weak ace or a pair, or a cheap bluff. That range is wide and medium, which is exactly what a raise gets value from.', range: 'Behind: A-K, A-Q, A-J, suited aces, A-5, pocket pairs, bluffs. Split: A-T. Ahead: full houses.' },
    ],
    takeaway: 'When a small bet comes from a range you beat almost entirely, raise: their aces won’t fold.',
  },
  'trips-weak-kicker-river-call': {
    why: 'Call: you hold a king, so their better kings are rarer. Better kings and full houses beat you, but they also bet every pair of jacks for value and some busted straight draws as bluffs. You need about 28%, and you’re ahead far more often.',
    streets: [
      { street: 'preflop', text: 'You open K♠9♥ from the cutoff; the button and the big blind call. Both callers are wide: the button has position and the blind a good price, so their ranges are full of broadways, pairs and suited hands.', range: 'The button: pairs, suited aces, broadways and connectors.' },
      { street: 'flop', text: 'You flop top pair on K♥J♣3♦ and check to the field. The button bets 4 into 9.5, which it does with a wide range after your check, and you call with a weak kicker; the big blind folds.', range: 'Kings, jacks, straight draws like Q-T, some floats.' },
      { street: 'turn', text: 'The 2♠ is a blank. You check, they bet 12.67 into 17.5, and you call. A live player bets jacks and weaker kings again here, hoping you hold a smaller pair, and keeps firing straight draws like Q-T: the second bet doesn’t make their range only strong.', range: 'Kings, jacks, two pairs, sets, straight draws like Q-T, A-Q and T-9.' },
      { street: 'river', text: 'The K♣ gives you trips, and they bet ⅔ pot. They keep betting jacks for thin value and missed Q-T and broadways as bluffs. Your king makes their kings rarer, and only A-K, K-Q, K-J and the full houses beat you.', range: 'Ahead: A-K, K-Q, K-T, K-J, J-J, 3-3, 2-2. Split: K-9. Behind: jacks and missed straight draws.' },
    ],
    takeaway: 'Holding a card from their value hands makes a call better.',
  },
  'two-pair-fold-river-lead': {
    why: 'Fold: a straightforward player leads here with a jack, a straight or a paired eight, and all of those beat your sevens. They rarely bluff, so you need 27% and win only against their few bluffs.',
    streets: [
      { street: 'preflop', text: 'At a final table you open A♠7♥ from the cutoff and a straightforward, tight-aggressive big stack calls from the small blind. A straightforward player 3-bets its best hands, so the call is medium: pairs, suited broadways and connectors.', range: 'Pairs, broadways, suited aces and suited connectors.' },
      { street: 'flop', text: 'J♥J♠7♦ checks through; you check back your pair of sevens. A paired board hits few hands, and a straightforward player checks most of its range here, even some jacks, so the check tells you little. Your check behind keeps the pot small.', range: 'Jacks slow-playing, sevens, pairs, broadways and draws.' },
      { street: 'turn', text: 'The 4♥ adds a heart draw. They check, you bet small, 2.19 into 5, and they call. A check-call from a straightforward player is pairs, sevens, heart draws and straight draws like T-9 and 6-5; they would often raise a jack.', range: 'Jacks, sevens, pairs, straight draws like T-9 and 6-5, heart draws.' },
      { street: 'river', text: 'The 8♣ makes straights for T-9 and 6-5 and pairs every eight. They lead 5.63 into 9.4. A straightforward player who checked twice and now leads, on the card that helps the hands that called, is telling you it improved: value, not a bluff.', range: 'Value: a jack, T-9, 6-5, a paired eight, full houses. Bluffs: rare.' },
    ],
    takeaway: 'When a straightforward player leads the river, believe them and fold a weak two pair.',
  },
  'underpair-turn-call-vs-three-bettor': {
    why: 'Call: they bet top pair and overpairs, but plenty of unpaired high cards bet here too, and your sevens beat all of them. A small bet gives an excellent price: you need only 22%. Raising has no point, because worse hands fold and better ones don’t.',
    streets: [
      { street: 'preflop', text: 'You open 7♠7♣ from the hijack, a tight-aggressive small blind 3-bets to 8, and you call. A tight small blind 3-bets strong: big pairs, A-K, A-Q and some suited aces and broadways.', range: 'Big pairs, A-K, A-Q, K-Q, K-J, suited broadways.' },
      { street: 'flop', text: 'On T♠8♠3♣ they check and you check back. A 3-bettor would usually c-bet its overpairs on a board like this, so skipping it often means big cards that missed, like A-K and A-Q, or a medium pair being careful.', range: 'Big cards that missed, some overpairs, A-T, spade draws.' },
      { street: 'turn', text: 'The 2♥ is a blank and they bet small, 6.5 into 17. A small stab after checking the flop is often a missed hand taking a cheap shot or a weak pair asking where it stands. Your sevens beat all of their ace-high hands.', range: 'Value: overpairs, A-T, T-T. Bluffs: A-K, A-Q, K-Q, K-J and other missed high cards.' },
    ],
    takeaway: 'When a 3-bettor checks the flop and bets small on the turn, an underpair is a good bluff catcher.',
  },
  'low-straight-just-call-river': {
    why: 'Call: their bet is two pair or a missed seven about as often as it’s 8-7 or 7-3. You need about 28%, and you’re ahead well over half the time. Don’t raise: the hands that call a raise are the ones that beat you.',
    streets: [
      { street: 'preflop', text: 'Five players limp, you with 3♠3♦, and the big blind checks for free with any two cards. In a limped pot every range is wide and uncapped, and the big blind can hold anything.', range: 'The big blind: any two cards.' },
      { street: 'flop', text: '6♠4♦2♥ checks round five ways. Sets and straights would often bet into a crowd, so the checks take some strong hands out of every range but leave every draw. You have a gutshot (a five) and a pair of threes.', range: 'Small pairs, draws and air.' },
      { street: 'turn', text: 'The 5♥ gives you a six-high straight, but 7-3 and 8-7 have higher ones. The big blind bets 5 into 6 into four players, and only you call. A big bet into a crowd is strong, but two pair, sets and a seven drawing to the top straight bet this way too.', range: 'Value: 8-7, 7-3, other threes. Also: two pair and sevens drawing.' },
      { street: 'river', text: 'The 9♠ changes little. They bet 10 into 16, about 60%. That size covers the 8-7 and 7-3 that beat you, but also two pair and sets for value and a missed seven as a bluff, and a bigger straight would often bet bigger.', range: 'Ahead: 8-7, some 7-3. Split: other threes. Behind: two pair, missed sevens.' },
    ],
    takeaway: 'Call when you beat their bluffs and thin value; raise only when worse hands will call.',
  },
  'weak-flush-river-call': {
    why: 'Call: they bet only the 9♠ or better here, and most of the time they hold no spade at all. Without a spade the bet is a bluff, and you beat every bluff. You need about 30%, and you’re ahead far more often.',
    streets: [
      { street: 'preflop', text: 'The lojack opens and you defend 4♦4♠ from the big blind with 30 big blinds. A lojack open is fairly tight, and you get a good price to see a flop with a small pair.', range: 'Pairs, broadways, suited aces and suited connectors.' },
      { street: 'flop', text: 'On a monotone A♠7♠2♠ you have a pair and a flush draw with the 4♠. The ace-high board favours the opener, who bets small, 1.5 into 5.5, with most of its range. At that price you call with any pair or spade.', range: 'Aces, pairs, spades, and air.' },
      { street: 'turn', text: 'The 7♥ pairs the board and checks through. A strong flush or trips would usually bet to build the pot, so their check leans to medium hands, aces without a spade, and air that gave up.', range: 'Aces and medium pairs taking it slow, small spades, air.' },
      { street: 'river', text: 'The 8♠ puts four spades out: any spade makes a flush, and yours is small. They bet 6.5 into 8.5. With one spade they bet only the strong ones for value; small spades check, so the bet is a big spade, a full house, or a bluff from an ace without a spade.', range: 'Value: one spade 9♠ or higher, slow flushes, full houses. Bluffs: hands with no spade.' },
    ],
    takeaway: 'On a four-flush board, think about which flushes would bet and how often they have no spade at all.',
  },
  'trips-call-river-shove-3bet-pot': {
    why: 'Call: they shove straights and full houses, but also some overpairs and plenty of missed spade and straight draws. You need about 29% and you’re ahead about half the time. Online regulars give up some missed draws, but they still shove enough of them.',
    streets: [
      { street: 'preflop', text: 'You open Q♠J♠ on the button, the big blind 3-bets to 10.5, and you call in position. A big blind 3-bets a button open wide, so its range has many bluffs and broadways along with its big pairs.', range: 'Pairs, suited aces, suited broadways and suited connectors.' },
      { street: 'flop', text: 'You flop top pair on J♥8♠2♣. They bet half the pot. A light 3-bettor c-bets most of its range here, and you’re well ahead of its missed broadways and suited aces, behind only overpairs and better jacks, so you call.', range: 'Overpairs, jacks, straight draws like T-9 and Q-T, air.' },
      { street: 'turn', text: 'The 7♠ makes J-T-9-8-7 for T-9 and gives you a flush draw (queen high). They bet half the pot again and you call: their overpairs and draws keep firing, and you have a pair and a draw.', range: 'T-9, overpairs, jacks, sets, spade and straight draws.' },
      { street: 'river', text: 'The J♦ gives you trips with a queen kicker. They shove 57.25 into 86. A river shove after betting every street is polarised: strong hands and missed draws. Medium hands like overpairs now fear a jack and would check, so few of them are in this bet.', range: 'Ahead: T-9, full houses, A-J and K-J. Behind: J-T, some overpairs, missed spade and straight draws.' },
    ],
    takeaway: 'Against a polarised shove, trips with a decent kicker beat enough bluffs to call.',
  },
};
