// Play the hand: hands you saved at the end of one (`flipup.savedplays`). They're listed in Saved hands under the
// table hands, and a tap plays the hand again. Only the hand's id and how you did are kept: the hand itself is data
// in the app (`HANDS`), so a saved one whose hand has gone from the app is dropped.
import { handById } from '@train/hands';

import { KEEP } from './replays';
import { read, save, useStored } from './storage';

const KEY = 'flipup.savedplays';

export interface SavedPlay {
  /** The hand's id in `HANDS`. */
  id: string;
  at: number;
  /** Your good decisions out of how many, the time you saved it. */
  good: number;
  of: number;
}

function clean(v: unknown): SavedPlay[] {
  if (!Array.isArray(v)) return [];
  return v.filter(
    (p): p is SavedPlay =>
      !!p && typeof p === 'object' && typeof p.id === 'string' && !!handById(p.id) && typeof p.at === 'number' && typeof p.good === 'number' && typeof p.of === 'number',
  );
}

export const useSavedPlays = (): SavedPlay[] => clean(useStored<unknown>(KEY, null));
export const readSavedPlays = (): SavedPlay[] => clean(read<unknown>(KEY, null));

/** 'saved' (now in Saved hands, or already was) or 'full' (`KEEP` training hands are saved: delete one first). */
export function savePlay(id: string, good: number, of: number): 'saved' | 'full' {
  const have = readSavedPlays();
  if (have.some((p) => p.id === id)) return 'saved';
  if (have.length >= KEEP) return 'full';
  save(KEY, [{ id, at: Date.now(), good, of }, ...have]);
  return 'saved';
}

export function removeSavedPlay(id: string): void {
  save(
    KEY,
    readSavedPlays().filter((p) => p.id !== id),
  );
}

export function restoreSavedPlay(p: SavedPlay): void {
  const have = readSavedPlays();
  if (have.some((x) => x.id === p.id)) return;
  save(KEY, [p, ...have].sort((a, b) => b.at - a.at));
}

export function clearSavedPlays(): void {
  save(KEY, []);
}
