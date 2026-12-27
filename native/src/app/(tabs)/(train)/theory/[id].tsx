// One Theory chapter, a section at a time (docs/theory/BRIEF.md, A6): the chapter's title, level and reading time,
// where you are in it (every section with a tick once done, a tap jumps there), then the section's text and its three
// worked examples (the second and third folded to their titles), and Next section. After the last section: Remember,
// the three common mistakes, the quiz, Practise this (Play the hand on the chapter's topics, hidden when none match),
// Read next and the next chapter. Reaching that end finishes the chapter. Chapters are found by their stable id; a
// Premium chapter without Premium goes to the offer instead.
import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Row, Section } from '@/components/grouped-list';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { RichBody, Said } from '@/components/theory/book-text';
import { ExampleCard } from '@/components/theory/example-card';
import { Mistakes } from '@/components/theory/mistakes';
import { openChapter, practise } from '@/components/theory/open';
import { Quiz } from '@/components/theory/quiz';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { markFinished, noteReading, useTheory } from '@/state/theory';
import { brand, radius, ROUNDED, spacing } from '@/theme';
import { chapterById, chapterLocked, CHAPTERS, handsForTopics, type TheoryChapter } from '@train/theory';

function Heading({ children }: { children: string }) {
  return (
    <ThemedText variant="title2" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
      {children}
    </ThemedText>
  );
}

/** A wide blue button: the way on (an arrow) or Practise this (`play`: a play mark in front, a chevron after). Each
 * button keeps its icons; nothing changes in place. */
