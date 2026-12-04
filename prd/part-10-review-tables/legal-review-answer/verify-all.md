---
id: legal-review-answer.verify-all
kind: action
thing: legal-review-answer
verb: update
title: Verify every answer left in a document
feature: feat.review-table-review.scope.verify-all
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-document-view.verify-all]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.verified]
edits_kinds: []
reads: [legal-review-row, legal-review-view]
ours: no-code-yet
status: draft
old_ids: []
---

# Verify every answer left in a document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-verify-all.md](../../answers/legal-review-answer-verify-all.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the document view, the answers panel's head shows Verify all while any answer of the open document can be
verified. A person who may use review mode on that row (legal-review-table.c.may-use-review-mode) presses it, and
every answer left in the row is verified by them at once, except answers with two possible answers, empty answers,
flagged answers and unreadable cells, which each need a person to look on their own. "N answers verified." shows
with Undo. When nothing is left, the head shows the words All verified, which is a state and not a button.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.verify-all.r.verifies-every-answer-left-except · Verify all verifies every answer left, with four exceptions
**When** a person who may use review mode on the row presses Verify all, **the system shall** set Verified, by that person today, every answer of the row in a column shown to them that Verify all takes (legal-review-answer.c.verify-all-takes-it: Not yet verified, with no two possible answers, not Not found or Not applicable, not Unreadable), end their Needs review marks, leave every other answer and every value, reasoning and citation as they are, write one History line legal-review-answer.verify.t.history-verified on each answer it verified, and show legal-review-answer.verify-all.t.n-answers-verified with Undo, followed by legal-review-answer.verify-all.t.two-possible-answers-pick-first when an answer with two possible answers was left.

```rule
id: legal-review-answer.verify-all.r.verifies-every-answer-left-except
ears: event
uses: [legal-review-answer.c.verify-all-takes-it, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.two-answers, legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-view.f.hidden-columns, legal-review-table.c.may-use-review-mode]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify-all.x.grace-verifies-pylons-row]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells: "
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Verify all"
```

Whether a column the person has hidden counts is open as
legal-review-answer.verify-all.r.hidden-columns-and-verify-all; the rule above reads shown columns only, as the
answers panel shows one entry per shown column (legal-review-answer.r.one-entry-per-shown-column).

#### legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button · All verified is a state, not a button
**While** no answer of the open document is left for Verify all to take, **the system shall** show the words All verified in its place, which do nothing when clicked and never unverify the row.

```rule
id: legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button
ears: state
uses: [legal-review-answer.c.verify-all-takes-it]
cases: []
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify-all.x.grace-verifies-pylons-row]
sources:
  - pm:request-2026-11-30-review-tables.md "a state, not a button. Fixes the prototype, where clicking it unverified the whole row"
```

#### legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified · Undo puts back only the answers Verify all verified
**When** a person presses Undo on the N answers verified message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that sets back to Not yet verified, with their Needs review marks, exactly the answers that Verify all verified, and no other answer of the row.

```rule
id: legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.needs-review, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify-all.x.grace-undoes-verify-all]
sources:
  - pm:request-2026-11-30-review-tables.md " with Undo, plus "
  - pm:request-2026-11-30-review-tables.md "Undo puts back only that answer, never other answers in the row. (Fixes the prototype.)"
```

#### legal-review-answer.verify-all.r.all-the-answers-land-or-none · Verify all lands for every answer, or for none
**If** the write of one answer of a Verify all fails, **then the system shall** write none of them, leave every answer of the row as it was, and say the answers could not be changed.

```rule
id: legal-review-answer.verify-all.r.all-the-answers-land-or-none
ears: unwanted
uses: [legal-review-answer.f.review-state]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-answer-many-answers-land-together]
examples: [legal-review-answer.verify-all.x.one-write-fails, legal-review-answer.verify-all.x.grace-verifies-pylons-row]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells: "
  - pm:answers.md "nothing: all land together or none does, and a message says the answers could not be changed"
```

