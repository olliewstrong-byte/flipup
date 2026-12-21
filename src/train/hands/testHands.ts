// The hands the tests check: every hand, or with HANDS_FILE=r07 only the hands in src/train/hands/data/r07.ts, so a
// batch of new hands can be checked on its own while other files are still being written.
import type { PlayHand } from './play';

export async function testHands(): Promise<{ all: PlayHand[]; only?: string }> {
  const only = process.env.HANDS_FILE;
  if (!only) return { all: (await import('./index')).ALL_HANDS };
  if (!/^[a-z]+\d+$/.test(only)) throw new Error(`HANDS_FILE=${only}: give a data file's name, like r07`);
  const mod = (await import(`./data/${only}.ts`)) as Record<string, PlayHand[]>;
  return { all: Object.values(mod).flat(), only };
}
