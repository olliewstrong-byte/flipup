// Every hand in Play the hand, in the order they're offered.
import { B1 } from './data/b1';
import { B2 } from './data/b2';
import { B3 } from './data/b3';
import { B4 } from './data/b4';
import { B5 } from './data/b5';
import { B6 } from './data/b6';
import { B7 } from './data/b7';
import { B8 } from './data/b8';
import { B9 } from './data/b9';
import { B10 } from './data/b10';
import { B11 } from './data/b11';
import { B12 } from './data/b12';
import { T1 } from './data/t1';
import { playHand, STREETS, type PlayHand } from './play';

/** Every hand written, including ones that end before the river or skip a street of yours. */
export const ALL_HANDS: PlayHand[] = [...B1, ...B2, ...B3, ...B4, ...B5, ...B6, ...B7, ...B8, ...B9, ...B10, ...B11, ...B12, ...T1];

/** True when the hand asks you something before the flop, on the flop, the turn and the river. */
export function asksEveryStreet(hand: PlayHand): boolean {
  const asked = new Set(playHand(hand).decisions.map((d) => d.street));
  return STREETS.every((s) => asked.has(s));
}

/**
 * The hands offered: only those with a decision of yours on every street, preflop to river (the owner's call,
 * 6 Dec 2026). The rest stay in `ALL_HANDS` and are still checked by the tests.
 */
export const HANDS: PlayHand[] = ALL_HANDS.filter(asksEveryStreet);

export const handById = (id: string): PlayHand | undefined => HANDS.find((h) => h.id === id);
