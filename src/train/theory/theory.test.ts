// The theory book: built from docs/theory/theory-notes.md word for word, in the shape the app expects, with nothing
// from the Sources lists and no card claim that can't be true (docs/theory/BRIEF.md).
import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import book from './book.json';
import { CHAPTERS, FREE_CHAPTERS, GLOSSARY, handsForTopics } from './index';
import { CARD_TEXT, parseTheory } from './parse';

const MARKDOWN = readFileSync(new URL('../../../docs/theory/theory-notes.md', import.meta.url), 'utf8');
/** Every topic the hand trainer can be filtered on (`PlayHand.theme`). */
const PRACTICE_TOPICS = [
  'Value sizing', 'Bluff-catching', 'Value betting', 'Thin value', 'Pot control', 'Hand reading', 'Semi-bluffing', 'Slow-playing',
  'Bluffing', 'Stack-to-pot planning', 'Multiway play', 'Overbets', 'Showdown value', 'Inducing bluffs', 'Trapping', 'Reading raises',
  'Range advantage', 'Player types', 'Planning a bluff', 'Exploiting a player', 'Fast-playing', 'Short stacks', '3-bet bluffing',
  'Bubble play', 'Shoving', 'Pot odds', 'Range thinking', 'Pricing out draws', 'Paired boards', 'Reading bet sizes', 'Raise sizing',
  'River bluffing', 'River raises', 'Reading small bets', 'Stack sizes', 'Tournament survival', 'Using your image',
] as const;
const SHIPPED = JSON.stringify(book);
const cards = (text: string) => text.match(CARD_TEXT) ?? [];

describe('theory book', () => {
  it('is the docs file, built (rerun `npx tsx scripts/buildTheory.ts` after changing it)', () => {
    expect(book).toEqual(parseTheory(MARKDOWN));
  });

  it('has 17 chapters in order, the first two free', () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual(Array.from({ length: 17 }, (_, i) => i + 1));
    for (const c of CHAPTERS) expect(c.premium).toBe(c.id > FREE_CHAPTERS);
  });

  it('gives every chapter its summary, 5 sections, a Remember line, 3 examples and 3 questions', () => {
    for (const c of CHAPTERS) {
      expect(c.summary.length, c.title).toBeLessThan(100);
      expect(c.sections, c.title).toHaveLength(5);
      for (const s of c.sections) expect(s.body.length, `${c.title}: ${s.heading}`).toBeGreaterThan(200);
      expect(c.remember.length, c.title).toBeGreaterThan(20);
      expect(c.examples.map((e) => e.number), c.title).toEqual([1, 2, 3]);
      expect(c.quiz.map((q) => q.number), c.title).toEqual([1, 2, 3]);
      for (const q of c.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.options.map((o) => o.letter)).toContain(q.correct);
        for (const o of q.options) expect(o.text.length, `${c.title}: ${q.question}`).toBeGreaterThan(0);
      }
    }
  });

  it('only practises topics the hand trainer has, and every chapter has hands to practise', () => {
    for (const c of CHAPTERS) {
      expect(c.topics.length).toBeGreaterThanOrEqual(1);
      expect(c.topics.length).toBeLessThanOrEqual(4);
      for (const t of c.topics) expect(PRACTICE_TOPICS, c.title).toContain(t);
      expect(handsForTopics(c.topics).length, c.title).toBeGreaterThan(0);
    }
  });

  it('never ships the status line, the notes or a source', () => {
    expect(SHIPPED).not.toMatch(/Status:|Notes for the app session|Sources \(|https?:|youtube|\bvideo\b|the expert/i);
    // Every name a Sources line gives (the part before its title or link).
    const names = new Set<string>();
    for (const line of MARKDOWN.split('\n')) {
      if (!line.startsWith('- ') || !/https?:/.test(line)) continue;
      const name = line.slice(2).split(/ - |, "|: http|, /)[0].trim();
      if (name.length > 3) names.add(name.toLowerCase());
    }
    expect(names.size).toBeGreaterThan(15);
    const text = SHIPPED.toLowerCase();
    for (const n of names) expect(text, n).not.toContain(n);
  });

  it('deals no card twice in an example', () => {
    for (const c of CHAPTERS)
      for (const e of c.examples) {
        const mine = [...new Set(cards(e.you))];
        // A board can come in two versions; each is checked with your cards.
        const versions = /^Version A: (.+)\. Version B: (.+)\.$/.exec(e.board);
        for (const board of versions ? [versions[1], versions[2]] : [e.board]) {
          const all = [...mine, ...cards(board)];
          expect(new Set(all).size, `${c.title}, example ${e.number}: ${e.you} / ${board}`).toBe(all.length);
        }
        if (e.board === 'No flop yet') expect(cards(e.action).length, `${c.title}, example ${e.number}`).toBe(0);
        // The board cards named in the action are the board's.
        else if (!versions) for (const card of cards(e.action)) expect([...mine, ...cards(e.board)], `${c.title}, example ${e.number}: ${card}`).toContain(card);
      }
  });

  it('has 108 glossary terms, digits first, then A to Z by first letter', () => {
    expect(GLOSSARY).toHaveLength(108);
    const terms = GLOSSARY.map((g) => g.term);
    expect(new Set(terms).size).toBe(terms.length);
    const first = terms.map((t) => (/^\d/.test(t) ? '0' : t[0].toUpperCase()));
    expect([...first].sort()).toEqual(first);
  });
});
