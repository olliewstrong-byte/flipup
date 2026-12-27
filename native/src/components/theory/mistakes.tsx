// A chapter's three common mistakes on one card: each mistake with a cross, the better habit under it with a tick,
// so it reads without colour too.
import { View } from 'react-native';

import { PANEL_RADIUS, usePanel } from '@/components/grouped-list';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { brand, spacing } from '@/theme';
import type { CommonMistake } from '@train/theory';

import { Said } from './book-text';

export function Mistakes({ mistakes }: { mistakes: CommonMistake[] }) {
  const panel = usePanel();
  return (
    <View style={{ borderRadius: PANEL_RADIUS, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge, overflow: 'hidden' }}>
      {mistakes.map((m, i) => (
        <View key={i} style={{ padding: spacing.md, gap: spacing.sm, borderTopWidth: i ? 0.5 : 0, borderColor: panel.edge }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm }} accessible accessibilityLabel={`Mistake: ${m.mistake}`}>
            <Icon name="xmark.circle.fill" size={20} color="rgba(255,255,255,0.5)" />
            <Said variant="callout" tone="secondaryLabel" style={{ flex: 1 }} text={m.mistake} />
          </View>
          <View style={{ flexDirection: 'row', gap: spacing.sm }} accessible accessibilityLabel={`Better: ${m.better}`}>
            <Icon name="checkmark.circle.fill" size={20} color={brand.gold} />
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText variant="caption1" style={{ color: brand.gold, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' }}>
                Better
              </ThemedText>
              <Said variant="callout" text={m.better} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
