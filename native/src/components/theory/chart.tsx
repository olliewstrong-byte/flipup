// A quick-reference chart: its intro, the table and its note. A narrow table with short cells is drawn as a table;
// anything wider (up to five columns, cells of a sentence) becomes one small card a row, its first cell as the title
// and every other cell under its column's name, so it reads on the smallest iPhone without scrolling sideways
// (docs/theory/BRIEF.md, A6). Cards inside cells are in their suit's colour, as everywhere else.
import { View } from 'react-native';

import { PANEL_RADIUS, usePanel } from '@/components/grouped-list';
import { ThemedText } from '@/components/themed-text';
import { spacing } from '@/theme';
import type { ReferenceChart } from '@train/theory';

import { CardLine, RichBody, Said } from './book-text';
import { cardRuns, fitsAsTable } from './text-parts';

/** A cell that is only cards (a hand's example) is drawn as cards. */
const allCards = (cell: string) => cardRuns(cell).every((r) => r.cards);

function Table({ chart }: { chart: ReferenceChart }) {
  const panel = usePanel();
  return (
    <View style={{ borderRadius: PANEL_RADIUS, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.sm, backgroundColor: 'rgba(255,255,255,0.06)' }}>
        {chart.columns.map((c, i) => (
          <ThemedText key={i} variant="caption1" tone="secondaryLabel" style={{ flex: 1, fontWeight: '700' }}>
            {c}
          </ThemedText>
        ))}
      </View>
      {chart.rows.map((r, i) => (
        <View key={i} style={{ flexDirection: 'row', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.sm, borderTopWidth: 0.5, borderColor: panel.edge }}>
          {r.map((cell, j) => (
            <Said key={j} variant="subhead" text={cell} style={{ flex: 1, fontWeight: j === 0 ? '600' : undefined }} tone={j === 0 ? 'label' : 'secondaryLabel'} />
          ))}
        </View>
      ))}
    </View>
  );
}

function Cards({ chart }: { chart: ReferenceChart }) {
  const panel = usePanel();
  return (
    <View style={{ gap: spacing.sm }}>
      {chart.rows.map((r, i) => (
        <View key={i} style={{ borderRadius: PANEL_RADIUS / 1.5, borderCurve: 'continuous', backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge, padding: spacing.md, gap: spacing.sm }}>
          <View style={{ gap: 2 }}>
            <ThemedText variant="caption1" tone="tertiaryLabel" style={{ fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase' }}>
              {chart.columns[0]}
            </ThemedText>
            <Said variant="headline" text={r[0]} />
          </View>
          {r.slice(1).map((cell, j) =>
            cell === '-' ? null : (
              <View key={j} style={{ gap: 2 }}>
                <ThemedText variant="caption1" tone="tertiaryLabel" style={{ fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase' }}>
                  {chart.columns[j + 1]}
                </ThemedText>
                {allCards(cell) ? <CardLine text={cell} width={30} /> : <Said variant="subhead" text={cell} />}
              </View>
            ),
          )}
        </View>
      ))}
    </View>
  );
}

export function Chart({ chart }: { chart: ReferenceChart }) {
  return (
    <View style={{ gap: spacing.md }}>
      {chart.intro ? <RichBody body={chart.intro} variant="callout" /> : null}
      {fitsAsTable(chart) ? <Table chart={chart} /> : <Cards chart={chart} />}
      {chart.note ? <RichBody body={chart.note} variant="footnote" /> : null}
    </View>
  );
}
