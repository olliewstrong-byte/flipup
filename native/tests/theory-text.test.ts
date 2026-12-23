import { describe, expect, it } from 'vitest';

import { blocksOf, cardCode, cardRuns } from '../src/components/theory/text-parts';
import { CHAPTERS, GLOSSARY } from '../../src/train/theory';

// The theory book as the app draws it (components/theory/book-text.tsx): every card becomes a card the app knows, and
// no Markdown is left showing.
const VALID = /^[2-9TJQKA][shdc]$/;

describe('theory text', () => {
  it('draws every card in your hand and on the board as a real card', () => {
    expect(cardCode('10♠')).toBe('Ts');
    expect(cardCode('Q♥')).toBe('Qh');
    for (const c of CHAPTERS)
      for (const e of c.examples)
        for (const line of [e.you, e.board]) {
          const runs = cardRuns(line);
          const cards = runs.flatMap((r) => r.cards ?? []);
          for (const card of cards) expect(cardCode(card), `${c.title}, example ${e.number}: ${line}`).toMatch(VALID);
          // Nothing that looks like a card is left in the words.
          for (const r of runs) if (r.text) expect(r.text, line).not.toMatch(/(?:10|[2-9JQKA])[♠♥♦♣]/);
        }
  });

  it('leaves no Markdown in a section once it is laid out', () => {
    for (const c of CHAPTERS)
      for (const s of c.sections) {
        const blocks = blocksOf(s.body);
        expect(blocks.length, s.heading).toBeGreaterThan(0);
        const text = blocks.flatMap((b) => (b.kind === 'p' ? [b.text] : b.items)).map((t) => t.replace(/\*\*(.+?)\*\*/g, '$1'));
        for (const t of text) expect(t, `${c.title}: ${s.heading}`).not.toMatch(/\*|^#|^- |^\d+\. /);
      }
    for (const g of GLOSSARY) expect(g.definition).not.toMatch(/\*\*/);
  });
});
