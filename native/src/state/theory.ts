// Theory: how far you've got, kept on the phone (`flipup.theorybook`) against chapter and section ids, which stay the
// same when chapters are added (docs/theory/BRIEF.md, A4). A section is done once you move on from it; a chapter is
// finished once you reach its end (Remember, the mistakes and the quiz); its quiz keeps your best score out of 3.
// The first Theory kept progress by chapter number in `flipup.theory`: `migrateTheory()` moves it over once.
import { CHAPTERS } from '@train/theory';

import { read, save, useStored } from './storage';
import { clean, EMPTY, fromOld, type TheoryProgress } from './theory-data';

export type { TheoryProgress } from './theory-data';

const KEY = 'flipup.theorybook';
const OLD_KEY = 'flipup.theory';

/** Moves the first Theory's progress over once. Called at launch, before anything reads `flipup.theorybook`. */
export function migrateTheory(): void {
  if (read<unknown>(KEY, null) !== null) return;
  const old = read<unknown>(OLD_KEY, null);
  if (old === null) return;
  save(KEY, fromOld(old));
  save(OLD_KEY, null);
}

export const useTheory = (): TheoryProgress => clean(useStored<unknown>(KEY, EMPTY));
const current = (): TheoryProgress => clean(read<unknown>(KEY, EMPTY));

/** Where you are in a chapter; moving on from a section (`leaving`) ticks it. */
export function noteReading(chapter: string, section: number, leaving?: string): void {
  const p = current();
  const sections = leaving && !p.sections[leaving] ? { ...p.sections, [leaving]: Date.now() } : p.sections;
  if (sections === p.sections && p.last?.chapter === chapter && p.last.section === section) return;
  save(KEY, { ...p, sections, last: { chapter, section } });
}

export function markFinished(chapter: string): void {
  const p = current();
  if (p.done[chapter]) return;
  save(KEY, { ...p, done: { ...p.done, [chapter]: Date.now() } });
}

/** Keeps the quiz score when it beats the best so far. */
export function noteQuiz(chapter: string, score: number): void {
  const p = current();
  if ((p.best[chapter] ?? -1) >= score) return;
  save(KEY, { ...p, best: { ...p.best, [chapter]: score } });
}

/** The chapter to carry on with: the one you were last in if it isn't finished, else the first not finished, or null. */
export function nextChapter(p: TheoryProgress): string | null {
  if (p.last && !p.done[p.last.chapter]) return p.last.chapter;
  return CHAPTERS.find((c) => !p.done[c.id])?.id ?? null;
}
