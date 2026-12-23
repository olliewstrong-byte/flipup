// One Theory chapter, top to bottom: its title and summary, its five sections, the Remember line, three worked
// examples (each answer hidden until Show answer), the three-question quiz, Practise this (Play the hand on the
// chapter's topics) and the next chapter. It counts as read once you've scrolled past Remember. A Premium chapter
// without Premium goes to the offer instead.
import { Redirect, useLocalSearchParams } from 'expo-router';
import { useRef } from 'react';
import { View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';

import { Row, Section } from '@/components/grouped-list';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { CardText, RichBody } from '@/components/theory/book-text';
import { ExampleCard } from '@/components/theory/example-card';
import { openChapter, practise } from '@/components/theory/open';
import { Quiz } from '@/components/theory/quiz';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { markRead, useTheory } from '@/state/theory';
import { brand, radius, ROUNDED, spacing } from '@/theme';
import { chapterById, chapterLocked, handsForTopics } from '@train/theory';

function Heading({ children }: { children: string }) {
  return (
    <ThemedText variant="title2" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
      {children}
    </ThemedText>
  );
}

function PractiseThis({ topics }: { topics: string[] }) {
  const count = handsForTopics(topics).length;
  // Never an empty trainer: no hands, no button.
  if (!count) return null;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`Practise this: ${count} ${count === 1 ? 'hand' : 'hands'} on ${topics.join(', ')}`}
      onPress={() => practise(topics)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, borderCurve: 'continuous', backgroundColor: brand.violet }}
    >
      <Icon name="play.fill" size={20} color="#ffffff" />
      <View style={{ flex: 1, gap: 2 }}>
        <ThemedText variant="headline" tone="onColor">
          Practise this
        </ThemedText>
        <ThemedText variant="footnote" tone="onColor" style={{ opacity: 0.85 }}>
          {count} {count === 1 ? 'hand' : 'hands'} to play: {topics.join(', ')}
        </ThemedText>
      </View>
      <Icon name="chevron.right" size={15} color="rgba(255,255,255,0.7)" />
    </PressableScale>
  );
}

export default function ChapterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chapter = chapterById(Number(id));
  const premium = usePremium();
  const progress = useTheory();
  const rememberAt = useRef<number | null>(null);
  if (!chapter) return <Redirect href="/theory" />;
  if (chapterLocked(chapter, premium)) return <Redirect href={{ pathname: '/premium', params: { reason: 'theory' } }} />;
  const next = chapterById(chapter.id + 1);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const at = rememberAt.current;
    if (at === null || progress.read[chapter.id]) return;
    const { contentOffset, layoutMeasurement } = e.nativeEvent;
    if (contentOffset.y + layoutMeasurement.height > at) markRead(chapter.id);
  };

  return (
    <TheoryPage title={`Chapter ${chapter.id}`} onScroll={onScroll}>
      <View style={{ gap: spacing.xs }}>
        <ThemedText variant="largeTitle" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
          {chapter.title}
        </ThemedText>
        <ThemedText variant="body" tone="secondaryLabel">
          {chapter.summary}
        </ThemedText>
      </View>

      {chapter.sections.map((s) => (
        <View key={s.heading} style={{ gap: spacing.sm }}>
          <Heading>{s.heading}</Heading>
          <RichBody body={s.body} />
        </View>
      ))}

      <View
        onLayout={(e) => (rememberAt.current = e.nativeEvent.layout.y + e.nativeEvent.layout.height)}
        style={{ gap: spacing.xs, padding: spacing.md, borderRadius: radius.lg, borderCurve: 'continuous', backgroundColor: 'rgba(245,183,0,0.12)', borderWidth: 1, borderColor: 'rgba(245,183,0,0.4)' }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Icon name="star.fill" size={15} color={brand.gold} />
          <ThemedText variant="caption1" style={{ color: brand.gold, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' }}>
            Remember
          </ThemedText>
        </View>
        <ThemedText variant="title3">
          <CardText text={chapter.remember} />
        </ThemedText>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Heading>Examples</Heading>
        {chapter.examples.map((e) => (
          <ExampleCard key={e.number} example={e} />
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Heading>Quiz</Heading>
        <Quiz chapter={chapter.id} questions={chapter.quiz} best={progress.best[chapter.id]} />
      </View>

      <PractiseThis topics={chapter.topics} />

      {next && (
        <Section>
          <Row
            title={`Next: ${next.title}`}
            subtitle={`Chapter ${next.id} · ${next.summary}`}
            icon={{ symbol: chapterLocked(next, premium) ? 'lock.fill' : 'book.fill', color: brand.violetDark }}
            onPress={() => openChapter(next.id, premium)}
          />
        </Section>
      )}
    </TheoryPage>
  );
}
