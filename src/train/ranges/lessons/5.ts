import type { Lesson } from '../model';

export const L5: Record<string, Lesson> = {
  'nut-flush-river-size-wsop': {
    why: 'Bet about ⅔ pot: you have the nuts, and checking only hopes for a bluff that rarely comes from a player who called twice. Choose a size that could also be a bluff from a loose 3-bettor: K-Q and Q-Q call it, and so does a suspicious A-K. A smaller bet is fine too; an overbet only gets called by the same hands, so it gains nothing.',
    streets: [
      { street: 'preflop', text: 'Middle position opens, you 3-bet A♦K♦ from the hijack, a strong button cold-calls and the opener calls too. A cold-caller of a 3-bet rarely has the very top, which would 4-bet, so the button holds pairs, A-Q, K-Q and suited broadways; the opener’s call is wide and capped as well.', range: 'The button: 9-9 to Q-Q, A-Q, K-Q suited, some A-K and suited broadways.' },
      { street: 'flop', text: 'K♣4♠2♦ is a dry, king-high board that favours you: as the 3-bettor you hold more A-K, K-K and A-A than either caller. With that range advantage you c-bet small, 6.25 into 19.8, with much of your range. The button calls with kings, pairs and the odd backdoor draw; the opener folds.', range: 'Kings like K-Q and K-J, pairs like Q-Q and J-J, A-Q floating.' },
      { street: 'turn', text: 'The 7♦ puts a second diamond out, so your top pair, top kicker now has the nut flush draw too. You bet 13.75 into 32.3 for value: a check would usually be checked back, and the button’s weaker kings and pairs still pay a medium bet. The button calls, so it keeps kings, pairs and diamonds.', range: 'Kings, Q-Q and J-J, smaller pairs, A-Q.' },
      { street: 'river', text: 'The Q♦ gives you the nut flush. The button never raised, so its range is capped at one pair and two pair: K-Q and Q-Q call but rarely raise, and weaker kings would check behind. The question is the size those kings and queens will still call.', range: 'Call: K-Q and queens. Normal bet only: A-K. Small only: K-J and A-Q. Fold: smaller pairs.' },
    ],
    takeaway: 'With the nuts against one-pair and two-pair hands, choose a size they can call, not the biggest one.',
  },
  'two-pair-river-size-wsop': {
    why: 'Bet about ⅔ pot: that’s the most a king will surely call. Their missed draws fold to any bet, so your value comes from A-K, K-Q and K-J, and a recreational player calls a normal bet with those because the draws missed. A pot-size bet might fold some of them, and getting the call matters more.',
    streets: [
      { street: 'preflop', text: 'You open K♣5♣ from the hijack at a passive table; two recreational players call from the cutoff and the small blind. Recreational players call wide and rarely 3-bet, so both ranges are wide and full of kings, suited cards and pairs.', range: 'Wide: kings, pairs, suited hands and connectors.' },
      { street: 'flop', text: 'You flop two pair on K♠6♦5♠, with a spade draw and straight draws out. You bet big, 6.25 into 8.8: on a wet board a vulnerable two pair wants to charge the draws, and recreational players call big bets with kings and draws. The cutoff folds and the small blind calls with a king, a pair or a draw.', range: 'Kings, sixes, pairs, spade draws and straight draws like 8-7 and 4-3.' },
      { street: 'turn', text: 'The T♦ adds a diamond draw and gives K-T two pair below yours. Two pair is still vulnerable and the draws should pay, so you bet big again, 13.75 into 21.3, and they call. A recreational player keeps calling with any king and any draw, so their range stays kings and draws.', range: 'Kings like A-K, K-Q and K-J, K-T and sets, pocket pairs, spade and diamond draws.' },
      { street: 'river', text: 'The 3♥ misses every flush draw and they check. Their range is now split: the missed draws fold to any bet, while their kings think the draws missed and will call, but not any amount. The size decides how many of those kings pay you.', range: 'Normal bet: A-K, K-Q and K-J. Beat you: K-T and sets. Small only: pocket pairs. Fold: missed draws.' },
    ],
    takeaway: 'Ask what the most is that their calling hands will pay, and bet that much.',
  },
  'ak-high-turn-call-vs-lag': {
    why: 'Call: ace-king beats every bluff and improves with an ace, a king or a 4. This player bets big cards and heart draws far too often, so plenty of what they bet is behind you. You need 28%, and you’re well above. Raising is for pairs and flush draws; ace high wants to see the river cheaply.',
    streets: [
      { street: 'preflop', text: 'You open A♦K♥ from the lojack and a strong, loose-aggressive player calls in the hijack. A loose player flats wide in position, with suited connectors, small pairs and suited aces, planning to win pots by betting when you check.', range: 'Wide: pairs, suited broadways, suited aces and connectors.' },
      { street: 'flop', text: 'On 5♥3♥2♠ you check, they bet 3.33 into 6.2, and you call. This low board hits their wide range of connectors and small pairs more than yours, but they also bet it with all their air. You call with two overcards, a gutshot (a four) and a backdoor heart draw: folding A-K here gives a loose-aggressive player far too much.', range: 'Fives and threes, overpairs, wheel draws, heart draws, big cards betting.' },
      { street: 'turn', text: 'The 3♦ pairs the board and they bet ⅔ pot again. A paired card rarely changes much, and this player bets whenever you check, so the size tells you little: big cards, heart draws and straight draws sit next to their pairs and trips. Your ace high still beats all the air.', range: 'Value: A-3, A-4, fives, overpairs. Bluffs: unpaired big cards and heart draws.' },
    ],
    takeaway: 'Against a player who bluffs too often, call more with hands that beat bluffs and can improve.',
  },
  'bottom-set-four-bet-pot-river': {
    why: 'Call: your set beats aces and A-K, the hands that bet here, and you need about 28%. A raise folds A-A and A-K and gets called only by K-K. In a tournament the chips you risk with a raise are worth more than the ones you’d win, so calling keeps their value hands paying you.',
    streets: [
      { street: 'preflop', text: 'You 3-bet 3♠3♣ light from the hijack, a tight, straightforward button cold 4-bets, the opener folds and you call. A straightforward cold 4-bet is almost all value, A-A, K-K, Q-Q and A-K, with very few bluffs; calling with a small pair plays for a set.', range: 'A-A, K-K, Q-Q, A-K, a few bluffs.' },
      { street: 'flop', text: 'You flop bottom set on J♥6♠3♥, check, and they check back. In a 4-bet pot the stacks are short compared to the pot, so you don’t need to build it: a check lets their overpairs and A-K bet later. Their check fits A-K that missed and big pairs content to keep the pot small on a two-tone board.', range: 'A-A, K-K, Q-Q and A-K taking a free card, a few bluffs.' },
      { street: 'turn', text: 'The K♥ helps A-K and K-K and puts three hearts out. You check, they bet 23.33 into 44.9, a bit over half, and you call. A raise would fold the overpairs and A-K you beat and get called only by sets and flushes, so calling keeps their whole betting range in.', range: 'A-A, A-K, K-K, and some bluffs.' },
      { street: 'river', text: 'The 7♠ changes little. You check and they bet 60 into 91.6, two-thirds again. A straightforward player keeps betting A-A, A-K and Q-Q for value, and rarely bluffs, so their range is value hands, most of which your set beats.', range: 'Value you beat: A-A and A-K. Beats you: K-K. The odd bluff.' },
    ],
    takeaway: 'Raise only when worse hands call; when only a bigger set would call, just call.',
  },
  'set-of-sixes-tiny-river-bet': {
    why: 'Call: a quarter-pot bet means you need only about 17%. Flushes bet this way, but so do two pair, smaller sets and one pair heading for a cheap showdown. You’d have to be sure they bet nothing but a flush to fold, and you can’t be. Folding the best hand costs far more than paying off a flush now and then.',
    streets: [
      { street: 'preflop', text: 'The lojack opens early in a big tournament, the cutoff calls, you call on the button with 6♠6♣ and the big blind calls. Four-way and deep, everyone is playing hands that flop well: pairs, suited aces and suited broadways.', range: 'Pairs, suited aces, broadways and suited connectors.' },
      { street: 'flop', text: 'You flop a set on K♣6♥3♣. It checks to you four-way, which says nobody loves the board, and you bet 8 into 11.2 to charge kings and club draws. Only the cutoff calls: a king, a pair with a club, or a flush draw.', range: 'Kings, pairs, club draws, the odd set.' },
      { street: 'turn', text: 'The Q♣ puts three clubs out. You bet small, 10 into 27.2, for value, and the cutoff makes a small raise to 23.33. A min-raise sized like this is confusing: flushes would usually raise bigger, while two pair and sets fear the flush and raise small for information. Re-raising only gets called by flushes, so you call.', range: 'Flushes, K-Q and bigger sets, one pair raising small, club draws.' },
      { street: 'river', text: 'The 8♥ is a blank and they bet 18.67 into 73.8, a quarter of the pot. A tiny river bet is a blocking bet or thin value: some flushes do it, but players also bet two pair, smaller sets and one pair this small to set their own price.', range: 'Ahead of you: flushes, K-K and Q-Q. Behind you: K-Q, 3-3 and one pair betting small.' },
    ],
    takeaway: 'Facing a tiny bet you need to be right very rarely: call unless you’re sure they only bet the nuts.',
  },
  'set-of-queens-river-size': {
    why: 'Bet about ⅔ pot: jacks, overpairs and sets can all call that, and you beat every one. A third gets more calls but less money; an overbet folds the jacks you want paying you. Only A-K and 9-8 beat you, and they’d raise anyway.',
    streets: [
      { street: 'preflop', text: 'An early raiser opens, you 3-bet Q♠Q♦, and they call. An early-position flat of a 3-bet is strong: J-J, T-T, A-K, A-Q and suited broadways, sometimes A-A or K-K trapping.', range: 'Strong pairs, A-K, A-Q, suited broadways, sometimes A-A or K-K.' },
      { street: 'flop', text: 'On a very connected J♣T♥2♣ they check and you check behind. This board hits the caller’s broadways and sets hard, and their range holds every set and straight draw that beats or threatens your queens. Checking keeps the pot small and your range protected.', range: 'Jacks, tens, sets, A-K and K-Q drawing, club draws, overpairs.' },
      { street: 'turn', text: 'The 7♠ makes J-T-9-8-7 for 9-8. They bet the pot, 15.3 into 15.3. A big bet after checking the flop is strong: sets, two pair, A-K or K-Q that picked up more, plus a few draws. You beat their bluffs and some of their value, so you call; raising risks too much against better.', range: 'Jacks, tens, sets, 9-8, overpairs, A-K and club draws.' },
      { street: 'river', text: 'The Q♥ gives you a set and makes straights for A-K and K-9. They check. A pot-size turn bet and then a check is strong but not the top: two pair, sets below yours, and A-J or J-T that want a showdown rather than bet into you.', range: 'Normal bet: jacks, K-K, A-A. Small only: tens. May raise: sets J-J, T-T, 7-7, 2-2. Beat you: A-K, 9-8. Fold: missed clubs.' },
    ],
    takeaway: 'Bet the size their medium-strong hands can call; an overbet folds them.',
  },
  'top-pair-river-check-behind': {
    why: 'Check behind: you’re often best, but a bet only gets called by hands that beat you. Two pair, sets and straights call any size, and the worse tens and nines fold. With no read that they call down light, take the free showdown.',
    streets: [
      { street: 'preflop', text: 'You open A♥T♥ from the hijack and the small blind calls. A small blind flat is full of suited connectors, small pairs and suited broadways, exactly the kind of hands that love a middle board.', range: 'Pairs, suited aces, broadways and suited connectors.' },
      { street: 'flop', text: 'You flop top pair on T♠9♦8♥, as connected as boards get. You c-bet big, 4.67 into 5.7: on a wet board one pair needs to charge the straight draws. They call with tens, nines, eights and every straight draw; a few straights and sets slow-play.', range: 'Straights like Q-J and 7-6, two pairs, sets, tens and nines, straight draws.' },
      { street: 'turn', text: 'The 6♥ completes T-9-8-7-6 for any seven and gives you the nut flush draw. They lead small, 2.83 into 15: a block bet that sets a cheap price, made by medium hands and some made straights. Top pair with a flush draw can’t fold, and a raise could be re-raised by a straight, so you call.', range: 'Straights, sets and two pair leading small, pairs blocking, draws.' },
      { street: 'river', text: 'The 2♣ misses your flush draw and they check. Think about who calls a bet: two pair, sets and straights call almost any size, while most one-pair hands, which your top pair beats, fold. Their missed draws have no reason to call either.', range: 'Ahead: Q-J, 7-6, sets and two pair. Behind: tens and nines, missed K-Q and K-J.' },
    ],
    takeaway: 'When worse hands fold and better ones call, take the free showdown.',
  },
  'nut-flush-river-size-multiway': {
    why: 'Bet small: both players checked, so neither has a flush, and a big bet rarely gets called. A small bet keeps in the overpairs, Q-J and stubborn top pairs, which is where your money is. ¾ pot is close but folds the top pairs; a shove gets called by almost nothing.',
    streets: [
      { street: 'preflop', text: 'Seven players limp in a live game, you with A♠5♠, including a tricky player under the gun who can limp A-A and K-K. Nobody has shown strength, so every range is wide, and the limper under the gun is uncapped.', range: 'Wide for everyone; under the gun can hold a trapping big pair.' },
      { street: 'flop', text: 'On Q♠J♠3♣ under the gun bets small, 3.33 into 7, and four players call, you with the nut flush draw. A small bet into a crowd gets called by any queen, jack or draw, so the callers’ ranges are wide: pairs, two pairs, straight draws and spades.', range: 'Queens, jacks, Q-J, spade and straight draws, big pairs.' },
      { street: 'turn', text: 'The 6♠ gives you the nut flush. Under the gun bets 16.67 into 23.6, the lojack calls and the rest fold. You just call so the lojack and the blind stay in; raising here would fold the one-pair hands you most want paid by.', range: 'Under the gun: overpairs, queens, Q-J. Lojack: queens, Q-J and pairs.' },
      { street: 'river', text: 'The 2♣ is a blank and both check to you. A flush would have bet into a crowd on the river, so both players are capped at sets, two pairs and top pairs. Those hands call a small bet, but few call a big one into a three-flush board.', range: 'UTG: A-A, K-K, A-Q, K-Q, Q-T, Q-J. Lojack: K-Q, Q-T, Q-9, Q-J, pocket pairs. Top and pocket pairs call only small.' },
    ],
    takeaway: 'Against capped ranges, a small value bet gets more calls and more money than a big one.',
  },
  'eights-full-river-raise': {
    why: 'Raise: Q-Q, K-K and A-A are 18 combos that pay, while J-J, T-T and quads are only 7 that beat you. Calling needs a third, but a raise needs to beat more than half of what calls it, and the overpairs make that easy. Only their bluffs fold to a raise, so just calling leaves chips behind.',
    streets: [
      { street: 'preflop', text: 'A regular opens the cutoff and you call on the button with 8♣8♠; they have 95 big blinds. Calling in position with a middle pair keeps their wide range in and plays for sets.', range: 'Pairs, broadways and suited aces.' },
      { street: 'flop', text: 'You flop a full house on 8♦3♦3♥. They check and you bet small, 2 into 6.5. With the nuts on a board that hits few hands, a small bet keeps their overpairs, diamond draws and weak pairs in, and they call.', range: 'Overpairs, threes, diamond draws, floats.' },
      { street: 'turn', text: 'The T♣ comes, they check, you bet 7 into 10.5, and they check-raise to 19.5. A check-raise on a paired board is unusual: some threes, overpairs that want to protect themselves, diamond draws and bluffs. Unusual action means an unusual hand, but not necessarily the nuts.', range: 'Overpairs Q-Q to A-A, T-T (now a full house), A-3, floats.' },
      { street: 'river', text: 'The J♥ gives J-J a full house, and they bet the pot, 49.5 into 49.5. Count what bets this way: overpairs are 18 combos, J-J, T-T and quads only 7, and overpairs that check-raised the turn will happily keep going on the river.', range: 'Value you beat: Q-Q, K-K, A-A and A-3. Beats you: J-J, T-T, 3-3. Bluffs: floats that check-raised.' },
    ],
    takeaway: 'Raise for value when the hands that call a raise are mostly worse than yours.',
  },
  'jacks-incoherent-story': {
    why: 'Call: their story doesn’t add up. A flop min-raise, a turn check and a pot-size river bet is how a give-up turns into a bluff, not how value plays: nearly all their value would have bet the turn, and the second deuce cuts it further. You need a third, and jacks beat every bluff.',
    streets: [
      { street: 'preflop', text: 'An inexperienced cutoff opens and calls your 3-bet from the big blind with J♣J♥, 200 big blinds deep. An inexperienced player’s flat of a 3-bet is wide and capped: suited aces, broadways and pairs, rarely A-A or K-K.', range: 'Pairs, suited aces, broadways and suited connectors.' },
      { street: 'flop', text: 'On A♣7♦2♥ you c-bet small, 6 into 20.5, and they make a near-minimum raise to 13. Strong hands rarely play a 200-big-blind pot this way: a set or two pair would raise bigger or call. Inexperienced players min-raise hands they don’t know what to do with, like a weak ace or a pair.', range: 'Aces, sets, two pairs, and floats raising small.' },
      { street: 'turn', text: 'The 5♦ comes and they check behind. A-2, A-7, 7-7 or 4-3 would keep building the pot after raising the flop, so the check says the flop raise was a weak hand or a bluff that gave up.', range: 'Fives, floats that gave up, very rarely a slow-played monster.' },
      { street: 'river', text: 'The 2♣ pairs the board and they bet the pot, 46.5 into 46.5. Only the rare 2-2 made quads and A-2 made a full house; otherwise this is the bluff their line has been pointing to, now trying to win with a big bet after giving up on the turn.', range: 'Value: 2♠2♦, rarely A-2, A-7 or 7-7. Bluffs: floats that raised the flop and gave up.' },
    ],
    takeaway: 'When a line makes no sense for value hands, it’s usually a bluff: call with a hand that beats bluffs.',
  },
};
