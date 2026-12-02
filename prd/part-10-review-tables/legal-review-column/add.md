---
id: legal-review-column.add
kind: action
thing: legal-review-column
verb: create
title: Add one column with + Add column, and read every document for it
feature: feat.review-table-columns.scope.add-column
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.add]
started_by: []
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-column.add.r.pick-list-options-start-yes-and-no -> legal-review-column.add.r.a-new-select-starts-with-no-options]
---

# Add one column with + Add column, and read every document for it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add.md](../../answers/legal-review-column-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin presses **+ Add column** after the last column. The column
card opens at the right of the table, titled "Add column", with a name, an answer type (Free text, Single select,
Multi-select, Yes / No, Date, Number or Currency), the options of a Single select or Multi-select, and a prompt. **Add** puts the column at the end of the table and starts a reading of every
document for it (legal-review-reading.start); when the reading ends the message says the column is
filled in. The card's other button, **Preview**, is legal-review-column.preview; × closes the card and
adds nothing. Edit question opens the same card (legal-review-column.edit). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.add.r.owner-edit-legal-admin-add-column · Who may add a column from the card
**The system shall** show **+ Add column** after the last column only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), open the column card at the right of the table without covering the last column, and refuse on the server an add sent by anyone else.

```rule
id: legal-review-column.add.r.owner-edit-legal-admin-add-column
ears: ubiquitous
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.is-read-only, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check, locked]
states: [legal-review-table.s.active, legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.lena-has-no-add-column, legal-review-column.add.x.matt-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit and Legal Admin. **+ Add column** after the last column opens the column card at the right of the table, without covering the last column."
  - pm:request-2026-11-30-review-tables.md "After the last column: **+ Add column** (owner, Edit, Legal Admin), which opens the single-column card (15.3)."
```

#### legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document · Add puts the column at the end and reads every document
**When** a person presses **Add** in the column card, **the system shall** save the column after the table's last column, as made by a person and on every document, start a reading of that column for every row of the table, and when the reading ends show legal-review-column.add.t.filled-in.

```rule
id: legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document
ears: event
uses: [legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.made-by, legal-review-column.f.table, legal-review-reading.start, legal-review-column.add.t.filled-in]
cases: [lands-where]
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.matt-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "**Add** adds the column at the end and reads every document. When done: "
  - pm:request-2026-11-30-review-tables.md "is filled in for every document."
```

The reading shows its progress in the column's header ("12 of 54") and in the chat with Stop
(legal-review-reading.start.r.a-filling-column-shows-its-progress); it waits while another reading of
the table runs (legal-review-reading.start.r.one-reading-at-a-time-per-table).

#### legal-review-column.add.r.the-prompt-is-required · The prompt is required
**If** the prompt is empty, **then the system shall** keep **Add** and **Preview** off, so no column is added without a prompt; the prompt box shows the hint "e.g. What is the liability cap, and what does it not cover?" and Clavia's quill, whose hover says Clavia asks this of every document.

```rule
id: legal-review-column.add.r.the-prompt-is-required
ears: unwanted
uses: [legal-review-column.f.prompt]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.no-prompt-no-add, legal-review-column.add.x.matt-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Required. Typing **@** lists the table's columns (15.7)."
  - pm:request-2026-11-30-review-tables.md "and **Add**, both off until there is a prompt."
  - pm:request-2026-11-30-review-tables.md "with Clavia's quill in its corner (hover: "
```

The button check runs in the card only; the server refuses an add with an empty prompt as well
(legal-review-table.r.the-server-checks-every-action), since a call can come without the card.

#### legal-review-column.add.r.a-blank-name-is-made-from-the-prompt · A blank name is made from the prompt
**When** a column is added with its name left blank, **the system shall** name it from the prompt, in up to three words with the question words left out, or "Untitled column" when no such words are left.

```rule
id: legal-review-column.add.r.a-blank-name-is-made-from-the-prompt
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.prompt]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.a-name-from-the-prompt]
sources:
  - pm:request-2026-11-30-review-tables.md "Optional: left blank, a short name is made from the prompt (up to three words, question words left out), or "
```

A name made from the prompt is checked like a typed one
(legal-review-column.add.r.a-name-already-in-the-table-is-refused).

#### legal-review-column.add.r.a-name-already-in-the-table-is-refused · A name the table already has is refused
**If** the name, typed or made from the prompt, is already a column's name in the table (names compare without capitals, without spaces at either end and with doubled spaces inside taken as one), **then the system shall** add no column, keep the card open with what was typed, and show legal-review-column.add.t.name-taken.

