---
id: legal-review-reading.rerun
kind: action
thing: legal-review-reading
verb: create
title: Re-run a column, a row or the ticked rows of a review table
feature: feat.review-table-reading.scope.rerun
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-column-menu.rerun-column, screen.review-table.row-rerun, screen.review-selection-bar.rerun]
started_by: []
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-row, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Re-run a column, a row or the ticked rows of a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-rerun.md](../../answers/legal-review-reading-rerun.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, Edit people and Legal Admins have Clavia read part of a table again from the table itself: Re-run
column in a column's menu reads that column for every document, Re-run row in a row's ⋯ reads every column of
that document, and Re-run on the selection bar reads every column of the ticked rows. Each starts a re-run
reading (legal-review-reading.start, kind rerun-column, rerun-row or rerun-rows) that reads in the background and
ends with one box in the toolbar. Each answer's outcome (the same, updated, or a different reading that waits
for Accept or Reject) is legal-review-answer.reread's. Re-running one answer from its card is
legal-review-answer.rerun-one, and a re-run asked in the chat is legal-review-reading.rerun-from-chat. Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column · Run again reads the column again for every document
**When** a person who may change columns presses Run again in a column's menu, **the system shall** start a re-run reading of that column for every row of the table, verified and hand-edited answers included, each answer ending with its outcome.

```rule
id: legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column
ears: event
uses: [legal-review-table.c.may-change-columns, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-reading.rerun.x.grace-reruns-liability-cap]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Column menu: Edit question, Run again, Verify all in this column"
  - pm:request-2026-11-30-review-tables.md "A new reading only ever comes from a re-run: a changed prompt, type or options, **Re-run column**, **Re-run row** (16.2), **Re-run** on the selection bar, **Re-run** on one answer (18.1), **Update** on changed files (13.5), or a re-run accepted after an instruction changes (B9.2)."
  - pm:request-2026-11-30-review-tables.md "S7 Re-runs follow the design: verified and hand-edited answers are read too"
```

A verified answer whose new reading differs is kept until someone picks one of the two
(legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits); the decisions log's older D4, which
skipped verified answers, is replaced by round 7's S7. Replacing them outright is only from Edit question's tick
or the chat (legal-review-column.edit.r.reread-the-verified-answers-too,
legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said).

#### legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row · Re-run row reads every column of one document again
**When** a person who may change documents presses Re-run row in a row's ⋯, **the system shall** start a re-run reading of every column of the table for that row, with each answer's outcome and the toolbar box.

```rule
id: legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.matt-reruns-the-brightline-row]
sources:
  - pm:request-2026-11-30-review-tables.md "**Re-run row** — owner, Edit, Legal Admin: every column read again for this row, with the outcomes and the toolbar box of 15.6."
```

#### legal-review-reading.rerun.r.rerun-reads-the-ticked-rows · Re-run on the selection bar reads the ticked rows again
**When** a person who may change documents ticks rows and presses Re-run on the selection bar, **the system shall** start a re-run reading of every column for the ticked rows, and only those, with each answer's outcome and the toolbar box.

```rule
id: legal-review-reading.rerun.r.rerun-reads-the-ticked-rows
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-reading.f.kind, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.matt-reruns-four-ticked-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "**Re-run** (owner, Edit, Legal Admin): the ticked rows read again, with the outcomes and the toolbar box of 15.6."
```

Which rows a tick takes is the row's rule (legal-review-row.r.header-tick-box-select-all-rows): rows hidden by a
filter are unticked, so they are not read.

#### legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box · A column, row or rows re-run ends with one box in the toolbar
**When** a re-run of a column, a row or rows is Done, **the system shall** show one box in the toolbar, Re-ran <column, document or N rows> · N changed · N to choose, or Re-ran <column, document or N rows> · no changes, with Show changed and Dismiss, and no message of its own for each answer.

```rule
id: legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box
ears: event
uses: [legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.kind]
cases: []
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.grace-reruns-liability-cap, legal-review-reading.rerun.x.matt-reruns-the-brightline-row]
sources:
  - pm:request-2026-11-30-review-tables.md "**Column, row or rows:** read in the background, then one box in the toolbar: "
  - pm:request-2026-11-30-review-tables.md "Column/row re-runs end with "
```

N changed counts every answer that read differently, and N to choose those of them that wait for Accept or
Reject (legal-review-reading.f.changed, legal-review-reading.f.to-choose). The box is for everyone who has the
table open, as the reading is (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading).

#### legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows · Show changed and Dismiss
**When** a person presses Show changed in the re-run box, **the system shall** show only the rows with an answer that read differently, Showing N re-run rows with Show all; and on Dismiss, close the box; neither changes an answer.

