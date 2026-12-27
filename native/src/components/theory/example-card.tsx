// A worked example: the hand as it stands (you, who you're up against, the action and the board), the question, and
// Show answer, which opens the answer and why under it; the answer stays hidden until then. A section's second and
// third examples start folded to their titles (`folded`) so the page stays tidy; a tap opens them. The game is a small
// caption, picked out only when it isn't the usual 6-player cash game.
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

import { CardLine, Said } from './book-text';
import { spoken } from './text-parts';

/** The game most examples use (BRIEF.md A6): shown quietly; any other game is picked out. */
export const USUAL_GAME = 'Cash game, 6 players, blinds 1/2, everyone has 200 chips (100 big blinds)';
/** Boards that are words, not cards. */
const NO_CARDS = ['No flop yet', 'No board in this game'];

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

function Game({ format }: { format: string }) {
  if (format === USUAL_GAME)
    return (
      <ThemedText variant="footnote" tone="tertiaryLabel">
        {format}
      </ThemedText>
    );
  return (
    <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.full, backgroundColor: 'rgba(120,170,255,0.16)' }}>
      <Icon name="info.circle.fill" size={13} color="#9cc2ff" />
      <ThemedText variant="footnote" style={{ color: '#cfe0ff', fontWeight: '600', flexShrink: 1 }}>
        {format}
      </ThemedText>
    </View>
  );
}

export function ExampleCard({ example, number, folded = false }: { example: TheoryExample; number: number; folded?: boolean }) {
  const panel = usePanel();
  const reduce = useReduceMotion();
  const [shown, setShown] = useState(!folded);
  const [open, setOpen] = useState(false);
  const box = { borderRadius: PANEL_RADIUS, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge } as const;
  const head = (
    <View style={{ gap: 2, flex: 1 }}>
      <ThemedText variant="caption1" tone="secondaryLabel" style={{ fontWeight: '700' }}>
        Example {number}
      </ThemedText>
      <Said variant="title3" text={example.title} accessibilityRole="header" />
    </View>
  );
  if (!shown)
    return (
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={`Example ${number}: ${spoken(example.title)}`}
        accessibilityHint="Opens the example"
        onPress={() => setShown(true)}
        style={{ ...box, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}
      >
        {head}
        <Icon name="chevron.down" size={15} color="rgba(255,255,255,0.55)" />
      </PressableScale>
    );
  return (
    <Animated.View entering={folded ? enter(reduce) : undefined} style={{ ...box, padding: spacing.md, gap: spacing.md }}>
      <View style={{ gap: spacing.xs }}>
        {head}
        <Game format={example.format} />
      </View>
      <Field label="You">
        <CardLine text={example.you} />
      </Field>
      <Field label="Up against">
        <Said variant="subhead" text={example.opponents} />
      </Field>
      <Field label="Action so far">
        <Said variant="subhead" text={example.action} />
      </Field>
      <Field label="Board">{NO_CARDS.includes(example.board) ? <ThemedText variant="subhead">{example.board}</ThemedText> : <CardLine text={example.board} />}</Field>
      <Said variant="headline" text={example.question} />
      {open ? (
        <Animated.View entering={enter(reduce)} style={{ gap: spacing.sm, borderRadius: radius.lg, borderCurve: 'continuous', padding: spacing.md, backgroundColor: 'rgba(245,183,0,0.1)', borderWidth: 1, borderColor: 'rgba(245,183,0,0.35)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="lightbulb.fill" size={16} color={brand.gold} />
            <ThemedText variant="caption1" style={{ color: brand.gold, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' }}>
              The answer
            </ThemedText>
          </View>
          <Said variant="headline" text={example.answer} />
          <Said variant="subhead" tone="secondaryLabel" text={example.why} />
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
    </Animated.View>
  );
}
