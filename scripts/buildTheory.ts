// Builds the theory book the app ships (src/train/theory/book.json) from docs/theory/theory-notes.md, which holds
// the whole text with its Sources lists. Rerun it after changing that file: `npx tsx scripts/buildTheory.ts`.
// `theory.test.ts` fails while the two disagree.
import { readFileSync, writeFileSync } from 'node:fs';

import { parseTheory } from '../src/train/theory/parse';

const book = parseTheory(readFileSync('docs/theory/theory-notes.md', 'utf8'));
writeFileSync('src/train/theory/book.json', `${JSON.stringify(book, null, 1)}\n`);
console.log(`${book.chapters.length} chapters, ${book.glossary.length} glossary terms`);
