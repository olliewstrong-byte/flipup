// The theory book's shape (src/train/theory/book.json, the author's own conversion of docs/theory/theory-notes.md),
// and a parser for the Markdown master copy. The app ships the JSON; the parser exists so theory.test.ts can check
// the two say exactly the same thing. It drops the status line, the notes, the contents list, the Chapter ID lines
// and every chapter's Sources list, none of which is ever shown (docs/theory/BRIEF.md, A6).

export interface TheoryBook {
  version: number;
  chapters: TheoryChapter[];
  quickReference: ReferenceChart[];
  glossary: GlossaryEntry[];
}

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TheoryChapter {
  number: number;
  /** Stable: progress and quiz scores are kept against it, never the number. */
  id: string;
  level: Level | string;
  /** An estimated reading time. */
  minutes: number;
  /** Chapter ids for Read next. */
  related: string[];
  commonMistakes: CommonMistake[];
  /** "1. Foundations" */
  part: string;
  title: string;
  isPremium: boolean;
  summary: string;
  /** 1 to 4 of the hand trainer's topics (`PlayHand.theme`). */
  practiseTopics: string[];
  sections: TheorySection[];
  remember: string;
  quiz: QuizQuestion[];
}

export interface TheorySection {
  id: string;
  heading: string;
  /** Paragraphs, "- " bullets, "1. " lists and **bold**. */
  body: string;
  /** Always three. */
  examples: TheoryExample[];
}

export interface TheoryExample {
  id: string;
  title: string;
  format: string;
  you: string;
  opponents: string;
  action: string;
  /** Cards ("K♠ 9♦ 4♣"), "No flop yet", "No board in this game", or "Version A: … . Version B: … ." */
  board: string;
  question: string;
  answer: string;
  why: string;
}

export interface CommonMistake {
  mistake: string;
  better: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  /** From 0. */
  correctIndex: number;
  why: string;
}

export interface ReferenceChart {
  id: string;
  title: string;
  intro: string;
  columns: string[];
  rows: string[][];
  note: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

/** A card as the book writes it: rank (ten is "10") and suit symbol. */
export const CARD_TEXT = /(?:10|[2-9JQKA])[♠♥♦♣]/g;

function fail(where: string, what: string): never {
  throw new Error(`Theory book, ${where}: ${what}`);
}

/** Splits lines into blocks headed by lines matching `re`, keeping each heading's match. */
function blocks(lines: string[], re: RegExp): { m: RegExpMatchArray; body: string[] }[] {
  const out: { m: RegExpMatchArray; body: string[] }[] = [];
  for (const line of lines) {
    const m = line.match(re);
    if (m) out.push({ m, body: [] });
    else if (out.length) out[out.length - 1].body.push(line);
  }
  return out;
}

const text = (lines: string[]) => lines.join('\n').trim();

/** `- Label: value` lines in the given order. Values can hold colons, so only the label is cut off. */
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

const HEAD = ['Chapter ID', 'Part', 'Free or Premium', 'One-line summary', 'Level', 'Reading time', 'Practise this topics', 'Read next'] as const;
const EXAMPLE = ['Format', 'You', 'Opponent(s)', 'Action so far', 'Board', 'The question', 'The answer', 'Why'] as const;
const QUIZ = ['The question', 'Options', 'The correct option', 'Why'] as const;

function options(line: string, where: string): string[] {
  const hits = [...line.matchAll(/(?:^|\s)([A-D])\)\s/g)];
  if (hits.length < 2 || hits.length > 4) fail(where, `${hits.length} options`);
  return hits.map((m, i) => {
    if (m[1] !== 'ABCD'[i]) fail(where, `option ${i + 1} is ${m[1]}`);
    const from = (m.index ?? 0) + m[0].length;
    const to = i + 1 < hits.length ? (hits[i + 1].index ?? line.length) : line.length;
    // Each option ends in a full stop in the Markdown; the JSON (and the app) has them without it.
    return line.slice(from, to).trim().replace(/\.$/, '');
  });
}

/** The lines under `### name` up to the next `### `. */
function under(lines: string[], name: string, where: string): string[] {
  const at = lines.indexOf(`### ${name}`);
  if (at < 0) fail(where, `no "### ${name}"`);
  const rest = lines.slice(at + 1);
  const end = rest.findIndex((l) => l.startsWith('### '));
  return end < 0 ? rest : rest.slice(0, end);
}