```rule
id: legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows
ears: event
uses: [legal-review-reading.f.changed, legal-review-reading.f.rows]
cases: []
states: [legal-review-reading.s.done]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.grace-reruns-liability-cap]
sources:
  - pm:request-2026-11-30-review-tables.md " with **Show changed** (the table shows only those rows: "
  - pm:request-2026-11-30-review-tables.md " · **Show all**) and **Dismiss**."
```

Both are screen moves for the person who presses them (plan §3: the re-run box and Show changed are screen
state).

#### legal-review-reading.rerun.r.only-owner-edit-and-legal-admin · Only the owner, Edit people and Legal Admins re-run a column or rows
**If** a Review or View person, or anyone while the table is archived, tries to re-run a column, a row or ticked rows, **then the system shall** show them no Run again, Re-run row or Re-run on the selection bar, and refuse the call on the server, reading nothing.

```rule
id: legal-review-reading.rerun.r.only-owner-edit-and-legal-admin
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-reading.f.started-by]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.lena-cannot-rerun-a-column, legal-review-reading.rerun.x.matt-reruns-the-brightline-row]
sources:
  - pm:request-2026-11-30-review-tables.md "**Re-run row** — owner, Edit, Legal Admin: every column read again for this row, with the outcomes and the toolbar box of 15.6."
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

A Review person re-runs one answer of their own rows, from its card or the chat (legal-review-answer.rerun-one).

#### legal-review-reading.rerun.r.unreadable-rows-are-left-out · A re-run leaves unreadable rows out
**While** a row of the re-run is Unreadable, **the system shall** leave its cells out of the re-run, keep them Unreadable, and count it in neither the reading's total nor the box.

```rule
id: legal-review-reading.rerun.r.unreadable-rows-are-left-out
ears: state
uses: [legal-review-row.f.unreadable, legal-review-reading.f.rows, legal-review-reading.f.total]
cases: [deleted-link]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.rerun.x.matt-reruns-four-ticked-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "**Re-run** — this answer only (15.6); not on an unreadable row."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

The request keeps the card's Re-run off an unreadable row and gives Upload a better copy to read it
(legal-review-row.upload-a-better-copy); it says nothing of a column or row re-run that reaches one.

## 3. Examples

```example
id: legal-review-reading.rerun.x.grace-reruns-liability-cap
rules: [legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column, legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box, legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows]
case: happy path
states: [legal-review-reading.s.running, legal-review-reading.s.done]
given:
  - Supplier renewals has 54 agreements; Liability cap has 40 answers Not yet verified, 12 verified and 2 edited by hand
  - Grace, the owner, has changed nothing; the re-run reads 3 unverified answers differently and 1 verified one differently
when: Grace opens Liability cap's menu and presses Run again
then:
  - one reading of kind rerun-column reads Liability cap for all 54, verified and edited answers included
  - the 3 unverified answers take the new reading, marked Needs review; the verified one stays as it is and waits for Accept or Reject
  - the toolbar box reads Re-ran Liability cap · 4 changed · 1 to choose, with Show changed and Dismiss
  - Show changed shows the 4 rows, Showing 4 re-run rows with Show all; Show all brings back the 54; Dismiss closes the box
  - read back: Grace reopens the card of the verified answer; it still holds the old value with Re-run found a different answer, Accept and Reject under it
proof: none
```

```example
id: legal-review-reading.rerun.x.matt-reruns-the-brightline-row
rules: [legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row, legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box, legal-review-reading.rerun.r.only-owner-edit-and-legal-admin]
case: who-may
states: [legal-review-reading.s.done]
given:
  - Matt has Edit on Supplier renewals, which has 7 columns; nothing in the Brightline MSA reads differently
when: Matt opens the Brightline row's ⋯ and presses Re-run row
then:
  - one reading of kind rerun-row reads the 7 columns of Brightline
  - the toolbar box reads Re-ran Brightline MSA · no changes, with Show changed and Dismiss
  - read back: Grace opens Brightline's Liability cap card; its History ends with re-ran it: same answer
proof: none
```

```example
id: legal-review-reading.rerun.x.matt-reruns-four-ticked-rows
rules: [legal-review-reading.rerun.r.rerun-reads-the-ticked-rows, legal-review-reading.rerun.r.unreadable-rows-are-left-out]
case: deleted-link
states: [legal-review-reading.s.running]
given:
  - Matt ticks 4 rows of Supplier renewals; one of them, the Orbit letter, is Unreadable; a filter hides the other 50
when: Matt presses Re-run on the selection bar
then:
  - one reading of kind rerun-rows reads every column of the 3 readable ticked rows; the Orbit letter's cells stay Unreadable
  - the box reads Re-ran 3 rows with its counts
  - read back: Matt clears the filter; no row outside the 4 ticked ones shows an outcome line
proof: none
```