```rule
id: legal-review-column.add.r.a-name-already-in-the-table-is-refused
ears: unwanted
uses: [legal-review-column.f.name, legal-review-column.add.t.name-taken]
cases: [bad-input, same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.governing-law-twice, legal-review-column.add.x.matt-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "A column with the same name already in the table: "
  - pm:request-2026-11-30-review-tables.md "is already a column in this table. Give this one another name."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

"governing law", "Governing  Law" and "Governing law" count as one name: the PM's answer to
q.legal-review-column-how-names-are-compared (group 4).

#### legal-review-column.add.r.at-100-columns-it-is-refused · A 101st column is refused
**If** Add or Preview is pressed in the column card of a table that is full (legal-review-table.r.at-most-100-columns), columns still in preview counted with the rest, **then the system shall** keep the card open with what was typed and show legal-review-column.add.t.column-limit.

```rule
id: legal-review-column.add.r.at-100-columns-it-is-refused
ears: unwanted
uses: [legal-review-table.r.at-most-100-columns, legal-review-column.add.t.column-limit, legal-review-column.remove]
cases: [numeric-range, same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.the-101st-column, legal-review-column.add.x.matt-adds-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "At 100 columns: "
  - pm:request-2026-11-30-review-tables.md "A table can have up to 100 columns. Remove one first."
  - pm:request-2026-11-30-review-tables.md "Yes, they count (Rec.)"
```

The message's way out is the column menu's Delete column (legal-review-column.remove). Columns still in preview count
toward the 100: a preview column is a column of the table until it is discarded (the PM's answer to
q.legal-review-column-do-preview-columns-count).

#### legal-review-column.add.r.a-new-select-starts-with-no-options · A new Single select or Multi-select starts with no options
**When** the answer type in the card is set to Single select or Multi-select, **the system shall** start it with no options (a yes-or-no question uses the Yes / No type), add an option typed and ended with Enter, take one off with its ×, and ignore an option typed a second time.

```rule
id: legal-review-column.add.r.a-new-select-starts-with-no-options
ears: event
uses: [legal-review-column.f.answer-type, legal-review-column.f.options]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.an-auto-renews-pick-list]
sources:
  - pm:request-2026-11-30-review-tables.md "adds one; × removes one; a repeat is ignored."
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
  - pm:request-2026-12-02-review-tables-new-design.md "a new Single select or Multi-select starts with no options."
```

A Single select or Multi-select with every option taken off is refused as Edit question refuses it
(legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list).

#### legal-review-column.add.r.each-option-has-a-colour · Each option takes the next of 12 colours, and Change colour picks another
**The system shall** give each new option of a Single select or Multi-select the next of the 12 colours of kind.legal-review-option-colour, in order (grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate), starting the order again at grey with the 13th, show a square beside each option (Change colour) that opens the 12 to pick another, and show the column's answers as chips in their option's colour.

```rule
id: legal-review-column.add.r.each-option-has-a-colour
ears: ubiquitous
uses: [legal-review-column.f.options]
cases: []
states: []
status: decided
decision: dec.2026-12-02.twelve-option-colours
questions: []
examples: [legal-review-column.add.x.an-auto-renews-pick-list]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate."
  - pm:request-2026-12-02-review-tables-new-design.md "A square beside each option (Change colour) opens the 12 colours to pick from."
  - pm:request-2026-12-02-review-tables-new-design.md "The answer shows as a chip in its colour."
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-option-colour-after-the-twelfth: the order starts again."
```

So Yes, the first option, takes grey and No takes blue; the parked question of the turn is answered
(q.legal-review-option-colour-the-turn). A 13th option starts the order again at grey.

#### legal-review-column.add.r.a-mention-loop-is-refused · A prompt that mentions its own column is refused
**If** the prompt mentions a column the new column may not mention (legal-review-column.c.may-mention), **then the system shall** add no column and show legal-review-column.add.t.mention-loop.

```rule
id: legal-review-column.add.r.a-mention-loop-is-refused
ears: unwanted
uses: [legal-review-column.c.may-mention, legal-review-column.f.mentions, legal-review-column.r.column-read-after-columns-mentions-column, legal-review-column.add.t.mention-loop]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add.x.a-new-column-cannot-loop]
sources:
  - pm:request-2026-11-30-review-tables.md "A column can’t use itself, or a column that uses it."
