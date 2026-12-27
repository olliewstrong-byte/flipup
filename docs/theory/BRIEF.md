# FlipUp: Theory feature handoff, version 5 (build brief + full content)

This file has everything the app code session needs to build or upgrade the **Theory** section of FlipUp's **Train** tab.

- **Part A** is the build brief: what the feature is, how the content is structured, how each screen should behave, premium gating, the link to the hand trainer, and a "done" checklist.
- **Part B** is the complete book: all 56 chapters, 18 quick-reference charts and the glossary. It sits between `<<<THEORY CONTENT START>>>` and `<<<THEORY CONTENT END>>>`.

**How to use it.** This file is large (about 1023 KB), so don't read all of it into the conversation. Read Part A, then bundle **`theory-content.json`**, which holds exactly the same book, already converted, without the Sources lists. Part B is there as the human-readable master copy and as a fallback if the JSON file is missing.

**Use the poker text word for word.** Don't rewrite, shorten or "improve" it. If an older copy of the theory content is in the app, **replace it completely**: the structure has changed (see A12).

---

# PART A: BUILD BRIEF

## A1. What the feature is

A **Theory** section inside the existing **Train** tab: a structured poker course for cash games and tournaments.

- **56 chapters in 10 parts**, in a fixed order.
- **18 quick-reference charts**, such as hand rankings, outs, bet-size maths and opening ranges.
- A **glossary of 205 terms**.
- Each chapter has:
  - a one-line summary, a level (Beginner, Intermediate or Advanced), a reading time and 3 "read next" links;
  - 4 or 5 sections, each teaching one idea;
  - **exactly 3 worked examples directly after every section**, each a question with an answer to reveal;
  - a one-sentence "Remember" takeaway;
  - **3 common mistakes**, each with a better habit;
  - a 3-question multiple-choice quiz;
  - a **"Practise this"** button that opens the hand trainer, filtered to the chapter's topics.
- **Chapters 1 and 2 are free. Chapters 3 to 56 are Premium.**

## A2. Content at a glance

| Item | Count |
|---|---|
| Parts | 10 |
| Chapters | 56 |
| Sections | 266 (4 or 5 per chapter, about 95 to 168 words each) |
| Worked examples | 798 (exactly 3 per section, so 12 or 15 per chapter) |
| Common mistakes | 168 (exactly 3 per chapter, each with a better habit) |
| Quiz questions | 168 (exactly 3 per chapter, with 2, 3 or 4 options each) |
| Quick-reference charts | 18 |
| Glossary terms | 205, sorted A to Z (terms starting with a digit come first) |
| Practice topics used | all 37 allowed names (list in A8) |

## A3. Chapter list

