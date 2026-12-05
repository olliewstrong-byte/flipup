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
import { T1 } from './data/t1';
import type { PlayHand } from './play';

export const HANDS: PlayHand[] = [...B1, ...B2, ...B3, ...B4, ...B5, ...B6, ...B7, ...B8, ...B9, ...B10, ...B11, ...T1];

export const handById = (id: string): PlayHand | undefined => HANDS.find((h) => h.id === id);
