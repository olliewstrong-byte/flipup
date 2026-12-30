// The trailer's recorder: walks the app through the trailer's scenes (docs/TRAILER.md) and records each one as its
// own clip on the Mac running the iPhone simulator (`host.mjs`: /rec starts and stops `xcrun simctl io
// recordVideo`, /mark notes a moment's time in the clip, so the edit knows where the die lands or the ghost turns).
// Tables are real bots-only tables played like a person, the same way the App Store screenshots are taken
// (recorder.tsx). It never ships: `install.mjs` mounts it only in the shooting build, with TRAILER=1.
import { router } from 'expo-router';
import { useEffect } from 'react';

import { DEFAULT_SETTINGS, LAB_FACES, rankOf, toTableTime, VARIANTS, withVariant, type Game, type Hand, type Variant } from '@/engine';
import { newLabBot, saveLabBot } from '@/state/bot-lab';
import { setPremium } from '@/state/premium';
import { currentTable, dispatch, leaveTable, me, openLocalTable } from '@/state/session';
import { save } from '@/state/storage';

import { HANDS } from '@train/hands';
import { dayKey } from '@game/streak';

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
const rec = (name: string) => call('/rec', { name, action: 'start' });
const stop = () => call('/rec', { action: 'stop' });
const mark = (name: string) => call('/mark', { name });

type G = { __storeAddBot?: () => void; __storeSwipe?: (i: number) => void; __storeDial?: (patch: Record<string, number>) => void; __storeScroll?: { scrollTo: (o: { y: number; animated: boolean }) => void; scrollToEnd?: (o: { animated: boolean }) => void } | null; __storeHand?: Shoot };
type Shoot = { phase: string; decision?: { street: string; answer: unknown }; start: () => void; choose: (c: unknown) => void; carryOn: () => void };
const g = globalThis as G;

export function TrailerRecorder() {
  useEffect(() => {
    void run();
  }, []);
  return null;
}

let started = false;
async function run(): Promise<void> {
  if (started) return;
  started = true;
  save('flipup.rulesseen', VARIANTS.map((v) => v.id));
  save('flipup.handtoolstip', true);
  save('flipup.reviewasked', true);
  save('flipup.muted', true);
  save('flipup.profile', { name: 'Alex', emoji: '😎' });
  save('flipup.talk', 'chatty');
  await sleep(20000);
  setPremium(true);
  const only = (await call('/only')).split(',').filter(Boolean);
  const wanted = (name: string) => !only.length || only.some((o) => name.startsWith(o));

  const scenes: [string, () => Promise<void>][] = [
    ['01-home', home],
    ['02-dice', () => table('02-dice', 'dice', 4, (h) => !!h.dice, 7000)],
    ['03-ghost', () => table('03-ghost', 'ghost', 4, (h) => !!h.result && h.seats.filter((s) => !s.folded).length > 1, 5000)],
    ['04-crucifix', () => table('04-crucifix', 'crucifix', 5, (h, _g, m) => !h.result && h.toAct === m && h.street === 'river', 3500)],
    ['05-power', () => table('05-power', 'power', 4, (h) => (h.powerUses?.length ?? 0) > 0, 4500)],
    ['06-deuces', () => table('06-deuces', 'deuces', 4, (h) => h.board.some((c) => c[0] === '2'), 4000)],
    ['07-lobby', lobby],
    ['08-allin', allIn],
    ['09-botlab', botLab],
    ['10-hand', playTheHand],
    ['11-theory', theory],
    ['12-stats', stats],
  ];
  for (const [name, scene] of scenes) {
    if (!wanted(name)) continue;
    try {
      await scene();
    } catch (e) {
      await stop();
      await log(`${name}: failed, ${(e as Error).message}`);
    }
  }
  leaveTable();
  await call('/done');
}

/** Home, then a calm swipe through the games, one at a time. */
async function home(): Promise<void> {
  leaveTable();
  save('flipup.homegame', 'holdem');
  router.dismissAll();
  router.replace('/');
  await sleep(4000);
  await rec('01-home');
  await sleep(700); // the host answers once the recording has its first frame
  await sleep(2200); // Texas Hold'em first, held so it reads
  for (let i = 1; i < VARIANTS.length; i++) {
    g.__storeSwipe?.(i);
    await mark(`game-${i}`);
    await sleep(850);
  }
  await sleep(600);
  await stop();
}

/** A bots-only table recorded from the deal until `ready` has held for `after` ms (marked when it first holds). */
async function table(name: string, variant: Variant, bots: number, ready: (h: Hand, g: Game, mine: string) => boolean, after: number): Promise<void> {
  leaveTable();
  router.dismissAll();
  const settings = { ...withVariant({ ...DEFAULT_SETTINGS }, variant), turnSeconds: 0, rebuys: true };
  openLocalTable(settings, bots, 'Alex', '😎');
  dispatch({ type: 'start' });
  router.push('/table');
  await sleep(800);
  await rec(name);
  await sleep(700); // the host answers once the recording has its first frame
  const ok = await playUntil(ready, after, 4 * 60_000, () => mark('moment'));
  await stop();
  await log(`${name}: ${ok ? 'recorded' : 'recorded, but the moment never came'}`);
}

