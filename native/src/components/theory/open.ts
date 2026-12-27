// Where the Theory rows go: a chapter or a chart (or, when it's Premium and this phone isn't, the Premium offer with
// Theory first), and Practise this, which opens Play the hand on the chapter's topics.
import { router } from 'expo-router';

import { chapterById, chapterLocked, chartById, chartLocked, handsForTopics } from '@train/theory';

const offer = () => router.push({ pathname: '/premium', params: { reason: 'theory' } });

/** Opens a chapter; `replace` swaps the chapter on screen for it (Next chapter, Read next) instead of stacking up. */
export function openChapter(id: string, premium: boolean, replace = false): void {
  const chapter = chapterById(id);
  if (!chapter) return;
  if (chapterLocked(chapter, premium)) offer();
  else if (replace) router.replace({ pathname: '/theory/[id]', params: { id } });
  else router.push({ pathname: '/theory/[id]', params: { id } });
}

export function openChart(id: string, premium: boolean): void {
  const chart = chartById(id);
  if (!chart) return;
  if (chartLocked(chart, premium)) offer();
  else router.push({ pathname: '/quick-reference/[id]', params: { id } });
}

/** Topics travel in the link joined by "|" (no topic has one). */
export const TOPIC_SEP = '|';

export function practise(topics: readonly string[]): void {
  if (!handsForTopics(topics).length) return;
  router.push({ pathname: '/hand-play', params: { topics: topics.join(TOPIC_SEP) } });
}
