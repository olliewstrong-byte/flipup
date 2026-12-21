// Every claim Play the hand makes about the cards is checked against the real cards:
// - what the coach says about YOUR hand on each street (top pair, set, straight, open-ended, gutshot, flush draw...),
// - what a named hand makes on the board ("the 8 makes T9", "straights for 6-4 and 9-6", "draws like AT and AK"),
// - what a shown hand is called in the result ("K♥8♥, two pair", "A♣K♥: trip kings"), and
// - that every card written with a suit is one that was really dealt.
// A sentence about their range isn't read for claims about your hand.
import { describe, it } from 'vitest';
import { rankOf, RANKS, suitOf, type Card } from '../../game/cards';
import { describeHand } from '../../game/evaluate';
import { cardsOf, playHand, type PlayHand, type Street } from './play';
import { testHands } from './testHands';

const ALL_HANDS = (await testHands()).all;

const BOARD_LEN: Record<Street, number> = { preflop: 0, flop: 3, turn: 4, river: 5 };
const PREV: Record<Street, Street | null> = { preflop: null, flop: null, turn: 'flop', river: 'turn' };
const SYMBOL: Record<string, string> = { s: '♠', h: '♥', d: '♦', c: '♣' };

function withLowAce(ranks: number[]): Set<number> {
  const s = new Set(ranks);
  if (s.has(14)) s.add(1);
  return s;
}

/** Highest straight in a set of ranks, or 0. */
function straightHigh(ranks: Set<number>): number {
  for (let h = 14; h >= 5; h--) {
    let ok = true;
    for (let r = h; r > h - 5; r--) if (!ranks.has(r)) ok = false;
    if (ok) return h;
  }
  return 0;
}

/** Ranks that would give you a straight the board alone doesn't have. */
function straightOuts(hole: number[], board: number[]): number[] {
  const outs: number[] = [];
  for (let r = 2; r <= 14; r++) {
    const mine = straightHigh(withLowAce([...hole, ...board, r]));
    if (mine && mine !== straightHigh(withLowAce([...board, r]))) outs.push(r);
  }
  return outs;
}

/** Four in a row with a hole card in it, open at both ends: an open-ended straight draw. */
function openEnded(hole: number[], board: number[]): boolean {
  const s = withLowAce([...hole, ...board]);
  const holeLow = withLowAce(hole);
  for (let lo = 2; lo <= 10; lo++) {
    const run = [lo, lo + 1, lo + 2, lo + 3];
    if (run.every((r) => s.has(r)) && run.some((r) => holeLow.has(r))) return true;
  }
  return false;
}

interface Facts {
  category: number;
  /** "Flush, king high" and the like, from the evaluator. */
  detail: string;
  topPair: boolean;
  secondPair: boolean;
  bottomPair: boolean;
  overpair: boolean;
  set: boolean;
  trips: boolean;
  straight: boolean;
  flush: boolean;
  /** Neither hole card pairs the board, no pocket pair, no straight or flush: your hand is "ace-high". */
  highCard: boolean;
  outs: number[];
  oesd: boolean;
  wheelGutshot: boolean;
  flushDraw: boolean;
  nutFlushDraw: boolean;
  backdoorFlush: boolean;
  backdoorStraight: boolean;
  overcards: number;
}

