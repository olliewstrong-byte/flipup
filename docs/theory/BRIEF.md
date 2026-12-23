# FlipUp: Theory feature handoff (build brief + full content)

This file has everything the app code session needs to build the **Theory** section of FlipUp's **Train** tab.

- **Part A** is the build brief: what the feature is, how the content file is structured, how to parse it, how each part should look and behave, premium gating, the link to the hand trainer, and a checklist for "done".
- **Part B** is the complete book content: all 17 chapters plus the glossary, exactly as written and checked. It sits between the markers `<<<THEORY CONTENT START>>>` and `<<<THEORY CONTENT END>>>`. Use it word for word. Don't rewrite, shorten or "improve" the poker text. Every number in it has been checked, and the wording follows strict content rules (see A11).

If an older copy of the theory content is already in the app, **replace it completely** with Part B. This is the second, deeper version (see A14).

---

# PART A: BUILD BRIEF

## A1. What the feature is

- A new **Theory** section inside the existing **Train** tab of the FlipUp iPhone app.
- It's a short poker strategy book: **17 chapters** in a fixed order, plus a **glossary** of 108 terms.
- Each chapter teaches one concept with:
  - a one-line summary;
  - 5 short sections that build from simple to deeper;
  - a one-sentence "Remember" takeaway;
  - 3 worked example hands, each a question with a reveal-able answer;
  - a 3-question multiple-choice quiz;
  - a **"Practise this"** button that sends the user to the existing hand trainer, filtered to the chapter's 1 to 4 practice topics.
- **Chapters 1 and 2 are free. Chapters 3 to 17 are Premium.**
- Each chapter also has a **Sources** list. It's for our records only and must **never be shown in the app**.

## A2. Content at a glance

| Item | Count |
|---|---|
| Chapters | 17 (Ch1 to 2 Free, Ch3 to 17 Premium) |
| Sections | 85 (exactly 5 per chapter, about 110 to 150 words each) |
| "Remember" lines | 17 (one per chapter) |
| Worked examples | 51 (exactly 3 per chapter) |
| Quiz questions | 51 (exactly 3 per chapter) |
| Quiz options per question | 2, 3 or 4 (38 have 4, 11 have 3, 2 have 2) |
| Glossary terms | 108, sorted A to Z (terms starting with a digit, like "3-bet", come first) |
| Practice topics used | 37 allowed names (list in A9) |
| Total size of Part B | about 157 KB of Markdown |

## A3. Chapter list

| # | Title | Tier | Practise this topics |
|---|---|---|---|
| 1 | Position | Free | Pot control, Hand reading |
| 2 | Starting hands and opening ranges | Free | Range thinking, 3-bet bluffing |
| 3 | Pot odds and equity | Premium | Pot odds, Pricing out draws |
| 4 | Outs and drawing hands | Premium | Semi-bluffing, Pot odds, Pricing out draws |
| 5 | Thinking in ranges | Premium | Range thinking, Hand reading, Range advantage |
| 6 | Board texture | Premium | Range advantage, Paired boards |
| 7 | Bet sizing | Premium | Value sizing, Reading bet sizes, Overbets, Pricing out draws |
| 8 | Continuation betting | Premium | Range advantage, Semi-bluffing, Planning a bluff |
| 9 | Value betting and thin value | Premium | Value betting, Thin value, Value sizing |
| 10 | Bluffing and semi-bluffing | Premium | Bluffing, Semi-bluffing, River bluffing, Planning a bluff |
| 11 | Bluff catching and showdown value | Premium | Bluff-catching, Showdown value, Inducing bluffs |
| 12 | Pot control, slow-playing and trapping | Premium | Pot control, Slow-playing, Trapping, Fast-playing |
| 13 | Stack-to-pot ratio (SPR) and planning a hand | Premium | Stack-to-pot planning, Stack sizes, Fast-playing |
| 14 | Multiway pots | Premium | Multiway play, Reading raises |
| 15 | Reading raises and big bets | Premium | Reading raises, River raises, Reading bet sizes, Reading small bets |
| 16 | Player types and adjusting to them | Premium | Player types, Exploiting a player, Using your image |
| 17 | Tournament basics: short stacks, shoving and the bubble | Premium | Short stacks, Shoving, Bubble play, Tournament survival |

