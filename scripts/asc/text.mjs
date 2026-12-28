// FlipUp's App Store text, written 28 Dec 2026 from what the 1.0 build does (scripts/asc/listing.mjs sends it).
// Apple's limits: name and subtitle 30, promotional text 170, keywords 100, description 4000 characters.
// Never name where a Play the hand hand came from (CLAUDE.md, Range training): no authors, sites or articles.

export const SUBTITLE = "Hold'em, mini games & training";

export const PROMO =
  'Poker night on your phones. Host friends with a code, fill the seats with bots, play 13 games, then sharpen up with 800 coached hands and a full poker course.';

export const KEYWORDS = 'poker,texas,friends,party,bots,offline,strategy,gto,coach,course,theory,cards,chips,pineapple,host';

export const DESCRIPTION = `FlipUp is poker night on your phones, and a poker coach in your pocket.

PLAY WITH FRIENDS
Host a table in seconds. Friends join on their own iPhones with a six-character code, a QR code or a link: no accounts, no sign-ups. Up to 9 at a table, and bots fill any empty seats. You set the house rules: starting chips, blinds and how fast they rise, time to act, rebuys, antes, straddles, bomb pots and run it twice.

13 WAYS TO PLAY
Texas Hold'em plus 12 mini games, each with its own table and look:
• Crazy Pineapple: three hole cards, throw one away after the flop
• Crazy Deuces: every 2 is wild, and five of a kind beats everything
• Haunted Pot: a ghost hand plays every pot. Beat it to win its bounty
• Pittsburgh: three rivers, and your best one counts
• Die on the River: roll the die to swap the river card
• Red River: red cards grow the board, black ones knock a card out
• Crucifix: a nine-card cross. Play one line of it
• Round the Clock: cards around a clock. Use three in a row
• Memory Poker: see 20 cards, then remember they're out of the deck
• Bean Stalk: a new hole card every street, five in all
• Hit Me: half the pot to the best hand, half to closest to 21
• Power Cards: a secret power every hand, from Peek to X-ray to Fold Tax
Every game has a Demo: one guided hand on the real table.

PARTY NIGHTS
Line up 4 to 12 games for a tournament. Everyone plays every game, the top four people score 4, 3, 2 and 1 points, and a live leaderboard crowns the winner of the night.

BOTS WORTH PLAYING
No one around? Play bots, even with no signal: 40 characters and hundreds of regulars, from tight rocks to wild maniacs. They open from GTO preflop charts, read the board, remember how you play and talk at the table.

BOT LAB
Build your own bots: a face, a name and five dials (hands played, aggression, bluffing, calling, skill). Seat them at any table you host.

PLAY THE HAND
800 coached hands. Each one plays out move by move on a real table and stops at your decision on every street: preflop, flop, turn and river, with the choices you really had. Make your call and the coach explains the best play: what the bet size says, which hands they could hold, and why. Then a street-by-street recap.

THEORY: A FULL POKER COURSE
56 chapters in 10 parts, from hand rankings and position to pot odds, ranges, bet sizing, bluffing, river play, ICM and final tables. Every section has three worked examples with real cards. Every chapter ends with common mistakes and a quiz, and Practise this deals you hands on that chapter's topics. Plus 18 quick-reference charts and a glossary of 205 terms.

STATS
Every hand counted in big blinds: win rate, biggest pot, your poker personality (Rock, Shark, Calling Station or Maniac), all-ins, bad beats, streaks, lucky and nemesis hands, and your best hand.

SAVE, REPLAY AND SHARE
Save any hand and replay it move by move. Against bots you see every card they held. Turn a hand, a game or your stats into a share card.

FREE AND PREMIUM
Free: Texas Hold'em with friends and bots, every Demo, all of Play the hand, the first two Theory chapters, the glossary, stats, Saved hands and share cards. Joining any game is always free.
FlipUp Premium: host all 12 mini games, Bot Lab, every bot, all of Theory and its charts, Hand review (your odds at every move of a saved hand), 11 card backs and a gold name.
Premium is an auto-renewing subscription, monthly or yearly, with an introductory offer for new subscribers. Payment is charged to your Apple Account. It renews unless you cancel at least 24 hours before the end of the period. Manage or cancel it in your Apple Account settings.
Terms of use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy policy: https://playflipup.com/privacy

PLAY CHIPS ONLY
FlipUp is for entertainment. Chips have no cash value and can't be bought, sold, won or exchanged. FlipUp offers no real-money gambling.`;

