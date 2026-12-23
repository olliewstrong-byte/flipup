// The Theory glossary: every term in the book, A to Z, each with its definition, and a search over both. Free for
// everyone, so the free chapters' words can be looked up.
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { PANEL_RADIUS, Section, usePanel } from '@/components/grouped-list';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { CardText } from '@/components/theory/book-text';
import { TheoryPage } from '@/components/theory/theory-page';
import { spacing, useColors } from '@/theme';
import { GLOSSARY } from '@train/theory';

export default function GlossaryScreen() {
  const colors = useColors();
  const panel = usePanel();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = q ? GLOSSARY.filter((g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)) : GLOSSARY;
  // Terms that match by name come before those that only mention it.
  const sorted = q ? [...shown.filter((g) => g.term.toLowerCase().includes(q)), ...shown.filter((g) => !g.term.toLowerCase().includes(q))] : shown;
  return (
    <TheoryPage title="Glossary">
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.sm, borderRadius: PANEL_RADIUS / 2, backgroundColor: panel.fill, borderWidth: 1, borderColor: panel.edge }}>
        <Icon name="magnifyingglass" size={17} color={colors.secondaryLabel} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={`Search ${GLOSSARY.length} terms`}
          placeholderTextColor={colors.tertiaryLabel as string}
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          returnKeyType="search"
          accessibilityLabel="Search the glossary"
          style={{ flex: 1, fontSize: 17, color: colors.label as string, paddingVertical: spacing.xs }}
        />
      </View>
      {sorted.length ? (
        <Section inset={spacing.md}>
          {sorted.map((g) => (
            <View key={g.term} style={{ paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: 2 }}>
              <ThemedText variant="headline">{g.term}</ThemedText>
              <ThemedText variant="subhead" tone="secondaryLabel">
                <CardText text={g.definition} />
              </ThemedText>
            </View>
          ))}
        </Section>
      ) : (
        <ThemedText variant="body" tone="secondaryLabel" style={{ textAlign: 'center' }}>
          No term matches “{query.trim()}”.
        </ThemedText>
      )}
    </TheoryPage>
  );
}