function BigButton({ title, subtitle, onPress, play = false }: { title: string; subtitle?: string; onPress: () => void; play?: boolean }) {
  const trailing = play ? 'chevron.right' : 'arrow.right';
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}: ${subtitle}` : title}
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, minHeight: 56, borderRadius: radius.lg, borderCurve: 'continuous', backgroundColor: brand.violet }}
    >
      {play ? <PlayMark /> : null}
      <View style={{ flex: 1, gap: 2 }}>
        <ThemedText variant="headline" tone="onColor">
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText variant="footnote" tone="onColor" style={{ opacity: 0.85 }}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      <Icon name={trailing} size={16} color="#ffffff" />
    </PressableScale>
  );
}

const PlayMark = () => <Icon name="play.fill" size={20} color="#ffffff" />;

/** Where you are: every section with a tick once done, and the chapter's end; a tap goes there. */
function Contents({ chapter, step, onGo }: { chapter: TheoryChapter; step: number; onGo: (step: number) => void }) {
  const progress = useTheory();
  const end = chapter.sections.length;
  return (
    <Section header="In this chapter">
      {[...chapter.sections.map((s) => s.heading), 'Remember, mistakes and quiz'].map((heading, i) => {
        const done = i < end ? !!progress.sections[chapter.sections[i].id] : !!progress.done[chapter.id];
        return (
          <Row
            key={i}
            title={heading}
            detail={i === step ? 'Reading' : undefined}
            icon={{ symbol: done ? 'checkmark.circle.fill' : i === end ? 'star.fill' : 'book.fill', color: i === step ? brand.gold : brand.violetDark }}
            onPress={() => onGo(i)}
          />
        );
      })}
    </Section>
  );
}

export default function ChapterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Read next and Next chapter swap the chapter in place: a fresh page for each.
  return <Chapter key={id} id={id ?? ''} />;
}

function Chapter({ id }: { id: string }) {
  const chapter = chapterById(id);
  const premium = usePremium();
  const progress = useTheory();
  const resume = progress.last?.chapter === chapter?.id && !progress.done[chapter?.id ?? ''] ? Math.min(progress.last?.section ?? 0, chapter?.sections.length ?? 0) : 0;
  const [step, setStep] = useState(resume);
  const [showContents, setShowContents] = useState(false);
  const end = chapter?.sections.length ?? 0;

  useEffect(() => {
    if (!chapter || chapterLocked(chapter, premium)) return;
    noteReading(chapter.id, step);
    if (step === end) markFinished(chapter.id);
  }, [chapter, premium, step, end]);

  if (!chapter) return <Redirect href="/theory" />;
  if (chapterLocked(chapter, premium)) return <Redirect href={{ pathname: '/premium', params: { reason: 'theory' } }} />;

  const go = (to: number) => {
    // Moving on from a section ticks it.
    if (to === step + 1 && step < end) noteReading(chapter.id, to, chapter.sections[step].id);
    setShowContents(false);
    setStep(to);
  };
  const section = step < end ? chapter.sections[step] : null;
  const next = CHAPTERS[chapter.number];
  const hands = handsForTopics(chapter.practiseTopics).length;

  return (
    <TheoryPage title={`Chapter ${chapter.number}`} page={step}>
      <View style={{ gap: spacing.xs }}>
        <ThemedText variant="footnote" tone="secondaryLabel" style={{ fontWeight: '700' }}>
          {chapter.part.replace(/^\d+\. /, '')} · {chapter.level} · about {chapter.minutes} min
        </ThemedText>
        <ThemedText variant={step === 0 ? 'largeTitle' : 'title1'} style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
          {chapter.title}
        </ThemedText>
        {step === 0 && (
          <ThemedText variant="body" tone="secondaryLabel">
            {chapter.summary}
          </ThemedText>
        )}
      </View>

      {step === 0 || showContents ? (
        <Contents chapter={chapter} step={step} onGo={go} />
      ) : (
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={`${section ? `Section ${step + 1} of ${end}` : 'The end of the chapter'}. Show every section`}
          onPress={() => setShowContents(true)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start', minHeight: 36, paddingHorizontal: spacing.sm, borderRadius: radius.full, backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          <Icon name="list.bullet" size={14} color="#ffffff" />
          <ThemedText variant="footnote" style={{ fontWeight: '700' }}>
            {section ? `Section ${step + 1} of ${end}` : 'End of the chapter'} · All sections
          </ThemedText>
        </PressableScale>
      )}

      {section ? (
        <>
          <View style={{ gap: spacing.sm }}>
            <Heading>{section.heading}</Heading>
            <RichBody body={section.body} />
          </View>
          <View style={{ gap: spacing.sm }}>
            {section.examples.map((e, i) => (
              <ExampleCard key={e.id} example={e} number={i + 1} folded={i > 0} />
            ))}
          </View>
          <BigButton
            title={step + 1 < end ? 'Next section' : 'Finish the chapter'}
            subtitle={step + 1 < end ? chapter.sections[step + 1].heading : 'Remember, common mistakes and the quiz'}
            onPress={() => go(step + 1)}
          />
        </>
      ) : (
        <>
          <View style={{ gap: spacing.xs, padding: spacing.md, borderRadius: radius.lg, borderCurve: 'continuous', backgroundColor: 'rgba(245,183,0,0.12)', borderWidth: 1, borderColor: 'rgba(245,183,0,0.4)' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
              <Icon name="star.fill" size={15} color={brand.gold} />
              <ThemedText variant="caption1" style={{ color: brand.gold, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' }}>
                Remember
              </ThemedText>
            </View>
            <Said variant="title3" text={chapter.remember} />
          </View>

          <View style={{ gap: spacing.sm }}>
            <Heading>Common mistakes</Heading>
            <Mistakes mistakes={chapter.commonMistakes} />
          </View>

          <View style={{ gap: spacing.sm }}>
            <Heading>Quiz</Heading>
            <Quiz chapter={chapter.id} questions={chapter.quiz} best={progress.best[chapter.id]} />
          </View>

          {/* Never an empty trainer: no hands, no button. */}
          {hands > 0 && (
            <BigButton
              play
              title="Practise this"
              subtitle={`${hands} ${hands === 1 ? 'hand' : 'hands'} to play: ${chapter.practiseTopics.join(', ')}`}
              onPress={() => practise(chapter.practiseTopics)}
            />
          )}

          <Section header="Read next">
            {chapter.related.map((rid) => {
              const r = chapterById(rid);
              if (!r) return null;
              return (
                <Row
                  key={rid}
                  title={`${r.number}. ${r.title}`}
                  subtitle={r.summary}
                  icon={{ symbol: chapterLocked(r, premium) ? 'lock.fill' : progress.done[r.id] ? 'checkmark.circle.fill' : 'book.fill', color: brand.violetDark }}
                  onPress={() => openChapter(r.id, premium, true)}
                />
              );
            })}
          </Section>

          {next && (
            <Section>
              <Row
                title={`Next chapter: ${next.title}`}
                subtitle={`Chapter ${next.number} · ${next.summary}`}
                icon={{ symbol: chapterLocked(next, premium) ? 'lock.fill' : 'arrow.right', color: brand.violetDark }}
                onPress={() => openChapter(next.id, premium, true)}
              />
            </Section>
          )}
        </>
      )}
    </TheoryPage>
  );
}
