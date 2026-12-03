---
id: legal-review-answer.verify-all-in-a-column
kind: action
thing: legal-review-answer
verb: update
title: Verify every answer left in a column
feature: feat.review-table-review.scope.verify-all-in-a-column
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-menu.verify-all-in-this-column]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.verified]
edits_kinds: []
reads: [legal-review-column, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Verify every answer left in a column

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-verify-all-in-a-column.md](../../answers/legal-review-answer-verify-all-in-a-column.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A column's menu has Verify all in this column (dec.2026-12-02.verify-all-in-this-column). A person who may review
answers presses it, and every answer left in that column that can be verified is verified by them at once: the
answers Verify all would take (legal-review-answer.c.verify-all-takes-it), on every row the person may review. Answers
with two possible answers, empty answers, flagged answers, unreadable cells and Not run cells are left for a person to
look at one by one. "N answers verified." shows with Undo, as for Verify all in the document view
(legal-review-answer.verify-all). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column · Verify all in this column verifies every answer left in it
**When** a person who may review at least one row presses Verify all in this column on a column's menu, **the system shall** set Verified, by that person today, every answer of that column that Verify all takes (legal-review-answer.c.verify-all-takes-it: Not yet verified, with no two possible answers, not Not found or Not applicable, not Unreadable), on every row of the table they may review (legal-review-table.c.may-review-the-row: every row for the owner, Edit and Legal Admins, their own rows for a Review person), whether or not their filter shows the row; end those answers' Needs review marks; leave every other answer, value, reasoning and citation as it is; give each answer it verified its own History line legal-review-answer.verify.t.history-verified; then its message legal-review-answer.verify-all-in-a-column.t.n-answers-verified appears, with Undo, and legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first after it if a two-reading answer was skipped.

```rule
id: legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column
ears: event
uses: [legal-review-answer.c.verify-all-takes-it, legal-review-table.c.may-review-the-row, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review, legal-review-answer.f.two-answers, legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable, legal-review-answer.f.column, legal-review-answer.f.flagged-by, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-12-02.verify-all-in-this-column
questions: []
examples: [legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date, legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified."
  - pm:request-2026-11-30-review-tables.md "- **Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells: "
```

"Every answer left in that column" is taken as the request words it: the rows a filter hides are not left out. A Not
run cell holds no answer, so it is never taken (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run).

#### legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it · Only who may review answers sees Verify all in this column
**If** a person may review no row of the table (View; Review with no row assigned to them; anyone while the table is Archived), **then the system shall** show them no Verify all in this column, and refuse the call on the server; for a Review person the call takes only their own rows (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer).

```rule
id: legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it
ears: unwanted
uses: [legal-review-table.c.may-review-the-row, legal-review-table.c.is-read-only, legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer]
cases: [who-may, server-check, read-only]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-12-02.verify-all-in-this-column
questions: []
examples: [legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Each tool shows only to who may use it (owner, Edit, Legal Admin on every row; Review on own rows):"
  - pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified."
```

#### legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify · Nothing left to verify in the column
**While** no answer of the column is left for it to take on the rows the person may review, **the system shall** show Verify all in this column off in the column menu, and refuse such a call on the server, changing nothing.

```rule
id: legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify
ears: state
uses: [legal-review-answer.c.verify-all-takes-it]
cases: [empty-input]
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-12-02.verify-all-in-this-column
questions: []
examples: [legal-review-answer.verify-all-in-a-column.x.nothing-left]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified."
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-verify-all-in-a-column-with-nothing-left: shown off."
```

#### legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified · Undo puts back only the answers it verified
**When** the person's Undo reaches the server within the message's 10 seconds (legal-review-table.r.undo-stays-10-seconds), **the system shall** return only the answers this act verified in the column to Not yet verified, Needs review marks included, leaving every other answer of the column untouched.

```rule
id: legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.needs-review, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-12-02.verify-all-in-this-column
questions: []
examples: [legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "Undo puts back only that answer, never other answers in the row. (Fixes the prototype.)"
  - pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds"
```

#### legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none · It lands for every answer, or for none
**If** one answer of the column cannot be written, **then the system shall** write none of them, leave every answer of the column as it was, and say the answers could not be changed, as for every act that changes many answers at once.

```rule
id: legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none
ears: unwanted
uses: [legal-review-answer.f.review-state]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-answer-many-answers-land-together]
examples: [legal-review-answer.verify-all-in-a-column.x.one-write-fails]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified."
  - pm:answers.md "nothing: all land together or none does, and a message says the answers could not be changed"
```

## 3. Examples

```example
id: legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date
rules: [legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column, legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Grace owns Supplier renewals (6 rows); her filter shows 5 of them
  - its Renewal date answers are: 3 Not yet verified (one with Needs review, one on the row her filter hides), 1 Flagged, 1 with two possible answers, and Orion lease's cell Unreadable
when: Grace opens Renewal date's menu and presses Verify all in this column, then presses Undo, then presses it again
then:
  - the 3 Not yet verified answers are Verified by Grace, the hidden row's too; the Needs review mark is gone
  - the Flagged answer, the two-reading answer and Orion's cell are as they were
  - the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; Undo makes the 3 Not yet verified again, Needs review back on its one
  - read back: after the second press Grace reloads the table; the 3 cells show the Verified mark, and the footer counts 3 more verified
proof: none
```

```example
id: legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows
rules: [legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column, legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it]
case: who-may
states: [legal-review-answer.s.not-yet-verified]
given:
  - Lena has Review on Supplier renewals, with Pylon MSA and Ridge DPA assigned to her; Sam has View
  - Notice period is Not yet verified on all 6 rows
when: Lena presses Verify all in this column on Notice period; Sam opens the same menu, and a call is sent in his name
then:
  - only Pylon's and Ridge's Notice period are Verified by Lena; the other 4 stay Not yet verified
  - Sam's menu has no Verify all in this column, and the server refuses his call
  - read back: Grace reloads the table; Notice period shows 2 Verified marks, both by Lena in History
proof: none
```

```example
id: legal-review-answer.verify-all-in-a-column.x.nothing-left
rules: [legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify]
case: empty-input
states: [legal-review-answer.s.verified]
given:
  - every answer of Governing law is Verified or Flagged
when: Matt opens Governing law's menu
then:
  - on the recommended option, Verify all in this column shows off, and pressing it changes nothing
  - read back: Matt reloads the table; no answer of Governing law has changed
proof: none
```

```example
id: legal-review-answer.verify-all-in-a-column.x.one-write-fails
rules: [legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none]
case: call-fails
states: [legal-review-answer.s.not-yet-verified]
given:
  - Verify all in this column on Fees will verify 40 answers; the write of one fails
when: Grace presses it
then:
  - none of the 40 is Verified, and a message says the answers could not be changed
  - read back: Grace reloads the table; the 40 cells are as before
proof: none
```

## 4. Ripple
None: it changes only the review fields of the column's answers and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.verify-all-in-a-column.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.verify-all-in-a-column.k.copy | copy | n/a: it copies nothing; a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.verify-all-in-a-column.k.outside | outside | n/a: it changes answers in the app; nothing is sent and no one is notified |
| legal-review-answer.verify-all-in-a-column.k.who-may | who-may | legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it |
| legal-review-answer.verify-all-in-a-column.k.server-check | server-check | legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it |
| legal-review-answer.verify-all-in-a-column.k.time | time | legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified |
| legal-review-answer.verify-all-in-a-column.k.empty-input | empty-input | legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify |
| legal-review-answer.verify-all-in-a-column.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.verify-all-in-a-column.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.verify-all-in-a-column.k.input-while-busy | input-while-busy | n/a: it sends nothing out and calls no model; a second press while the first lands takes only what is still left (legal-review-answer.r.two-review-acts-at-once) |
| legal-review-answer.verify-all-in-a-column.k.part-done | part-done | legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none |
| legal-review-answer.verify-all-in-a-column.k.call-fails | call-fails | legal-review-answer.verify-all-in-a-column.x.one-write-fails |
| legal-review-answer.verify-all-in-a-column.k.read-cap | read-cap | n/a: it reads one column's answers, at most one per row and so at most 10,000 (legal-review-table.r.at-most-10000-documents), all of them |
| legal-review-answer.verify-all-in-a-column.k.read-only | read-only | legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.verify-all-in-a-column.t.n-answers-verified | screen.review-column-menu.verify-all-in-this-column | N answers verified. (1 answer verified. for one) | N answers of this column, on the rows the person may review, were Not yet verified and are now Verified by this person; flagged, empty, unreadable, Not run and two-reading answers were left; Undo for 10 seconds puts back exactly those N | legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column | n/a: no code yet |
| legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first | screen.review-column-menu.verify-all-in-this-column | One answer has two possible answers; pick one first. (N answers have two possible answers; pick one for each first. for two or more) | the answers with two readings were left Not yet verified; Use on one of them picks it and verifies it | legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column | n/a: no code yet |

The words are Verify all's (legal-review-answer.verify-all.t.n-answers-verified), the nearest line of the request
(q.legal-review-answer-what-undo-writes-in-history's owner rule: the book writes the words after the nearest line).

## 8. Open questions

```question
id: q.legal-review-answer-verify-all-in-a-column-with-nothing-left
blocks: [legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify]
ask: A person opens a column's menu when no answer of that column is left that Verify all in this column could take on the rows they may review. What does the menu show?
options: [Verify all in this column shows off, and pressing it does nothing (recommended) | the item is not shown | the item shows and says No answers to verify. when pressed]
recommended: Verify all in this column shows off, and pressing it does nothing
default_if_no_answer: Verify all in this column shows off, and pressing it does nothing
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-verify-all-in-a-column-with-nothing-left: shown off.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify
```
