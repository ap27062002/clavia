---
id: legal-review-chat.answer-from-the-table
kind: action
thing: legal-review-chat
verb: domain
title: Answer a question from the table's answers, citing cells
feature: feat.review-table-chat-answers.scope.answers-from-the-table
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-column, legal-review-row, legal-review-reading]
ours: no-code-yet
status: draft
old_ids: []
---

# Answer a question from the table's answers, citing cells

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-from-the-table.md](../../answers/legal-review-chat-answer-from-the-table.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks a question (row 12 of kind.review-table-message). Clavia answers from the table's
answers first, counted from the cells, each cited cell a chip; it says how many of the answers it cites are not
verified yet; a column still being read is read first, for those who may run a reading. A question no column answers
goes elsewhere: about one document to legal-review-chat.answer-one-document; across documents to the offer card
(legal-review-column.offer-from-a-question), which this page starts. "Which ones" and dates have their own pages
(legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order). The reply is part-1's message
(chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-from-the-table.r.the-tables-answers-first · A question is answered in a fixed order: the answers, one document, the offer card
**When** a question is sent beside a table, **the system shall** answer it in this order: from the table's answers when a column answers it; else, about one document (or family), from that document (legal-review-chat.answer-one-document); else, across documents, by offering a column (legal-review-column.offer-from-a-question) to those who may add one, or saying who can (legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column); nothing is answered from outside the table's documents unless a Repository search was asked for.

```rule
id: legal-review-chat.answer-from-the-table.r.the-tables-answers-first
ears: event
uses: [legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.which-renew-before-june, legal-review-chat.answer-from-the-table.x.no-column-for-insurance]
sources:
  - pm:request-2026-11-30-review-tables.md "- G3 Answers from the table's answers first, citing cells; one-document question with no column → answered from that document citing the clause, no column; cross-document with no column → offer card. Nothing outside the table's documents unless asked to search the Repository."
```

#### legal-review-chat.answer-from-the-table.r.the-table-already-answers-it · A column answers the question by its name or its prompt, whoever made it
**When** a column of the table answers the question by its name or its prompt (kind.review-column-topic), whoever made it, **the system shall** answer from that column's answers and offer no new column.

```rule
id: legal-review-chat.answer-from-the-table.r.the-table-already-answers-it
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.made-by]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "1. **The table already answers it** (its columns, by name or prompt, B3.3): answered from the answers (B7)."
```

#### legal-review-chat.answer-from-the-table.r.table-answers-first-counted-cells-never · Counts come from the cells, never from the question's words
**When** Clavia answers from the table, **the system shall** count from the cells, never from the words of the question, and show the Thoughts steps Read the table: <columns> for N documents · N rows and Answered from the answers already in the table. (kind.review-thoughts-step).

```rule
id: legal-review-chat.answer-from-the-table.r.table-answers-first-counted-cells-never
ears: event
uses: [legal-review-answer.f.value, chat-turn.f.steps]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- **The table's answers first**, counted from the cells, never from the words of the question. Thoughts: "
  - pm:request-2026-11-30-review-tables.md "Answered from the answers already in the table."
```

#### legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document · A cited cell is a chip; pressing it shows and selects the cell
**When** an answer cites a cell, **the system shall** show it as a chip <counterparty> · <value>, with the document type when the counterparty has several documents in the table; pressing the chip shows the table, clears that person's filters, shows the column if it is hidden, and selects the cell.

```rule
id: legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document
ears: event
uses: [legal-review-answer.f.value, legal-review-view.f.filters, legal-review-view.f.hidden-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.press-a-chip-under-a-filter]
sources:
  - pm:request-2026-11-30-review-tables.md "- Each cited cell is a **chip** "
  - pm:request-2026-11-30-review-tables.md " (with the document type when a counterparty has several); clicking one shows the table, clears that person's filters, shows the column if hidden, and selects the cell."
```

Pressing a chip clears the person's filters and shows the column; whether it has Undo the request does not say, and the
chip has no control id yet (notes, rt-screens-writer).

#### legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell · One document with a column: answered from the cell, with its review state
**When** a question is about one document and the table has a column for it ("What is the liability cap for Brightline?"), **the system shall** answer from that cell: its words, its clause and its review state (legal-review-chat.answer-from-the-table.t.cell-answer).

```rule
id: legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.citations, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.brightlines-cap]
sources:
  - pm:request-2026-11-30-review-tables.md " when the table has a Liability cap column: answered **from the cell** (its words, its review state): "
```

#### legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some · A column still being read is read first, or answered from what is read
**While** a reading of the column the question needs is still running for some rows (legal-review-reading.s.running), **the system shall**, for a person who may run a reading, say legal-review-chat.answer-from-the-table.t.reading-them-now, wait for those rows and then answer; for anyone else, say legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far and answer from the rows read.

```rule
id: legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some
ears: state
uses: [legal-review-table.c.may-change-columns]
cases: [who-may]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.asked-while-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "Reading them now, then answering."
  - pm:request-2026-11-30-review-tables.md "), for those who may run a reading; for others: "
  - pm:request-2026-11-30-review-tables.md " and the answer from those."
```

#### legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read · After a stopped reading, an answer says how much is read, with Read the other N
**While** the last reading of the column was stopped before every row was read (legal-review-reading.s.stopped), **the system shall** add legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far to the answer, and, for those who may run a reading, Read the other N (legal-review-reading.read-the-rest).

```rule
id: legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read
ears: state
uses: [legal-review-table.c.may-change-columns]
cases: [who-may]
states: [legal-review-reading.s.stopped]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.asked-after-a-stop]
sources:
  - pm:request-2026-11-30-review-tables.md "- When a reading was stopped, an answer adds "
  - pm:request-2026-11-30-review-tables.md " and **Read the other N** (for those who may run a reading)."
```

#### legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent · An answer that cites answers says how many are not verified yet
**When** an answer cites answers and some of them are not verified, **the system shall** add legal-review-chat.answer-from-the-table.t.not-verified-yet, N the cited answers not verified and M all the answers it cites.

```rule
id: legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent
ears: event
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- An answer that cites answers says how many of them **aren't verified yet**: "
  - pm:request-2026-11-30-review-tables.md "9 of these 14 aren’t verified yet."
```

#### legal-review-chat.answer-from-the-table.r.every-cited-answer-verified-no-note · When every cited answer is verified, no note
**While** every answer an answer cites is verified, **the system shall** add no not-verified note.

```rule
id: legal-review-chat.answer-from-the-table.r.every-cited-answer-verified-no-note
ears: state
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.all-verified]
sources:
  - pm:request-2026-11-30-review-tables.md "- When every cited answer is verified: no note."
```

#### legal-review-chat.answer-from-the-table.r.says-how-many-cited-answers-arent-verified · The not-verified count is of the answers cited, not of the table
**The system shall** count the not-verified note over the answers the reply cites only, never over the whole table or the column; a flagged answer cited is counted as not verified.

```rule
id: legal-review-chat.answer-from-the-table.r.says-how-many-cited-answers-arent-verified
ears: ubiquitous
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- G4 Says how many cited answers aren't verified yet; summary after reading says counts are Clavia's readings and ends with "
```

A flagged answer is not verified (one review state at a time, legal-review-answer.f.review-state), so it is counted.

#### legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows · A Review person's not-verified note counts only their rows
**While** the asker has Review on the table, **the system shall** count the not-verified note over the cited answers of the rows assigned to them only, the rows it cites (conv.review-table-chat.r.a-review-person-cites-only-their-rows); the answer's own count may cover the whole table (conv.review-table-chat.r.can-ask-whole-table-clavia-may).

```rule
id: legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows
ears: state
uses: [legal-review-row.c.is-assigned-to-them]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.lenas-unverified-note, legal-review-chat.answer-from-the-table.x.which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- A Review person's answers count only their rows (B5.4)."
  - pm:request-2026-11-30-review-tables.md "Clavia may use every answer to reply (counts, summaries), but **cites and quotes only their own rows**"
```

B7.4's line sits under the not-verified note, and B5.4 lets Clavia use every answer for a Review person's counts
and summaries, so this rule narrows only the note to their rows: 14 of the 59 renew before June is the whole table,
and the note counts the 3 of hers it cites.

#### legal-review-chat.answer-from-the-table.r.two-questions-in-one-are-answered-in-turn · Two questions in one are answered in turn, each needing a column with its own card
**When** a message holds two questions ("…and what are their liability caps?"), **the system shall** answer each part in turn, by the order of legal-review-chat.answer-from-the-table.r.the-tables-answers-first, and each part that needs a column gets its own offer card.

```rule
id: legal-review-chat.answer-from-the-table.r.two-questions-in-one-are-answered-in-turn
ears: event
uses: [legal-review-column.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-from-the-table.x.no-column-for-insurance]
sources:
  - pm:request-2026-11-30-review-tables.md "): each part is answered in turn; each part needing a column gets its own card."
```

## 3. Examples

```example
id: legal-review-chat.answer-from-the-table.x.which-renew-before-june
rules: [legal-review-chat.answer-from-the-table.r.the-tables-answers-first, legal-review-chat.answer-from-the-table.r.the-table-already-answers-it, legal-review-chat.answer-from-the-table.r.table-answers-first-counted-cells-never, legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent, legal-review-chat.answer-from-the-table.r.says-how-many-cited-answers-arent-verified, legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
given:
  - Supplier renewals has 59 rows and a column Grace renamed End of term, whose prompt asks when the agreement renews; 14 renew before June; 8 of those are not verified and 1 is flagged; 300 answers in the table are not verified
when: Matt Rivera (Edit) asks "which renew before June?"
then:
  - Thoughts says Read the table: End of term for 59 documents · 59 rows, then Answered from the answers already in the table.; no column is offered
  - the reply counts 14 from the cells and adds 9 of these 14 aren’t verified yet., counted over the 14 cited, not the 300
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.all-verified
rules: [legal-review-chat.answer-from-the-table.r.every-cited-answer-verified-no-note]
case: happy path
states: [legal-review-answer.s.verified]
given:
  - the 4 answers of Supplier renewals with a 30-day notice are all verified
when: Matt asks "which have 30 days' notice?"
then:
  - the reply lists the 4 as chips with no not-verified note
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.lenas-unverified-note
rules: [legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows]
case: who-may
states: []
given:
  - of the 59 agreements in the table, 14 renew before June; 3 of those are Lena Ortiz's rows, and 2 of her 3 are not verified
when: Lena (Review) asks "which renew before June?"
then:
  - the reply says 14 of the 59 renew before June; 3 of them are yours to review, with chips to her 3 rows only
  - her note says 2 of these 3 aren’t verified yet.
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.press-a-chip-under-a-filter
rules: [legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document]
case: happy path
states: []
given:
  - Matt's view of Supplier renewals is filtered to Either party and hides Liability cap; Brightline Hosting has a master agreement and a DPA in the table
when: Matt presses the chip Brightline Hosting – Master Agreement · Capped at the fees paid… in an answer
then:
  - his filters are cleared, Liability cap shows, and Brightline's Liability cap cell is selected
  - Grace's view of the table is not changed
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.brightlines-cap
rules: [legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline Hosting's Liability cap cell is not verified yet and cites clause 11.3
when: Matt asks "What is the liability cap for Brightline?"
then:
  - Clavia replies Brightline Hosting – Master Agreement, Liability cap: Capped at the fees paid in the 12 months before the claim…, Clause 11.3, not verified yet, in the shape of the cell answer row
  - the document is not read again
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.asked-while-reading
rules: [legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some]
case: in-progress
states: [legal-review-reading.s.running]
given:
  - Notice period is being read: 20 of 59 done
when: Matt (Edit), then Lena (Review), asks "what are the notice periods?"
then:
  - Matt gets Reading them now, then answering. and the answer once all 59 are read
  - Lena gets I’ve read 20 of 59 so far. and the answer from those 20 (her rows among them)
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.asked-after-a-stop
rules: [legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read]
case: part-done
states: [legal-review-reading.s.stopped]
given:
  - Grace stopped the reading of Governing law after 30 of 59
when: Matt asks "which are under English law?"
then:
  - the answer from the 30 read ends with I’ve read 30 of 59 so far. and Read the other 29
  - for Lena the same answer has no Read the other 29
proof: none
```

```example
id: legal-review-chat.answer-from-the-table.x.no-column-for-insurance
rules: [legal-review-chat.answer-from-the-table.r.the-tables-answers-first, legal-review-chat.answer-from-the-table.r.two-questions-in-one-are-answered-in-turn]
case: happy path
states: []
given:
  - Supplier renewals has Renewal date but no Insurance or Liability cap column; Matt has Edit
when: Matt asks "which renew in March, and what are their liability caps?"
then:
  - the March part is answered from Renewal date
  - the caps part gets its own offer card Add a Liability cap column? (legal-review-column.offer-from-a-question)
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5). A reading still running is
legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-from-the-table.k.same-time | same-time | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some |
| legal-review-chat.answer-from-the-table.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-from-the-table.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-from-the-table.k.who-may | who-may | legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows |
| legal-review-chat.answer-from-the-table.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.answer-from-the-table.k.time | time | n/a: dates and windows are legal-review-chat.answer-dates-and-order's |
| legal-review-chat.answer-from-the-table.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask); a question with no column is routed by legal-review-chat.answer-from-the-table.r.the-tables-answers-first |
| legal-review-chat.answer-from-the-table.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.answer-from-the-table.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.answer-from-the-table.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-from-the-table.k.read-cap | read-cap | n/a: it counts every cell of the columns it needs in the open table, at most 10,000 rows (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns); lists are capped by legal-review-chat.answer-which-ones |
| legal-review-chat.answer-from-the-table.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-from-the-table.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-from-the-table.t.not-verified-yet | screen.bot-turn | 9 of these 14 aren’t verified yet. | N the cited answers not verified (flagged ones too), M the answers cited; not shown when all are verified | legal-review-chat.answer-from-the-table.r.answer-cites-answers-says-many-arent | n/a: no code yet |
| legal-review-chat.answer-from-the-table.t.cell-answer | screen.bot-turn | Brightline Hosting – Master Agreement · Liability cap: Capped at the fees paid in the 12 months before the claim… · Clause 11.3 · not verified yet. | the cell's own words, its clause and its review state; the document is not read again | legal-review-chat.answer-from-the-table.r.one-document-with-a-column-answers-from-the-cell | n/a: no code yet |
| legal-review-chat.answer-from-the-table.t.reading-them-now | screen.bot-turn | Reading them now, then answering. | the reading already running finishes those rows, then the answer follows; said only to those who may run a reading | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | n/a: no code yet |
| legal-review-chat.answer-from-the-table.t.read-n-of-m-so-far | screen.bot-turn | I’ve read N of M so far. | the rows read by the running or stopped reading out of the table's; after a stop, those who may run a reading also get Read the other N (screen.review-chat-reading-row.read-the-rest) | legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read | n/a: no code yet |

## 8. Open questions
None: the request settles each case; a chip's control id is asked of the screens writer in the notes.