| # | Title | Part | Tier | Level | ID | Practise this topics |
|---|---|---|---|---|---|---|
| 1 | Position | 1. Foundations | Free | Beginner | `position` | Pot control, Hand reading |
| 2 | Starting hands and opening ranges | 1. Foundations | Free | Beginner | `starting-hands` | Range thinking, 3-bet bluffing |
| 3 | Pot odds and equity | 1. Foundations | Premium | Beginner | `pot-odds` | Pot odds, Pricing out draws |
| 4 | Outs and drawing hands | 1. Foundations | Premium | Beginner | `outs` | Semi-bluffing, Pot odds, Pricing out draws |
| 5 | Thinking in ranges | 1. Foundations | Premium | Beginner | `ranges` | Range thinking, Hand reading, Range advantage |
| 6 | Quick maths at the table | 1. Foundations | Premium | Beginner | `table-maths` | Pot odds, Value sizing, Semi-bluffing, Bluff-catching |
| 7 | Calling raises before the flop | 2. Before the flop | Premium | Intermediate | `calling-raises` | Stack sizes, Range thinking, Multiway play, Pot odds |
| 8 | 3-betting and squeezing | 2. Before the flop | Premium | Intermediate | `three-betting` | 3-bet bluffing, Raise sizing, Range thinking |
| 9 | Facing 3-bets and playing 4-bet pots | 2. Before the flop | Premium | Intermediate | `facing-three-bets` | Raise sizing, Pot odds, Stack-to-pot planning, Range thinking |
| 10 | Playing from the blinds | 2. Before the flop | Premium | Intermediate | `blinds` | Pot odds, Range thinking, 3-bet bluffing |
| 11 | Blind against blind | 2. Before the flop | Premium | Intermediate | `blind-battles` | Range thinking, Pot odds, Range advantage, Exploiting a player |
| 12 | Limpers, limped pots, straddles and antes | 2. Before the flop | Premium | Beginner | `limped-pots` | Exploiting a player, Raise sizing, Stack sizes, Multiway play |
| 13 | Board texture | 3. The flop | Premium | Beginner | `board-texture` | Range advantage, Paired boards |
| 14 | Bet sizing | 3. The flop | Premium | Beginner | `bet-sizing` | Value sizing, Reading bet sizes, Overbets, Pricing out draws |
| 15 | Continuation betting | 3. The flop | Premium | Beginner | `c-betting` | Range advantage, Semi-bluffing, Planning a bluff |
| 16 | Playing against a c-bet | 3. The flop | Premium | Intermediate | `facing-c-bets` | Pot odds, Semi-bluffing, Reading small bets, Range advantage |
| 17 | Raising after the flop | 3. The flop | Premium | Intermediate | `postflop-raises` | Semi-bluffing, Raise sizing, Reading raises, Paired boards |
| 18 | 3-bet pots after the flop | 3. The flop | Premium | Intermediate | `three-bet-pots` | Stack-to-pot planning, Range advantage, Pot control, Value sizing |
| 19 | Playing the turn | 4. The turn and river | Premium | Intermediate | `turn-play` | Planning a bluff, Range advantage, Semi-bluffing, Overbets |
| 20 | How new cards change the hand | 4. The turn and river | Premium | Intermediate | `runouts` | Range advantage, Hand reading, Planning a bluff, Reading bet sizes |
| 21 | When the betting stops | 4. The turn and river | Premium | Intermediate | `when-checked-to` | Bluffing, Overbets, Thin value, Showdown value |
| 22 | Value betting and thin value | 4. The turn and river | Premium | Beginner | `value-betting` | Value betting, Thin value, Value sizing |
| 23 | Bluffing and semi-bluffing | 4. The turn and river | Premium | Intermediate | `bluffing` | Bluffing, Semi-bluffing, River bluffing, Planning a bluff |
| 24 | Bluff catching and showdown value | 4. The turn and river | Premium | Intermediate | `bluff-catching` | Bluff-catching, Showdown value, Inducing bluffs |
| 25 | River decisions | 4. The turn and river | Premium | Intermediate | `river-play` | River bluffing, River raises, Thin value, Value sizing |
| 26 | Overbets and unusual bet sizes | 4. The turn and river | Premium | Advanced | `overbets` | Overbets, Range advantage, River bluffing, Reading bet sizes |
| 27 | Pot control, slow-playing and trapping | 5. Planning and reading hands | Premium | Beginner | `pot-control` | Pot control, Slow-playing, Trapping, Fast-playing |
| 28 | Stack-to-pot ratio (SPR) and planning a hand | 5. Planning and reading hands | Premium | Intermediate | `spr` | Stack-to-pot planning, Stack sizes, Fast-playing |
| 29 | Multiway pots | 5. Planning and reading hands | Premium | Intermediate | `multiway` | Multiway play, Reading raises |
| 30 | Reading raises and big bets | 5. Planning and reading hands | Premium | Intermediate | `reading-raises` | Reading raises, River raises, Reading bet sizes, Reading small bets |
| 31 | Reading betting lines | 5. Planning and reading hands | Premium | Intermediate | `betting-lines` | Hand reading, Reading bet sizes, Reading raises, Bluff-catching |
| 32 | Playing common hand types | 5. Planning and reading hands | Premium | Intermediate | `hand-types` | Pot control, Fast-playing, Semi-bluffing, Planning a bluff |
| 33 | Playing special boards | 5. Planning and reading hands | Premium | Intermediate | `special-boards` | Range advantage, Reading raises, Pot control, Value sizing |
| 34 | Balance and exploitation | 6. The theory behind it | Premium | Advanced | `balance` | Exploiting a player, Range thinking, Reading bet sizes, Overbets |
| 35 | Building a range across three streets | 6. The theory behind it | Premium | Advanced | `range-building` | Planning a bluff, Range thinking, Range advantage, Overbets |
| 36 | Blockers, protection and the value of a bet | 6. The theory behind it | Premium | Advanced | `blockers-ev` | River bluffing, Planning a bluff, Semi-bluffing, Range thinking |
| 37 | Game theory and solvers in plain English | 6. The theory behind it | Premium | Advanced | `game-theory` | Range thinking, Exploiting a player, Planning a bluff, Range advantage |
| 38 | Player types and adjusting to them | 7. Opponents and formats | Premium | Beginner | `player-types` | Player types, Exploiting a player, Using your image |
| 39 | How typical players go wrong | 7. Opponents and formats | Premium | Beginner | `typical-leaks` | Exploiting a player, Player types, Bluffing, Value sizing |
| 40 | Stack depths and table sizes | 7. Opponents and formats | Premium | Intermediate | `formats` | Stack sizes, Stack-to-pot planning, Range thinking, Exploiting a player |
| 41 | Playing very deep | 7. Opponents and formats | Premium | Advanced | `deep-stacks` | Stack sizes, Stack-to-pot planning, Overbets, Pot control |
| 42 | All-ins, side pots and cash game extras | 7. Opponents and formats | Premium | Intermediate | `side-pots` | Multiway play, Stack sizes, Shoving, Pot odds |
| 43 | Tournament basics: short stacks, shoving and the bubble | 8. Tournaments | Premium | Beginner | `tournament-basics` | Short stacks, Shoving, Bubble play, Tournament survival |
| 44 | Playing each stage of a tournament | 8. Tournaments | Premium | Intermediate | `tournament-stages` | Short stacks, Shoving, Stack sizes, Tournament survival |
| 45 | Tournament hands before the flop | 8. Tournaments | Premium | Intermediate | `tournament-preflop` | Pot odds, Stack sizes, Tournament survival, Shoving |
| 46 | ICM and final tables | 8. Tournaments | Premium | Advanced | `icm` | Bubble play, Tournament survival, Stack sizes, Shoving |
| 47 | Satellites, bounties and other formats | 8. Tournaments | Premium | Intermediate | `tournament-formats` | Tournament survival, Bubble play, Shoving, Pot odds |
| 48 | Heads-up, deals and finishing a tournament | 8. Tournaments | Premium | Advanced | `closing-out` | Short stacks, Shoving, Tournament survival, Player types |
| 49 | Table rules, etiquette and online habits | 9. The player | Premium | Beginner | `table-rules` | Raise sizing, Showdown value, Reading bet sizes |
| 50 | Tells and timing | 9. The player | Premium | Beginner | `tells` | Hand reading, Reading bet sizes, Player types, Using your image |
| 51 | Bankroll, variance and mindset | 9. The player | Premium | Beginner | `mindset` | Exploiting a player, Tournament survival, Pot odds |
| 52 | Poker myths that cost chips | 9. The player | Premium | Beginner | `poker-myths` | Pot odds, Value sizing, Range thinking, Exploiting a player |
| 53 | Studying, choosing games and fixing leaks | 9. The player | Premium | Beginner | `improving` | Hand reading, Range thinking, Exploiting a player, Player types |
| 54 | Tough spots and how to solve them | 10. Putting it together | Premium | Advanced | `tough-spots` | Reading raises, Bluff-catching, Stack-to-pot planning, Showdown value |
| 55 | Full cash game hands, street by street | 10. Putting it together | Premium | Intermediate | `cash-walkthroughs` | Stack-to-pot planning, Hand reading, Value betting, Semi-bluffing |
| 56 | Full tournament hands and situations | 10. Putting it together | Premium | Intermediate | `tournament-walkthroughs` | Tournament survival, Short stacks, Bubble play, Shoving |

