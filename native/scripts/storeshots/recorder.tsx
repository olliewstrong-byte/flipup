// App Store screenshots' recorder: walks the app through the listing's screens (docs/APP_STORE.md, "Screenshots")
// and at each one asks the Mac running the iPhone simulator for a picture (`host.mjs`, `xcrun simctl io screenshot`).
// Tables are real bots-only tables played like a person (checks or calls, never folds; throws away, hits and votes
// when the game asks), so every picture is the app as it is. It never ships: `install.mjs` copies it into src/ and
// mounts it on the root layout only for the shooting build in .github/workflows/store-shots.yml.
import { router } from 'expo-router';
import { useEffect } from 'react';

import { DEFAULT_SETTINGS, LAB_FACES, options, rankOf, strengthVsRandom, toTableTime, VARIANTS, withVariant, type Game, type Hand, type Variant } from '@/engine';
import { newLabBot, saveLabBot } from '@/state/bot-lab';
import { setPremium } from '@/state/premium';
import { saveLastHand } from '@/state/replays';
import { currentTable, dispatch, leaveTable, me, openLocalTable } from '@/state/session';
import { save } from '@/state/storage';

const HOST = 'http://127.0.0.1:8124';
const sleep = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));

async function call(path: string, params: Record<string, string | number> = {}): Promise<string> {
  const q = Object.entries(params)
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join('&');
  try {
    return await (await fetch(`${HOST}${path}?${q}`)).text();
  } catch {
    return '';
  }
}
const log = (msg: string) => call('/log', { msg });
const shot = (name: string) => call('/shot', { name });

export function StoreRecorder() {
  useEffect(() => {
    void run();
  }, []);
  return null;
}

/** What a table scene waits for before its picture; `null` from `ready` means keep playing. */
interface TableScene {
  name: string;
  variant: Variant;
  bots: number;
  /** True at the moment worth a picture. */
  ready: (h: Hand, g: Game, mine: string) => boolean;
  /** Wait this long after `ready` first holds (a roll landing, a bubble filling in). */
  settle?: number;
  /** Give up and take what's on screen after this long. */
  budget?: number;
}

const myTurn = (h: Hand, mine: string) => !h.result && h.toAct === mine;
const SCENES: TableScene[] = [
  // Texas Hold'em with the bots talking: the flop on your turn.
  { name: '02-holdem', variant: 'holdem', bots: 5, ready: (h, _g, m) => myTurn(h, m) && h.board.length >= 3, settle: 1600 },
  // Die on the River: the roll over the table, caught as the die lands.
  { name: '03-dice-roll', variant: 'dice', bots: 4, ready: (h) => !!h.dice, settle: 4300 },
  // Crucifix: the cross on the felt, your turn on the river so the buttons show.
  { name: '04-crucifix', variant: 'crucifix', bots: 5, ready: (h, _g, m) => myTurn(h, m) && h.street === 'river' },
  // Haunted Pot: a showdown with the ghost's cards turned up (its second card turns 0.8s after the first).
  { name: '05-haunted-pot', variant: 'ghost', bots: 4, ready: (h) => !!h.result && h.seats.filter((s) => !s.folded).length > 1, settle: 2600 },
];

/** The Play the hand hand for the picture: its turn decision's coaching fits the screen. */
const HAND_ID = 'k9dd-folding-trips';
/** The Theory section for the picture: Bluffing, "Semi-bluffs: two ways to win". */
const THEORY = { chapter: 'bluffing', section: 1 };
/** Hands played at a fast table first, so Stats has real numbers. */
const STATS_HANDS = 45;

type Shoot = { phase: string; decision?: { street: string; answer: unknown; choices: unknown[] }; start: () => void; choose: (c: unknown) => void; carryOn: () => void };
const handPlayer = (): Shoot | undefined => (globalThis as { __storeHand?: Shoot }).__storeHand;

