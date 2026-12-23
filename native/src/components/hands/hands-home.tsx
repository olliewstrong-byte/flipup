// The Train tab: Play the hand, then Theory. The card plays the next hand you haven't played; under it, Theory (the
// strategy book: the next chapter, every chapter and the Glossary), how a hand works, then the hands you've played
// with how many of your decisions were good (a tap plays that hand again). Every hand offered asks you something on
// every street, preflop to river (`HANDS` in src/train/hands).
import { View } from 'react-native';

import { Row, Section } from '@/components/grouped-list';
import { ThemedText } from '@/components/themed-text';
import { TheoryRows } from '@/components/theory/theory-rows';
import { useHandRuns } from '@/state/hand-play';
import { brand, spacing } from '@/theme';
import { HANDS } from '@train/hands';

import { PlayHandCard, startHand } from './play-hand-card';

const HOW: { symbol: 'eye.fill' | 'hand.tap.fill' | 'book.fill'; title: string; line: string }[] = [
  { symbol: 'eye.fill', title: 'Read the table', line: 'Your seat, your cards and how each player plays.' },
  { symbol: 'hand.tap.fill', title: 'Decide every street', line: 'Preflop, flop, turn and river: you pick each move.' },
  { symbol: 'book.fill', title: 'Learn why', line: 'Each answer explains that street, and the end goes over them all.' },
];

export function HandsHome() {
  const runs = useHandRuns();
  const played = HANDS.filter((h) => runs[h.id]).sort((a, b) => runs[b.id].at - runs[a.id].at);
  return (
    <View style={{ gap: spacing.xl, paddingBottom: spacing.xl }}>
      <PlayHandCard />
      <TheoryRows />
      <Section header="How it works">
        {HOW.map((h) => (
          <Row key={h.title} title={h.title} subtitle={h.line} icon={{ symbol: h.symbol, color: brand.violetDark }} chevron={false} />
        ))}
      </Section>
      {played.length > 0 ? (
        <Section header="Your hands">
          {played.map((h) => {
            const r = runs[h.id];
            return (
              <Row
                key={h.id}
                title={h.title}
                subtitle={`${h.theme} · ${r.good} of ${r.of} good`}
                icon={{ symbol: r.good === r.of ? 'star.fill' : 'checkmark.circle.fill', color: r.good === r.of ? brand.gold : brand.violetDark }}
                onPress={() => startHand(h.id)}
              />
            );
          })}
        </Section>
      ) : (
        <ThemedText variant="footnote" tone="secondaryLabel" style={{ textAlign: 'center', paddingHorizontal: spacing.lg }}>
          Hands you play show up here, so you can play them again.
        </ThemedText>
      )}
    </View>
  );
}
