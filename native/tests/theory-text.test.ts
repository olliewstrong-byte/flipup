import { describe, expect, it } from 'vitest';

import { blocksOf, cardCode, cardRuns, fitsAsTable, spoken } from '../src/components/theory/text-parts';
import { fromOld } from '../src/state/theory-data';
import { CHAPTERS, CHARTS, GLOSSARY } from '../../src/train/theory';

// The theory book as the app draws it (components/theory/): every card becomes a card the app knows and is read out
// by name, no Markdown is left showing, every chart has a layout, and the first Theory's progress carries over.
const VALID = /^[2-9TJQKA][shdc]$/;
const examples = CHAPTERS.flatMap((c) => c.sections.flatMap((s) => s.examples));

describe('theory text', () => {
  it('draws every card in your hand and on the board as a real card', () => {
    expect(cardCode('10♠')).toBe('Ts');
    expect(cardCode('Q♥')).toBe('Qh');
    expect(examples).toHaveLength(798);
    for (const e of examples)
      for (const line of [e.you, e.board]) {
        const runs = cardRuns(line);
        for (const card of runs.flatMap((r) => r.cards ?? [])) expect(cardCode(card), `${e.id}: ${line}`).toMatch(VALID);
        // Nothing that looks like a card is left in the words.
        for (const r of runs) if (r.text) expect(r.text, `${e.id}: ${line}`).not.toMatch(/(?:10|[2-9JQKA])[♠♥♦♣]/);
      }
  });

  it('reads cards out by name', () => {
    expect(spoken('Button, K♥ 10♣')).toBe('Button, king of hearts 10 of clubs');
    expect(spoken('**A♠** high')).toBe('ace of spades high');
    for (const e of examples) expect(spoken(`${e.you} ${e.board} ${e.action} ${e.answer} ${e.why}`)).not.toMatch(/[♠♥♦♣]/);
  });

  it('leaves no Markdown in a section once it is laid out', () => {
    for (const c of CHAPTERS)
      for (const s of c.sections) {
        const blocks = blocksOf(s.body);
        expect(blocks.length, s.id).toBeGreaterThan(0);
        const text = blocks.flatMap((b) => (b.kind === 'p' ? [b.text] : b.items)).map((t) => t.replace(/\*\*(.+?)\*\*/g, '$1'));
        for (const t of text) expect(t, s.id).not.toMatch(/\*|^#|^- |^\d+\. /);
      }
    for (const g of GLOSSARY) expect(g.definition).not.toMatch(/\*\*/);
  });

  it('lays every chart out as a table or as cards', () => {
    const tables = CHARTS.filter(fitsAsTable).map((c) => c.id);
    expect(tables).toContain('seats');
    expect(tables).not.toContain('outs');
  });

  it('carries the first Theory progress over to the new chapters', () => {
    const p = fromOld({ read: { 1: 100, 6: 200, 17: 300 }, best: { 9: 3, 99: 2 } });
    expect(p.done).toEqual({ position: 100, 'board-texture': 200, 'tournament-basics': 300 });
    expect(p.best).toEqual({ 'value-betting': 3 });
  });
});