/** Texas Hold'em with the bots chatty, played to a showdown (you call along), so their talk and the result show. */
async function allIn(): Promise<void> {
  await table('08-allin', 'holdem', 5, (h) => !!h.result && h.seats.filter((x) => !x.folded).length > 2, 5500);
}

/** Play with friends: the lobby opens with its code, then seats fill one by one. */
async function lobby(): Promise<void> {
  leaveTable();
  router.dismissAll();
  await sleep(900);
  await rec('07-lobby');
  await sleep(700); // the host answers once the recording has its first frame
  router.push({ pathname: '/play-friends', params: { variant: 'holdem' } });
  await sleep(5000);
  for (let i = 0; i < 4; i++) {
    g.__storeAddBot?.();
    await mark(`seat-${i}`);
    await sleep(1100);
  }
  await sleep(1500);
  await stop();
}

/** Bot Lab's editor with every slider moving. */
async function botLab(): Promise<void> {
  leaveTable();
  router.dismissAll();
  const bot = { ...newLabBot(), name: 'Raccoon Ray', emoji: LAB_FACES.includes('🦝' as never) ? '🦝' : newLabBot().emoji };
  saveLabBot(bot);
  await sleep(300);
  router.push({ pathname: '/bot-lab-edit', params: { id: bot.id } });
  await sleep(3000);
  await rec('09-botlab');
  await sleep(700); // the host answers once the recording has its first frame
  await sleep(800);
  const ids = ['hands', 'aggression', 'bluffing', 'calling', 'skill'];
  const rounds = [
    [9, 8, 7, 3, 6],
    [3, 10, 9, 2, 8],
    [6, 4, 2, 9, 10],
  ];
  for (const values of rounds) {
    for (let i = 0; i < ids.length; i++) {
      g.__storeDial?.({ [ids[i]]: values[i] });
      await sleep(260);
    }
    await sleep(700);
  }
  await sleep(800);
  await stop();
}

/** Play the hand: a whole hand with a decision on every street, each answered with the coach's best play and its
 * card shown, then the end: the result, the street-by-street recap and "4 of 4 decisions good", scrolled through. */
async function playTheHand(): Promise<void> {
  leaveTable();
  router.dismissAll();
  await sleep(900);
  router.push({ pathname: '/hand-play', params: { id: '76dd-flopped-flush-value' } });
  await sleep(2500);
  await rec('10-hand');
  await sleep(700); // the host answers once the recording has its first frame
  await sleep(1500);
  g.__storeHand?.start();
  const end = Date.now() + 4 * 60_000;
  while (Date.now() < end) {
    const p = g.__storeHand;
    if (p?.phase === 'decide' && p.decision) {
      await sleep(1600);
      await mark(`decide-${p.decision.street}`);
      p.choose(p.decision.answer);
      await sleep(3400);
      const q = g.__storeHand;
      if (q?.phase === 'feedback') q.carryOn();
    } else if (p?.phase === 'end') break;
    await sleep(250);
  }
  await mark('end');
  await sleep(3000);
  for (const y of [250, 500, 750, 1000, 1250, 1500]) {
    g.__storeScroll?.scrollTo({ y, animated: true });
    await sleep(650);
  }
  // Down to the last line, "4 of 4 decisions good".
  g.__storeScroll?.scrollToEnd?.({ animated: true });
  await sleep(400);
  await mark('recap-end');
  await sleep(1500);
  await stop();
}

/** Theory: the whole chapter list scrolled top to bottom, so it's plain how much there is, then one chapter opens
 * and scrolls down to its worked examples. */
async function theory(): Promise<void> {
  leaveTable();
  router.dismissAll();
  save('flipup.theorybook', { sections: {}, done: {}, best: {}, last: { chapter: 'bluffing', section: 1 } });
  await sleep(900);
  router.push('/theory');
  await sleep(2500);
  await rec('11-theory');
  await sleep(700); // the host answers once the recording has its first frame
  await sleep(1200);
  for (let y = 500; y <= 9000; y += 500) {
    g.__storeScroll?.scrollTo({ y, animated: true });
    await sleep(420);
  }
  await sleep(800);
  await mark('chapter');
  router.push('/theory/bluffing');
  await sleep(2500);
  for (const y of [350, 700, 1050]) {
    g.__storeScroll?.scrollTo({ y, animated: true });
    await mark(`example-${y}`);
    await sleep(1800);
  }
  await stop();
}