Always show chapters in this order, grouped under their part titles.

## A4. The JSON file (recommended)

`theory-content.json` is UTF-8 and loads with a plain `JSONDecoder`. Its shape is:

```json
{
  "version": 5,
  "chapters": [
    {
      "number": 1, "id": "position", "level": "Beginner", "minutes": 16,
      "related": ["starting-hands", "c-betting", "pot-control"],
      "commonMistakes": [ { "mistake": "…", "better": "…" } ], "part": "1. Foundations", "title": "Position",
      "isPremium": false, "summary": "…", "practiseTopics": ["…"],
      "sections": [
        {
          "id": "position-1", "heading": "…", "body": "…",
          "examples": [
            { "id": "position-1-1", "title": "…", "format": "…", "you": "…", "opponents": "…",
              "action": "…", "board": "…", "question": "…", "answer": "…", "why": "…" }
          ]
        }
      ],
      "remember": "…",
      "quiz": [ { "question": "…", "options": ["…"], "correctIndex": 0, "why": "…" } ]
    }
  ],
  "quickReference": [
    { "id": "outs", "title": "…", "intro": "…", "columns": ["…"], "rows": [["…"]], "note": "…" }
  ],
  "glossary": [ { "term": "…", "definition": "…" } ]
}
```

- **Ids are stable.** Save progress and quiz scores against `id`, not against chapter numbers, because numbers can change if chapters are added.
- `correctIndex` counts from 0.
- `related` holds chapter ids for the "Read next" links. `minutes` is an estimated reading time.
- In `quickReference`, every row has the same number of cells as `columns`. `note` can be empty.
- `body` uses simple Markdown: paragraphs separated by blank lines, `- ` bullets, `1. ` numbered lists and `**bold**`. Nothing else.