function factsAt(hero: Card[], fullBoard: Card[], street: Street): Facts {
  const board = fullBoard.slice(0, BOARD_LEN[street]);
  const hole = hero.map(rankOf);
  const br = board.map(rankOf);
  const distinct = [...new Set(br)].sort((a, b) => b - a);
  const v = describeHand([...hero, ...board]);
  const pocket = hole[0] === hole[1];
  const count = (r: number) => br.filter((x) => x === r).length;
  const mineHigh = straightHigh(withLowAce([...hole, ...br]));
  const madeStraight = mineHigh !== 0 && mineHigh !== straightHigh(withLowAce(br));
  const flushSuit = 'shdc'.split('').find((s) => [...hero, ...board].filter((c) => suitOf(c) === s).length >= 5);
  const mineInFlush = !!flushSuit && hero.some((c) => suitOf(c) === flushSuit);
  const drawing = board.length >= 3 && board.length < 5;
  const outs = drawing && !madeStraight ? straightOuts(hole, br) : [];
  const oesd = outs.length >= 2 && openEnded(hole, br);

  let flushDraw = false;
  let nutFlushDraw = false;
  let backdoorFlush = false;
  if (drawing && !mineInFlush) {
    for (const s of 'shdc') {
      const mine = hero.filter((c) => suitOf(c) === s);
      if (!mine.length) continue;
      const n = [...hero, ...board].filter((c) => suitOf(c) === s).length;
      if (n === 4) {
        flushDraw = true;
        const top = [...RANKS].reverse().find((r) => !board.includes(`${r}${s}` as Card));
        if (mine.some((c) => c[0] === top)) nutFlushDraw = true;
      }
      if (board.length === 3 && n === 3) backdoorFlush = true;
    }
  }

  let backdoorStraight = false;
  if (board.length === 3 && !madeStraight && !outs.length) {
    for (let a = 2; a <= 14; a++)
      for (let b = a; b <= 14; b++) {
        const high = straightHigh(withLowAce([...hole, ...br, a, b]));
        if (high && high !== straightHigh(withLowAce([...br, a, b]))) backdoorStraight = true;
      }
  }

  const matched = hole.filter((r) => br.includes(r));
  return {
    category: v.category,
    detail: v.detail,
    topPair: matched.includes(distinct[0]),
    secondPair: matched.includes(distinct[1]) || (pocket && !br.includes(hole[0]) && hole[0] < distinct[0] && hole[0] > (distinct[1] ?? 0)),
    bottomPair: distinct.length > 1 && matched.includes(distinct[distinct.length - 1]),
    overpair: pocket && hole[0] > distinct[0],
    set: pocket && count(hole[0]) >= 1,
    trips: !pocket && matched.some((r) => count(r) >= 2),
    straight: madeStraight,
    flush: mineInFlush,
    highCard: !pocket && !matched.length && !madeStraight && !mineInFlush,
    outs,
    oesd,
    wheelGutshot: outs.length >= 1 && outs.some((r) => straightHigh(withLowAce([...hole, ...br, r])) === 5),
    flushDraw,
    nutFlushDraw,
    backdoorFlush,
    backdoorStraight,
    overcards: hole.filter((r) => r > distinct[0]).length,
  };
}

interface Claim {
  name: string;
  words: RegExp;
  holds: (f: Facts, m: RegExpExecArray) => boolean;
  /** A made hand: "gives you a straight" must be new on this street. */
  made?: boolean;
}

const HIGH = '(two|three|four|five|six|seven|eight|nine|ten|jack|queen|king|ace)-high';

const CLAIMS: Claim[] = [
  { name: 'open-ended straight draw', words: /\bopen-end(?:ed|er)\b/, holds: (f) => f.oesd },
  { name: 'double gutshot', words: /\bdouble gutshot\b/, holds: (f) => f.outs.length >= 2 && !f.oesd },
  { name: 'wheel gutshot', words: /\bwheel gutshot\b/, holds: (f) => f.wheelGutshot && !f.oesd },
  { name: 'gutshot', words: /(?<!double |wheel )\bgutshot\b/, holds: (f) => f.outs.length === 1 },
  { name: 'backdoor straight draw', words: /\bbackdoor straight draws?\b/, holds: (f) => f.backdoorStraight },
  { name: 'backdoor flush draw', words: /\bbackdoor (?:nut )?(?:flush|spade|heart|diamond|club) draws?\b|\bbackdoor flush\b(?! came| got)/, holds: (f) => f.backdoorFlush },
  { name: 'backdoor draws', words: /\bbackdoor draws?\b(?! like)/, holds: (f) => f.backdoorFlush || f.backdoorStraight },
  { name: 'nut flush draw', words: /(?<!backdoor )\bnut flush draw\b/, holds: (f) => f.nutFlushDraw },
  { name: 'flush draw', words: /(?<!backdoor |nut |straight-)\bflush draw\b/, holds: (f) => f.flushDraw },
  { name: 'straight draw', words: /(?<!backdoor |open-ended |straight-flush )\bstraight draw\b/, holds: (f) => f.outs.length >= 1 },
  { name: 'two overcards', words: /\btwo overcards\b/, holds: (f) => f.overcards === 2 },
  { name: 'an overcard', words: /\b(?:an|one) overcard\b/, holds: (f) => f.overcards >= 1 },
  { name: 'top pair', words: /\btop pair\b/, holds: (f) => f.topPair && f.category <= 2, made: true },
  { name: 'second pair', words: /\b(?:second|middle) pair\b/, holds: (f) => f.secondPair && f.category <= 2, made: true },
  { name: 'bottom pair', words: /\bbottom pair\b/, holds: (f) => f.bottomPair && f.category <= 2, made: true },
  { name: 'overpair', words: /\boverpair\b/, holds: (f) => f.overpair && f.category <= 2, made: true },
  { name: 'set', words: /\b(?:a|the|top|middle|bottom) set\b/, holds: (f) => f.set, made: true },
  { name: 'trips', words: /\btrips\b|\btrip (?:twos|threes|fours|fives|sixes|sevens|eights|nines|tens|jacks|queens|kings|aces)\b/, holds: (f) => f.trips, made: true },
  { name: 'two pair', words: /\b(?:top )?two pair\b/, holds: (f) => f.category === 2, made: true },
  { name: 'flush, by its top card', words: new RegExp(`\\b${HIGH} flush\\b`), holds: (f, m) => f.flush && f.detail.toLowerCase().includes(`${m[1]} high`) },
  { name: 'straight, by its top card', words: new RegExp(`\\b${HIGH} straight\\b`), holds: (f, m) => f.straight && f.detail.toLowerCase().includes(`${m[1]} high`) },
  { name: 'high card', words: new RegExp(`\\b${HIGH}\\b(?! flush| straight)`), holds: (f) => f.highCard },
  { name: 'straight', words: /\bstraight\b(?! draw| flush|-flush)/, holds: (f) => f.straight, made: true },
  { name: 'flush', words: /(?<!backdoor |straight )\bflush\b(?! draw| line| board| card| came| got| is in)/, holds: (f) => f.flush, made: true },
  { name: 'full house', words: /\bfull house\b(?! outs)|\b(?:twos|threes|fours|fives|sixes|sevens|eights|nines|tens|jacks|queens|kings|aces) full\b/, holds: (f) => f.category === 6, made: true },
  { name: 'quads', words: /\bquads\b|\bfour of a kind\b/, holds: (f) => f.category === 7, made: true },
];

