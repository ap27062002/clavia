---
id: legal-review-reading.rerun-after-an-instruction
kind: action
thing: legal-review-reading
verb: create
title: Re-run the columns a new or changed instruction affects
feature: feat.review-table-chat-changes.scope.instructions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.question-card.option]
started_by: [legal-review-instruction.save, legal-review-instruction.change]
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-instruction, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Re-run the columns a new or changed instruction affects

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-rerun-after-an-instruction.md](../../answers/legal-review-reading-rerun-after-an-instruction.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An instruction is a standing rule for a table, saved or changed only in its chat ("from now on, treat a
12-month cap as standard"; legal-review-instruction.save, legal-review-instruction.change). Only readings that
start after it follow it (legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards). So right after a save or a change,
Clavia asks on part-1's question card whether to re-run the columns the rule affects, naming them. Re-run N
columns starts one re-run reading of those columns (legal-review-reading.start, kind rerun-after-an-instruction);
Not now reads nothing. Each answer's outcome is legal-review-answer.reread's. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.rerun-after-an-instruction.r.the-card-names-the-columns-the-rule-affects · The card asks to re-run the affected columns, naming them
**When** an instruction is saved or changed, **the system shall** have Clavia ask on the card Re-run the columns this affects?, naming the columns that would be read again and saying that changed verified or edited answers will wait for the person, with Re-run N columns, Recommended, and Not now.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.the-card-names-the-columns-the-rule-affects
ears: event
uses: [legal-review-instruction.f.rule, legal-review-column.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.a-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Renewal date and Notice deadline would be read again. Verified and edited answers that read differently will wait for you to accept or reject."
  - pm:request-2026-11-30-review-tables.md "Re-run N columns (Recommended) · Not now"
```

The card is part-1's question card (kind.review-table-card.rerun-the-columns-this-affects). It is a fixed choice
with no Something else (conv.review-table-chat.r.every-choice-uses-the-existing-question-card).

#### legal-review-reading.rerun-after-an-instruction.r.clavia-picks-only-the-affected-columns · Clavia names only the columns the rule affects
**When** Clavia names the columns to re-run, **the system shall** pick only those the instruction affects: for a date rule the Date columns, for a currency rule the Currency columns, and for a rule about our side every column.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.clavia-picks-only-the-affected-columns
ears: event
uses: [legal-review-instruction.f.rule, legal-review-column.f.answer-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.a-date-rule, legal-review-reading.rerun-after-an-instruction.x.our-side-is-the-customer]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia picks only the columns the rule affects (a date rule: Date columns; a currency rule: Currency columns; a rule about our side: every column)."
```

For a rule of another kind (a length, a unit, what to treat as standard, what to look in first) Clavia picks
the columns whose prompt or type the rule is about, by the same test.

#### legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again · Re-run N columns reads those columns again, following the instruction
**When** a person who may change columns picks Re-run N columns, **the system shall** start one re-run reading of the named columns for every row of the table, following the table's instructions, with each answer's outcome and one box in the toolbar.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again
ears: event
uses: [legal-review-table.c.may-change-columns, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-table.f.instructions, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running, legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.a-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "A new reading only ever comes from a re-run: a changed prompt, type or options, **Re-run column**, **Re-run row** (16.2), **Re-run** on the selection bar, **Re-run** on one answer (18.1), **Update** on changed files (13.5), or a re-run accepted after an instruction changes (B9.2)."
```

The reading's Thoughts end with Following N table instructions.
(conv.review-reading.r.every-reading-follows-the-tables-instructions). The box's words for several columns are
legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns.

#### legal-review-reading.rerun-after-an-instruction.r.not-now-reads-nothing · Not now reads nothing
**When** the person picks Not now, **the system shall** read nothing again and leave every answer already in the table as it is; the instruction then applies to each column the next time it is added or re-run.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.not-now-reads-nothing
ears: event
uses: [legal-review-instruction.f.rule, legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.our-side-is-the-customer]
sources:
  - pm:request-2026-11-30-review-tables.md "They apply to columns added or re-run afterwards. Clavia offers to re-run the columns they affect."
```

#### legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns · The box after the re-run names the columns
**When** a re-run after an instruction is Done, **the system shall** show the re-run box naming the columns read, Re-ran <columns> · N changed · N to choose, with Show changed and Dismiss.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns
ears: event
uses: [legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.columns]
cases: []
states: [legal-review-reading.s.done]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.a-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "**Column, row or rows:** read in the background, then one box in the toolbar: "
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

The request gives the box for a column, a document or N rows, not for several columns.

#### legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected · No card when the rule affects no column
**If** the instruction affects no column of the table, as a date rule on a table with no Date column, **then the system shall** show no re-run card, and Clavia's reply only says the instruction is saved.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected
ears: unwanted
uses: [legal-review-instruction.f.rule, legal-review-column.f.answer-type]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.no-date-column]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia picks only the columns the rule affects (a date rule: Date columns; a currency rule: Currency columns; a rule about our side: every column)."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

#### legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns · Only the owner, Edit people and Legal Admins re-run after an instruction
**If** a person who may not change columns answers the re-run card, or the table is archived by then, **then the system shall** read nothing and refuse the call on the server, and Clavia says who can, in the words of conv.review-table-chat.x.not-allowed-by-role.

```rule
id: legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.is-read-only, legal-review-reading.f.started-by]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun-after-an-instruction.x.lena-answers-the-card, legal-review-reading.rerun-after-an-instruction.x.a-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can change its instructions."
```

Only those people can save or change an instruction (legal-review-instruction.save.r.owner-edit-and-legal-admin-only),
so the card is theirs; in the shared chat another person may still see it.

## 3. Examples

```example
id: legal-review-reading.rerun-after-an-instruction.x.a-date-rule
rules: [legal-review-reading.rerun-after-an-instruction.r.the-card-names-the-columns-the-rule-affects, legal-review-reading.rerun-after-an-instruction.r.clavia-picks-only-the-affected-columns, legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again, legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns, legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns]
case: happy path
states: [legal-review-reading.s.running, legal-review-reading.s.done]
given:
  - Supplier renewals has 54 agreements and the columns Renewal date and Notice deadline (Date), Liability cap (Free text) and Cap amount (Currency)
when: Matt, who has Edit, writes from now on, count notice from the day it is received, and picks Re-run 2 columns on the card
then:
  - the card reads Re-run the columns this affects? with Renewal date and Notice deadline would be read again. Verified and edited answers that read differently will wait for you to accept or reject.; Liability cap and Cap amount are not named
  - one reading of kind rerun-after-an-instruction reads the two Date columns for all 54, its Thoughts ending with Following 1 table instructions.
  - the toolbar box reads Re-ran Renewal date and Notice deadline · 5 changed · 2 to choose
  - read back: Grace opens a changed Notice deadline card; its History ends with re-ran it: now reads the new date
proof: none
```

```example
id: legal-review-reading.rerun-after-an-instruction.x.our-side-is-the-customer
rules: [legal-review-reading.rerun-after-an-instruction.r.clavia-picks-only-the-affected-columns, legal-review-reading.rerun-after-an-instruction.r.not-now-reads-nothing]
case: happy path
states: []
given:
  - Supplier renewals has 7 columns
when: Grace writes for this table, we are the customer, and picks Not now on the card, which names all 7 columns
then:
  - nothing is read; every answer stays as it was
  - read back: Grace adds an Audit rights column next day; its reading follows the instruction, and the 7 columns' answers are unchanged
proof: none
```

```example
id: legal-review-reading.rerun-after-an-instruction.x.no-date-column
rules: [legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected]
case: empty-input
states: []
given:
  - Customer DPAs has only Free text and Single select columns
when: Matt writes from now on, write dates as 30 Jun 2027
then:
  - Clavia says the instruction is saved and shows no re-run card; nothing is read
  - read back: Matt asks what instructions does this table have? and the date rule is listed
proof: none
```

```example
id: legal-review-reading.rerun-after-an-instruction.x.lena-answers-the-card
rules: [legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns]
case: who-may
states: []
given:
  - in the shared chat of Supplier renewals, Matt saved an instruction and the re-run card is up; Lena has Review
when: Lena picks Re-run 2 columns, and the call reaches the server in her name
then:
  - nothing is read and the call is refused; Clavia says Only people who can edit this table can change its instructions. Grace Lee or someone with Edit can.
  - read back: Matt opens the table; no re-run box shows and the two columns' answers are unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.rerun-after-an-instruction~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table and its instructions are not changed by the re-run; only the answers of the named columns change, each by its outcome | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | decided | see legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | the columns' name, prompt, type and options stay as they are | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | decided | see legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | decided | see legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the reading keeps their id | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | decided | see legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.rerun-after-an-instruction.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.rerun-after-an-instruction.k.copy | copy | n/a: a re-run reading is never copied; a template keeps the instructions, not the readings (legal-review-template.r.what-a-template-keeps) |
| legal-review-reading.rerun-after-an-instruction.k.outside | outside | legal-review-reading.start.r.each-cell-is-read-by-the-model |
| legal-review-reading.rerun-after-an-instruction.k.who-may | who-may | legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns |
| legal-review-reading.rerun-after-an-instruction.k.server-check | server-check | legal-review-reading.rerun-after-an-instruction.r.only-who-may-change-columns |
| legal-review-reading.rerun-after-an-instruction.k.time | time | n/a: the reading starts when the card is answered, or waits behind a running reading; the instruction itself has no date |
| legal-review-reading.rerun-after-an-instruction.k.part-done | part-done | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun-after-an-instruction.k.call-fails | call-fails | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun-after-an-instruction.k.empty-input | empty-input | legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected |
| legal-review-reading.rerun-after-an-instruction.k.deleted-link | deleted-link | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-reading.rerun-after-an-instruction.k.read-cap | read-cap | n/a: it reads every row of the named columns, up to a table's 10,000 documents (feat.review-table-documents.scope.limits); no page size stops it short |
| legal-review-reading.rerun-after-an-instruction.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-reading.rerun-after-an-instruction.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.rerun-after-an-instruction.k.numeric-range | numeric-range | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.rerun-after-an-instruction.k.lands-where | lands-where | n/a: the reading is filed on the table whose instruction was saved; nobody picks another |
| legal-review-reading.rerun-after-an-instruction.k.lost-answer | lost-answer | n/a: the card's answer posts as a chat message, whose lost answer is chat-thread.ask's; the reading row then shows live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading) |
| legal-review-reading.rerun-after-an-instruction.k.input-while-busy | input-while-busy | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.rerun-after-an-instruction.k.confirm-first | confirm-first | legal-review-reading.rerun-after-an-instruction.r.the-card-names-the-columns-the-rule-affects |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.rerun-after-an-instruction.t.rerun-the-columns | screen.question-card.option | Re-run the columns this affects? — <columns> would be read again. Verified and edited answers that read differently will wait for you to accept or reject. | nothing is read until Re-run N columns is picked; then only the named columns are read again for every document | legal-review-reading.rerun-after-an-instruction.r.the-card-names-the-columns-the-rule-affects | n/a: no code yet |
| legal-review-reading.rerun-after-an-instruction.t.rerun-n-columns | screen.question-card.option | Re-run N columns | starts one re-run reading of the N named columns, following the table's instructions | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | n/a: no code yet |
| legal-review-reading.rerun-after-an-instruction.t.not-now | screen.question-card.option | Not now | reads nothing; the instruction applies to each column the next time it is added or re-run | legal-review-reading.rerun-after-an-instruction.r.not-now-reads-nothing | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-box-after-an-instruction
blocks: [legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns]
ask: A re-run after an instruction reads several columns. What does its toolbar box say?
options: [it names the columns, Re-ran Renewal date and Notice deadline · N changed · N to choose (recommended) | it counts them, Re-ran 2 columns · N changed · N to choose]
recommended: it names the columns, Re-ran Renewal date and Notice deadline · N changed · N to choose
default_if_no_answer: it names the columns, Re-ran Renewal date and Notice deadline · N changed · N to choose
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: it names the columns, Re-ran Renewal date and Notice deadline · N changed · N to choose, carried into legal-review-reading.rerun-after-an-instruction.r.the-box-names-the-columns
```
```question
id: q.legal-review-reading-no-column-is-affected
blocks: [legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected]
ask: A saved or changed instruction affects no column of the table yet. Is the re-run card shown?
options: [no card; Clavia only says the instruction is saved (recommended) | the card shows with Re-run 0 columns off]
recommended: no card; Clavia only says the instruction is saved
default_if_no_answer: no card; Clavia only says the instruction is saved
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no card; Clavia only says the instruction is saved, carried into legal-review-reading.rerun-after-an-instruction.r.no-column-is-affected
```
