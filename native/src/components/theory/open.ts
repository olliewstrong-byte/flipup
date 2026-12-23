// Where the Theory rows go: a chapter (or, when it's Premium and this phone isn't, the Premium offer with Theory
// first), and Practise this, which opens Play the hand on the chapter's topics.
import { router } from 'expo-router';

import { chapterById, chapterLocked, handsForTopics } from '@train/theory';

export function openChapter(id: number, premium: boolean): void {
  const chapter = chapterById(id);
  if (!chapter) return;
  if (chapterLocked(chapter, premium)) router.push({ pathname: '/premium', params: { reason: 'theory' } });
  else router.push({ pathname: '/theory/[id]', params: { id: String(id) } });
}

/** Topics travel in the link joined by "|" (no topic has one). */
export const TOPIC_SEP = '|';

export function practise(topics: readonly string[]): void {
  if (!handsForTopics(topics).length) return;
  router.push({ pathname: '/hand-play', params: { topics: topics.join(TOPIC_SEP) } });
}
