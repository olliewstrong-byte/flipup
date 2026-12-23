// A chapter's worked example: the hand as it stands (your seat and cards, who you're up against, the action and the
// board), the question, and Show answer, which opens the answer and why under it. The answer stays hidden until then.
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { PANEL_RADIUS, usePanel } from '@/components/grouped-list';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { enter, exit } from '@/motion/presets';
import { useReduceMotion } from '@/motion/use-reduce-motion';
import { brand, radius, spacing } from '@/theme';
import type { TheoryExample } from '@train/theory';

import { CardLine, CardText } from './book-text';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 4 }}>
      <ThemedText variant="caption1" tone="tertiaryLabel" style={{ fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' }}>
        {label}
      </ThemedText>
      {children}
    </View>
  );
}

export function ExampleCard({ example }: { example: TheoryExample }) {
  const panel = usePanel();
  const reduce = useReduceMotion();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderRadius: PANEL_RADIUS, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge, padding: spacing.md, gap: spacing.md }}>
      <View style={{ gap: 2 }}>
        <ThemedText variant="caption1" tone="secondaryLabel" style={{ fontWeight: '700' }}>
          Example {example.number}
        </ThemedText>
        <ThemedText variant="title3" accessibilityRole="header">
          {example.title}
        </ThemedText>
        <ThemedText variant="footnote" tone="secondaryLabel">
          {example.format}
        </ThemedText>
      </View>
      <Field label="You">
        <CardLine text={example.you} />
      </Field>
      <Field label="Up against">
        <ThemedText variant="subhead">{example.opponents}</ThemedText>
      </Field>
      <Field label="Action so far">
        <ThemedText variant="subhead">
          <CardText text={example.action} />
        </ThemedText>
      </Field>
      <Field label="Board">{example.board === 'No flop yet' ? <ThemedText variant="subhead">No flop yet</ThemedText> : <CardLine text={example.board} />}</Field>
      <ThemedText variant="headline">
        <CardText text={example.question} />
      </ThemedText>
      {open ? (
        <Animated.View entering={enter(reduce)} style={{ gap: spacing.sm, borderRadius: radius.lg, borderCurve: 'continuous', padding: spacing.md, backgroundColor: 'rgba(245,183,0,0.1)', borderWidth: 1, borderColor: 'rgba(245,183,0,0.35)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="lightbulb.fill" size={16} color={brand.gold} />
            <ThemedText variant="caption1" style={{ color: brand.gold, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' }}>
              The answer
            </ThemedText>
          </View>
          <ThemedText variant="headline">
            <CardText text={example.answer} />
          </ThemedText>
          <ThemedText variant="subhead" tone="secondaryLabel">
            <CardText text={example.why} />
          </ThemedText>
        </Animated.View>
      ) : (
        <Animated.View exiting={exit(reduce)}>
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Show the answer"
            onPress={() => setOpen(true)}
            style={{ minHeight: 48, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: brand.violet }}
          >
            <ThemedText variant="headline" tone="onColor">
              Show answer
            </ThemedText>
          </PressableScale>
        </Animated.View>
      )}
    </View>
  );
}