/** Words that say the hand is yours, and what may come between them and the claim. */
const OWNER =
  /(?:\byour\b|\byou (?:have|hold|flop|flopped|turn|turned|river|pick up|picked up|make|made|hit|keep|still have|are left with|’re left with)\b|\bgives you\b|\bleaves you\b|\bmakes your\b|\bcompletes your\b|\bpairs your\b|\bnow it is\b|^(?:still, |but )?(?:top|middle|second|bottom) pair(?:, top kicker)? (?:and|with)\b|\byou (?:\S+ ){0,5}with\b|\band (?:have|hold)\b)/g;
/** Once these come between, the claim is about someone else's hand ("you're ahead of flush draws"). */
const NOT_YOURS =
  /\b(?:he|she|his|her|they|their|them|theirs|ahead of|behind|beats?|loses? to|against|like|such as|than|fold|folds|calls? with|bets? with|raises? with|for|only|except|unless|if|any|every|where|completes|plus|range|blocks?|of|but|that makes|would)\b|\b[akqjt2-9]-[akqjt2-9]\b|[♠♥♦♣]/;

/** The claims in a sentence that are about your hand. */
function claimsAboutYou(sentence: string): { claim: Claim; m: RegExpExecArray }[] {
  const low = sentence.toLowerCase();
  const found: { claim: Claim; m: RegExpExecArray }[] = [];
  for (const claim of CLAIMS) {
    const m = claim.words.exec(low);
    if (!m) continue;
    const before = low.slice(0, m.index);
    let lastEnd = -1;
    for (const o of before.matchAll(OWNER)) {
      // "He beats you with..." is about his hand.
      if (/\bbeats? $/.test(low.slice(Math.max(0, o.index! - 7), o.index))) continue;
      lastEnd = o.index! + o[0].length;
    }
    // "Top pair, top kicker" at the start of a sentence about you.
    const opens = m.index === 0 || /^(?:still,|but|and|now|with) $/.test(before);
    if (lastEnd < 0 && !opens) continue;
    if (lastEnd >= 0) {
      const between = low.slice(lastEnd, m.index);
      if (NOT_YOURS.test(between) || /[;:]/.test(between) || between.length > 70) continue;
    }
    // "A nine or a king makes your straight" is what's to come.
    if (lastEnd >= 0 && /\b(?:a|an|any)\b[^.,;]* (?:makes|gives you|would)\b[^.]*$/.test(low.slice(0, lastEnd))) continue;
    found.push({ claim, m });
  }
  return found;
}