Always show chapters in this order. Chapter numbers are part of the titles.

## A4. Exact structure of the content (Part B)

Part B is Markdown with a strict, regular structure. I checked it with a script: every chapter, example and quiz question below follows it with no exceptions.

### A4.1 Top of the file (before Chapter 1)

```
Status: <one line>

Notes for the app session:
- <note>
- <note>
- <note>
```

The status line and the notes are **for developers, not users**. Don't show them in the app. The three notes say:
1. Example games use blinds of 1/2 unless stated, so 100 big blinds = 200 chips.
2. Equity figures are marked "about". They were calculated by full enumeration or large simulation against the exact hand or range written next to them. Re-check them with the app's own equity engine if it has one.
3. Opening ranges are given as hand lists, with the share of all 1,326 starting combinations in brackets.

### A4.2 Each chapter (repeats 17 times, in order)

```
## Chapter N: <Title>
- Free or Premium: <Free|Premium>
- One-line summary: <text, under 100 characters>
- Practise this topics: <Topic>, <Topic>, ...        (1 to 4 names from the allowed list in A9)

### Sections

#### <Section heading>
<section body: paragraphs, and sometimes a bullet list or numbered list>

#### <Section heading>
...                                                   (exactly 5 sections)

### Remember
<one sentence>

### Examples

#### Example 1: <Example title>
- Format: <game description>
- You: <seat, and your two cards>
- Opponent(s): <who you're up against, often with a player-type description>
- Action so far: <every action and bet size, street by street>
- Board: <cards, or "No flop yet">
- The question: <the decision to make>
- The answer: <the correct play>
- Why: <2 to 5 sentences with the maths>

#### Example 2: ...
#### Example 3: ...                                   (exactly 3 examples)

### Quiz

#### Question 1
- The question: <text>
- Options: A) <text>. B) <text>. C) <text>. D) <text>.     (2 to 4 options, all on ONE line)
- The correct option: <A|B|C|D>
- Why: <text>

#### Question 2 ...
#### Question 3 ...                                   (exactly 3 questions)

### Sources (not shown in the app)
- <source line>
- ...
```

### A4.3 Glossary (after Chapter 17, at the end of the file)

```
## Glossary
- <Term>: <definition>
- <Term>: <definition>
...                                                   (108 lines, sorted A to Z)
```

Split each line on the **first** `": "` (colon then space) only. Some definitions contain more colons, like the MDF formula, and some terms contain brackets, like "C-bet (continuation bet)", "ICM (Independent Chip Model)" and "MDF (minimum defence frequency)".

## A5. Parsing rules and edge cases

Two approaches are recommended. Either is fine:
- **(a) Preferred: convert once to JSON** with a small script or a build step, and bundle the JSON. That makes it easy to check, quick to load and easy to localise later.
- **(b) Parse the Markdown at runtime** from a bundled `.md` file.

The rules, in order:

1. **Ignore** everything before the first `## Chapter `: the status line and the developer notes.
2. **Chapters:** split on lines matching `^## Chapter (\d+): (.+)$`. The block ends at the next `## Chapter` or at `## Glossary`.
3. **Chapter fields:** the three lines straight after the heading:
   - `^- Free or Premium: (Free|Premium)$`
   - `^- One-line summary: (.+)$`
   - `^- Practise this topics: (.+)$`. Split this value on `", "`. Topic names never contain commas.
4. **Sections:** inside `### Sections`, split on `^#### (.+)$`. The body is everything up to the next `#### ` or `### Remember`. Bodies can contain:
   - plain paragraphs, separated by a blank line or simply following each other;
   - **bullet lists** (lines starting with `- `);
   - **numbered lists** (lines starting with `1. `, `2. `, …);
   - **bold** text wrapped in `**double asterisks**`, usually a label at the start of a bullet, like `- **Loose-passive players,** often called…`.

   Render these as rich text. SwiftUI's `AttributedString(markdown:)` with `.inlineOnlyPreservingWhitespace`, or a simple line-based renderer, handles all of them. No other Markdown is used: no links, images, tables, code, italics or headings inside bodies.
