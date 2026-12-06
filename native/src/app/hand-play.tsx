// Play the hand, full screen over the tabs: one real hand from deal to showdown with a decision each time it's your
// turn (components/hands/hand-player.tsx). Param `id` picks the hand; without it, the next one you haven't played.
// Next hand moves on in place. Always dark, on Range training's light field, which stands still while you play.
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DecisionDots, HandPlayer } from '@/components/hands/hand-player';
import { TrainBackground } from '@/components/range/train-background';
import { BackText } from '@/components/setup/setup-header';
import { ThemedText } from '@/components/themed-text';
import { nextHandId, noteHandRun, readHandRuns } from '@/state/hand-play';
import { ForceScheme, spacing } from '@/theme';
import { handById, HANDS } from '@train/hands';

export default function HandPlayScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const hand = useMemo(() => handById(id ?? '') ?? handById(nextHandId(readHandRuns())) ?? HANDS[0], [id]);
  const number = HANDS.indexOf(hand) + 1;
  const onFinish = useCallback((good: number, of: number) => noteHandRun(hand.id, good, of), [hand.id]);
  const onNext = useCallback(() => router.setParams({ id: nextHandId(readHandRuns(), hand.id) }), [hand.id]);
  return (
    <ForceScheme scheme="dark">
      <TrainBackground still>
        <Stack.Screen options={{ headerShown: false, title: 'Play the hand' }} />
        <View style={{ flex: 1, paddingTop: insets.top }}>
          <HandPlayer
            key={hand.id}
            hand={hand}
            onDone={() => router.back()}
            onNext={onNext}
            onFinish={onFinish}
            header={(verdicts, total, current) => (
              <View style={{ height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md }}>
                <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 5 }}>
                  <ThemedText variant="footnote" tone="secondaryLabel" style={{ fontWeight: '600', fontVariant: ['tabular-nums'] }} accessibilityRole="header">
                    Hand {number} of {HANDS.length}
                  </ThemedText>
                  <DecisionDots verdicts={verdicts} total={total} current={current} />
                </View>
                <BackText />
              </View>
            )}
          />
        </View>
      </TrainBackground>
    </ForceScheme>
  );
}
