// Theory: a short poker strategy book in the Train tab (December 2026, the owner's ask; the brief and the rules for
// its text are docs/theory/BRIEF.md). 17 chapters in a fixed order and a glossary. The text is
// docs/theory/theory-notes.md, built into book.json by scripts/buildTheory.ts without its Sources lists, which are
// never shown. Chapters 1 and 2 are free; 3 to 17 are Premium.
import { HANDS } from '../hands';
import type { PlayHand } from '../hands/play';
import book from './book.json';
import type { TheoryBook, TheoryChapter } from './parse';

export type { GlossaryEntry, QuizQuestion, TheoryBook, TheoryChapter, TheoryExample, TheorySection } from './parse';

export const THEORY: TheoryBook = book;
export const CHAPTERS: TheoryChapter[] = THEORY.chapters;
export const GLOSSARY = THEORY.glossary;

/** How many chapters, from the first, are free. */
export const FREE_CHAPTERS = 2;

export const chapterById = (id: number): TheoryChapter | undefined => CHAPTERS.find((c) => c.id === id);

/** Whether reading this chapter needs Premium that this phone doesn't have. */
export const chapterLocked = (chapter: TheoryChapter, premium: boolean): boolean => chapter.premium && !premium;

/** The hands Practise this plays for these topics: every offered hand whose theme is one of them, in the usual order. */
export function handsForTopics(topics: readonly string[]): PlayHand[] {
  const want = new Set(topics);
  return HANDS.filter((h) => want.has(h.theme));
}
