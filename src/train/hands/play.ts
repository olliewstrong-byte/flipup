// Play the hand: real hands from coaches' breakdowns, played through street by street with a decision every time it
// is your turn. A hand is written as a short script per street ("UTG r1500, SB r4200, BB f, UTG c"); this file plays
// it back in real turn order, posts the antes and blinds, folds the seats that aren't in the hand when their turn
// comes, keeps every stack and the pot, and turns the hand into a list of events (a post, a deal, a move, the bets
// going in, a street, the showdown) with the table as it stands after each one. Each of your moves becomes a
// decision: the choices you had (fold, call, raise; check or bet) worked out from the bet you faced, the one made in
// the hand as the answer, and the coach's reasoning.
//
// A script move is `<seat> <move>`: f (fold), x (check), c (call), b<chips> (bet), r<chips> (raise to that much on the
// street), ai (all in), and X for your check when it isn't asked as a decision (checking to the bettor before the
// bet you then face). A move out of turn throws, so a script that doesn't add up never ships.

import { scoreHand } from '../../game/evaluate';
import type { Card } from '../../game/cards';

export type Pos = 'UTG' | 'UTG1' | 'MP' | 'LJ' | 'HJ' | 'CO' | 'BTN' | 'SB' | 'BB';
export type Street = 'preflop' | 'flop' | 'turn' | 'river';
export const STREETS: Street[] = ['preflop', 'flop', 'turn', 'river'];

/** The seats at a table of each size, in the order they sit (the first to act preflop first). */
export const TABLE_SEATS: Record<number, Pos[]> = {
  9: ['UTG', 'UTG1', 'MP', 'LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB'],
  8: ['UTG', 'UTG1', 'LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB'],
  7: ['UTG', 'LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB'],
  6: ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB'],
  5: ['UTG', 'CO', 'BTN', 'SB', 'BB'],
  4: ['CO', 'BTN', 'SB', 'BB'],
  3: ['BTN', 'SB', 'BB'],
  // Heads-up: the small blind is the button, first to act before the flop and last after it.
  2: ['SB', 'BB'],
};

export const SEAT_NAME: Record<Pos, string> = {
  UTG: 'UTG',
  UTG1: 'UTG+1',
  MP: 'MP',
  LJ: 'LJ',
  HJ: 'HJ',
  CO: 'CO',
  BTN: 'BTN',
  SB: 'SB',
  BB: 'BB',
};

/** The seat in words, for sentences ("the big blind"). */
export const SEAT_WORDS: Record<Pos, string> = {
  UTG: 'under the gun',
  UTG1: 'under the gun +1',
  MP: 'middle position',
  LJ: 'the lojack',
  HJ: 'the hijack',
  CO: 'the cutoff',
  BTN: 'the button',
  SB: 'the small blind',
  BB: 'the big blind',
};

export interface HandSeat {
  stack: number;
  /** How they play, in a few words ("Tight regular", "Loose amateur"). Never a name. */
  type?: string;
}

/** What the coach says about one of your moves. */
export interface Say {
  /** Why this was the play: the reasoning, in our words, a sentence or three. */
  why: string;
  /** Their range at that moment, in words. */
  range?: string;
  /** Other choices the coach said were fine too (`size` means a different size of the same move). */
  ok?: MoveKind[];
}

