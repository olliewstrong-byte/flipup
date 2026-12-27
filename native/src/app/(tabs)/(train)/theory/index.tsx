// Theory's contents: how far you are and where to carry on, Quick reference and Glossary, a level filter (a new player
// can follow the Beginner chapters first), then the 56 chapters under their 10 part titles, each with its level,
// reading time, a lock on Premium ones without Premium, a tick once finished and the best quiz score.
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Row, Section } from '@/components/grouped-list';
import { SegmentedControl } from '@/components/segmented-control';
import { ThemedText } from '@/components/themed-text';
import { openChapter } from '@/components/theory/open';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { nextChapter, useTheory } from '@/state/theory';
import { brand, ROUNDED, spacing } from '@/theme';
import { chapterById, chapterLocked, CHAPTERS, CHARTS, FREE_CHAPTERS, GLOSSARY, PARTS } from '@train/theory';

type Level = 'All' | 'Beginner' | 'Intermediate' | 'Advanced';
const LEVELS: { value: Level; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Middle' },
  { value: 'Advanced', label: 'Advanced' },
];

export default function TheoryHome() {
  const premium = usePremium();
  const progress = useTheory();
  const [level, setLevel] = useState<Level>('All');
  const finished = CHAPTERS.filter((c) => progress.done[c.id]).length;
  const next = chapterById(nextChapter(progress) ?? '');
  const carryOn = progress.last && next?.id === progress.last.chapter;
  return (
    <TheoryPage title="Theory">
      <View style={{ gap: spacing.xs }}>
        <ThemedText variant="largeTitle" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
          Theory
        </ThemedText>
        <ThemedText variant="body" tone="secondaryLabel">
          A poker course for cash games and tournaments.{' '}
          {finished ? `${finished} of ${CHAPTERS.length} chapters finished.` : premium ? `${CHAPTERS.length} chapters.` : `${CHAPTERS.length} chapters, the first ${FREE_CHAPTERS} free.`}
        </ThemedText>
      </View>
      <Section>
        {next && (
          <Row
            title={carryOn ? 'Continue where you left off' : finished ? `Next: ${next.title}` : `Start with ${next.title}`}
            subtitle={`Chapter ${next.number} · ${carryOn ? next.title : next.summary}`}
            icon={{ symbol: chapterLocked(next, premium) ? 'lock.fill' : 'play.fill', color: brand.violetDark }}
            onPress={() => openChapter(next.id, premium)}
          />
        )}
        <Row
          title="Quick reference"
          subtitle={`${CHARTS.length} charts: hand rankings, outs, bet sizes and more`}
          icon={{ symbol: 'tablecells.fill', color: brand.violetDark }}
          onPress={() => router.push('/quick-reference')}
        />
        <Row title="Glossary" subtitle={`${GLOSSARY.length} poker terms, A to Z`} icon={{ symbol: 'text.book.closed.fill', color: brand.violetDark }} onPress={() => router.push('/glossary')} />
      </Section>
      <SegmentedControl label="Level" options={LEVELS} value={level} onChange={setLevel} />
      {PARTS.map((part) => {
        const chapters = part.chapters.filter((c) => level === 'All' || c.level === level);
        if (!chapters.length) return null;
        return (
          <Section key={part.title} header={part.title.replace(/^\d+\. /, '')}>
            {chapters.map((c) => {
              const locked = chapterLocked(c, premium);
              const best = progress.best[c.id];
              const done = progress.done[c.id];
              return (
                <Row
                  key={c.id}
                  title={`${c.number}. ${c.title}`}
                  subtitle={`${c.level} · ${c.minutes} min · ${c.summary}`}
                  detail={best !== undefined ? `${best}/3` : undefined}
                  icon={{ symbol: locked ? 'lock.fill' : done ? 'checkmark.circle.fill' : 'book.fill', color: brand.violetDark }}
                  onPress={() => openChapter(c.id, premium)}
                />
              );
            })}
          </Section>
        );
      })}
    </TheoryPage>
  );
}
