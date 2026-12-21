import { describe, expect, it } from 'vitest';

import { asksEveryStreet, playHand, verdict, type TableView } from './play';
import { testHands } from './testHands';

const { all: HANDS, only } = await testHands();
const OFFERED = HANDS.filter(asksEveryStreet);

// Where a hand comes from is never shown (see docs/RANGE_SOURCES.md): no coach, channel, player or show is named.
const SOURCES =
  /\b(jonathan|bart|hanson|mateos|carrel|upswing|crush|hungry horse|negreanu|greenwood|wsop|ept|wpt|youtube|video|episode|the expert|the coach says|he says|stream|aero|arrow|gil jack|jason bell|tommy|splitsuit|sweeney|poker bank|lok|mccusker|airball|rampage|hustler|vlog|bankroll challenge|subscribers?|viewers?|chat)\b/i;

const total = (v: TableView) => v.pot + Object.values(v.seats).reduce((a, s) => a + s!.stack + s!.bet, 0);

describe('Play the hand', () => {
  it('has unique ids', () => {
    const ids = HANDS.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('offers only hands that ask you something on every street, preflop to river', () => {
    if (!only) expect(OFFERED.length).toBeGreaterThanOrEqual(80);
    for (const hand of OFFERED) {
      const streets = new Set(playHand(hand).decisions.map((d) => d.street));
      expect([...streets].sort(), hand.id).toEqual(['flop', 'preflop', 'river', 'turn']);
      expect(asksEveryStreet(hand)).toBe(true);
    }
  });

  for (const hand of HANDS) {
    describe(hand.id, () => {
      const played = playHand(hand);

      it('keeps every chip', () => {
        const start = total(played.start);
        for (const v of played.views) expect(total(v)).toBe(start);
      });

      it('gives a decision for every move you make, with the move made among the choices', () => {
        expect(played.decisions.length).toBeGreaterThan(0);
        for (const d of played.decisions) {
          expect(d.choices.length).toBeGreaterThanOrEqual(2);
          expect(d.choices.length).toBeLessThanOrEqual(4);
          expect(d.choices.filter((c) => verdict(d, c) === 'best')).toHaveLength(1);
        }
      });

      it('names no source and talks to you', () => {
        const text = [hand.title, hand.theme, hand.setup ?? '', hand.result, hand.takeaway, ...hand.says.flatMap((s) => [s.why, s.range ?? '']), ...Object.values(hand.seats).map((s) => s!.type ?? '')].join(' \n ');
        expect(text).not.toMatch(SOURCES);
        expect(text).not.toMatch(/\bhero\b/i);
      });

      it('keeps the words short enough for a phone', () => {
        for (const s of hand.says) {
          expect(s.why.length, s.why).toBeGreaterThan(30);
          expect(s.why.length, s.why).toBeLessThanOrEqual(420);
          if (s.range) expect(s.range.length, s.range).toBeLessThanOrEqual(200);
        }
        expect(hand.takeaway.length).toBeLessThanOrEqual(200);
        expect(hand.title.length).toBeLessThanOrEqual(60);
        expect(hand.result.length).toBeLessThanOrEqual(320);
      });
    });
  }
});
