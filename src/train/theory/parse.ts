// Turns the theory book's Markdown (docs/theory/theory-notes.md) into the data the app shows. Pure: no file access,
// so the build script (scripts/buildTheory.ts) and the tests both use it. It drops the status line, the notes for the
// app session and every chapter's Sources list: none of them is ever shown (docs/theory/BRIEF.md, A7.4).

export interface TheoryBook {
  chapters: TheoryChapter[];
  glossary: GlossaryEntry[];
}

export interface TheoryChapter {
  /** The chapter's number, 1 to 17. */
  id: number;
  title: string;
  premium: boolean;
  summary: string;
  /** 1 to 4 of the hand trainer's topics (`PlayHand.theme`). */
  topics: string[];
  sections: TheorySection[];
  remember: string;
  examples: TheoryExample[];
  quiz: QuizQuestion[];
}

export interface TheorySection {
  heading: string;
  /** Paragraphs, "- " bullets, "1. " lists and **bold**. */
  body: string;
}

export interface TheoryExample {
  number: number;
  title: string;
  format: string;
  you: string;
  opponents: string;
  action: string;
  /**
   * The board as written: cards separated by spaces ("10♠ 9♥ 5♣"), "No flop yet" before the flop, or two versions
   * ("Version A: 8♦ 4♣ 2♠. Version B: 9♥ 8♥ 7♣."). The app draws every card in it as a card.
   */
  board: string;
  question: string;
  answer: string;
  why: string;
}

export interface QuizQuestion {
  number: number;
  question: string;
  options: { letter: string; text: string }[];
  correct: string;
  why: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

const EXAMPLE_FIELDS = ['Format', 'You', 'Opponent(s)', 'Action so far', 'Board', 'The question', 'The answer', 'Why'] as const;
const QUIZ_FIELDS = ['The question', 'Options', 'The correct option', 'Why'] as const;
/** A card as the book writes it: rank (ten is "10") and suit symbol. */
export const CARD_TEXT = /(?:10|[2-9JQKA])[♠♥♦♣]/g;

function fail(where: string, what: string): never {
  throw new Error(`Theory book, ${where}: ${what}`);
}

/** Splits `text` into blocks headed by lines matching `re`, keeping each heading's match. */
function blocks(lines: string[], re: RegExp): { m: RegExpMatchArray; body: string[] }[] {
  const out: { m: RegExpMatchArray; body: string[] }[] = [];
  for (const line of lines) {
    const m = line.match(re);
    if (m) out.push({ m, body: [] });
    else if (out.length) out[out.length - 1].body.push(line);
  }
  return out;
}

/** The lines between `### <name>` and the next `### ` heading. */
function part(lines: string[], name: string, where: string): string[] {
  const start = lines.findIndex((l) => l === `### ${name}`);
  if (start < 0) fail(where, `no "### ${name}"`);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith('### '));
  return end < 0 ? rest : rest.slice(0, end);
}

const trimBlank = (lines: string[]) => lines.join('\n').trim();

/** `- Label: value` lines in the given order, each value split on the first ": " after its label. */
function fields<T extends readonly string[]>(lines: string[], names: T, where: string): Record<T[number], string> {
  const got = lines.filter((l) => l.startsWith('- '));
  if (got.length !== names.length) fail(where, `${got.length} field lines, not ${names.length}`);
  const out = {} as Record<T[number], string>;
  names.forEach((name, i) => {
    const prefix = `- ${name}: `;
    if (!got[i].startsWith(prefix)) fail(where, `field ${i + 1} should be "${name}"`);
    out[name as T[number]] = got[i].slice(prefix.length).trim();
  });
  return out;
}