### Swift model

```swift
struct TheoryBook: Codable { let version: Int; let chapters: [TheoryChapter]; let quickReference: [ReferenceChart]; let glossary: [GlossaryEntry] }

struct TheoryChapter: Codable, Identifiable {
    let number: Int
    let id: String
    let level: String                  // Beginner, Intermediate or Advanced
    let minutes: Int
    let related: [String]              // chapter ids
    let commonMistakes: [CommonMistake] // always 3
    let part: String
    let title: String
    let isPremium: Bool
    let summary: String
    let practiseTopics: [String]
    let sections: [TheorySection]
    let remember: String
    let quiz: [QuizQuestion]
}

struct TheorySection: Codable, Identifiable {
    let id: String
    let heading: String
    let body: String
    let examples: [TheoryExample]      // always 3
}

struct TheoryExample: Codable, Identifiable {
    let id: String
    let title, format, you, opponents, action, board, question, answer, why: String
}

struct CommonMistake: Codable { let mistake: String; let better: String }
struct QuizQuestion: Codable { let question: String; let options: [String]; let correctIndex: Int; let why: String }
struct ReferenceChart: Codable, Identifiable { let id, title, intro: String; let columns: [String]; let rows: [[String]]; let note: String }
struct GlossaryEntry: Codable { let term: String; let definition: String }
```

## A5. The Markdown structure (Part B, fallback)

```
Status: <one line>
Notes for the app session … / Contents …        (ignore everything before the first "## Chapter")

## Chapter N: <Title>
- Chapter ID: <id>
- Part: <number. name>
- Free or Premium: <Free|Premium>
- One-line summary: <text>
- Level: <Beginner|Intermediate|Advanced>
- Reading time: about <n> minutes
- Practise this topics: <Topic>, <Topic>
- Read next: <n. Title>; <n. Title>; <n. Title>

### Section 1: <Heading>

<body>

#### Example 1: <Title>
- Format: …
- You: …
- Opponent(s): …
- Action so far: …
- Board: …
- The question: …
- The answer: …
- Why: …

#### Example 2: …
#### Example 3: …

### Section 2: …                                 (4 or 5 sections)

### Remember
<one sentence>

### Common mistakes
- Mistake: <text> Better: <text>                 (3 lines)

### Quiz

#### Question 1
- The question: …
- Options: A) … B) … C) …                        (2 to 4 options on ONE line)
- The correct option: <letter>
- Why: …

### Sources (not shown in the app)
- …

## Quick reference
### <Chart title>
<intro>
| a Markdown table |
<optional note>

## Glossary
- <Term>: <definition>
```

If you parse this instead of the JSON:
- Split field lines on the label and keep the rest as it is. Values can contain colons. The label really is `Opponent(s)`, with brackets.
- Split options with `(?:^|\s)([A-D])\)\s`.
- Split glossary lines on the first `": "` only.
- Stop reading a chapter at `### Sources`.

## A6. Screens and behaviour

### Theory home
- Chapters grouped under the 10 part titles. Each row shows the number, title, summary, level, reading time, a lock on Premium chapters for free users, and progress.
- An overall progress line, such as "4 of 56 chapters finished".
- "Continue where you left off", if progress is saved.
- A **Quick reference** entry point and a **Glossary** entry point.
- Optional: a filter by level. A new player can follow the Beginner chapters first.
- Tapping a locked chapter opens the app's existing paywall.

### Chapter screen
With 12 to 15 examples per chapter, one endless scrolling page would feel heavy. Recommended layout:

1. **Chapter header:** title, summary, and the list of sections with a tick on each finished one.
2. **One section at a time:** the heading and text, followed by its 3 example cards. "Next section" at the bottom.
3. After the last section: the **Remember** callout, the **Common mistakes** card, the **quiz**, then **Practise this**, the **Read next** links and "Next chapter".

