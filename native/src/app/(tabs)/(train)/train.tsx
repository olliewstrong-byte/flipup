import { Stack } from 'expo-router';
import { useRef, type ComponentRef } from 'react';
import type { ScrollView } from 'react-native';

import { HandsHome } from '@/components/hands/hands-home';
import { TrainBackground } from '@/components/range/train-background';
import { TabScreen } from '@/components/tab-screen';
import { ForceScheme } from '@/theme';

/**
 * The Train tab, titled Train like its tab: Play the hand (`HandsHome`), real hands with a decision on every street.
 * Hands play full screen (app/hand-play.tsx). Always dark, on the slow light field (TrainBackground).
 */
export default function TrainTab() {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  return (
    <ForceScheme scheme="dark">
      <TrainBackground mood="idle">
        {/* Always dark: the status bar is white here (`barStyleFor()`), whatever the phone's own look. */}
        <Stack.Screen options={{ title: 'Train', headerShown: false }} />
        <TabScreen title="Train" scrollRef={scroll}>
          <HandsHome />
        </TabScreen>
      </TrainBackground>
    </ForceScheme>
  );
}
