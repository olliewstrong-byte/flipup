// Play the hand, full screen over the tabs: one real hand from deal to showdown with a decision each time it's your
// turn (components/hands/hand-player.tsx). Param `id` picks the hand; without it, the next one you haven't played.
// Param `topics` (from a Theory chapter's Practise this, joined by "|") keeps it to hands on those topics. Next hand
// moves on in place. Always dark, on the Train tab's light field, which stands still while you play.
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Alert, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DecisionDots, HandPlayer } from '@/components/hands/hand-player';
import { haptic } from '@/components/haptics';
import { TrainBackground } from '@/components/range/train-background';
import { BackText } from '@/components/setup/setup-header';
import { ThemedText } from '@/components/themed-text';
import { nextHandId, noteHandRun, readHandRuns } from '@/state/hand-play';
import { removeSavedPlay, savePlay, useSavedPlays } from '@/state/saved-plays';
import { ForceScheme, spacing } from '@/theme';
import { TOPIC_SEP } from '@/components/theory/open';
import { handById, HANDS } from '@train/hands';
import { handsForTopics } from '@train/theory';

export default function HandPlayScreen() {
  const { id, topics } = useLocalSearchParams<{ id?: string; topics?: string }>();
  const insets = useSafeAreaInsets();
  const pool = useMemo(() => {
    const some = topics ? handsForTopics(topics.split(TOPIC_SEP)) : [];
    return some.length ? some : HANDS;
  }, [topics]);
  const hand = useMemo(() => pool.find((h) => h.id === id) ?? handById(id ?? '') ?? handById(nextHandId(readHandRuns(), undefined, pool)) ?? pool[0], [id, pool]);
  const number = pool.indexOf(hand) + 1 || HANDS.indexOf(hand) + 1;
  const of = pool.includes(hand) ? pool.length : HANDS.length;
  const onFinish = useCallback((good: number, of: number) => noteHandRun(hand.id, good, of), [hand.id]);
  const saved = useSavedPlays().some((p) => p.id === hand.id);
  const onSave = () => {
    if (saved) {
      removeSavedPlay(hand.id);
      haptic.tap();
      return;
    }
    const run = readHandRuns()[hand.id];
    if (savePlay(hand.id, run?.good ?? 0, run?.of ?? 0) === 'saved') haptic.success();
    else {
      haptic.failure();
      Alert.alert('Saved hands are full', 'Delete a saved training hand to make room for this one.', [
        { text: 'Open Saved hands', onPress: () => router.push('/replays') },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };
  const onNext = useCallback(() => router.setParams({ id: nextHandId(readHandRuns(), hand.id, pool) }), [hand.id, pool]);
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
            saved={saved}
            onSave={onSave}
            header={(verdicts, total, current) => (
              <View style={{ height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md }}>
                <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 5 }}>
                  <ThemedText variant="footnote" tone="secondaryLabel" style={{ fontWeight: '600', fontVariant: ['tabular-nums'] }} accessibilityRole="header">
                    Hand {number} of {of}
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
