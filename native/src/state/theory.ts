// Theory: how far you've got, kept on the phone (`flipup.theory`). A chapter counts as read once you've scrolled
// past its Remember line; its quiz keeps your best score out of 3.
import { CHAPTERS } from '@train/theory';

import { read, save, useStored } from './storage';

const KEY = 'flipup.theory';

export interface TheoryProgress {
  /** Chapter number to when it was first read. */
  read: Record<number, number>;
  /** Chapter number to the best quiz score. */
  best: Record<number, number>;
}

const EMPTY: TheoryProgress = { read: {}, best: {} };

function numbers(v: unknown): Record<number, number> {
  const out: Record<number, number> = {};
  if (!v || typeof v !== 'object') return out;
  for (const [k, n] of Object.entries(v as Record<string, unknown>)) if (typeof n === 'number' && Number.isFinite(n)) out[Number(k)] = n;
  return out;
}

function clean(v: unknown): TheoryProgress {
  const x = (v ?? {}) as Partial<TheoryProgress>;
  return { read: numbers(x.read), best: numbers(x.best) };
}

export const useTheory = (): TheoryProgress => clean(useStored<unknown>(KEY, EMPTY));
const current = (): TheoryProgress => clean(read<unknown>(KEY, EMPTY));

export function markRead(id: number): void {
  const p = current();
  if (p.read[id]) return;
  save(KEY, { ...p, read: { ...p.read, [id]: Date.now() } });
}

/** Keeps the quiz score when it beats the best so far. */
export function noteQuiz(id: number, score: number): void {
  const p = current();
  if ((p.best[id] ?? -1) >= score) return;
  save(KEY, { ...p, best: { ...p.best, [id]: score } });
}

/** The chapter to read next: the first one not read yet, or null when they all are. */
export function nextChapter(p: TheoryProgress): number | null {
  return CHAPTERS.find((c) => !p.read[c.id])?.id ?? null;
}