let started = false;
async function run(): Promise<void> {
  if (started) return;
  started = true;
  // A first-time player's prompts would cover the screens: the rules card, the hand tools tip, the rating prompt.
  save('flipup.rulesseen', VARIANTS.map((v) => v.id));
  save('flipup.handtoolstip', true);
  save('flipup.reviewasked', true);
  save('flipup.muted', true);
  save('flipup.profile', { name: 'Alex', emoji: '😎' });
  await sleep(5000);
  const only = (await call('/only')).split(',').filter(Boolean);
  const wanted = (name: string) => !only.length || only.some((o) => name.startsWith(o));
  // The store check at launch finds no subscription on a simulator and turns Premium off: turn it on once it's done.
  await sleep(15000);
  setPremium(true);

  // Real numbers for Stats: a fast bots-only table, played with a simple sensible strategy.
  if (wanted('09')) {
    save('flipup.talk', 'off');
    save('flipup.fast', true);
    try {
      await statsHands();
    } catch (e) {
      await log(`stats hands: failed, ${(e as Error).message}`);
    }
    save('flipup.fast', false);
  }
  save('flipup.talk', 'chatty');

  for (const scene of SCENES) {
    if (!wanted(scene.name)) continue;
    try {
      await tableScene(scene);
    } catch (e) {
      await log(`${scene.name}: failed, ${(e as Error).message}`);
    }
  }
  leaveTable();
  setPremium(true);
  // Home's game swiper on a mini game.
  if (wanted('01')) {
    for (const game of ['dice', 'ghost', 'pineapple'] as Variant[]) {
      await page(`01-home-${game}`, () => {
        save('flipup.homegame', game);
        router.dismissAll();
        router.replace('/');
      }, 3500);
    }
  }
  // Play the hand: the coach's reasoning on the turn, then the end of the hand.
  if (wanted('06')) {
    try {
      await playTheHand();
    } catch (e) {
      await log(`06: failed, ${(e as Error).message}`);
    }
  }
  // Theory: a section with its worked examples, the first one's answer open, at a few scroll positions.
  if (wanted('07')) {
    save('flipup.theorybook', { sections: {}, done: {}, best: {}, last: { chapter: THEORY.chapter, section: THEORY.section } });
    for (const y of [0, 450, 750, 1050]) {
      (globalThis as { __storeOffset?: { x: number; y: number } }).__storeOffset = { x: 0, y };
      await page(`07-theory-${y}`, () => router.push(`/theory/${THEORY.chapter}`), 3500);
    }
    (globalThis as { __storeOffset?: unknown }).__storeOffset = undefined;
    await page('07-theory-index', () => router.push('/theory'), 3500);
  }
  // Bot Lab: a few bots made, the list and one in the editor.
  if (wanted('08')) {
    const made = [
      { name: 'Raccoon Ray', emoji: '🦝', dials: { hands: 8, aggression: 9, bluffing: 8, calling: 4, skill: 7 } },
      { name: 'The Owl', emoji: '🦉', dials: { hands: 3, aggression: 6, bluffing: 3, calling: 3, skill: 10 } },
      { name: 'Sloth', emoji: '🦥', dials: { hands: 7, aggression: 1, bluffing: 1, calling: 10, skill: 3 } },
      { name: 'Wolfie', emoji: '🐺', dials: { hands: 5, aggression: 8, bluffing: 6, calling: 5, skill: 9 } },
      { name: 'Flamingo', emoji: '🦩', dials: { hands: 9, aggression: 5, bluffing: 9, calling: 7, skill: 5 } },
      { name: 'Croc', emoji: '🐊', dials: { hands: 2, aggression: 3, bluffing: 2, calling: 2, skill: 8 } },
    ];
    let first = '';
    for (const m of made) {
      const bot = { ...newLabBot(), name: m.name, emoji: LAB_FACES.includes(m.emoji as never) ? m.emoji : newLabBot().emoji };
      const dials = { ...bot.dials };
      for (const [k, v] of Object.entries(m.dials)) if (k in dials) (dials as Record<string, number>)[k] = v;
      saveLabBot({ ...bot, dials });
      first ||= bot.id;
      await sleep(20);
    }
    await page('08-bot-lab', () => router.push('/bot-lab'), 3500);
    await page('08b-bot-lab-edit', () => router.push({ pathname: '/bot-lab-edit', params: { id: first } }), 3500);
  }
  // Stats from the hands above.
  if (wanted('09')) await page('09-stats', () => router.push('/stats'), 4000);
  // The lobby with its game code (an online Texas Hold'em table, made on the server like anyone's).
  if (wanted('10')) await page('10-lobby', () => router.push({ pathname: '/play-friends', params: { variant: 'holdem' } }), 6000);
  if (wanted('10')) await page('10b-play-bots', () => router.push({ pathname: '/play-bots', params: { variant: 'pineapple' } }), 3500);
  // The Premium page, for the subscriptions' review screenshot (as a free player).
  if (wanted('11')) {
    setPremium(false);
    await page('11-premium', () => router.push('/premium'), 5000);
    setPremium(true);
  }
  await call('/done');
}