5. **Remember:** the single paragraph under `### Remember`.
6. **Examples:** inside `### Examples`, split on `^#### Example (\d+): (.+)$`. Each has exactly these 8 field lines, always in this order, each on one line:
   `- Format:`, `- You:`, `- Opponent(s):`, `- Action so far:`, `- Board:`, `- The question:`, `- The answer:`, `- Why:`
   - The field label really is `Opponent(s)`, with brackets. Escape them in a regex.
   - Match on the label prefix and take the rest of the line as the value. Values can contain colons, like "a 10 makes 9-10-J-Q-K: 4 outs", so split on the **first** `": "` after the label.
   - `Board:` is either a list of cards separated by spaces (3 to 5 cards, like `Q♣ 8♦ 4♣ 9♥ 2♠`) or the exact text `No flop yet` for preflop examples. There are 10 of these, in Chapters 1, 2, 3, 5, 13 and 17.
7. **Quiz:** inside `### Quiz`, split on `^#### Question (\d+)$`. Each question has 4 field lines: `- The question:`, `- Options:`, `- The correct option:`, `- Why:`.
   - **Options are all on one line.** Split them with the regex `(?:^|\s)([A-D])\)\s`. Each match is an option letter, and the option's text runs to the next match or the end of the line. Trim the trailing full stop from each option's text when displaying, or leave it in, but be consistent.
   - Questions have 2, 3 or 4 options. Never assume 4.
   - Option text can contain brackets and cards, like `A) Q♥ J♥ (a missed straight draw: it needed a 10).` The split regex above handles this correctly. I tested it on all 51 questions.
   - `The correct option` is a single letter that's always one of the listed options.
8. **Sources:** the heading is exactly `### Sources (not shown in the app)`. **Parse it if you like, but never display it.** It's simplest to just stop reading the chapter at this heading.
9. **Glossary:** after `## Glossary`, every line starting with `- ` is one entry. Split on the first `": "`.
10. **Encoding:** UTF-8. The content uses `♠ ♥ ♦ ♣`, `÷`, `×`, `–`, curly apostrophes may appear, and percentages like `about 33%`. Keep it UTF-8 end to end.

## A6. Suggested data model (Swift)

```swift
struct TheoryBook: Codable {
    let chapters: [TheoryChapter]
    let glossary: [GlossaryEntry]
}

struct TheoryChapter: Codable, Identifiable {
    let id: Int                 // chapter number, 1...17
    let title: String           // e.g. "Position"
    let isPremium: Bool         // false for 1 and 2, true for 3...17
    let summary: String         // one-line summary
    let practiseTopics: [String]// 1...4 names from the allowed list
    let sections: [TheorySection]   // exactly 5
    let remember: String
    let examples: [TheoryExample]   // exactly 3
    let quiz: [QuizQuestion]        // exactly 3
    // sources intentionally NOT included in the shipped model
}

struct TheorySection: Codable {
    let heading: String
    let body: String            // Markdown: paragraphs, "- " bullets, "1. " lists, **bold**
}

struct TheoryExample: Codable {
    let number: Int
    let title: String
    let format: String
    let you: String
    let opponents: String
    let actionSoFar: String
    let board: [String]?        // nil when "No flop yet"; otherwise card strings like "Q♣"
    let boardText: String       // the raw line, e.g. "No flop yet"
    let question: String
    let answer: String
    let why: String
}

struct QuizQuestion: Codable {
    let number: Int
    let question: String
    let options: [QuizOption]   // 2...4
    let correctLetter: String   // "A"..."D"
    let why: String
}

struct QuizOption: Codable {
    let letter: String          // "A"..."D"
    let text: String
}

struct GlossaryEntry: Codable {
    let term: String
    let definition: String
}
```

## A7. Screens and behaviour

### A7.1 Theory home (inside the Train tab)