/** Stats with every tile filled by made-up numbers (the owner's ask for the trailer), scrolled top to bottom. */
async function stats(): Promise<void> {
  seedStats();
  leaveTable();
  router.dismissAll();
  await sleep(900);
  router.push('/stats');
  await sleep(2500);
  await rec('12-stats');
  await sleep(700); // the host answers once the recording has its first frame
  await sleep(1200);
  for (let y = 300; y <= 3600; y += 300) {
    g.__storeScroll?.scrollTo({ y, animated: true });
    await sleep(520);
  }
  await sleep(1200);
  await stop();
}

/** A full, believable record: a winning loose-aggressive player over a few weeks. Never real play. */
function seedStats(): void {
  const now = new Date();
  const days: string[] = [];
  for (let i = 0; i < 26; i++) if (i !== 15) days.push(dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)));
  const nets: number[] = [];
  let x = 0;
  for (let i = 0; i < 100; i++) {
    const swing = Math.sin(i * 1.7) * 9 + Math.cos(i * 0.6) * 5 + (i % 11 === 0 ? 38 : 0) - (i % 17 === 0 ? 30 : 0) + 1.1;
    x = Math.round(swing * 10) / 10;
    nets.push(x);
  }
  const more = {
    units: 'bb',
    tracked: 1284,
    chipsWon: 6420,
    net: 1187.5,
    biggestLoss: 186,
    nets,
    vpip: 398,
    aggr: 611,
    calls: 402,
    allIns: 57,
    allInWon: 35,
    allInLost: 22,
    badBeats: 9,
    suckouts: 12,
    worstBeat: 0.91,
    bestSuckout: 0.07,
    coolers: 6,
    winRun: 3,
    bestWinRun: 7,
    dryRun: 2,
    bestDryRun: 23,
    starts: {
      AKs: { n: 21, net: 342.5, cards: ['As', 'Ks'] },
      QQ: { n: 17, net: 288, cards: ['Qh', 'Qd'] },
      '72o': { n: 6, net: 41, cards: ['7c', '2d'] },
      AJo: { n: 24, net: -214, cards: ['Ad', 'Jc'] },
      KQo: { n: 19, net: -96, cards: ['Kh', 'Qc'] },
    },
    days,
    tables: [],
    comeback: { low: 140, start: 1000, variant: 'ghost' },
    watched: 31,
  };
  const best = { score: 9_000_000, name: 'Four of a kind, kings', cards: ['Ks', 'Kh', 'Kd', 'Kc', 'Ah'], variant: 'holdem' };
  const games = ['holdem', 'dice', 'ghost', 'crucifix', 'power', 'deuces', 'holdem', 'pineapple', 'holdem', 'dice', 'circle', 'ghost', 'bjholdem', 'holdem'].map((v, i) => ({
    at: now.getTime() - i * 86_400_000,
    variant: v,
    place: [1, 2, 1, 3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1][i],
    players: 6,
  }));
  const slice = (share: number) => ({ hands: Math.round(1284 * share), won: Math.round(371 * share), biggestPot: 412, best, more: { ...more, tracked: Math.round(1284 * share) } });
  save('flipup.record', {
    hands: 1284,
    won: 371,
    biggestPot: 412,
    units: 'bb',
    best,
    games,
    played: VARIANTS.map((v) => v.id),
    seen: [],
    more,
    modes: { holdem: slice(0.55), variants: slice(0.45) },
  });
  const runs: Record<string, { good: number; of: number; at: number }> = {};
  HANDS.slice(0, 48).forEach((h, i) => {
    const of = 3 + (i % 2);
    runs[h.id] = { good: i % 5 === 0 ? of - 1 : i % 7 === 0 ? of - 2 : of, of, at: now.getTime() - i * 3_600_000 };
  });
  save('flipup.handplay', runs);
}

/**
 * Plays the table like a person (check or call after a moment's thought; throws away and moves on to the next hand)
 * until `ready` has held for `after` ms; `onReady` runs once, the first time it holds.
 */
async function playUntil(ready: (h: Hand, g: Game, mine: string) => boolean, after: number, budget: number, onReady: () => Promise<unknown>): Promise<boolean> {
  const end = Date.now() + budget;
  let readyAt = 0;
  let turnKey = '';
  let turnSince = 0;
  let discarded = -1;
  let nextAsked = -1;
  while (Date.now() < end) {
    const game = currentTable().game;
    const h = game?.hand;
    const mine = game?.players.find((p) => p.deviceId === me)?.id ?? '';
    if (!game || !h) {
      await sleep(200);
      continue;
    }
    if (readyAt || ready(h, game, mine)) {
      if (!readyAt) {
        readyAt = Date.now();
        await onReady();
      }
      if (Date.now() - readyAt >= after) return true;
    }
    const seat = h.seats.find((x) => x.playerId === mine);
    const tableNow = toTableTime(Date.now(), !!game.fast);
    if (h.result) {
      if (nextAsked !== h.number && !readyAt) {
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
