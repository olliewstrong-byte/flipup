// The page every Theory screen sits on: always dark, on the Train tab's slow light field, with Apple's "‹ Back" and
// a small centred title like the lobbies (`NavRow`), over one scrolling column.
import type { ReactNode } from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TrainBackground } from '@/components/range/train-background';
import { NavRow } from '@/components/setup/setup-header';
import { ForceScheme, spacing } from '@/theme';

export function TheoryPage({
  title,
  children,
  onScroll,
}: {
  title: string;
  children: ReactNode;
  onScroll?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <ForceScheme scheme="dark">
      <TrainBackground mood="idle">
        <Stack.Screen options={{ headerShown: false, title }} />
        <View style={{ flex: 1, paddingTop: insets.top }}>
          <View style={{ paddingHorizontal: spacing.md }}>
            <NavRow title={title} />
          </View>
          <ScrollView
            onScroll={onScroll}
            scrollEventThrottle={64}
            keyboardDismissMode="on-drag"
            contentContainerStyle={{ padding: spacing.md, paddingBottom: insets.bottom + spacing.xxxl, gap: spacing.lg, width: '100%', maxWidth: 640, alignSelf: 'center' }}
          >
            {children}
          </ScrollView>
        </View>
      </TrainBackground>
    </ForceScheme>
  );
}
