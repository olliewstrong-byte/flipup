// How the theory book's text is drawn: running text with its cards in their suit's colour (`CardText`), a section's
// body with its paragraphs, bullets, numbered lists and **bold** (`RichBody`), and a line whose cards are drawn as
// cards (`CardLine`: your hand and the board). The words are the book's, shown as written.
import { Fragment, type ComponentProps, type ReactNode } from 'react';
import { Text, View } from 'react-native';

import { PlayingCard } from '@/components/table/playing-card';
import { ThemedText } from '@/components/themed-text';
import { spacing } from '@/theme';
import type { TypeStyle } from '@/theme/typography';

import { blocksOf, CARD, cardCode, cardRuns, spoken } from './text-parts';

/** Red suits in running text, light enough to read on the dark pages; black suits keep the text's colour. */
const RED_INK = '#ff6b66';

/** Text with its cards coloured by suit. Goes inside a `ThemedText`. */
export function CardText({ text }: { text: string }) {
  return (
    <>
      {text.split(CARD).map((part, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={{ fontWeight: '700', color: /[♥♦]/.test(part) ? RED_INK : undefined }}>
            {part}
          </Text>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** A line of the book's text with its cards coloured, read by VoiceOver with the cards' names ("king of hearts"). */
export function Said({ text, ...props }: { text: string } & Omit<ComponentProps<typeof ThemedText>, 'children'>) {
  return (
    <ThemedText accessibilityLabel={spoken(text)} {...props}>
      <CardText text={text} />
    </ThemedText>
  );
}

/** Text with **bold** runs and coloured cards. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={{ fontWeight: '700' }}>
            <CardText text={part} />
          </Text>
        ) : (
          <CardText key={i} text={part} />
        ),
      )}
    </>
  );
}

export function RichBody({ body, variant = 'body' }: { body: string; variant?: TypeStyle }) {
  return (
    <View style={{ gap: spacing.sm }}>
      {blocksOf(body).map((b, i) =>
        b.kind === 'p' ? (
          <ThemedText key={i} variant={variant} accessibilityLabel={spoken(b.text)}>
            <Inline text={b.text} />
          </ThemedText>
        ) : (
          <View key={i} style={{ gap: spacing.xs }}>
            {b.items.map((item, j) => (
              <View key={j} style={{ flexDirection: 'row', gap: spacing.xs }}>
                <ThemedText variant={variant} tone="secondaryLabel" style={{ minWidth: b.ordered ? 20 : 12 }}>
                  {b.ordered ? `${j + 1}.` : '•'}
                </ThemedText>
                <ThemedText variant={variant} style={{ flex: 1 }} accessibilityLabel={spoken(item)}>
                  <Inline text={item} />
                </ThemedText>
              </View>
            ))}
          </View>
        ),
      )}
    </View>
  );
}

/** A line with its cards drawn as small cards, in a row that wraps: "Button, 9♠ 8♠", "Version A: 8♦ 4♣ 2♠. …". */
export function CardLine({ text, width = 34 }: { text: string; width?: number }) {
  const parts: ReactNode[] = cardRuns(text).map((run, i) =>
    run.cards ? (
      <View key={i} accessible accessibilityLabel={spoken(run.cards.join(', '))} style={{ flexDirection: 'row', gap: 4 }}>
        {run.cards.map((c, j) => (
          <PlayingCard key={j} card={cardCode(c)} size="md" width={width} />
        ))}
      </View>
    ) : (
      <ThemedText key={i} variant="subhead" tone="secondaryLabel">
        {run.text}
      </ThemedText>
    ),
  );
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: spacing.xs, rowGap: spacing.xs }}>{parts}</View>;
}
