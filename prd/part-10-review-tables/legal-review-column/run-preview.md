---
id: legal-review-column.run-preview
kind: action
thing: legal-review-column
verb: update
title: Run a preview column on the rest of the documents
feature: feat.review-table-columns.scope.preview
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.run, screen.review-table.run-under-preview, screen.review-table.preview-box-run-all]
started_by: []
touches: [legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.preview, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Run a preview column on the rest of the documents

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-run-preview.md](../../answers/legal-review-column-run-preview.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A preview column (legal-review-column.preview) is run on the rest of the table from three places:
**Run** in the column card's footer after a preview, the **Run** button under the preview column after
its last previewed row, or **Run all** in the toolbar's preview box, which runs every preview column of
the table. Run keeps the 5 answers already read, takes the Preview tag off, and reads the other rows; the
column then fills in as any new column does. Who may: legal-review-table.c.may-change-columns. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest · Run keeps the 5 answers and reads the other rows
**When** a person presses **Run** for a preview column, in its card or under the column, **the system shall** keep the answers of the 5 rows already read, take the Preview tag off so the column is on every document, start a reading of the column for every other row, show the progress in its header, and when that reading ends show legal-review-column.add.t.filled-in.

```rule
id: legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest
ears: event
uses: [legal-review-column.f.preview, legal-review-reading.start, legal-review-table.c.may-change-columns, legal-review-column.add.t.filled-in]
cases: []
states: [legal-review-column.s.preview, legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.run-preview.x.grace-runs-cap-amount, legal-review-column.run-preview.x.lena-has-no-run]
sources:
  - pm:request-2026-11-30-review-tables.md "and **Run** (keep the 5 answers and read the rest)."
  - pm:request-2026-11-30-review-tables.md "While a column fills in, its header shows the progress: "
```

The server refuses a run from anyone who may not change columns, and on a table that is read only
(legal-review-table.r.the-server-checks-every-action).

#### legal-review-column.run-preview.r.a-run-button-under-each-preview-column · A Run button under each preview column
**While** a column is in preview, **the system shall** show a **Run** button under it, after the last previewed row, whose hover reads "Read the other N documents for <name>", N being the rows not yet read.

```rule
id: legal-review-column.run-preview.r.a-run-button-under-each-preview-column
ears: state
uses: [legal-review-column.f.preview, legal-review-column.f.name]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.run-preview.x.grace-runs-cap-amount]
sources:
  - pm:request-2026-11-30-review-tables.md "a **Run** button sits under each preview column after the last previewed row ("
```

#### legal-review-column.run-preview.r.run-all-reads-the-rest-for-each · Run all runs every preview column
**When** a person presses **Run all** in the toolbar's preview box, **the system shall** run every preview column of the table as Run does for one (legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest), in one reading, and take the box away.

```rule
id: legal-review-column.run-preview.r.run-all-reads-the-rest-for-each
ears: event
uses: [legal-review-column.f.preview, legal-review-reading.start, legal-review-column.preview.r.while-in-preview]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.run-preview.x.matt-runs-all-three]
sources:
  - pm:request-2026-11-30-review-tables.md "Run all reads the rest for each."
```

Run all is for preview columns only; reading the rest after a Stop is Read the other N in the chat
(legal-review-reading.read-the-rest).

## 3. Examples

```example
id: legal-review-column.run-preview.x.grace-runs-cap-amount
rules: [legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest, legal-review-column.run-preview.r.a-run-button-under-each-preview-column]
case: happy path
states: [legal-review-column.s.preview]
given:
  - Cap amount is a preview column of Supplier renewals (54 rows), read for its first 5 rows
when: Grace hovers the Run button under it, then presses it
then:
  - the hover read "Read the other 49 documents for Cap amount"
  - the Preview tag goes, the 5 answers stay as they were, and the header shows "5 of 54" rising as the other 49 are read
  - when the last is read the message reads "Cap amount is filled in for every document."
  - read back: Grace reloads the table; Cap amount has 54 answers and no Preview tag, and the toolbar has no preview box
proof: none
```

```example
id: legal-review-column.run-preview.x.lena-has-no-run
rules: [legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest]
case: who-may
states: [legal-review-column.s.preview]
given:
  - Cap amount is a preview column; Lena has Review
when: Lena looks under Cap amount and at the toolbar, and sends a run straight to the server
then:
  - she sees no Run button and no preview box, only the "···" cells
  - her run is refused, and Cap amount stays a preview
proof: none
```

```example
id: legal-review-column.run-preview.x.matt-runs-all-three
rules: [legal-review-column.run-preview.r.run-all-reads-the-rest-for-each]
case: happy path
states: [legal-review-column.s.preview]
given:
  - the toolbar box reads "3 columns in preview · Discard · Run all"
when: Matt presses Run all
then:
  - the box goes, the three columns lose their Preview tag, and one reading reads the other rows for all three
  - read back: Grace opens the table later; the three columns are filled in for every document
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.run-preview~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.run-preview.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.run-preview.k.copy | copy | n/a: a run copies nothing |
| legal-review-column.run-preview.k.outside | outside | n/a: a run saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.run-preview.k.who-may | who-may | legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest |
| legal-review-column.run-preview.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.run-preview.k.time | time | n/a: Run takes effect when pressed; nothing waits on a clock |
| legal-review-column.run-preview.k.empty-input | empty-input | n/a: Run takes no input; it acts on the preview column it sits under, or on every preview column for Run all |
| legal-review-column.run-preview.k.deleted-link | deleted-link | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.run-preview.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.run-preview.k.read-cap | read-cap | n/a: a run reads one table's rows, at most 10,000 (legal-review-table.r.at-most-10000-documents), and never a list that pages |
| legal-review-column.run-preview.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.run-preview.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.run-preview.t.read-the-other-n | screen.review-table.run-under-preview | Read the other N documents for <name> | the rows not yet read are read; the 5 answers already read are kept | legal-review-column.run-preview.r.a-run-button-under-each-preview-column | yes |
| legal-review-column.run-preview.t.filled-in | screen.review-column-card.run | <name> is filled in for every document. | the same words as Add's (legal-review-column.add.t.filled-in), shown when the last row is read | legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest | yes |

## 8. Open questions
None: the request settles a run. Two people acting on the same preview column at once follow
legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins (the PM's answer to
q.legal-review-table-two-people-change-columns, on legal-review-column.move).