#### legal-review-answer.verify-all.r.hidden-columns-and-verify-all · Verify all and the columns a person hid
**When** a person who hid a column presses Verify all, **the system shall** leave that column's answers as they are and verify only the answers shown in the panel, as the footer and the review queue count only shown columns.

```rule
id: legal-review-answer.verify-all.r.hidden-columns-and-verify-all
ears: event
uses: [legal-review-view.f.hidden-columns, legal-review-answer.c.is-counted]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify-all.x.grace-verifies-pylons-row]
sources:
  - pm:request-2026-11-30-review-tables.md "- **One entry per shown column.** Closed: type icon, name, mark, and the whole answer; hovering it shows **Verify** and **Flag** (who may). Open (several can be open): Verify / Verified, Flag / Flagged, Fold; "
  - pm:request-2026-11-30-review-tables.md "New one replaces"
```

## 3. Examples

```example
id: legal-review-answer.verify-all.x.grace-verifies-pylons-row
rules: [legal-review-answer.verify-all.r.verifies-every-answer-left-except, legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button, legal-review-answer.verify-all.r.all-the-answers-land-or-none, legal-review-answer.verify-all.r.hidden-columns-and-verify-all]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Grace has Pylon MSA open in the document view; its 7 shown answers are Renewal date and Governing law (Not yet verified), Notice period (Needs review), Liability cap (Flagged), Fees (Not found), Term (two possible answers) and Summary (Verified by Matt)
  - Grace has hidden the Change of control column; Pylon's answer in it is Not yet verified
when: Grace presses Verify all
then:
  - Renewal date, Governing law and Notice period are Verified by Grace; Notice period's Needs review mark is gone
  - Liability cap stays Flagged, Fees stays Not found and Not yet verified, Term keeps its two choices, Summary stays Verified by Matt; the hidden Change of control answer is left as it is
  - the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo
  - read back: Grace goes back to the table and reopens Pylon's document; the head still shows Verify all, since Fees can be verified one by one later; once she uses a Term choice and verifies Fees, the head reads All verified, and clicking it changes nothing
proof: none
```

```example
id: legal-review-answer.verify-all.x.grace-undoes-verify-all
rules: [legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified]
case: time
states: [legal-review-answer.s.not-yet-verified]
given:
  - Grace has just verified 3 of Pylon's answers with Verify all; Summary was Verified by Matt before
when: Grace presses Undo
then:
  - Renewal date and Governing law are Not yet verified again, and Notice period has its Needs review mark again
  - Summary stays Verified by Matt
  - read back: Grace reloads the document view; the head shows Verify all and the three entries show no Verified mark
proof: none
```

```example
id: legal-review-answer.verify-all.x.one-write-fails
rules: [legal-review-answer.verify-all.r.all-the-answers-land-or-none]
case: call-fails
states: [legal-review-answer.s.not-yet-verified]
given:
  - Verify all on Pylon will verify 3 answers; the write of the third fails
when: Grace presses Verify all
then:
  - on the recommended option, none of the 3 is Verified, and a message says the answers could not be verified
  - read back: Grace reloads the document view; all three show as before
proof: none
```