function chapter(number: number, title: string, all: string[], titles: Map<string, string>): TheoryChapter {
  const where = `chapter ${number}`;
  const cut = all.findIndex((l) => l.startsWith('### Sources'));
  const lines = cut < 0 ? all : all.slice(0, cut);
  const first = lines.findIndex((l) => l.startsWith('### '));
  const head = fields(lines.slice(0, first), HEAD, where);
  const id = head['Chapter ID'];
  const minutes = /^about (\d+) minutes$/.exec(head['Reading time']);
  if (!minutes) fail(where, `reading time "${head['Reading time']}"`);
  const related = head['Read next'].split('; ').map((r) => {
    const m = /^(\d+)\. (.+)$/.exec(r);
    const to = m && titles.get(m[1]);
    if (!to) fail(where, `read next "${r}"`);
    return to;
  });

  const sections = blocks(lines, /^### Section (\d+): (.+)$/).map((b, i) => {
    if (Number(b.m[1]) !== i + 1) fail(where, `section ${b.m[1]} out of order`);
    const sid = `${id}-${i + 1}`;
    const end = b.body.findIndex((l) => l.startsWith('### '));
    const body = end < 0 ? b.body : b.body.slice(0, end);
    const firstExample = body.findIndex((l) => l.startsWith('#### '));
    const examples = blocks(body, /^#### Example (\d+): (.+)$/).map((e, j) => {
      const w = `${where}, section ${i + 1}, example ${e.m[1]}`;
      if (Number(e.m[1]) !== j + 1) fail(w, 'out of order');
      const f = fields(e.body, EXAMPLE, w);
      return {
        id: `${sid}-${j + 1}`,
        title: e.m[2].trim(),
        format: f.Format,
        you: f.You,
        opponents: f['Opponent(s)'],
        action: f['Action so far'],
        board: f.Board,
        question: f['The question'],
        answer: f['The answer'],
        why: f.Why,
      };
    });
    return { id: sid, heading: b.m[2].trim(), body: text(firstExample < 0 ? body : body.slice(0, firstExample)), examples };
  });

  const commonMistakes = under(lines, 'Common mistakes', where)
    .filter((l) => l.startsWith('- '))
    .map((l) => {
      const m = /^- Mistake: (.+?) Better: (.+)$/.exec(l);
      if (!m) fail(where, `common mistake "${l}"`);
      return { mistake: m[1].trim(), better: m[2].trim() };
    });

  const quiz = blocks(under(lines, 'Quiz', where), /^#### Question (\d+)$/).map((q) => {
    const w = `${where}, question ${q.m[1]}`;
    const f = fields(q.body, QUIZ, w);
    const opts = options(f.Options, w);
    const correctIndex = 'ABCD'.indexOf(f['The correct option']);
    if (correctIndex < 0 || correctIndex >= opts.length) fail(w, `correct option ${f['The correct option']}`);
    return { question: f['The question'], options: opts, correctIndex, why: f.Why };
  });

  return {
    number,
    id,
    level: head.Level,
    minutes: Number(minutes[1]),
    related,
    commonMistakes,
    part: head.Part,
    title,
    isPremium: head['Free or Premium'] === 'Premium',
    summary: head['One-line summary'],
    practiseTopics: head['Practise this topics'].split(', '),
    sections,
    remember: text(under(lines, 'Remember', where)),
    quiz,
  };
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());

/** A chart: its intro, a Markdown table and an optional note. The Markdown has no ids, so `id` is left empty. */
function chart(title: string, lines: string[]): ReferenceChart {
  const where = `chart "${title}"`;
  const start = lines.findIndex((l) => l.startsWith('|'));
  if (start < 0) fail(where, 'no table');
  let end = start;
  while (end < lines.length && lines[end].startsWith('|')) end++;
  const table = lines.slice(start, end);
  if (!/^\|(\s*:?-+:?\s*\|)+$/.test(table[1] ?? '')) fail(where, 'no header rule');
  const columns = cells(table[0]);
  const rows = table.slice(2).map(cells);
  for (const r of rows) if (r.length !== columns.length) fail(where, `a row with ${r.length} cells`);
  return { id: '', title, intro: text(lines.slice(0, start)), columns, rows, note: text(lines.slice(end)) };
}

export function parseTheory(markdown: string): Omit<TheoryBook, 'version'> {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((l) => /^## Chapter \d+: /.test(l));
  if (start < 0) fail('the start', 'no "## Chapter" heading');
  const top = blocks(lines.slice(start), /^## (.+)$/);
  const heads = top.filter((b) => /^Chapter \d+: /.test(b.m[1]));
  // Read next names chapters by "number. title"; the JSON has ids.
  const titles = new Map<string, string>();
  for (const b of heads) {
    const id = b.body.find((l) => l.startsWith('- Chapter ID: '))?.slice('- Chapter ID: '.length).trim();
    titles.set(/^Chapter (\d+):/.exec(b.m[1])![1], id ?? '');
  }
  const chapters = heads.map((b, i) => {
    const m = /^Chapter (\d+): (.+)$/.exec(b.m[1])!;
    if (Number(m[1]) !== i + 1) fail(`chapter ${m[1]}`, 'out of order');
    return chapter(i + 1, m[2].trim(), b.body, titles);
  });
  const quick = top.find((b) => b.m[1] === 'Quick reference');
  const gloss = top.find((b) => b.m[1] === 'Glossary');
  if (!quick || !gloss) fail('the end', 'no Quick reference or Glossary');
  const quickReference = blocks(quick.body, /^### (.+)$/).map((b) => chart(b.m[1].trim(), b.body));
  const glossary = gloss.body
    .filter((l) => l.startsWith('- '))
    .map((l) => {
      const at = l.indexOf(': ');
      if (at < 0) fail('glossary', `no ": " in "${l}"`);
      return { term: l.slice(2, at).trim(), definition: l.slice(at + 2).trim() };
    });
  return { chapters, quickReference, glossary };
}
