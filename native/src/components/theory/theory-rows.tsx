// Theory on the Train tab: the chapter to read next, every chapter, and the Glossary.
import { router } from 'expo-router';

import { Row, Section } from '@/components/grouped-list';
import { usePremium } from '@/state/premium';
import { nextChapter, useTheory } from '@/state/theory';
import { brand } from '@/theme';
import { chapterById, chapterLocked, CHAPTERS, FREE_CHAPTERS, GLOSSARY } from '@train/theory';

import { openChapter } from './open';

export function TheoryRows() {
  const premium = usePremium();
  const progress = useTheory();
  const read = CHAPTERS.filter((c) => progress.read[c.id]).length;
  const next = chapterById(nextChapter(progress) ?? 0);
  return (
    <Section header="Theory">
      {next && (
        <Row
          title={read ? `Next: ${next.title}` : `Start with ${next.title}`}
          subtitle={`Chapter ${next.id} · ${next.summary}`}
          icon={{ symbol: chapterLocked(next, premium) ? 'lock.fill' : 'book.fill', color: brand.violetDark }}
          onPress={() => openChapter(next.id, premium)}
        />
      )}
      <Row
        title="All chapters"
        subtitle={read ? `${read} of ${CHAPTERS.length} read` : premium ? `${CHAPTERS.length} chapters on the ideas behind every decision` : `${CHAPTERS.length} chapters, the first ${FREE_CHAPTERS} free`}
        icon={{ symbol: 'graduationcap.fill', color: brand.violetDark }}
        onPress={() => router.push('/theory')}
      />
      <Row title="Glossary" subtitle={`${GLOSSARY.length} poker terms, A to Z`} icon={{ symbol: 'text.book.closed.fill', color: brand.violetDark }} onPress={() => router.push('/glossary')} />
    </Section>
  );
}
