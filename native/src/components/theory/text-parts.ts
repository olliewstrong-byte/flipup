// The theory book's text, taken apart for drawing (book-text.tsx). Pure, so tests/theory-text.test.ts runs it over
// the whole book.

/** A card as the book writes it ("10♠", "Q♥"), as a split pattern that keeps the card. */
export const CARD = /((?:10|[2-9JQKA])[♠♥♦♣])/;
const SUIT = { '♠': 's', '♥': 'h', '♦': 'd', '♣': 'c' } as const;

/** "10♠" as the app's card code, "Ts". */
export function cardCode(text: string): string {
  const suit = text.slice(-1) as keyof typeof SUIT;
  const rank = text.slice(0, -1);
  return `${rank === '10' ? 'T' : rank}${SUIT[suit]}`;
}

/** A line as words and runs of cards: cards next to each other sit together, the words between them stay words. */
export function cardRuns(text: string): { text?: string; cards?: string[] }[] {
  const out: { text?: string; cards?: string[] }[] = [];
  text.split(/((?:(?:10|[2-9JQKA])[♠♥♦♣] ?)+)/).forEach((t, i) => {
    if (i % 2 === 1) out.push({ cards: t.trim().split(' ') });
    else if (t.trim()) out.push({ text: t.trim() });
  });
  return out;
}

export type Block = { kind: 'p'; text: string } | { kind: 'list'; ordered: boolean; items: string[] };

/** A body's lines as paragraphs and lists. Lines that simply follow each other are separate paragraphs. */
export function blocksOf(body: string): Block[] {
  const out: Block[] = [];
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const bullet = /^- (.+)$/.exec(line);
    const numbered = /^\d+\. (.+)$/.exec(line);
    const item = bullet?.[1] ?? numbered?.[1];
    if (item) {
      const last = out[out.length - 1];
      if (last?.kind === 'list' && last.ordered === !!numbered) last.items.push(item);
      else out.push({ kind: 'list', ordered: !!numbered, items: [item] });
    } else out.push({ kind: 'p', text: line });
  }
  return out;
}
