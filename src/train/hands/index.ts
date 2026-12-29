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
import { S01 } from './data/s01';
import { S02 } from './data/s02';
import { S03 } from './data/s03';
import { S04 } from './data/s04';
import { S05 } from './data/s05';
import { S06 } from './data/s06';
import { S07 } from './data/s07';
import { S08 } from './data/s08';
import { S09 } from './data/s09';
import { S10 } from './data/s10';
import { S11 } from './data/s11';
import { S12 } from './data/s12';
import { S13 } from './data/s13';
import { S14 } from './data/s14';
import { S15 } from './data/s15';
import { S16 } from './data/s16';
import { S17 } from './data/s17';
import { S18 } from './data/s18';
import { S19 } from './data/s19';
import { S20 } from './data/s20';
import { asksEveryStreet, type PlayHand } from './play';

export { asksEveryStreet };

/** Every hand written. */
export const ALL_HANDS: PlayHand[] = [...B1, ...B2, ...B3, ...B4, ...B5, ...B6, ...B7, ...B8, ...B9, ...B10, ...B11, ...B12, ...T1,
  ...R01, ...R02, ...R03, ...R04, ...R05, ...R06, ...R07, ...R08, ...R09, ...R10, ...R11, ...R12, ...R13, ...R14, ...R15, ...R16, ...R17, ...R18, ...R19, ...R20, ...R21, ...R22, ...R23, ...R24,
  ...S01, ...S02, ...S03, ...S04, ...S05, ...S06, ...S07, ...S08, ...S09, ...S10, ...S11, ...S12, ...S13, ...S14, ...S15, ...S16, ...S17, ...S18, ...S19, ...S20];

/**
 * The hands offered: every hand, including those that end before the river or skip a street of yours (the owner's
 * call, 28 Dec 2026: "they are still important"; from 6 Dec only hands with a decision on every street were offered).
 */
export const HANDS: PlayHand[] = ALL_HANDS;

export const handById = (id: string): PlayHand | undefined => HANDS.find((h) => h.id === id);
