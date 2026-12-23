// Play the hand: what you've played, kept on the phone (`flipup.handplay`). Each hand keeps its latest run: how many
// of your decisions were good out of how many, and when. Which hand comes next is the first one you haven't played,
// in the order they're offered, then the one you played longest ago.
import { HANDS } from '@train/hands';
import type { PlayHand } from '@train/hands/play';

import { read, save, useStored } from './storage';

const KEY = 'flipup.handplay';

export interface HandRun {
  good: number;
  of: number;
  at: number;
}

type Runs = Record<string, HandRun>;
const EMPTY: Runs = {};

function clean(v: unknown): Runs {
  if (!v || typeof v !== 'object') return EMPTY;
  const out: Runs = {};
  for (const [id, r] of Object.entries(v as Record<string, unknown>)) {
    const x = r as Partial<HandRun>;
    if (typeof x?.good === 'number' && typeof x.of === 'number' && typeof x.at === 'number') out[id] = { good: x.good, of: x.of, at: x.at };
  }
  return out;
}

export const useHandRuns = (): Runs => clean(useStored<unknown>(KEY, EMPTY));
export const readHandRuns = (): Runs => clean(read<unknown>(KEY, EMPTY));

export function noteHandRun(id: string, good: number, of: number): void {
  save(KEY, { ...readHandRuns(), [id]: { good, of, at: Date.now() } });
}

/** The hand to play next from `pool` (every hand, or a Theory chapter's topics), never `after` itself when there's another. */
export function nextHandId(runs: Runs, after?: string, pool: readonly PlayHand[] = HANDS): string {
  const fresh = pool.find((h) => !runs[h.id] && h.id !== after);
  if (fresh) return fresh.id;
  const oldest = pool.filter((h) => h.id !== after).sort((a, b) => (runs[a.id]?.at ?? 0) - (runs[b.id]?.at ?? 0))[0];
  return (oldest ?? pool[0] ?? HANDS[0]).id;
}

/** How many hands you've played and how many decisions you got right over them. */
export function handTotals(runs: Runs): { played: number; good: number; of: number } {
  let played = 0;
  let good = 0;
  let of = 0;
  for (const h of HANDS) {
    const r = runs[h.id];
    if (!r) continue;
    played++;
    good += r.good;
    of += r.of;
  }
  return { played, good, of };
}