```

A new column has no column that mentions it yet, so on Add the test catches only a mention of itself
by its own name; the loop through other columns is caught when an existing column is edited
(legal-review-column.edit.r.a-mention-loop-is-refused-on-save).

## 3. Examples

```example
id: legal-review-column.add.x.matt-adds-governing-law
rules: [legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document, legal-review-column.add.r.owner-edit-legal-admin-add-column, legal-review-column.add.r.the-prompt-is-required, legal-review-column.add.r.a-name-already-in-the-table-is-refused, legal-review-column.add.r.at-100-columns-it-is-refused]
case: happy path
states: [legal-review-table.s.active, legal-review-column.s.on-every-document]
given:
  - Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit
when: Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add
then:
  - Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop
  - when the last row is read the message reads "Governing law is filled in for every document."
  - read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified
proof: none
```

```example
id: legal-review-column.add.x.lena-has-no-add-column
rules: [legal-review-column.add.r.owner-edit-legal-admin-add-column]
case: who-may
states: [legal-review-table.s.active]
given:
  - Lena has Review on Supplier renewals; Grace owns it and archives a second table, Old NDAs
when: Lena looks after the last column, and sends an add straight to the server; Grace opens Old NDAs
then:
  - Lena sees no + Add column, and her add is refused
  - Old NDAs shows no + Add column to Grace either, since it is read only
proof: none
```

```example
id: legal-review-column.add.x.no-prompt-no-add
rules: [legal-review-column.add.r.the-prompt-is-required]
case: empty-input
states: []
given:
  - Matt opens the column card and types only the name Audit rights
when: he looks at the footer
then:
  - Add and Preview are off
  - no column is added
proof: none
```

```example
id: legal-review-column.add.x.a-name-from-the-prompt
rules: [legal-review-column.add.r.a-blank-name-is-made-from-the-prompt]
case: empty-input
states: []
given:
  - Matt leaves the name blank
when: he adds a column with the prompt "What is the liability cap?", and later one with the prompt "What is it?"
then:
  - the first column is named Liability cap
  - the second is named Untitled column
  - read back: Matt reloads the table; both headers read as named
proof: none
```

```example
id: legal-review-column.add.x.governing-law-twice
rules: [legal-review-column.add.r.a-name-already-in-the-table-is-refused]
case: bad-input
states: []
given:
  - Supplier renewals has a Governing law column; Grace and Matt each have the card open with the name Governing law
when: Matt presses Add, and a moment later Grace presses Add
then:
  - Matt's column is added
  - Grace's card stays open with her prompt, and the message reads "Governing law is already a column in this table. Give this one another name."
proof: none
```

```example
id: legal-review-column.add.x.the-101st-column
rules: [legal-review-column.add.r.at-100-columns-it-is-refused]
case: numeric-range
states: []
given:
  - Supplier renewals has 100 columns
when: Grace presses Add in the column card
then:
  - no column is added
  - the message reads "A table can have up to 100 columns. Remove one first."
proof: none
```

```example
id: legal-review-column.add.x.an-auto-renews-pick-list
rules: [legal-review-column.add.r.a-new-select-starts-with-no-options, legal-review-column.add.r.each-option-has-a-colour]
case: happy path
states: []
given:
  - Matt opens the column card for a column Auto-renews
when: he picks Single select, which starts with no options, types Yes, No and Unclear, each ended with Enter, types Yes again and presses Enter, then presses the square beside Unclear (Change colour) and picks Purple
then:
  - the options read Yes, No, Unclear; the second Yes was ignored
  - Yes is Grey and No is Blue; Unclear took Green, the third colour, and is now Purple
  - read back: after Add, Matt reopens Edit question; the options and colours are as he left them, and the cells show Yes, No or Unclear as chips in those colours
proof: none
```

```example
id: legal-review-column.add.x.a-new-column-cannot-loop
rules: [legal-review-column.add.r.a-mention-loop-is-refused]
case: bad-input
states: []
given:
  - Matt names a new column Notice deadline