In Part 10, two chapters follow complete hands: "Full cash game hands, street by street" and "Full tournament hands and situations". Their 3 examples are decisions in order, so always show them as 1, 2, 3 and never shuffle them.

### Example cards
- Show the title, You, Opponent(s), Action so far, Board and The question.
- Show **Format** as a small caption. 647 of the 798 examples use the default cash game, so only make it stand out when it's different.
- A **"Show answer"** button reveals **The answer** (prominent) and **Why** (normal text).
- Collapse examples 2 and 3 to their titles until tapped, so the page stays tidy. All three must be easy to see and open.

### Common mistakes
- One card per chapter with 3 rows. Show the mistake with a cross and the better habit under it with a tick. Don't rely on colour alone.

### Quiz
- 2, 3 or 4 tappable options. On tap, lock the answer, mark right or wrong, highlight the correct one and show **Why**.
- Show the score out of 3, save the best score per chapter `id`, and offer "Try again".

### Quick reference
- A list of the 18 charts. Each opens as a clean table with its intro above and its note below.
- Some tables have 5 columns. On a narrow screen, let them scroll sideways with the first column fixed, or show each row as a small card.
- Suits in the example hands use the same colours as everywhere else.

### Glossary
- A to Z and searchable. Tappable terms inside chapter text are optional.

### Never shown to users
- The status line, developer notes, contents list and `Chapter ID` lines from the Markdown, and every **Sources** list.

## A7. Cards, boards and maths

- Cards are rank plus suit symbol: `A♠ K♥ 10♦ 2♣`. **Ten is `10`, never `T`.** Show them as card chips in the trainer's style.
- **`board`** is one of:
  - 3 to 5 cards separated by spaces (541 examples);
  - `No flop yet` (246 examples), shown as text or hidden;
  - two boards, like `Version A: 8♦ 4♣ 2♠. Version B: 9♥ 8♥ 7♣.` (5 examples in Chapters 13, 15 and 35);
  - `No board in this game` (6 examples in Chapters 34 and 48).
- **`you`** is usually a seat and two cards, like `Button, Q♥ J♥`. About 55 are different: two versions, several hands to compare, or a situation with no cards ("A player choosing between two tables"). **So don't force it into two card chips.** Find card tokens with `(10|[2-9AKQJ])[♠♥♦♣]`, turn those into chips, and leave the rest as text.
- Apply the same rule to every other field. Hand types without suits, like "A-K" or "9-8 suited", stay as plain text.
- Maths is plain text, like `13 ÷ 45 = 29%`. Show it as written.
- Everything is in chips. Never add currency symbols.

## A8. "Practise this"

- Each chapter lists 1 to 4 topics from this fixed list of 37 names (exact spelling):

  Value sizing · Bluff-catching · Value betting · Thin value · Pot control · Hand reading · Semi-bluffing · Slow-playing · Bluffing · Stack-to-pot planning · Multiway play · Overbets · Showdown value · Inducing bluffs · Trapping · Reading raises · Range advantage · Player types · Planning a bluff · Exploiting a player · Fast-playing · Short stacks · 3-bet bluffing · Bubble play · Shoving · Pot odds · Range thinking · Pricing out draws · Paired boards · Reading bet sizes · Raise sizing · River bluffing · River raises · Reading small bets · Stack sizes · Tournament survival · Using your image

- The button opens the existing hand trainer (hands from `hands.md`, 1,459 at the moment), showing hands tagged with **any** of the chapter's topics.
- **`hands.md` itself has no topic tags.** If the trainer already assigns these topics, filter on them. If not, the hands need tagging first.
- If nothing matches, hide the button. Never open an empty trainer.

## A9. Premium gating

- Free: Chapters 1 and 2 in full. Premium: Chapters 3 to 56. Use `isPremium` and the app's existing entitlement check and paywall.
- The glossary and the hand rankings chart are recommended as free. The other quick-reference charts can be Premium.

## A10. Content rules (for any later edit)

1. Own words only, nothing copied.
2. No names of coaches, channels, players, sites, books or events in the content. They appear only in the hidden Sources lists.
3. Accuracy first. Where good players disagree, say so. No invented statistics.
4. Show the maths, and mark equity as approximate.
5. Describe opponents' ranges in words, not percentages.
6. Card claims must be exact: straights, flushes, outs and combinations.
7. Play chips only.
8. Plain English, second person, each term explained the first time.
9. Exactly 3 examples after every section.
10. Standard theory first, then adjustments for typical players.

## A11. Defaults behind the numbers