/** What a two-rank hand makes on the board, by ranks alone. */
function makesWithRanks(a: string, b: string, board: Card[]) {
  const ra = RANKS.indexOf(a as never) + 2;
  const rb = RANKS.indexOf(b as never) + 2;
  const br = board.map(rankOf);
  const all = [ra, rb, ...br];
  const high = straightHigh(withLowAce(all));
  const counts = new Map<number, number>();
  for (const r of all) counts.set(r, (counts.get(r) ?? 0) + 1);
  const trips = [...counts.values()].filter((n) => n >= 3).length;
  const pairs = [...counts.values()].filter((n) => n === 2).length;
  return {
    straight: high !== 0 && high !== straightHigh(withLowAce(br)),
    full: trips >= 1 && (pairs >= 1 || trips >= 2),
    set: ra === rb && br.includes(ra),
    twoPair: pairs >= 2 && (br.includes(ra) || br.includes(rb)),
  };
}

const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z0-9“])/);
const pretty = (cards: Card[]) => cards.map((c) => c[0].replace('T', '10') + SYMBOL[c[1]]).join(' ');

interface Piece {
  where: string;
  street: Street;
  text: string;
  /** Range text: it's about their hands, so only named hands are checked. */
  range?: boolean;
}

function piecesOf(h: PlayHand): Piece[] {
  const played = playHand(h);
  const last = (['preflop', 'flop', 'turn', 'river'] as Street[])[Math.min(3, Math.max(0, cardsOf(h.board).length - 2))];
  return [
    ...played.decisions.flatMap((d, i) => [
      { where: `move ${i + 1}`, street: d.street, text: d.say.why },
      ...(d.say.range ? [{ where: `move ${i + 1} range`, street: d.street, text: d.say.range, range: true }] : []),
    ]),
    { where: 'result', street: last, text: h.result },
  ];
}

const HAND = '([AKQJT2-9])-?([AKQJT2-9])';