when: he picks @Notice deadline from the @ list in its own prompt and presses Add
then:
  - no column is added, and the message reads "A column can’t use itself, or a column that uses it."
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns the new prompt mentions are not changed; the new column holds their ids and is read after them | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no person's sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no person's filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add.k.same-time | same-time | legal-review-column.add.x.governing-law-twice |
| legal-review-column.add.k.copy | copy | n/a: a column is copied only with its table (legal-review-table.duplicate) or kept in a template (legal-review-template.create); Add copies nothing |
| legal-review-column.add.k.outside | outside | n/a: Add saves inside the app and sends nothing to anyone; the reading it starts asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add.k.who-may | who-may | legal-review-column.add.r.owner-edit-legal-admin-add-column |
| legal-review-column.add.k.server-check | server-check | legal-review-column.add.r.owner-edit-legal-admin-add-column |
| legal-review-column.add.k.locked | locked | legal-review-column.add.r.owner-edit-legal-admin-add-column |
| legal-review-column.add.k.time | time | n/a: the column is added on Add; nothing waits on a clock, and the message with no Undo stays as every message does (legal-review-table.r.messages-appear-as-in-intake) |
| legal-review-column.add.k.empty-input | empty-input | legal-review-column.add.r.the-prompt-is-required |
| legal-review-column.add.k.bad-input | bad-input | legal-review-column.add.r.a-name-already-in-the-table-is-refused |
| legal-review-column.add.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.add.k.read-cap | read-cap | n/a: Add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns), never a list that pages |
| legal-review-column.add.k.numeric-range | numeric-range | legal-review-column.add.r.at-100-columns-it-is-refused |
| legal-review-column.add.k.lands-where | lands-where | legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document |
| legal-review-column.add.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add.t.filled-in | screen.review-column-card.add | <name> is filled in for every document. | shown when the column's reading has read every row, not when Add is pressed; a reading that is stopped says so instead (legal-review-reading.stop) | legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document | yes |
| legal-review-column.add.t.name-taken | screen.review-column-card.add | <name> is already a column in this table. Give this one another name. | no column is added and the card stays open with what was typed, so the person can type another name there | legal-review-column.add.r.a-name-already-in-the-table-is-refused | yes |
| legal-review-column.add.t.column-limit | screen.review-column-card.add | A table can have up to 100 columns. Remove one first. | no column is added; the way out is Delete column on a column's menu (screen.review-column-menu.remove) | legal-review-column.add.r.at-100-columns-it-is-refused | yes |
| legal-review-column.add.t.mention-loop | screen.review-column-card.add | A column can’t use itself, or a column that uses it. | the column is not added or saved, and the prompt stays as typed for the person to change | legal-review-column.add.r.a-mention-loop-is-refused | yes |

## 8. Open questions

```question
id: q.legal-review-column-a-lost-or-half-saved-change
blocks: [legal-review-column.add.k.part-done, legal-review-column.add.k.call-fails, legal-review-column.add.k.lost-answer]
ask: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
options: [the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing (recommended) | the screen says it failed at once and the person tries again]
recommended: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing
default_if_no_answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-review-column-how-names-are-compared
blocks: [legal-review-column.add.r.a-name-already-in-the-table-is-refused]
ask: Two column names that differ only in capitals or spaces (Governing law, governing  Law): one name or two?
options: [one name: capitals and spaces at the ends and doubled inside are ignored when names are compared (recommended) | two names: only the exact same text is taken]
recommended: one name: capitals and spaces at the ends and doubled inside are ignored when names are compared
default_if_no_answer: one name: capitals and spaces at the ends and doubled inside are ignored when names are compared
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: one name: capitals and spaces at the ends and doubled inside are ignored when names are compared, carried into legal-review-column.add.r.a-name-already-in-the-table-is-refused
```

```question
id: q.legal-review-column-do-preview-columns-count
blocks: [legal-review-column.add.r.at-100-columns-it-is-refused]
ask: Do columns still in preview count toward a table's 100 columns?
options: [yes: a preview column is a column of the table until it is discarded (recommended) | no: only columns run on every document count]
recommended: yes: a preview column is a column of the table until it is discarded
default_if_no_answer: yes: a preview column is a column of the table until it is discarded
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, they count (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: a preview column is a column of the table until it is discarded, carried into legal-review-column.add.r.at-100-columns-it-is-refused, legal-review-table.r.at-most-100-columns, legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added
```

```question
id: q.legal-review-column-select-options-start-with-yes-and-no
blocks: [legal-review-column.add.r.a-new-select-starts-with-no-options]
ask: The 30 Nov request started a Pick list's options with Yes and No, because there was no Yes/No type. The 2 Dec request adds Yes / No as its own type. Does a new Single select or Multi-select still start with the options Yes and No?
options: [no: it starts with no options, and a yes-or-no question uses the Yes / No type | yes: it still starts with Yes and No, which the person can take off]
recommended: no: it starts with no options, and a yes-or-no question uses the Yes / No type
default_if_no_answer: no: it starts with no options, and a yes-or-no question uses the Yes / No type
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "a new Single select or Multi-select starts with no options.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-column.add.r.a-new-select-starts-with-no-options
```
