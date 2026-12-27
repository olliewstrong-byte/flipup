// The theory book: book.json says word for word what docs/theory/theory-notes.md says, in the shape the app expects
// (docs/theory/BRIEF.md, A2 to A8), with nothing from the Sources lists and no card claim that can't be true.
import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import book from './book.json';
import { chapterById, CHAPTERS, CHARTS, FREE_CHAPTERS, GLOSSARY, handsForTopics, OLD_CHAPTERS, PARTS } from './index';
import { CARD_TEXT, parseTheory } from './parse';

const MARKDOWN = readFileSync(new URL('../../../docs/theory/theory-notes.md', import.meta.url), 'utf8');
/** Every topic the hand trainer can be filtered on (`PlayHand.theme`), BRIEF.md A8. */
const PRACTICE_TOPICS = [
  'Value sizing', 'Bluff-catching', 'Value betting', 'Thin value', 'Pot control', 'Hand reading', 'Semi-bluffing', 'Slow-playing',
  'Bluffing', 'Stack-to-pot planning', 'Multiway play', 'Overbets', 'Showdown value', 'Inducing bluffs', 'Trapping', 'Reading raises',
  'Range advantage', 'Player types', 'Planning a bluff', 'Exploiting a player', 'Fast-playing', 'Short stacks', '3-bet bluffing',
  'Bubble play', 'Shoving', 'Pot odds', 'Range thinking', 'Pricing out draws', 'Paired boards', 'Reading bet sizes', 'Raise sizing',
  'River bluffing', 'River raises', 'Reading small bets', 'Stack sizes', 'Tournament survival', 'Using your image',
] as const;
const SHIPPED = JSON.stringify(book);
const cards = (text: string) => text.match(CARD_TEXT) ?? [];
const BOARD_WORDS = ['No flop yet', 'No board in this game'];