```example
id: legal-review-reading.rerun.x.lena-cannot-rerun-a-column
rules: [legal-review-reading.rerun.r.only-owner-edit-and-legal-admin]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, with the Pylon rows assigned to her; Sam has View
when: Lena opens Liability cap's menu, and a re-run call for the column is sent to the server in her name; Sam ticks no row, as View can't tick
then:
  - Lena's column menu has no Run again and her row ⋯ has no Re-run row; the call is refused and nothing is read
  - Sam sees no Re-run anywhere
  - read back: Grace opens the table; no re-run box is in the toolbar and no reading ran
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.rerun~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table itself is not changed; its answers change only by each answer's outcome (legal-review-answer.reread) | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | decided | see legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |
| legal-review-reading.rerun~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | the column's name, prompt, type and options stay as they are | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | decided | see legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |
| legal-review-reading.rerun~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | the rows keep their file, name and assignee | legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row | decided | see legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row |
| legal-review-reading.rerun~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the reading keeps their id | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | decided | see legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.rerun.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.rerun.k.copy | copy | n/a: a re-run reading is never copied; a duplicated table reads its own answers from the start |
| legal-review-reading.rerun.k.outside | outside | legal-review-reading.start.r.each-cell-is-read-by-the-model |
| legal-review-reading.rerun.k.who-may | who-may | legal-review-reading.rerun.r.only-owner-edit-and-legal-admin |
| legal-review-reading.rerun.k.server-check | server-check | legal-review-reading.rerun.r.only-owner-edit-and-legal-admin |
| legal-review-reading.rerun.k.time | time | n/a: a re-run reads when it is pressed, or waits its turn behind a running reading (legal-review-reading.start.r.reading-runs-time-per-table-others); no date or timer changes it |
| legal-review-reading.rerun.k.part-done | part-done | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun.k.call-fails | call-fails | legal-review-reading.start.r.a-cell-that-fails-is-tried-again |
| legal-review-reading.rerun.k.empty-input | empty-input | n/a: the column, the row or the ticked rows are the input, and Re-run shows only once there is one; the selection bar shows only while rows are ticked |
| legal-review-reading.rerun.k.deleted-link | deleted-link | legal-review-reading.rerun.r.unreadable-rows-are-left-out |
| legal-review-reading.rerun.k.read-cap | read-cap | n/a: it reads every row of a column, or every column of the rows, up to a table's 10,000 documents and 100 columns (feat.review-table-documents.scope.limits); no page size stops it short |
| legal-review-reading.rerun.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-reading.rerun.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.rerun.k.numeric-range | numeric-range | legal-review-reading.start.r.a-reading-with-nothing-to-read |
| legal-review-reading.rerun.k.lands-where | lands-where | n/a: the re-run reading is filed on the table it was pressed on; nobody picks another |
| legal-review-reading.rerun.k.lost-answer | lost-answer | n/a: the press answers at once with the reading row or Waiting; if that answer is lost, the reading row and then the box still show live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading), so the person sees it ran; a second press only reads the same answers again |
| legal-review-reading.rerun.k.input-while-busy | input-while-busy | legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.rerun.t.re-ran | screen.review-table.rerun-box-show-changed | Re-ran <column, document or N rows> · N changed · N to choose | how many answers of this re-run read differently, and how many of those are verified or edited by hand and wait for Accept or Reject; the rest of the answers are as they were | legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box | n/a: no code yet |
| legal-review-reading.rerun.t.no-changes | screen.review-table.rerun-box-dismiss | Re-ran <column, document or N rows> · no changes | every answer of the re-run read the same and kept its state | legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box | n/a: no code yet |
| legal-review-reading.rerun.t.showing-rerun-rows | screen.review-table.show-all-rerun-rows | Showing N re-run rows | the grid shows only the rows with an answer that read differently; nothing is filtered for anyone else | legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows | n/a: no code yet |
| legal-review-reading.rerun.t.rerun-column | screen.review-column-menu.rerun-column | Run again | reads this column again for every document, verified and edited answers too; those that read differently wait for Accept or Reject | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | n/a: no code yet |
| legal-review-reading.rerun.t.rerun-row | screen.review-table.row-rerun | Re-run row | reads every column of this document again | legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-rerun-an-unreadable-row
blocks: [legal-review-reading.rerun.r.unreadable-rows-are-left-out]
ask: A column or row re-run reaches an Unreadable row. Is its file tried again?
options: [no: unreadable rows are left out and stay Unreadable; Upload a better copy is the way to read them (recommended) | yes: its file is read again with text recognition, and its cells stay Unreadable unless it now gives text]
recommended: no: unreadable rows are left out and stay Unreadable; Upload a better copy is the way to read them
default_if_no_answer: no: unreadable rows are left out and stay Unreadable; Upload a better copy is the way to read them
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no: unreadable rows are left out and stay Unreadable; Upload a better copy is the way to read them, carried into legal-review-reading.rerun.r.unreadable-rows-are-left-out
```
