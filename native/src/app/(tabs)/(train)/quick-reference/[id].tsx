// One quick-reference chart: its title, intro, the table and its note. A Premium chart without Premium goes to the offer.
import { Redirect, useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { Chart } from '@/components/theory/chart';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { ROUNDED } from '@/theme';
import { chartById, chartLocked } from '@train/theory';

export default function ChartScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chart = chartById(id ?? '');
  const premium = usePremium();
  if (!chart) return <Redirect href="/quick-reference" />;
  if (chartLocked(chart, premium)) return <Redirect href={{ pathname: '/premium', params: { reason: 'theory' } }} />;
  return (
    <TheoryPage title="Quick reference">
      <ThemedText variant="title1" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
        {chart.title}
      </ThemedText>
      <Chart chart={chart} />
    </TheoryPage>
  );
}