export const REVIEW_NOTES = `FlipUp needs no account or login.

Play right away: on the Play tab, tap Play bots, then Start game. The bots fill the table and the game runs on the phone, so no second device or connection is needed.

Online play: tap Play with friends. The lobby shows a six-character game code; tap Add Bot to fill seats and Start game to deal. A second device joins with Join a game on the Play tab and that code (or the QR code under the QR button). A party (several games in a row) starts from the same lobby: tap Start a party, pick the games, Save, then Start party.

Training: the Train tab has Play the hand (free) and Theory, a poker course (chapters 1 and 2, the glossary and the hand rankings chart are free).

Chips are play chips only. They can't be bought, sold, won or exchanged, and there is no real-money play.

Premium is an auto-renewing subscription group with two plans, monthly (flipup.premium.monthly) and yearly (flipup.premium.yearly), each with a one-month introductory offer. Open it with the gold crown on the Play tab, or pick any game with a crown and tap Play bots or Play with friends. Restore is on the same page and in Settings; Manage subscription is in Settings once subscribed.
Free: Texas Hold'em, ten bots, every Demo, Play the hand, Theory chapters 1 and 2, stats, Saved hands and share cards.
Premium: hosting the 12 mini games, the other bots, Bot Lab (You tab > Settings > Bot Lab), all of Theory and its charts, Hand review (open a Texas Hold'em hand in Saved hands), card backs and a gold name.
Anyone can join any game with a code for free; only the host needs Premium. There are no ads and no tracking.

Account deletion: You tab > Settings > Delete my data.

Reporting and blocking need another person at the table: tap their seat at an online table, or their face in the lobby's Players, then Report or Block. Blocked players are listed in Settings > Blocked players. Nothing typed is ever shown to other players; table talk is a fixed list of quick messages.`;

export const SUBSCRIPTIONS = {
  group: { referenceName: 'FlipUp Premium', name: 'FlipUp Premium', customAppName: 'FlipUp' },
  reviewNote:
    'Opened with the gold crown on the Play tab, or from any game with a crown. Unlocks hosting the 12 mini games, Bot Lab, every bot, all of Theory, Hand review, card backs and a gold name. Restore is on the same page and in Settings.',
  plans: [
    { productId: 'flipup.premium.yearly', name: 'Premium Yearly', period: 'ONE_YEAR', usd: '49.99', level: 1, display: 'FlipUp Premium Yearly', about: 'Every game, Bot Lab and all of Theory' },
    { productId: 'flipup.premium.monthly', name: 'Premium Monthly', period: 'ONE_MONTH', usd: '6.99', level: 2, display: 'FlipUp Premium Monthly', about: 'Every game, Bot Lab and all of Theory' },
  ],
  intro: { usd: '1.00', duration: 'ONE_MONTH', mode: 'PAY_UP_FRONT', periods: 1 },
};

export const COPYRIGHT = '2026 Clodex Studios Pty Ltd';
export const URLS = {
  support: 'https://playflipup.com/support',
  marketing: 'https://playflipup.com',
  privacy: 'https://playflipup.com/privacy',
  notifications: 'https://playflipup.com/api/apple/notifications',
};
/** Not sold in (docs/SUBMISSION.md): China mainland (no game licence) and South Korea (needs a rating number). */
export const LEFT_OUT = ['CHN', 'KOR'];