describe('theory book', () => {
  it('says exactly what the Markdown master copy says', () => {
    const md = parseTheory(MARKDOWN);
    const { version, ...json } = book;
    expect(version).toBe(5);
    // The Markdown has no chart ids; everything else must match.
    expect({ ...json, quickReference: json.quickReference.map((c) => ({ ...c, id: '' })) }).toEqual(md);
  });

  it('has 56 chapters in 10 parts, in order, the first two free', () => {
    expect(CHAPTERS.map((c) => c.number)).toEqual(Array.from({ length: 56 }, (_, i) => i + 1));
    expect(PARTS.map((p) => p.title)).toEqual(PARTS.map((_, i) => expect.stringMatching(new RegExp(`^${i + 1}\\. `))));
    expect(PARTS).toHaveLength(10);
    expect(FREE_CHAPTERS).toBe(2);
    for (const c of CHAPTERS) expect(c.isPremium).toBe(c.number > 2);
    expect(new Set(CHAPTERS.map((c) => c.id)).size).toBe(56);
  });

  it('gives every chapter its summary, level, time, 4 or 5 sections of 3 examples, 3 mistakes and 3 questions', () => {
    let sections = 0;
    let examples = 0;
    for (const c of CHAPTERS) {
      expect(['Beginner', 'Intermediate', 'Advanced'], c.title).toContain(c.level);
      expect(c.minutes, c.title).toBeGreaterThan(0);
      expect(c.summary.length, c.title).toBeGreaterThan(20);
      expect([4, 5], c.title).toContain(c.sections.length);
      c.sections.forEach((s, i) => {
        expect(s.id).toBe(`${c.id}-${i + 1}`);
        expect(s.body.length, `${c.title}: ${s.heading}`).toBeGreaterThan(200);
        expect(s.examples.map((e) => e.id), s.heading).toEqual([1, 2, 3].map((n) => `${s.id}-${n}`));
      });
      sections += c.sections.length;
      examples += c.sections.reduce((n, s) => n + s.examples.length, 0);
      expect(c.remember.length, c.title).toBeGreaterThan(20);
      expect(c.commonMistakes, c.title).toHaveLength(3);
      for (const m of c.commonMistakes) expect(m.mistake && m.better, c.title).toBeTruthy();
      expect(c.quiz, c.title).toHaveLength(3);
      for (const q of c.quiz) {
        expect([2, 3, 4], q.question).toContain(q.options.length);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        for (const o of q.options) expect(o.length, q.question).toBeGreaterThan(0);
      }
      expect(c.related, c.title).toHaveLength(3);
      for (const r of c.related) expect(chapterById(r), `${c.title} reads next ${r}`).toBeTruthy();
    }
    expect(sections).toBe(266);
    expect(examples).toBe(798);
  });

  it('only practises topics the hand trainer has', () => {
    for (const c of CHAPTERS) {
      expect(c.practiseTopics.length).toBeGreaterThanOrEqual(1);
      expect(c.practiseTopics.length).toBeLessThanOrEqual(4);
      for (const t of c.practiseTopics) expect(PRACTICE_TOPICS, c.title).toContain(t);
    }
    // Practise this is hidden when a chapter's topics have no hands; today every chapter has some.
    for (const c of CHAPTERS) expect(handsForTopics(c.practiseTopics).length, c.title).toBeGreaterThan(0);
  });

  it('never ships the status line, the notes or a source', () => {
    expect(SHIPPED).not.toMatch(/Status:|Notes for the app session|Sources \(|Chapter ID|https?:|youtube|\bvideo\b|the expert/i);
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

  it('writes ten as 10, never T, and every board as cards or one of its set phrases', () => {
    expect(SHIPPED).not.toMatch(/(?<![A-Za-z])T[♠♥♦♣]/);
    const plain = /^((?:10|[2-9JQKA])[♠♥♦♣] ){2,4}(?:10|[2-9JQKA])[♠♥♦♣]$/;
    for (const c of CHAPTERS)
      for (const s of c.sections)
        for (const e of s.examples) {
          const versions = /^Version A: (.+)\. Version B: (.+)\.$/.exec(e.board);
          const ok = BOARD_WORDS.includes(e.board) || plain.test(e.board) || (versions && plain.test(versions[1]) && plain.test(versions[2]));
          expect(ok, `${e.id}: "${e.board}"`).toBeTruthy();
        }
  });

  it('deals no board card that is also in your hand', () => {
    for (const c of CHAPTERS)
      for (const s of c.sections)
        for (const e of s.examples) {
          const mine = new Set(cards(e.you));
          const versions = /^Version A: (.+)\. Version B: (.+)\.$/.exec(e.board);
          for (const board of versions ? [versions[1], versions[2]] : [e.board]) {
            const b = cards(board);
            expect(new Set(b).size, `${e.id}: ${board}`).toBe(b.length);
            for (const card of b) expect(mine.has(card), `${e.id}: ${card} is in "${e.you}" and on ${board}`).toBe(false);
          }
        }
  });

  it('has 18 charts whose rows fit their columns', () => {
    expect(CHARTS).toHaveLength(18);
    expect(new Set(CHARTS.map((c) => c.id)).size).toBe(18);
    expect(CHARTS.map((c) => c.id)).toContain('hand-rankings');
    for (const c of CHARTS) for (const r of c.rows) expect(r, c.title).toHaveLength(c.columns.length);
  });

  it('has 205 glossary terms, digits first, then A to Z', () => {
    expect(GLOSSARY).toHaveLength(205);
    const terms = GLOSSARY.map((g) => g.term);
    expect(new Set(terms).size).toBe(terms.length);
    const first = terms.map((t) => (/^\d/.test(t) ? '0' : t[0].toUpperCase()));
    expect([...first].sort()).toEqual(first);
  });

  it('moves the first Theory progress onto the new chapters', () => {
    expect(Object.keys(OLD_CHAPTERS)).toHaveLength(17);
    expect(OLD_CHAPTERS[6]).toBe('board-texture');
    expect(OLD_CHAPTERS[17]).toBe('tournament-basics');
    for (const id of Object.values(OLD_CHAPTERS)) expect(chapterById(id)).toBeTruthy();
  });
});