export interface PlayHand {
  id: string;
  /** Shown once the hand is over, so it never gives the answer away. */
  title: string;
  /** What it teaches, for the list ("Thin value", "Bluff-catching"). */
  theme: string;
  format: 'cash' | 'tournament';
  /** How many seats at the table. */
  table: number;
  sb: number;
  bb: number;
  /** Every player's ante. */
  ante?: number;
  /** A big blind ante, posted by the big blind for everyone. */
  bbAnte?: number;
  /** Under the gun's straddle. */
  straddle?: number;
  /**
   * Live games with more than two blinds or more than one straddle: every forced bet in the order it's posted, in
   * place of `sb`, `bb` and `straddle` (which still name the stakes: `bb` is what stacks are counted in).
   */
  posts?: [Pos, number][];
  hero: Pos;
  /** Your two cards, "Ts8s". */
  cards: string;
  /** Everyone in the hand, you included, with their stack. Seats not listed fold before the flop. */
  seats: Partial<Record<Pos, HandSeat>>;
  /** Anything you'd know at the table that the seats don't say (a read, the stage of the tournament). */
  setup?: string;
  pre: string;
  flop?: string;
  turn?: string;
  river?: string;
  /** Every board card dealt, in order ("Qc7d6d7cKs"). */
  board?: string;
  /** One for each of your moves, in order. */
  says: Say[];
  /** Cards shown at the end. */
  shown?: Partial<Record<Pos, string>>;
  /** Who took the pot, when it went to a showdown and the cards that won aren't all shown. */
  winner?: Pos | Pos[];
  /** How it ended, a sentence or two. */
  result: string;
  /** The one thing to remember. */
  takeaway: string;
}

export type MoveKind = 'fold' | 'check' | 'call' | 'bet' | 'raise' | 'size';

/** A move as made: `to` is the player's whole bet on the street afterwards, `added` the chips it put in. */
export interface Move {
  kind: Exclude<MoveKind, 'size'>;
  to: number;
  added: number;
  allIn: boolean;
}

export interface SeatView {
  stack: number;
  /** Chips in front of the seat this street. */
  bet: number;
  folded: boolean;
  allIn: boolean;
  /** The seat's last move this street, for its pill ("Raise 1,500"). */
  last?: string;
  inHand: boolean;
}

export interface TableView {
  street: Street;
  /** Chips already in the middle (bets this street not counted). */
  pot: number;
  board: Card[];
  seats: Partial<Record<Pos, SeatView>>;
  /** Whose move it is, or who just moved. */
  acting?: Pos;
  /** Cards turned face up. */
  shown: Partial<Record<Pos, [Card, Card]>>;
  winners: Pos[];
}

export type HandEvent =
  | { kind: 'post'; pos: Pos; what: 'ante' | 'blind'; amount: number }
  | { kind: 'deal' }
  | { kind: 'act'; pos: Pos; move: Move; auto: boolean; decision?: number }
  | { kind: 'collect'; returned?: { pos: Pos; amount: number } }
  | { kind: 'board'; street: Street; cards: Card[] }
  | { kind: 'show' }
  | { kind: 'win'; winners: Pos[]; amount: number };

export interface Choice {
  kind: Exclude<MoveKind, 'size'>;
  to: number;
  allIn: boolean;
  label: string;
}

export interface Decision {
  /** Which event it is (the move as made in the hand). */
  event: number;
  street: Street;
  toCall: number;
  /** The pot you're playing for at that moment, bets in front of players included. */
  pot: number;
  stack: number;
  choices: Choice[];
  /** The move made in the hand. */
  answer: Choice;
  say: Say;
}

export interface PlayedHand {
  hand: PlayHand;
  seats: Pos[];
  events: HandEvent[];
  /** The table after each event (`views[i]` after `events[i]`); `start` before any. */
  views: TableView[];
  start: TableView;
  decisions: Decision[];
}

// ── Reading a hand ──────────────────────────────────────────────────────────

export function cardsOf(s: string | undefined): Card[] {
  if (!s) return [];
  const out = s.match(/[2-9TJQKA][shdc]/g) ?? [];
  if (out.join('') !== s.replace(/\s+/g, '')) throw new Error(`Bad cards "${s}"`);
  return out;
}

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** "Raise 1,500", "Call", "All in 6,075". */
export function moveWords(m: Move): string {
  if (m.kind === 'fold') return 'Fold';
  if (m.kind === 'check') return 'Check';
  if (m.allIn) return `All in ${fmt(m.to)}`;
  if (m.kind === 'call') return `Call ${fmt(m.to)}`;
  return `${m.kind === 'bet' ? 'Bet' : 'Raise'} ${fmt(m.to)}`;
}