## 4. Ripple
None: it changes only the review fields of the row's answers and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.verify-all.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.verify-all.k.copy | copy | n/a: it copies nothing; a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.verify-all.k.outside | outside | n/a: it changes answers in the app; nothing is sent and no one is notified |
| legal-review-answer.verify-all.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.verify-all.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.verify-all.k.time | time | legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified |
| legal-review-answer.verify-all.k.empty-input | empty-input | legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button |
| legal-review-answer.verify-all.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.verify-all.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.verify-all.k.part-done | part-done | legal-review-answer.verify-all.r.all-the-answers-land-or-none |
| legal-review-answer.verify-all.k.call-fails | call-fails | legal-review-answer.verify-all.x.one-write-fails |
| legal-review-answer.verify-all.k.read-cap | read-cap | n/a: it reads the answers of one row, at most one per column and so at most 100 (legal-review-table.r.at-most-100-columns), all of them |
| legal-review-answer.verify-all.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.verify-all.t.n-answers-verified | screen.review-document-view.verify-all | N answers verified. (1 answer verified. for one) | N answers of this document were Not yet verified and are now Verified by this person; flagged, empty, unreadable and two-reading answers were left; Undo for 10 seconds puts back exactly those N | legal-review-answer.verify-all.r.verifies-every-answer-left-except | n/a: no code yet |
| legal-review-answer.verify-all.t.two-possible-answers-pick-first | screen.review-document-view.verify-all | One answer has two possible answers; pick one first. (N answers have two possible answers; pick one for each first. for two or more) | the answers with two readings were left Not yet verified; Use on one of them picks it and verifies it | legal-review-answer.verify-all.r.verifies-every-answer-left-except | n/a: no code yet |
| legal-review-answer.verify-all.t.all-verified | screen.review-document-view.verify-all | All verified | no answer of this document is left for Verify all to take; the words are a state and do nothing when clicked | legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button | n/a: no code yet |

The words for one answer verified, and for two or more answers with two readings, are the PM's
(q.legal-review-answer-verify-all-message-words, answered).

## 8. Open questions

```question
id: q.legal-review-answer-many-answers-land-together
blocks: [legal-review-answer.verify-all.r.all-the-answers-land-or-none, legal-review-answer.change-from-chat.r.all-the-changes-land-or-none, legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none]
ask: Verify all, Verify all in this column and a bulk edit by chat each change several answers in one act. If the write of one of them fails, what is left?
options: [nothing: all land together or none does, and a message says the answers could not be changed (recommended) | the ones written stay, and the message counts only those]
recommended: nothing: all land together or none does, and a message says the answers could not be changed
default_if_no_answer: nothing: all land together or none does, and a message says the answers could not be changed
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "nothing: all land together or none does, and a message says the answers could not be changed". Carried into legal-review-answer.verify-all.r.all-the-answers-land-or-none, legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none and legal-review-answer.change-from-chat.r.all-the-changes-land-or-none
```
```question
id: q.legal-review-answer-verify-all-hidden-columns
blocks: [legal-review-answer.verify-all.r.hidden-columns-and-verify-all]
ask: A person hid a column and presses Verify all in the document view. Does Verify all also verify that row's answers in the hidden column, which the answers panel does not show them?
options: [no: Verify all takes only the answers shown in the panel, as the progress line and the queue count only shown columns (recommended) | yes: it takes every answer of the row]
recommended: no: Verify all takes only the answers shown in the panel, as the progress line and the queue count only shown columns
default_if_no_answer: no: Verify all takes only the answers shown in the panel, as the progress line and the queue count only shown columns
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "New one replaces": Hitansh Chandra, 2026-11-30, his answer for group 5 of the open-question groups, given for every question of the group (owner rule: a new filter from a progress-line button or the chat replaces the person's filter rules; the plain view has no wrap, sort, filter or hidden column and standard widths; Clear all empties the builder until Apply; a view is the person's own on any table they can open, archived included); for this question it means the recommended option: no: Verify all takes only the answers shown in the panel, as the progress line and the queue count only shown columns, carried into legal-review-answer.verify-all.r.hidden-columns-and-verify-all
```
```question
id: q.legal-review-answer-verify-all-message-words
blocks: [legal-review-answer.verify-all.t.n-answers-verified, legal-review-answer.verify-all.t.two-possible-answers-pick-first]
ask: What does the Verify all message say when it verifies one answer, and when two or more answers had two possible answers?
options: [1 answer verified. and N answers have two possible answers; pick one for each first. (recommended) | keep the request's words for every count]
recommended: 1 answer verified. and N answers have two possible answers; pick one for each first.
default_if_no_answer: 1 answer verified. and N answers have two possible answers; pick one for each first.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Singular + skip line (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the message says 1 answer verified. for one, and N answers have two possible answers; pick one for each first. for two or more, carried into legal-review-answer.verify-all.t.n-answers-verified and legal-review-answer.verify-all.t.two-possible-answers-pick-first
```