function parseOptions(line: string, where: string): { letter: string; text: string }[] {
  const re = /(?:^|\s)([A-D])\)\s/g;
  const hits = [...line.matchAll(re)];
  if (hits.length < 2 || hits.length > 4) fail(where, `${hits.length} options`);
  return hits.map((m, i) => {
    const from = (m.index ?? 0) + m[0].length;
    const to = i + 1 < hits.length ? (hits[i + 1].index ?? line.length) : line.length;
    const letter = m[1];
    if (letter !== 'ABCD'[i]) fail(where, `option ${i + 1} is ${letter}`);
    // Each option ends in a full stop in the book; the app shows them without it.
    return { letter, text: line.slice(from, to).trim().replace(/\.$/, '') };
  });
}

function parseChapter(id: number, title: string, lines: string[]): TheoryChapter {
  const where = `chapter ${id}`;
  const head = lines.filter((l) => l.trim()).slice(0, 3);
  const tier = head[0]?.match(/^- Free or Premium: (Free|Premium)$/);
  const summary = head[1]?.match(/^- One-line summary: (.+)$/);
  const topics = head[2]?.match(/^- Practise this topics: (.+)$/);
  if (!tier || !summary || !topics) fail(where, 'the tier, summary and topics lines');
  // Everything from the Sources heading on is for our records only.
  const cut = lines.findIndex((l) => l.startsWith('### Sources'));
  const shown = cut < 0 ? lines : lines.slice(0, cut);

  const sections = blocks(part(shown, 'Sections', where), /^#### (.+)$/).map((b) => ({ heading: b.m[1].trim(), body: trimBlank(b.body) }));
  const remember = trimBlank(part(shown, 'Remember', where));
  const examples = blocks(part(shown, 'Examples', where), /^#### Example (\d+): (.+)$/).map((b) => {
    const w = `${where}, example ${b.m[1]}`;
    const f = fields(b.body, EXAMPLE_FIELDS, w);
    const board = f.Board;
    const plain = /^((?:10|[2-9JQKA])[♠♥♦♣] ){2,4}(?:10|[2-9JQKA])[♠♥♦♣]$/;
    const versions = /^Version A: (.+)\. Version B: (.+)\.$/.exec(board);
    if (board !== 'No flop yet' && !plain.test(board) && !(versions && plain.test(versions[1]) && plain.test(versions[2]))) fail(w, `board "${board}"`);
    return {
      number: Number(b.m[1]),
      title: b.m[2].trim(),
      format: f.Format,
      you: f.You,
      opponents: f['Opponent(s)'],
      action: f['Action so far'],
      board,
      question: f['The question'],
      answer: f['The answer'],
      why: f.Why,
    };
  });
  const quiz = blocks(part(shown, 'Quiz', where), /^#### Question (\d+)$/).map((b) => {
    const w = `${where}, question ${b.m[1]}`;
    const f = fields(b.body, QUIZ_FIELDS, w);
    const options = parseOptions(f.Options, w);
    if (!options.some((o) => o.letter === f['The correct option'])) fail(w, `the answer ${f['The correct option']} isn't an option`);
    return { number: Number(b.m[1]), question: f['The question'], options, correct: f['The correct option'], why: f.Why };
  });
  return { id, title, premium: tier[1] === 'Premium', summary: summary[1].trim(), topics: topics[1].split(', ').map((t) => t.trim()), sections, remember, examples, quiz };
}

export function parseTheory(markdown: string): TheoryBook {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const first = lines.findIndex((l) => l.startsWith('## Chapter '));
  if (first < 0) fail('top', 'no chapters');
  const gloss = lines.findIndex((l) => l === '## Glossary');
  if (gloss < 0) fail('top', 'no glossary');
  const chapters = blocks(lines.slice(first, gloss), /^## Chapter (\d+): (.+)$/).map((b) => parseChapter(Number(b.m[1]), b.m[2].trim(), b.body));
  const glossary = lines
    .slice(gloss + 1)
    .filter((l) => l.startsWith('- '))
    .map((l) => {
      const at = l.indexOf(': ');
      if (at < 0) fail('glossary', `"${l}"`);
      return { term: l.slice(2, at).trim(), definition: l.slice(at + 2).trim() };
    });
  return { chapters, glossary };
}
