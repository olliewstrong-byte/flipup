// Play the hand's card at the top of the Train tab: what it is, how far you've got, and Play, which opens the next
// hand you haven't played (app/hand-play.tsx). Free for everyone while the hands are being tried out.
import { router } from 'expo-router';
import { View } from 'react-native';

import { haptic } from '@/components/haptics';
import { Icon } from '@/components/icon';
import { LivingCard } from '@/components/living-card';
import { PressableScale } from '@/components/pressable-scale';
import { PlayingCard } from '@/components/table/playing-card';
import { ThemedText } from '@/components/themed-text';
import { handTotals, useHandRuns } from '@/state/hand-play';
import { brand, cardColors, radius, ROUNDED, spacing } from '@/theme';
import { HANDS } from '@train/hands';

export function startHand(id?: string) {
  haptic.select();
  router.push(id ? { pathname: '/hand-play', params: { id } } : '/hand-play');
}

export function PlayHandCard() {
  const runs = useHandRuns();
  const t = handTotals(runs);
  const line = t.played
    ? `${t.played} of ${HANDS.length} hands played · ${Math.round((t.good / Math.max(1, t.of)) * 100)}% good decisions`
    : `${HANDS.length} real hands, played street by street. You make every decision.`;
  return (
    <LivingCard colors={cardColors.violet} radius={radius.xl} style={{ padding: spacing.lg, gap: spacing.md }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }}>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <ThemedText variant="caption1" tone="onColor" style={{ fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', opacity: 0.85 }}>
            New · Full hands
          </ThemedText>
          <ThemedText variant="title1" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '900' }}>
            Play the hand
          </ThemedText>
          <ThemedText variant="subhead" tone="onColor" style={{ opacity: 0.9 }}>
            {line}
          </ThemedText>
        </View>
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: 84, height: 84, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ position: 'absolute', transform: [{ translateX: -12 }, { rotate: '-10deg' }] }}>
            <PlayingCard card="Ah" size="md" width={44} />
          </View>
          <View style={{ position: 'absolute', transform: [{ translateX: 12 }, { translateY: 4 }, { rotate: '9deg' }] }}>
            <PlayingCard card="Ks" size="md" width={44} />
          </View>
        </View>
      </View>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={t.played ? 'Play the next hand' : 'Deal me in'}
        onPress={() => startHand()}
        style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, borderRadius: radius.full, backgroundColor: brand.paper, boxShadow: '0 6px 16px rgba(8,20,51,0.28)' }}
      >
        <Icon name="play.fill" size={18} color={brand.violet} />
        <ThemedText variant="headline" style={{ color: brand.violet, fontWeight: '800' }}>
          {t.played ? 'Play the next hand' : 'Deal me in'}
        </ThemedText>
      </PressableScale>
    </LivingCard>
  );
}