- A header like "Theory", and a short line such as "Learn the ideas behind every decision."
- A list of the 17 chapters in order. Each row shows:
  - the chapter number and title;
  - the one-line summary as a subtitle;
  - a **lock icon** on Premium chapters for non-Premium users;
  - progress state, if you track it: not started, read, or quiz passed with the best score (for example 2/3).
- A **Glossary** entry point, either as a row at the bottom of the list or as a button in the header.
- If a free user taps a locked chapter, show the app's existing Premium paywall or upsell. You could show a teaser first (title, summary and the first section's heading) before the paywall. That's a product choice.

### A7.2 Chapter screen

Top to bottom:
1. **Title** ("Chapter 8: Continuation betting") and the **summary**.
2. **Sections:** 5 headed blocks of rich text. They read well as one scrolling page. Swipeable cards also work, as long as the order is kept.
3. **Remember:** one sentence in a highlighted callout box, like a key-takeaway card.
4. **Examples:** 3 example cards. Recommended interaction:
   - Show the setup first: the title, then Format, You, Opponent(s), Action so far, Board and The question. Render **cards as visual card chips** (see A8).
   - Show a "Show answer" / "Reveal" button. On tap, reveal **The answer** (prominent) and **Why** (normal text).
   - Optionally let the user commit to a guess before revealing. The examples are written as open questions, not multiple choice, so the reveal pattern is the natural fit.
5. **Quiz:** 3 questions, one at a time or stacked.
   - Show the question and its options as tappable buttons (2 to 4 of them).
   - On tap, lock the answer: mark the chosen option right or wrong, highlight the correct one, and show **Why**.
   - At the end, show the score out of 3. Store the best score per chapter, and offer "Try again".
6. **Practise this:** a clear call-to-action button at the end of the chapter, and optionally also at the top. It opens the existing hand trainer filtered to the chapter's practice topics (see A9).
7. Optional: "Next chapter" / "Previous chapter" navigation at the bottom.

### A7.3 Glossary screen

- An A to Z list of all 108 terms, each with its definition. It should be searchable.
- Optional nice-to-have: in chapter text, make glossary terms tappable to show a small definition popover. Only do this if it's easy and reliable. Match whole words, case-insensitively, and only the first use in each section, so the text doesn't turn into a sea of links. The text already explains each term the first time it's used, so this is a bonus, not a requirement.

### A7.4 Never shown to users

- The status line and the "Notes for the app session" at the top of Part B.
- Every `### Sources (not shown in the app)` block.

## A8. Rendering cards, ranks and maths

