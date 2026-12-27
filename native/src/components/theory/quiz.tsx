// A chapter's quiz: its three questions stacked, each with 2 to 4 options (lettered A to D). A tap on an option locks that question: the right option turns gold
// with a tick, a wrong pick goes grey with a cross, and why comes up under it. Once all three are answered, the
// score out of 3 and Try again; the best score is kept (`noteQuiz()`).
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { PANEL_RADIUS, usePanel } from '@/components/grouped-list';
import { haptic } from '@/components/haptics';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { enter, popIn } from '@/motion/presets';
import { useReduceMotion } from '@/motion/use-reduce-motion';
import { noteQuiz } from '@/state/theory';
import { brand, radius, spacing } from '@/theme';
import type { QuizQuestion } from '@train/theory';

import { Said } from './book-text';
import { spoken } from './text-parts';

const LETTERS = 'ABCD';

function Question({ q, number, picked, onPick }: { q: QuizQuestion; number: number; picked: number | undefined; onPick: (option: number) => void }) {
  const panel = usePanel();
  const reduce = useReduceMotion();
  return (
    <View style={{ borderRadius: PANEL_RADIUS, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge, padding: spacing.md, gap: spacing.sm }}>
      <ThemedText variant="caption1" tone="secondaryLabel" style={{ fontWeight: '700' }}>
        Question {number}
      </ThemedText>
      <Said variant="headline" text={q.question} />
      <View style={{ gap: spacing.xs }}>
        {q.options.map((text, i) => {
          const letter = LETTERS[i];
          const right = i === q.correctIndex;
          const chosen = picked === i;
          const show = picked !== undefined;
          const gold = show && right;
          const wrong = show && chosen && !right;
          return (
            <PressableScale
              key={i}
              accessibilityRole="button"
              accessibilityState={{ disabled: show, selected: chosen }}
              accessibilityLabel={`${letter}. ${spoken(text)}${gold ? '. The right answer' : wrong ? '. Your answer, not right' : ''}`}
              disabled={show}
              haptics={false}
              onPress={() => onPick(i)}
              style={{
                minHeight: 48,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
                borderRadius: radius.lg,
                borderCurve: 'continuous',
                borderWidth: 1.5,
                borderColor: gold ? brand.gold : 'rgba(255,255,255,0.14)',
                backgroundColor: gold ? 'rgba(245,183,0,0.14)' : 'rgba(255,255,255,0.06)',
                opacity: show && !gold && !chosen ? 0.5 : 1,
              }}
            >
              <ThemedText variant="headline" style={{ width: 20, color: gold ? brand.gold : undefined }}>
                {letter}
              </ThemedText>
              <Said variant="subhead" style={{ flex: 1 }} text={text} />
              {gold ? (
                <Animated.View entering={popIn()}>
                  <Icon name="checkmark.circle.fill" size={22} color={brand.gold} />
                </Animated.View>
              ) : wrong ? (
                <Animated.View entering={popIn()}>
                  <Icon name="xmark.circle.fill" size={22} color="rgba(255,255,255,0.55)" />
                </Animated.View>
              ) : null}
            </PressableScale>
          );
        })}
      </View>
      {picked !== undefined && (
        <Animated.View entering={enter(reduce)} style={{ gap: 2 }}>
          <ThemedText variant="subhead" style={{ fontWeight: '700', color: picked === q.correctIndex ? brand.gold : undefined }}>
            {picked === q.correctIndex ? 'Right.' : `Not quite: the answer is ${LETTERS[q.correctIndex]}.`}
          </ThemedText>
          <Said variant="subhead" tone="secondaryLabel" text={q.why} />
        </Animated.View>
      )}
    </View>
  );
}

export function Quiz({ chapter, questions, best }: { chapter: string; questions: QuizQuestion[]; best: number | undefined }) {
  const reduce = useReduceMotion();
  const [picks, setPicks] = useState<Record<number, number>>({});
  // Try again remounts the questions, so nothing is left from the last go.
  const [round, setRound] = useState(0);
  const done = questions.every((_, i) => picks[i] !== undefined);
  const score = questions.filter((q, i) => picks[i] === q.correctIndex).length;
  const pick = (n: number, option: number) => {
    if (option === questions[n].correctIndex) haptic.success();
    else haptic.failure();
    const next = { ...picks, [n]: option };
    setPicks(next);
    if (questions.every((_, i) => next[i] !== undefined)) noteQuiz(chapter, questions.filter((x, i) => next[i] === x.correctIndex).length);
  };
  return (
    <View style={{ gap: spacing.sm }}>
      {questions.map((q, i) => (
        <Question key={`${round}-${i}`} q={q} number={i + 1} picked={picks[i]} onPick={(o) => pick(i, o)} />
      ))}
      {done && (
        <Animated.View key={round} entering={enter(reduce)} style={{ alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm }}>
          <ThemedText variant="title2" style={{ color: score === questions.length ? brand.gold : undefined }}>
            {score} of {questions.length} right
          </ThemedText>
          {best !== undefined && best > score && (
            <ThemedText variant="footnote" tone="secondaryLabel">
              Your best is {best} of {questions.length}.
            </ThemedText>
          )}
          <PressableScale
            accessibilityRole="button"
            onPress={() => {
              setPicks({});
              setRound((r) => r + 1);
            }}
            style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.lg, borderRadius: radius.full, backgroundColor: 'rgba(255,255,255,0.12)' }}
          >
            <Icon name="arrow.counterclockwise" size={16} color="#ffffff" />
            <ThemedText variant="headline">Try again</ThemedText>
          </PressableScale>
        </Animated.View>
      )}
    </View>
  );
}
