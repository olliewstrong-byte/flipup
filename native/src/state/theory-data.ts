// Theory progress as data (state/theory.ts keeps it on the phone): its shape, a reader that drops anything broken,
// and the first Theory's progress (by old chapter number) moved onto the new chapters' ids. Pure, so it's tested.
import { chapterById, OLD_CHAPTERS } from '@train/theory';

export interface TheoryProgress {
  /** Chapter id to when it was finished. */
  done: Record<string, number>;
  /** Section id to when you moved on from it. */
  sections: Record<string, number>;
  /** Chapter id to the best quiz score. */
  best: Record<string, number>;
  /** The chapter and section (0-based; the sections' count is the chapter's end) you were last reading. */
  last?: { chapter: string; section: number };
}

export const EMPTY: TheoryProgress = { done: {}, sections: {}, best: {} };

function numbers(v: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!v || typeof v !== 'object') return out;
  for (const [k, n] of Object.entries(v as Record<string, unknown>)) if (typeof n === 'number' && Number.isFinite(n)) out[k] = n;
  return out;
}

export function clean(v: unknown): TheoryProgress {
  const x = (v ?? {}) as Partial<TheoryProgress>;
  const l = x.last;
  const last = l && typeof l.chapter === 'string' && chapterById(l.chapter) && Number.isInteger(l.section) && l.section >= 0 ? { chapter: l.chapter, section: l.section } : undefined;
  return { done: numbers(x.done), sections: numbers(x.sections), best: numbers(x.best), last };
}

/** The first Theory's progress (by old chapter number), moved onto the new chapters' ids. */
export function fromOld(old: unknown): TheoryProgress {
  const out: TheoryProgress = { done: {}, sections: {}, best: {} };
  const x = (old ?? {}) as { read?: unknown; best?: unknown };
  for (const [n, at] of Object.entries(numbers(x.read))) {
    const id = OLD_CHAPTERS[Number(n)];
    if (id) out.done[id] = at;
  }
  for (const [n, score] of Object.entries(numbers(x.best))) {
    const id = OLD_CHAPTERS[Number(n)];
    if (id) out.best[id] = score;
  }
  return out;
}