- Cards are written as rank plus suit symbol: `A♠ K♥ Q♦ J♣ 10♠ 9♥ … 2♣`. **Ten is written `10`, never `T`.**
- Hands are written with a space between the two cards: `Q♥ J♥`.
- Boards are cards separated by single spaces: `J♠ 9♠ 4♦ 2♣ 2♥`.
- Suggested look: small card chips, with hearts and diamonds in red, and spades and clubs in black (or the app's own four-colour deck if it has one). Use the same card style as the hand trainer, so everything looks consistent.
- **Card chips:** render the `You:` and `Board:` fields as chips. Elsewhere, cards inside running text, like "your A♠ blocks the nut flush", should stay inline text, just coloured if possible.
- **Two-card shorthand without suits** (like "A-K", "Q-10", "9-8", "K-J suited") means a hand type, not specific cards. Leave it as plain text.
- **Maths** is written in plain text, like `30 ÷ 103 = about 29%` or `0.5 × 0.5 = 0.25`. Display it as written. Don't reformat the numbers.
- **Chips, not money.** Everything uses chips. Don't add currency symbols anywhere.

## A9. "Practise this": link to the hand trainer

- Each chapter lists 1 to 4 **practice topics**. All of them come from this fixed list of **37 allowed topic names**. Use the exact spelling, including capitals and hyphens:

  Value sizing · Bluff-catching · Value betting · Thin value · Pot control · Hand reading · Semi-bluffing · Slow-playing · Bluffing · Stack-to-pot planning · Multiway play · Overbets · Showdown value · Inducing bluffs · Trapping · Reading raises · Range advantage · Player types · Planning a bluff · Exploiting a player · Fast-playing · Short stacks · 3-bet bluffing · Bubble play · Shoving · Pot odds · Range thinking · Pricing out draws · Paired boards · Reading bet sizes · Raise sizing · River bluffing · River raises · Reading small bets · Stack sizes · Tournament survival · Using your image

- Pressing **Practise this** should open the existing hand trainer, which plays hands from `hands.md` (1,459 hands at the moment), showing only hands tagged with **any** of the chapter's topics.
- **Important:** `hands.md` doesn't carry topic tags in the file itself. Each hand has a heading, Link, Channel and expert, Status, Game, Players in the hand, Hero, then street-by-street Action / Hero's decision / Why / Their range. If the trainer already assigns these topics to hands (from the same 37-name list), just filter on them. If it doesn't, the hands need tagging first. A hand can have several topics, and a keyword classifier plus a review would do. Without tags, "Practise this" has nothing to filter on.
- If a chapter's topics match no hands, hide the button or show a friendly "Coming soon" state. Never open an empty trainer.
- Some topics appear in several chapters (for example Range advantage, Pot odds, Semi-bluffing, Fast-playing, Pricing out draws, Reading raises, Planning a bluff, Value sizing, Pot control, Reading bet sizes). That's intended.
- One allowed topic, **Raise sizing**, isn't used by any chapter (36 of the 37 are). That's fine. The list is the full vocabulary the trainer can use, not a requirement that every topic appears in the book.
- Premium rules for the trainer itself follow whatever the app already does. A free user on Chapter 1 or 2 can press "Practise this" as long as the trainer allows free play for those topics.

## A10. Premium gating

- Free: **Chapter 1 (Position)** and **Chapter 2 (Starting hands and opening ranges)**, fully readable, with examples, quiz and "Practise this".
- Premium: **Chapters 3 to 17.** Use the app's existing entitlement check and paywall. Don't build a new one.
- The **Glossary** isn't gated in the content brief. The recommendation is to keep it free, because it helps people use Chapters 1 and 2. Gate it only if the product owner says so.

## A11. Content rules (important if anyone edits the text later)

The content was written to these rules. Any later edit must keep them:
1. **Own words only.** Nothing is copied from books or videos.
2. **No names in the content:** no coaches, channels, players, sites, books or events, and never phrases like "the expert" or "the video". Names appear **only** in the hidden Sources lists.
3. **Accuracy first.** Where good players disagree, the text says so and gives the common view. No invented statistics.
4. **Maths is shown,** and equity is always marked as approximate ("about 33%").
5. **Ranges are described in words** (for example "pairs 4-4 or better, strong aces, K-Q"), not as percentages. Pot-odds percentages are fine, and opening-range sizes appear as percentages in brackets in Chapter 2.
6. **Card claims are exact:** every straight, flush, outs count and combo count was checked against the actual cards.
7. **Play chips only:** no real money and no currency symbols.
8. **Plain English, second person ("you"),** with every poker term explained the first time it's used.
9. **The standard theory comes first,** and exploits of typical lower-stakes players are presented as adjustments.

## A12. Defaults behind the examples

Useful if the app re-checks the numbers with its own engine:
- **Default game:** cash game, 6 players, blinds 1/2, everyone has 200 chips (100 big blinds). Every example states its own format line, and a few differ: some short stacks, a 9-player tournament with antes in Chapter 17, and a 4-handed bubble.
- **Preflop pot arithmetic** used throughout: a raise to 5 called by the big blind, with the small blind folding, makes a pot of 5 + 5 + 1 = 11.
- **Equities** came from my own exact or large-sample calculator, using the exact hand or range written in the example. Ranges used where needed are written in words in each chapter's Sources list (for example the big blind's defending range against a button raise, in Chapter 6).
- **Tournament prize maths** (Chapter 17, Example 3) uses the standard Independent Chip Model (Malmuth-Harville). Stacks 8,000 / 5,000 / 4,000 / 3,000, payouts 50/30/20, blinds 100/200. Folding keeps about 25.6% of the prize pool and calling and winning gives about 37.2%, so a call needs about 69% equity. A-Q offsuit has about 65% even against two random cards.
- If the app's engine disagrees with a figure by more than about 1 percentage point, flag it rather than silently changing the text. The rounding was deliberate ("about").

