// Theory on the Train tab: where to carry on (or start), every chapter, Quick reference and the Glossary.
import { router } from 'expo-router';

import { Row, Section } from '@/components/grouped-list';
import { usePremium } from '@/state/premium';
import { nextChapter, useTheory } from '@/state/theory';
import { cardColors, trainGlyphs } from '@/theme';
import { chapterById, chapterLocked, CHAPTERS, CHARTS, FREE_CHAPTERS, GLOSSARY } from '@train/theory';

import { openChapter } from './open';

export function TheoryRows() {
  const premium = usePremium();
  const progress = useTheory();
  const finished = CHAPTERS.filter((c) => progress.done[c.id]).length;
  const next = chapterById(nextChapter(progress) ?? '');
  const carryOn = progress.last && next?.id === progress.last.chapter;
  return (
    <Section header="Theory" tint={cardColors.amber} glyph={trainGlyphs.amber}>
      {next && (
        <Row
          title={carryOn ? `Continue: ${next.title}` : finished ? `Next: ${next.title}` : `Start with ${next.title}`}
          subtitle={`Chapter ${next.number} · ${next.summary}`}
          icon={{ symbol: chapterLocked(next, premium) ? 'lock.fill' : 'book.fill', color: trainGlyphs.amber }}
          onPress={() => openChapter(next.id, premium)}
        />
      )}
      <Row
        title="All chapters"
        subtitle={finished ? `${finished} of ${CHAPTERS.length} finished` : premium ? `${CHAPTERS.length} chapters in 10 parts, cash games and tournaments` : `${CHAPTERS.length} chapters, the first ${FREE_CHAPTERS} free`}
        icon={{ symbol: 'graduationcap.fill', color: trainGlyphs.amber }}
        onPress={() => router.push('/theory')}
      />
      <Row title="Quick reference" subtitle={`${CHARTS.length} charts, from hand rankings to outs`} icon={{ symbol: 'tablecells.fill', color: trainGlyphs.amber }} onPress={() => router.push('/quick-reference')} />
      <Row title="Glossary" subtitle={`${GLOSSARY.length} poker terms, A to Z`} icon={{ symbol: 'text.book.closed.fill', color: trainGlyphs.amber }} onPress={() => router.push('/glossary')} />
    </Section>
  );
}
