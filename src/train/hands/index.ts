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
import { R01 } from './data/r01';
import { R02 } from './data/r02';
import { R03 } from './data/r03';
import { R04 } from './data/r04';
import { R05 } from './data/r05';
import { R06 } from './data/r06';
import { R07 } from './data/r07';
import { R08 } from './data/r08';
import { R09 } from './data/r09';
import { R10 } from './data/r10';
import { R11 } from './data/r11';
import { R12 } from './data/r12';
import { R13 } from './data/r13';
import { R14 } from './data/r14';
import { R15 } from './data/r15';
import { R16 } from './data/r16';
import { R17 } from './data/r17';
import { R18 } from './data/r18';
import { R19 } from './data/r19';
import { R20 } from './data/r20';
import { R21 } from './data/r21';
import { R22 } from './data/r22';
import { R23 } from './data/r23';
import { R24 } from './data/r24';
import { asksEveryStreet, type PlayHand } from './play';

export { asksEveryStreet };

/** Every hand written, including ones that end before the river or skip a street of yours. */
export const ALL_HANDS: PlayHand[] = [...B1, ...B2, ...B3, ...B4, ...B5, ...B6, ...B7, ...B8, ...B9, ...B10, ...B11, ...B12, ...T1,
  ...R01, ...R02, ...R03, ...R04, ...R05, ...R06, ...R07, ...R08, ...R09, ...R10, ...R11, ...R12, ...R13, ...R14, ...R15, ...R16, ...R17, ...R18, ...R19, ...R20, ...R21, ...R22, ...R23, ...R24];

/**
 * The hands offered: only those with a decision of yours on every street, preflop to river (the owner's call,
 * 6 Dec 2026). The rest stay in `ALL_HANDS` and are still checked by the tests.
 */
export const HANDS: PlayHand[] = ALL_HANDS.filter(asksEveryStreet);

export const handById = (id: string): PlayHand | undefined => HANDS.find((h) => h.id === id);