async function playTheHand(): Promise<void> {
  router.dismissAll();
  await sleep(900);
  router.push({ pathname: '/hand-play', params: { id: HAND_ID } });
  await sleep(3000);
  await shot('06a-hand-intro');
  const end = Date.now() + 5 * 60_000;
  let shotTurn = false;
  let shotFeedback = 0;
  handPlayer()?.start();
  while (Date.now() < end) {
    const p = handPlayer();
    if (!p) {
      await sleep(300);
      continue;
    }
    if (p.phase === 'decide' && p.decision) {
      await sleep(1500);
      if (p.decision.street === 'turn' && !shotTurn) {
        shotTurn = true;
        await shot('06b-hand-decide-turn');
      }
      handPlayer()?.choose(p.decision.answer);
      await sleep(2200);
      const q = handPlayer();
      if (q?.phase === 'feedback') {
        shotFeedback += 1;
        await shot(`06c-hand-coach-${shotFeedback}-${p.decision.street}`);
        q.carryOn();
      }
    } else if (p.phase === 'end') {
      await sleep(2500);
      await shot('06d-hand-end');
      await log('06: taken');
      return;
    }
    await sleep(300);
  }
  await log('06: ran out of time');
}

/** Plays STATS_HANDS hands at a fast Texas Hold'em table with five bots: raise good hands, call fair prices, fold the rest. */
async function statsHands(): Promise<void> {
  leaveTable();
  router.dismissAll();
  const settings = { ...withVariant({ ...DEFAULT_SETTINGS }, 'holdem'), turnSeconds: 0, rebuys: true };
  openLocalTable(settings, 5, 'Alex', '😎');
  dispatch({ type: 'start' });
  router.push('/table');
  await sleep(1500);
  const end = Date.now() + 25 * 60_000;
  let acted = '';
  let nextAsked = -1;
  while (Date.now() < end) {
    const g = currentTable().game;
    const h = g?.hand;
    const mine = g?.players.find((p) => p.deviceId === me)?.id ?? '';
    if (!g || !h) {
      await sleep(200);
      continue;
    }
    if (h.result) {
      if (nextAsked !== h.number) {
        nextAsked = h.number;
        if (h.number >= STATS_HANDS) {
          await log(`stats hands: ${h.number} played`);
          leaveTable();
          return;
        }
        await sleep(400);
        dispatch({ type: 'next', hand: h.number });
      }
    } else {
      const seat = h.seats.find((x) => x.playerId === mine);
      const k = `${h.number}-${h.seq}`;
      if (seat && h.toAct === mine && k !== acted && !(h.bettingAt && h.bettingAt > toTableTime(Date.now(), !!g.fast))) {
        acted = k;
        const o = options(g, h, seat);
        const others = h.seats.filter((x) => !x.folded && x.playerId !== mine).length;
        const strength = strengthVsRandom(seat.cards, h.board, Math.max(1, others), Math.random, 220);
        const pot = h.seats.reduce((n, x) => n + x.total, 0);
        const price = o.toCall / Math.max(1, pot + o.toCall);
        const strong = strength > 0.5 + 0.08 * Math.min(others, 3);
        let move: 'check' | 'call' | 'fold' | 'bet' | 'raise' = o.canCheck ? 'check' : 'fold';
        let to: number | undefined;
        if (strong && o.canRaise) {
          move = o.word === 'Bet' ? 'bet' : 'raise';
          to = Math.min(o.maxTo, Math.max(o.minTo, o.word === 'Bet' ? Math.round(pot * 0.6) : h.currentBet * 3));
        } else if (!o.canCheck && strength > price + 0.06) move = 'call';
        await sleep(300);
        dispatch({ type: 'act', hand: h.number, seq: h.seq, move, ...(to ? { to } : {}) });
      }
    }
    await sleep(150);
  }
  await log('stats hands: ran out of time');
}

