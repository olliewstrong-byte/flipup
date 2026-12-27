// Quick reference: the 18 charts (hand rankings, outs, bet sizes and the rest), each opening on its own page. The
// hand rankings are free; the others come with Premium (docs/theory/BRIEF.md, A9).
import { Row, Section } from '@/components/grouped-list';
import { ThemedText } from '@/components/themed-text';
import { openChart } from '@/components/theory/open';
import { TheoryPage } from '@/components/theory/theory-page';
import { usePremium } from '@/state/premium';
import { brand, ROUNDED } from '@/theme';
import { chartLocked, CHARTS } from '@train/theory';

export default function QuickReference() {
  const premium = usePremium();
  return (
    <TheoryPage title="Quick reference">
      <ThemedText variant="largeTitle" style={{ fontFamily: ROUNDED, fontWeight: '800' }} accessibilityRole="header">
        Quick reference
      </ThemedText>
      <Section>
        {CHARTS.map((c) => (
          <Row
            key={c.id}
            title={c.title}
            subtitle={c.intro.split('\n')[0]}
            icon={{ symbol: chartLocked(c, premium) ? 'lock.fill' : 'tablecells.fill', color: brand.violetDark }}
            onPress={() => openChart(c.id, premium)}
          />
        ))}
      </Section>
    </TheoryPage>
  );
}