## A13. How the theory book relates to hands.md

- `hands.md` is the **hand trainer content**: 1,459 real hands broken down street by street from strategy videos. It's a separate feature. Don't merge the two.
- The **theory examples were built separately on purpose.** They're constructed hands that illustrate one concept cleanly, not copies of hands.md hands. So the book and the trainer give different, complementary practice.
- The only link between them is the **"Practise this"** button (A9).
- There are older files called `charlie-carrel-notes.md` and `hungry-horse-notes.md` from another session. **They are not part of either feature,** so ignore them. All trainer hands are in `hands.md` only.

## A14. What changed in this version (second pass)

If you built anything from an earlier version, here's what's different:
- **Every chapter was rewritten in more depth.** Sections went from about 65 to 110 words to about 110 to 150 words, still exactly 5 per chapter.
- **Every chapter now has exactly 3 examples and 3 quiz questions.** Chapters 9, 11, 13, 14, 15 and 16 each gained an example, and several quizzes gained or changed questions.
- **The glossary grew from 87 to 108 terms.** New terms include: Bet-folding, Card removal, Combo draw, Delayed c-bet, Denying equity, Dirty outs, Double barrel, Dynamic board, Equity realisation, Exploiting a player, Inducing a bluff, Isolation raise, Linear range, Lojack, Nut advantage, Pot geometry, Reverse implied odds, Sandwiched, Shove, Static board and Value-owning yourself.
- **Accuracy fixes:**
  - Chapter 12's slow-play example now faces a big flop bet (8 into 11), since slow-playing against small bets usually loses value.
  - Chapter 16, Example 1 no longer calls 5-4 a missed draw. It made a straight.
  - Chapter 17 now says a 10 big blind button shoves "over 40%" of hands, not "about half".
  - The Lojack definition is corrected.
  - Two source titles are corrected (hidden lists only).
- **Chapter titles, order, tiers and practice topics haven't changed.**

So: **replace all previous theory content with Part B.**

## A15. Done checklist

- [ ] Part B is bundled in the app, as Markdown or converted JSON, and loads without errors.
- [ ] 17 chapters appear in order, with the correct titles.
- [ ] Chapters 1 and 2 are open to everyone. Chapters 3 to 17 are locked behind the existing Premium entitlement.
- [ ] Each chapter shows its summary, 5 sections (with bullets, numbered lists and bold rendered properly), the Remember callout, 3 examples and 3 quiz questions.
- [ ] Example answers stay hidden until revealed. The answer and Why are shown on reveal.
- [ ] Quiz questions handle 2, 3 or 4 options. Correct and incorrect answers are shown, then Why. The score is out of 3, and the best score is saved.
- [ ] Cards in `You:` and `Board:` show as card chips with suit colours. "No flop yet" shows as text. Ten shows as "10".
- [ ] "Practise this" opens the hand trainer filtered to the chapter's topics, and never opens an empty trainer.
- [ ] Glossary: 108 entries, A to Z, searchable.
- [ ] **The Sources lists, the status line and the developer notes never appear anywhere in the app.**
- [ ] No poker text was changed. Spot-check a few chapters against Part B word for word.
- [ ] Dynamic Type and dark mode look right, and long sections scroll smoothly.
- [ ] Optional: reading progress and quiz results are saved, and the home list shows progress.

## A16. Decisions left to the app session or product owner

- Whether the Glossary is free (recommended) or Premium.
- Whether locked chapters show a teaser before the paywall.
- Single scrolling page or card-by-card layout for chapters.
- Whether glossary terms are tappable inside chapter text.
- How "Practise this" topics map onto the trainer's existing tags, or whether hands.md needs tagging first (see A9).

---