describe('Play the hand: what the coach says about the cards', () => {
  it('matches your real cards on every street', () => {
    const wrong: string[] = [];
    for (const h of ALL_HANDS) {
      const hero = cardsOf(h.cards);
      const board = cardsOf(h.board);
      for (const p of piecesOf(h)) {
        if (p.street === 'preflop' || p.range) continue;
        const now = factsAt(hero, board, p.street);
        const prevStreet = PREV[p.street];
        const prev = prevStreet ? factsAt(hero, board, prevStreet) : null;
        for (const sentence of sentences(p.text)) {
          if (/\bthe other\b/.test(sentence)) continue;
          const missed = /\bmiss(?:es|ed)?\b|\bbusted\b/.test(sentence.toLowerCase());
          // The result looks back over the whole hand: a claim holds if it was true on any street.
          const streets: Street[] = p.where === 'result' ? (['flop', 'turn', 'river'] as Street[]).slice(0, Math.max(1, board.length - 2)) : [p.street];
          for (const { claim, m } of claimsAboutYou(sentence)) {
            // What your hand was at the end ("your ace-high lost") is read on the last street.
            const holdsSomewhere = (claim.name === 'high card' ? streets.slice(-1) : streets).some((st) => claim.holds(factsAt(hero, board, st), m));
            const ok = holdsSomewhere || (missed && !!prev && claim.holds(prev, m));
            if (!ok) wrong.push(`${h.id} [${p.where} ${p.street}] says ${claim.name}: “${sentence}” (you: ${pretty(hero)}, board ${pretty(board.slice(0, BOARD_LEN[p.street]))})`);
            else if (claim.made && prev && claim.holds(prev, m) && /\b(?:gives you|makes your|completes your)\b/.test(sentence.toLowerCase().slice(0, m.index)) && !missed)
              wrong.push(`${h.id} [${p.where} ${p.street}] says the card gives you ${claim.name}, but you had it already: “${sentence}”`);
          }
        }
        void now;
      }
    }
    if (wrong.length) throw new Error(`${wrong.length} wrong:\n${wrong.join('\n')}`);
  });

  it('names what other hands make correctly', () => {
    const wrong: string[] = [];
    for (const h of ALL_HANDS) {
      const full = cardsOf(h.board);
      for (const p of piecesOf(h)) {
        if (p.street === 'preflop') continue;
        const board = full.slice(0, BOARD_LEN[p.street]);
        const fail = (a: string, b: string, what: string, sentence: string) =>
          wrong.push(`${h.id} [${p.where} ${p.street}] says ${a}-${b} ${what} on ${pretty(board)}: “${sentence}”`);
        for (const sentence of sentences(p.text)) {
          // "makes 7-6 a straight", "the 8 makes T9", "gives J-T a straight"
          for (const m of sentence.matchAll(new RegExp(`\\b(?:makes|gives) ${HAND}\\b(?: (?:a |the )?(straight|wheel|full house|set|two pair)|(?=[.,;]|$))`, 'g'))) {
            const r = makesWithRanks(m[1], m[2], board);
            const what = m[3] ?? 'straight';
            const ok = /straight|wheel/.test(what) ? r.straight : /full/.test(what) ? r.full : /set/.test(what) ? r.set : r.twoPair;
            if (!ok) fail(m[1], m[2], `makes ${what}`, sentence);
          }
          // "straights like Q9 and 97", "a straight for 6-4 and 9-6"
          for (const m of sentence.matchAll(new RegExp(`\\bstraights? (?:like|for) (${HAND}(?:(?:, | and | or )${HAND})*)`, 'g')))
            for (const x of m[1].split(/, | and | or /)) {
              const [a, b] = x.replace('-', '').split('');
              if (!makesWithRanks(a, b, board).straight) fail(a, b, 'makes a straight', sentence);
            }
          // "straight draws like AT, KT and T8", "bluffs: J-T, Q-T, 6-4": none of them may already be a straight or better.
          for (const m of sentence.matchAll(new RegExp(`\\b(?:straight draws?|draws?|gutshots?|bluffs?)(?: like|:) (${HAND}(?:(?:, | and | or )${HAND})*)`, 'gi')))
            for (const x of m[1].split(/, | and | or /)) {
              const [a, b] = x.replace('-', '').split('');
              const r = makesWithRanks(a, b, board);
              if (r.straight || r.full || r.set) fail(a, b, 'is a draw or a bluff', sentence);
            }
        }
      }
    }
    if (wrong.length) throw new Error(`${wrong.length} wrong:\n${wrong.join('\n')}`);
  });

  it('calls every hand shown or named in the result what it really is', () => {
    const wrong: string[] = [];
    const PAIR = /(10|[2-9AKQJ])([♠♥♦♣])(10|[2-9AKQJ])([♠♥♦♣])/g;
    const BACK: Record<string, string> = { '♠': 's', '♥': 'h', '♦': 'd', '♣': 'c' };
    const card = (r: string, s: string) => `${r === '10' ? 'T' : r}${BACK[s]}` as Card;
    for (const h of ALL_HANDS) {
      const board = cardsOf(h.board);
      const yours = new Set([...cardsOf(h.cards), ...board]);
      const hands = new Map<string, Card[]>();
      for (const c of Object.values(h.shown ?? {})) hands.set(c, cardsOf(c));
      for (const m of h.result.matchAll(PAIR)) {
        const theirs = [card(m[1], m[2]), card(m[3], m[4])];
        for (const c of theirs) if (yours.has(c)) wrong.push(`${h.id} [result] names ${m[0]}, but ${pretty([c])} is yours or on the board`);
        hands.set(theirs.join(''), theirs);
      }
      for (const theirs of hands.values()) {
        const sym = theirs.map((c) => c[0].replace('T', '10') + SYMBOL[c[1]]);
        const r = theirs.map((c) => c[0]);
        const names = [sym.join(''), `${r[0]}-${r[1]}`, `${r[1]}-${r[0]}`, `${r[0]}${r[1]}`, `${r[1]}${r[0]}`];
        const streets = (['flop', 'turn', 'river'] as Street[]).slice(0, Math.max(1, board.length - 2));
        for (const sentence of sentences(h.result)) {
          if (/\bthe other\b/.test(sentence)) continue;
          const at = Math.max(...names.map((n) => sentence.indexOf(n)));
          if (at < 0) continue;
          // What's said about their cards: from the cards to where the sentence turns to you.
          const clause = sentence.slice(at).split(/(?:[,;.]? (?:and|but|so) |[,;.] )(?=your\b|you\b)|\.(?: |$)/i)[0].toLowerCase();
          const missed = /\bmiss(?:es|ed)?\b|\bbusted\b/.test(clause);
          for (const claim of CLAIMS) {
            const m = claim.words.exec(clause);
            if (!m || claim.name === 'high card') continue;
            const ok = streets.some((st) => claim.holds(factsAt(theirs, board, st), m)) || (missed && streets.length > 1 && claim.holds(factsAt(theirs, board, streets[streets.length - 2]), m));
            if (!ok) wrong.push(`${h.id} [result] says ${sym.join('')} has ${claim.name}: “${sentence}” (board ${pretty(board)}: ${describeHand([...theirs, ...board]).detail})`);
          }
        }
      }
    }
    if (wrong.length) throw new Error(`${wrong.length} wrong:\n${wrong.join('\n')}`);
  });
});