/** A choice on a button: "Raise to 4,200", "Call 1,500", "All in 21,730". */
function choiceLabel(kind: Choice['kind'], to: number, toCall: number, allIn: boolean, stackLeft: number): string {
  if (kind === 'fold') return 'Fold';
  if (kind === 'check') return 'Check';
  if (allIn) return `All in ${fmt(stackLeft)}`;
  if (kind === 'call') return `Call ${fmt(toCall)}`;
  return kind === 'bet' ? `Bet ${fmt(to)}` : `Raise to ${fmt(to)}`;
}

/** Two significant figures, so a made-up size reads like one a player would pick. */
export function niceChips(x: number, bb: number): number {
  if (x <= bb) return bb;
  const digits = Math.floor(Math.log10(x)) + 1;
  const step = Math.max(1, 10 ** Math.max(0, digits - 2));
  return Math.round(x / step) * step;
}

interface Seat {
  pos: Pos;
  stack: number;
  bet: number;
  total: number;
  folded: boolean;
  allIn: boolean;
  inHand: boolean;
  acted: boolean;
  last?: string;
}

/** Plays a hand through. Throws on anything that doesn't add up (a move out of turn, a check facing a bet...). */
export function playHand(hand: PlayHand): PlayedHand {
  const order = TABLE_SEATS[hand.table];
  if (!order) throw new Error(`${hand.id}: no ${hand.table}-handed table`);
  for (const p of Object.keys(hand.seats) as Pos[]) if (!order.includes(p)) throw new Error(`${hand.id}: no ${p} at a ${hand.table}-handed table`);
  if (!hand.seats[hand.hero]) throw new Error(`${hand.id}: your seat ${hand.hero} has no stack`);
  const heroCards = cardsOf(hand.cards);
  if (heroCards.length !== 2) throw new Error(`${hand.id}: you need two cards`);
  const board = cardsOf(hand.board);
  const seen = new Set<string>();
  for (const c of [...heroCards, ...board, ...Object.values(hand.shown ?? {}).flatMap((s) => cardsOf(s))]) {
    if (seen.has(c)) throw new Error(`${hand.id}: ${c} is dealt twice`);
    seen.add(c);
  }

  const deep = Math.max(...Object.values(hand.seats).map((s) => s!.stack));
  const seats: Seat[] = order.map((pos) => ({
    pos,
    stack: hand.seats[pos]?.stack ?? deep,
    bet: 0,
    total: 0,
    folded: false,
    allIn: false,
    inHand: !!hand.seats[pos],
    acted: false,
  }));
  const at = (p: Pos) => seats.find((s) => s.pos === p)!;
  let pot = 0;
  let street: Street = 'preflop';
  let boardNow: Card[] = [];
  let acting: Pos | undefined;
  const shown: Partial<Record<Pos, [Card, Card]>> = {};
  let winners: Pos[] = [];

  const snapshot = (): TableView => ({
    street,
    pot,
    board: boardNow.slice(),
    seats: Object.fromEntries(
      seats.map((s) => [s.pos, { stack: s.stack, bet: s.bet, folded: s.folded, allIn: s.allIn, last: s.last, inHand: s.inHand }]),
    ),
    acting,
    shown: { ...shown },
    winners: winners.slice(),
  });

  const start = snapshot();
  const events: HandEvent[] = [];
  const views: TableView[] = [];
  const push = (e: HandEvent) => {
    events.push(e);
    views.push(snapshot());
  };

  const put = (s: Seat, chips: number) => {
    const n = Math.min(chips, s.stack);
    s.stack -= n;
    s.bet += n;
    s.total += n;
    if (s.stack === 0) s.allIn = true;
    return n;
  };

  // Antes, then the blinds, then the straddle.
  if (hand.ante) for (const s of seats) {
    const n = Math.min(hand.ante, s.stack);
    s.stack -= n;
    s.total += n;
    pot += n;
    push({ kind: 'post', pos: s.pos, what: 'ante', amount: n });
  }
  if (hand.bbAnte) {
    const s = at('BB');
    const n = Math.min(hand.bbAnte, s.stack);
    s.stack -= n;
    s.total += n;
    pot += n;
    push({ kind: 'post', pos: 'BB', what: 'ante', amount: n });
  }
  const posts: [Pos, number][] = hand.posts ?? [
    ['SB', hand.sb],
    ['BB', hand.bb],
    ...(hand.straddle ? ([[order[0], hand.straddle]] as [Pos, number][]) : []),
  ];
  for (const [p, n] of posts) {
    if (!order.includes(p)) throw new Error(`${hand.id}: no ${p} to post a blind`);
    put(at(p), n);
    push({ kind: 'post', pos: p, what: 'blind', amount: n });
  }
  let currentBet = Math.max(...posts.map(([, n]) => n));
  let minRaise = currentBet;
  // Preflop starts with the seat after the last one to post.
  const firstPre = (order.indexOf(posts[posts.length - 1][0]) + 1) % order.length;
  push({ kind: 'deal' });

  const decisions: Decision[] = [];
  let heroMoves = 0;
  const live = () => seats.filter((s) => !s.folded);
  const canAct = (s: Seat) => !s.folded && !s.allIn;
  const needs = (s: Seat) => canAct(s) && (!s.acted || s.bet < currentBet);
  // The seat whose turn it is, looking round the table from `cursor`. Nobody acts once at most one player can still
  // bet and they have matched what's in front of them.
  let cursor = 0;
  const nextToAct = (): Seat | undefined => {
    if (live().length < 2) return undefined;
    const able = live().filter(canAct).length;
    for (let i = 0; i < seats.length; i++) {
      const s = seats[(cursor + i) % seats.length];
      if (!needs(s)) continue;
      if (able <= 1 && s.bet >= currentBet) return undefined;
      cursor = (cursor + i) % seats.length;
      return s;
    }
    return undefined;
  };

  const apply = (s: Seat, written: string, auto: boolean) => {
    // `X` is your check when nothing is asked (out of position, before the bet you then face).
    const quiz = written !== 'X';
    const token = written === 'X' ? 'x' : written;
    const toCall = Math.max(0, currentBet - s.bet);
    let move: Move;
    if (token === 'f') {
      s.folded = true;
      move = { kind: 'fold', to: s.bet, added: 0, allIn: false };
    } else if (token === 'x') {
      if (toCall > 0) throw new Error(`${hand.id}: ${s.pos} checks facing ${toCall} on the ${street}`);
      move = { kind: 'check', to: s.bet, added: 0, allIn: false };
    } else if (token === 'c') {
      if (toCall === 0) throw new Error(`${hand.id}: ${s.pos} calls nothing on the ${street} (write x)`);
      const added = put(s, toCall);
      move = { kind: 'call', to: s.bet, added, allIn: s.allIn };
    } else {
      const m = /^(b|r|ai)(\d*)$/.exec(token);
      if (!m) throw new Error(`${hand.id}: can't read "${token}"`);
      const want = m[1] === 'ai' ? s.bet + s.stack : Number(m[2]);
      if (m[1] !== 'ai' && !(want > 0)) throw new Error(`${hand.id}: "${token}" needs a size`);
      if (m[1] === 'b' && currentBet > 0 && street !== 'preflop') throw new Error(`${hand.id}: ${s.pos} bets into a bet on the ${street} (write r)`);
      const before = s.bet;
      const added = put(s, Math.max(0, want - s.bet));
      if (s.bet <= currentBet) {
        // All in for no more than the bet: a call.
        if (!s.allIn) throw new Error(`${hand.id}: ${s.pos} raises to ${want}, not above ${currentBet}`);
        move = { kind: currentBet > before ? 'call' : 'check', to: s.bet, added, allIn: true };
      } else {
        const raise = s.bet - currentBet;
        if (raise < minRaise && !s.allIn) throw new Error(`${hand.id}: ${s.pos}'s raise to ${s.bet} is under the minimum`);
        if (raise >= minRaise) {
          minRaise = raise;
          for (const o of seats) if (o !== s) o.acted = false;
        }
        move = { kind: currentBet === 0 ? 'bet' : 'raise', to: s.bet, added, allIn: s.allIn };
        currentBet = s.bet;
      }
    }
    s.acted = true;
    s.last = moveWords(move);
    acting = s.pos;
    let decision: number | undefined;
    if (s.pos === hand.hero && !auto && quiz) {
      const say = hand.says[heroMoves];
      if (!say) throw new Error(`${hand.id}: no coach's note for your move ${heroMoves + 1} (${street})`);
      decision = decisions.length;
      const answerable = seats.some((o) => o !== s && o.inHand && !o.folded && !o.allIn);
      decisions.push(decide(hand, street, move, toCall, potBefore, stackBefore, currentBefore, minRaiseBefore, say, events.length, betsBefore, answerable));
      heroMoves++;
    }
    push({ kind: 'act', pos: s.pos, move, auto, decision });
  };
  // What the table looked like just before your move, for the choices.
  let potBefore = 0;
  let stackBefore = 0;
  let currentBefore = 0;
  let minRaiseBefore = 0;
  let betsBefore = 0;

  const collect = () => {
    if (!seats.some((s) => s.bet > 0)) {
      for (const s of seats) s.acted = false;
      currentBet = 0;
      minRaise = hand.bb;
      acting = undefined;
      return;
    }
    const bets = seats.map((s) => s.bet).sort((a, b) => b - a);
    let returned: { pos: Pos; amount: number } | undefined;
    if (bets[0] > bets[1]) {
      const top = seats.find((s) => s.bet === bets[0])!;
      const amount = bets[0] - bets[1];
      top.stack += amount;
      top.bet -= amount;
      top.total -= amount;
      if (top.stack > 0) top.allIn = false;
      returned = { pos: top.pos, amount };
    }
    for (const s of seats) {
      pot += s.bet;
      s.bet = 0;
      s.acted = false;
      s.last = s.folded ? s.last : undefined;
    }
    currentBet = 0;
    minRaise = hand.bb;
    acting = undefined;
    push({ kind: 'collect', returned });
  };

  const scripts: Record<Street, string | undefined> = { preflop: hand.pre, flop: hand.flop, turn: hand.turn, river: hand.river };
  const dealt = { flop: 3, turn: 4, river: 5 } as const;
  let over = false;
  for (const st of STREETS) {
    street = st;
    const tokens = (scripts[st] ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (over) {
      if (tokens.length) throw new Error(`${hand.id}: moves on the ${st} after the hand is over`);
      continue;
    }
    if (st !== 'preflop') {
      const want = dealt[st];
      if (board.length < want) {
        if (tokens.length) throw new Error(`${hand.id}: moves on the ${st} but no ${st} card`);
        break; // an all in whose run-out wasn't shown
      }
      boardNow = board.slice(0, want);
      push({ kind: 'board', street: st, cards: board.slice(st === 'flop' ? 0 : want - 1, want) });
      cursor = seats.findIndex((s) => s.pos === (hand.table === 2 ? 'BB' : 'SB'));
    } else cursor = firstPre;
    for (const token of tokens) {
      const [who, what] = token.split(/\s+/);
      const pos = who as Pos;
      if (!order.includes(pos)) throw new Error(`${hand.id}: no seat "${who}"`);
      for (;;) {
        const next = nextToAct();
        if (!next) throw new Error(`${hand.id}: ${who} moves on the ${st} but nobody is left to act`);
        if (next.pos === pos) break;
        if (next.inHand) throw new Error(`${hand.id}: ${who} moves out of turn on the ${st} (${next.pos} is next)`);
        apply(next, 'f', true);
      }
      const s = at(pos);
      potBefore = pot + seats.reduce((a, o) => a + o.bet, 0);
      stackBefore = s.stack;
      currentBefore = currentBet;
      minRaiseBefore = minRaise;
      betsBefore = s.bet;
      apply(s, what, false);
      cursor = (seats.indexOf(s) + 1) % seats.length;
    }
    // Seats not in the hand that still have to act fold; anyone in it who still has to act means a move is missing.
    for (;;) {
      const next = nextToAct();
      if (!next) break;
      if (next.inHand) throw new Error(`${hand.id}: the ${st} isn't finished (${next.pos} still to act)`);
      apply(next, 'f', true);
    }
    collect();
    if (live().length < 2) over = true;
  }
  if (heroMoves !== hand.says.length) throw new Error(`${hand.id}: ${hand.says.length} notes for ${heroMoves} moves`);

  // The end: one player left takes the pot; otherwise the cards are shown.
  const left = live();
  if (left.length === 1) winners = [left[0].pos];
  else {
    for (const [p, c] of Object.entries(hand.shown ?? {}) as [Pos, string][]) {
      const cs = cardsOf(c);
      if (cs.length !== 2) throw new Error(`${hand.id}: ${p} shows ${c}`);
      shown[p] = [cs[0], cs[1]];
    }
    acting = undefined;
    push({ kind: 'show' });
    // Your own cards are always known to you; theirs only when shown.
    const cardsAt = (p: Pos) => (p === hand.hero ? heroCards : shown[p]);
    const given = hand.winner ? (Array.isArray(hand.winner) ? hand.winner : [hand.winner]) : undefined;
    const known = left.filter((s) => cardsAt(s.pos));
    if (board.length === 5 && known.length === left.length) {
      const scores = known.map((s) => ({ pos: s.pos, score: scoreHand([...cardsAt(s.pos)!, ...board]) }));
      const best = Math.max(...scores.map((x) => x.score));
      winners = scores.filter((x) => x.score === best).map((x) => x.pos);
      if (given && given.slice().sort().join() !== winners.slice().sort().join())
        throw new Error(`${hand.id}: the cards say ${winners.join(' and ')} won, not ${given.join(' and ')}`);
    } else if (given) winners = given;
    else throw new Error(`${hand.id}: a showdown with cards not shown needs a winner`);
  }
  push({ kind: 'win', winners, amount: pot });
  return { hand, seats: order, events, views, start, decisions };
}

/** True when the hand asks you something before the flop, on the flop, the turn and the river. */
export function asksEveryStreet(hand: PlayHand): boolean {
  const asked = new Set(playHand(hand).decisions.map((d) => d.street));
  return STREETS.every((s) => asked.has(s));
}

/** Your choices at a move, and the one made in the hand. */
function decide(
  hand: PlayHand,
  street: Street,
  move: Move,
  toCall: number,
  pot: number,
  stack: number,
  currentBet: number,
  minRaise: number,
  say: Say,
  event: number,
  bet: number,
  answerable: boolean,
): Decision {
  const all = bet + stack; // the most you can have in front of you
  const mk = (kind: Choice['kind'], to: number): Choice => {
    const allIn = kind !== 'fold' && kind !== 'check' && to >= all;
    const t = Math.min(to, all);
    return { kind, to: t, allIn, label: choiceLabel(kind, t, Math.min(toCall, stack), allIn, all) };
  };
  const answer = mk(move.kind, move.to);
  const choices: Choice[] = [];
  const legalRaise = (to: number) => Math.max(to, currentBet + minRaise);
  if (toCall === 0) {
    choices.push(mk('check', bet));
    const raising = street === 'preflop' || currentBet > 0; // the big blind's option preflop
    const kind = raising ? 'raise' : 'bet';
    if (raising && move.kind === 'raise') choices.push(answer); // check or raise, the size as played
    else if (move.kind === 'bet' || move.kind === 'raise') {
      const frac = (move.to - bet) / pot;
      const other = niceChips(pot * (frac <= 0.55 ? 0.8 : 0.33), hand.bb);
      const pair = [answer, mk(kind, Math.min(legalRaise(other), all))].sort((a, b) => a.to - b.to);
      for (const c of pair) if (!choices.some((x) => x.kind === c.kind && x.to === c.to)) choices.push(c);
    } else if (raising) choices.push(mk('raise', legalRaise(niceChips(currentBet * 3.5, hand.bb))));
    else {
      choices.push(mk('bet', niceChips(pot * 0.33, hand.bb)));
      choices.push(mk('bet', niceChips(pot * 0.75, hand.bb)));
    }
  } else {
    choices.push(mk('fold', bet));
    choices.push(mk('call', bet + toCall));
    // Facing an all-in with nobody left to answer a raise, the only choices are fold and call.
    if (stack > toCall && answerable) {
      if (move.kind === 'raise' || (move.kind === 'bet' && move.allIn)) choices.push(answer.kind === 'raise' ? answer : mk('raise', move.to));
      else {
        choices.push(mk('raise', legalRaise(niceChips(currentBet * 3, hand.bb))));
      }
    }
  }
  // Two buttons that come to the same chips are one.
  const unique: Choice[] = [];
  for (const c of choices) if (!unique.some((u) => u.kind === c.kind && u.to === c.to)) unique.push(c);
  if (!unique.some((u) => same(u, answer))) throw new Error(`${hand.id}: the move made (${answer.label}) isn't a choice`);
  // Facing a bet bigger than your stack, only what you can call counts, for the to-call line and the pot.
  const over = Math.max(0, toCall - stack);
  return { event, street, toCall: toCall - over, pot: pot - over, stack, choices: unique, answer, say };
}

function same(a: Choice, b: Choice) {
  return a.kind === b.kind && (a.to === b.to || (a.allIn && b.allIn));
}

export type Verdict = 'best' | 'size' | 'ok' | 'miss';

/**
 * How a choice compares with the move made in the hand: `best` is the same move, `size` the same move at another
 * size, `ok` a choice the coach said was fine too, `miss` anything else.
 */
export function verdict(d: Decision, c: Choice): Verdict {
  if (same(c, d.answer)) return 'best';
  if (d.say.ok?.includes(c.kind)) return 'ok';
  const aggressive = (k: Choice['kind']) => k === 'bet' || k === 'raise';
  return aggressive(c.kind) && aggressive(d.answer.kind) ? 'size' : 'miss';
}

/** Counts as a good answer. */
export const goodVerdict = (v: Verdict) => v !== 'miss';

/** Your seat in words; heads-up the small blind is the button. */
export function seatWords(h: PlayHand, p: Pos): string {
  return h.table === 2 && p === 'SB' ? 'the button' : SEAT_WORDS[p];
}

/** Whether the seat holds the dealer button. */
export const hasButton = (h: PlayHand, p: Pos) => p === 'BTN' || (h.table === 2 && p === 'SB');

/** The game in a line: "Tournament · 250/500, 75 ante · 9-handed". */
export function gameLine(h: PlayHand): string {
  const blinds = h.posts ? h.posts.map(([, n]) => fmt(n)).join('/') : `${fmt(h.sb)}/${fmt(h.bb)}${h.straddle ? `/${fmt(h.straddle)}` : ''}`;
  const extra = h.ante ? `, ${fmt(h.ante)} ante` : h.bbAnte ? `, ${fmt(h.bbAnte)} big blind ante` : '';
  return `${h.format === 'cash' ? 'Cash game' : 'Tournament'} · ${blinds}${extra} · ${h.table === 2 ? 'heads-up' : `${h.table}-handed`}`;
}

/** Chips as big blinds, for the stack line ("120bb"). */
export function inBlinds(chips: number, bb: number): string {
  const n = chips / bb;
  return `${n >= 10 ? Math.round(n) : Math.round(n * 10) / 10}bb`;
}

export { fmt as chips };