async function page(name: string, open: () => void, wait = 3000, keepTable = false): Promise<void> {
  try {
    // A sheet over the table (the share card) keeps the table under it; everything else starts from Home.
    if (!keepTable) router.dismissAll();
    await sleep(900);
    open();
    await sleep(wait);
    await shot(name);
    await log(`${name}: taken`);
  } catch (e) {
    await log(`${name}: failed, ${(e as Error).message}`);
  }
}

async function tableScene(s: TableScene): Promise<void> {
  leaveTable();
  router.dismissAll();
  const settings = { ...withVariant({ ...DEFAULT_SETTINGS }, s.variant), turnSeconds: 0, rebuys: true };
  openLocalTable(settings, s.bots, 'Alex', '😎');
  dispatch({ type: 'start' });
  router.push('/table');
  await sleep(1500);
  if (await playUntil(s.ready, s.settle ?? 600, s.budget ?? 4 * 60_000)) {
    await shot(s.name);
    await log(`${s.name}: taken at hand ${currentTable().game?.hand?.number ?? '?'}`);
  } else {
    // The moment never came in time: keep what's on screen, so the set is never short.
    await shot(s.name);
    await log(`${s.name}: taken after its time ran out (the moment it waits for didn't come)`);
  }
}

/**
 * Plays the table like a person (a moment's thought, then check or call; throws away and votes when asked; the next
 * hand after a moment) until `ready` has held for `settle` ms. False when `budget` ran out first.
 */
async function playUntil(ready: TableScene['ready'], settle: number, budget: number): Promise<boolean> {
  const end = Date.now() + budget;
  let readyAt = 0;
  let turnKey = '';
  let turnSince = 0;
  let discarded = -1;
  let nextAsked = -1;
  while (Date.now() < end) {
    const g = currentTable().game;
    const h = g?.hand;
    const mine = g?.players.find((p) => p.deviceId === me)?.id ?? '';
    if (!g || !h) {
      await sleep(200);
      continue;
    }
    if (ready(h, g, mine)) {
      if (!readyAt) readyAt = Date.now();
      if (Date.now() - readyAt >= settle) return true;
      await sleep(100);
      continue;
    }
    readyAt = 0;
    const seat = h.seats.find((x) => x.playerId === mine);
    const tableNow = toTableTime(Date.now(), !!g.fast);
    if (h.result) {
      // The next hand, after a moment to see this one.
      if (nextAsked !== h.number) {
        nextAsked = h.number;
        await sleep(1500);
        dispatch({ type: 'next', hand: h.number });
      }
    } else if (seat) {
      if (h.discarding && discarded !== h.number && seat.cards.length > 2 && !seat.folded) {
        discarded = h.number;
        dispatch({ type: 'discard', hand: h.number, card: [...seat.cards].sort((a, b) => rankOf(a) - rankOf(b))[0] });
      } else if (h.toAct === mine && !(h.bettingAt && h.bettingAt > tableNow)) {
        const k = `${h.number}-${h.seq}`;
        if (k !== turnKey) {
          turnKey = k;
          turnSince = Date.now();
        }
        if (Date.now() - turnSince > 1200) dispatch({ type: 'act', hand: h.number, seq: h.seq, move: h.currentBet - seat.bet > 0 ? 'call' : 'check' });
      }
    }
    await sleep(150);
  }
  return false;
}
