// Theory: a poker course in the Train tab (December 2026, the owner's ask; the brief and the rules for its text are
// docs/theory/BRIEF.md). 56 chapters in 10 parts, 18 quick-reference charts and a glossary. book.json is the author's
// own conversion of docs/theory/theory-notes.md, word for word and without its Sources lists; theory.test.ts checks
// the two agree. Chapters 1 and 2 are free, the rest Premium; the glossary and the hand rankings chart are free.
import { HANDS } from '../hands';
import type { PlayHand } from '../hands/play';
import book from './book.json';
import type { ReferenceChart, TheoryBook, TheoryChapter } from './parse';

export type { CommonMistake, GlossaryEntry, QuizQuestion, ReferenceChart, TheoryBook, TheoryChapter, TheoryExample, TheorySection } from './parse';

export const THEORY = book as TheoryBook;
export const CHAPTERS: TheoryChapter[] = THEORY.chapters;
export const GLOSSARY = THEORY.glossary;
export const CHARTS: ReferenceChart[] = THEORY.quickReference;

/** How many chapters, from the first, are free. */
export const FREE_CHAPTERS = CHAPTERS.filter((c) => !c.isPremium).length;

/** The parts in order, each with its chapters. */
export const PARTS: { title: string; chapters: TheoryChapter[] }[] = [];
for (const c of CHAPTERS) {
  const last = PARTS[PARTS.length - 1];
  if (last?.title === c.part) last.chapters.push(c);
  else PARTS.push({ title: c.part, chapters: [c] });
}

export const chapterById = (id: string): TheoryChapter | undefined => CHAPTERS.find((c) => c.id === id);

/** Whether reading this chapter needs Premium that this phone doesn't have. */
export const chapterLocked = (chapter: TheoryChapter, premium: boolean): boolean => chapter.isPremium && !premium;

/** The charts anyone can open (the brief's recommendation); the rest are Premium. */
export const FREE_CHARTS = ['hand-rankings'];
export const chartById = (id: string): ReferenceChart | undefined => CHARTS.find((c) => c.id === id);
export const chartLocked = (chart: ReferenceChart, premium: boolean): boolean => !premium && !FREE_CHARTS.includes(chart.id);

/** The hands Practise this plays for these topics: every offered hand whose theme is one of them, in the usual order. */
export function handsForTopics(topics: readonly string[]): PlayHand[] {
  const want = new Set(topics);
  return HANDS.filter((h) => want.has(h.theme));
}

/**
 * Progress from the first Theory (17 chapters, kept by number) moved to the new chapters: the brief's map (A12).
 * Old chapter number to the new chapter's id.
 */
export const OLD_CHAPTERS: Record<number, string> = Object.fromEntries(
  [
    [1, 1],
    [2, 2],
    [3, 3],
    [4, 4],
    [5, 5],
    [6, 13],
    [7, 14],
    [8, 15],
    [9, 22],
    [10, 23],
    [11, 24],
    [12, 27],
    [13, 28],
    [14, 29],
    [15, 30],
    [16, 38],
    [17, 43],
  ].map(([old, now]) => [old, CHAPTERS[now - 1].id]),
);