- Default game: cash, 6 players, blinds 1/2, 200 chips each (100 big blinds). A raise to 5 called by the big blind makes a pot of 5 + 5 + 1 = 11.
- Pot sizes in the default game are worked out from every bet in "Action so far".
- Prize values use the standard Independent Chip Model. Bubble factor = prize value lost ÷ prize value gained, and the equity needed at even odds = bubble factor ÷ (bubble factor + 1).
- If the app's own equity engine differs from the text by more than about 1.5 points, flag it. Don't change the text silently.
- The trainer's hands and the book's examples are separate on purpose. The book's examples were built to teach one idea each. Ignore `charlie-carrel-notes.md` and `hungry-horse-notes.md`: they belong to neither feature.

## A12. What changed from version 2 (the copy that may be in the app)

- **Structure:** examples moved from one block of 3 per chapter to **3 inside every section**. The old model (`examples` on the chapter) no longer fits.
- **Size:** 17 chapters became 56, 85 sections became 266, 51 examples became 798, 51 quiz questions became 168, and 108 glossary terms became 205.
- **New chapters before and after the flop:** calling raises; 3-betting and squeezing; facing 3-bets and 4-bet pots; the blinds; limped pots, straddles and antes; playing against a c-bet; 3-bet pots; the turn; the river; overbets; betting lines; common hand types; special boards.
- **New theory chapters:** balance and exploitation; blockers and the value of a bet; game theory and solvers.
- **New format and tournament chapters:** stack depths and table sizes; side pots and cash game extras; tournament stages; ICM and final tables; satellites and bounties; heads-up, deals and finishing.
- **New player chapters:** table rules and etiquette; tells; bankroll and mindset; studying and leaks.
- **Added in version 5:** quick maths at the table; blind against blind; raising after the flop; how new cards change the hand; when the betting stops; building a range across three streets; how typical players go wrong; playing very deep; tournament hands before the flop; poker myths; a section on mystery bounties; and the common mistakes lists.
- **New Part 10, "Putting it together":** tough spots, 5 full cash game hands and 5 tournament situations, decision by decision.
- **New features:** quick-reference charts, a stable chapter `id`, a `part`, a `level`, `minutes` and `related` chapters.
- **Quiz answers are now spread across the options.** Keep the order as given.
- **Renumbered:** if the app saved progress by chapter number, map old to new: 1→1, 2→2, 3→3, 4→4, 5→5, 6→13, 7→14, 8→15, 9→22, 10→23, 11→24, 12→27, 13→28, 14→29, 15→30, 16→38, 17→43.
- **Corrections** to older text, including seat names at a 9-player table, several miscounted combinations, hands wrongly described as missed draws, the definition of range advantage, and some tournament wording.
- Versions 3 and 4 also exist. If you were given one, replace it with this one. Chapter `id` values from versions 3 and 4 are unchanged, so progress saved by `id` still works. Chapter numbers have moved.

## A13. Done checklist

- [ ] `theory-content.json` is bundled and decodes without errors (`version` is 5).
- [ ] 56 chapters appear in order under 10 part titles. Chapters 1 and 2 are open, the rest locked for free users.
- [ ] Every chapter shows its 3 common mistakes.
- [ ] Every section shows its text and exactly 3 examples below it (798 in total).
- [ ] Answers stay hidden until revealed.
- [ ] The unusual `you` and `board` values from A7 display properly. Check Chapters 1, 2, 4, 5, 8, 13, 16, 23, 24, 25, 34, 35, 36, 38, 43, 46, 47, 48, 49, 50, 51, 52 and 53.
- [ ] Quizzes handle 2, 3 and 4 options, and scores are saved by chapter `id`.
- [ ] Old saved progress is mapped to the new chapters, or cleared on purpose.
- [ ] "Practise this" filters by topic and never opens an empty trainer.
- [ ] All 18 quick-reference charts open and are readable on the smallest supported phone.
- [ ] "Read next" links open the right chapters, and locked ones show the paywall.
- [ ] The glossary shows 205 searchable terms.
- [ ] Sources, status line and developer notes never appear in the app.
- [ ] No poker text was changed.
- [ ] Dark mode, Dynamic Type and VoiceOver work (read "K♥" as "king of hearts").

## A14. Decisions left to the product owner

- Glossary free (recommended) or Premium.
- A teaser on locked chapters, or straight to the paywall.
- One section per screen (recommended) or one long page.
- Tappable glossary terms inside the text.
- How hands get their topic tags, if they have none yet.

---

