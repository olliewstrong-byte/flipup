// Theory's contents: the 17 chapters in order, each with its summary, a lock on the Premium ones without Premium,
// a tick once read and the best quiz score; then the Glossary.
import { router } from 'expo-router';
import { View } from 'react-native';

import { Row, Section } from '@/components/grouped-list';
import { ThemedText } from '@/components/themed-text';
import { openChapter } from '@/components/theory/open';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { useTheory } from '@/state/theory';
import { brand, ROUNDED, spacing } from '@/theme';
import { CHAPTERS, chapterLocked, FREE_CHAPTERS, GLOSSARY } from '@train/theory';

export default function TheoryHome() {
  const premium = usePremium();
  const progress = useTheory();
  const read = CHAPTERS.filter((c) => progress.read[c.id]).length;
  return (
    <TheoryPage title="Theory">
      <View style={{ gap: spacing.xs }}>
        <ThemedText variant="largeTitle" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
          Theory
        </ThemedText>
        <ThemedText variant="body" tone="secondaryLabel">
          Learn the ideas behind every decision.{' '}
          {read ? `${read} of ${CHAPTERS.length} chapters read.` : premium ? `${CHAPTERS.length} chapters.` : `${CHAPTERS.length} chapters, the first ${FREE_CHAPTERS} free.`}
        </ThemedText>
      </View>
      <Section header="Chapters">
        {CHAPTERS.map((c) => {
          const locked = chapterLocked(c, premium);
          const best = progress.best[c.id];
          return (
            <Row
              key={c.id}
              title={`${c.id}. ${c.title}`}
              subtitle={c.summary}
              detail={best !== undefined ? `${best}/3` : undefined}
              icon={{ symbol: locked ? 'lock.fill' : progress.read[c.id] ? 'checkmark.circle.fill' : 'book.fill', color: brand.violetDark }}
              onPress={() => openChapter(c.id, premium)}
            />
          );
        })}
      </Section>
      <Section>
        <Row
          title="Glossary"
          subtitle={`${GLOSSARY.length} poker terms, A to Z`}
          icon={{ symbol: 'text.book.closed.fill', color: brand.violetDark }}
          onPress={() => router.push('/glossary')}
        />
      </Section>
    </TheoryPage>
  );
}
