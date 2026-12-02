---
id: legal-review-answer.verify
kind: action
thing: legal-review-answer
verb: update
title: Verify an answer
feature: feat.review-table-review.scope.verify
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.verify, screen.review-document-view.entry-verify]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.verified, kind.legal-review-answer-event.verified-and-removed-the-flag]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Verify an answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-verify.md](../../answers/legal-review-answer-verify.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row (the owner, Edit and Legal Admins on every row; a Review person on their own
rows: legal-review-table.c.may-review-the-row) presses Verify on an answer, in its card or on its entry in the
document view's answers panel. The answer becomes Verified, by that person, today; a flag on it is cleared and a
Needs review mark ends. The answer's value, reasoning and citations do not change. "Verified" shows with Undo,
and History gets one line. In review mode the person is moved on to the next answer in the queue. Clicking
Verified again is legal-review-answer.unverify, which has its own control. Clavia never verifies
(conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.verify.r.sets-verified-person-today-clears-flag · Verify sets Verified, by the person, today
**When** a person who may review the row presses Verify on an answer, **the system shall** set its review state to Verified, record the person as legal-review-answer.f.verified-by and today as legal-review-answer.f.verified-on, end its Needs review mark, and leave its value, empty kind, reasoning, citations and unreadable mark as they are; who is then shown as having verified it follows legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table.

```rule
id: legal-review-answer.verify.r.sets-verified-person-today-clears-flag
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify.x.grace-verifies-pylon, legal-review-answer.verify.x.lena-verifies-her-own-row]
sources:
  - pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one."
  - pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified. Verifying, editing or flagging it ends the mark."
```

An empty answer (Not found, Not applicable) is verified the same way, one by one
(legal-review-answer.r.not-found-means-the-document-doesnt-say). An Unreadable cell offers no Verify
(legal-review-answer.r.unreadable-cells-are-not-reviewed).

#### legal-review-answer.verify.r.verify-clears-a-flag · Verify on a flagged answer clears the flag
**When** a person verifies a Flagged answer, **the system shall** set it to Verified and empty legal-review-answer.f.flagged-by, so the answer is no longer Flagged and leaves the review queue; the thread that was sent with the flag stays, with its tag.

```rule
id: legal-review-answer.verify.r.verify-clears-a-flag
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.c.is-in-the-queue]
cases: []
states: [legal-review-answer.s.flagged, legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify.x.grace-verifies-the-flagged-ridge-answer]
sources:
  - pm:request-2026-11-30-review-tables.md "**Verify** on a flagged answer clears the flag (19.1)."
  - pm:request-2026-11-30-review-tables.md "**Verify** — verified (a flag is cleared); moves on to the next answer in the queue."
```

#### legal-review-answer.verify.r.verified-undo-history-verified-verified-removed · Verified shows with Undo, and History gets one line
**When** an answer is verified, **the system shall** show the message legal-review-answer.verify.t.verified with Undo, as legal-review-table.r.messages-appear-as-in-intake says, and write one History line on the answer: legal-review-answer.verify.t.history-verified when it was not flagged, or legal-review-answer.verify.t.history-verified-and-removed-the-flag when it was.

```rule
id: legal-review-answer.verify.r.verified-undo-history-verified-verified-removed
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-table.r.messages-appear-as-in-intake, legal-review-answer.r.an-answer-keeps-a-history-of-every-act]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify.x.grace-verifies-pylon, legal-review-answer.verify.x.grace-verifies-the-flagged-ridge-answer]
sources:
  - pm:request-2026-11-30-review-tables.md " with Undo. History: "
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Verify"
```

The message's words and History's two lines are the text rows of section 7, word for word.

#### legal-review-answer.verify.r.undo-puts-back-only-answer-never · Undo puts back only that answer
**When** a person presses Undo on the Verified message while it shows (10 seconds, legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that puts back only that answer as it was just before: its review state, its flag and who set it, its Needs review mark, and empty who verified it and when; no other answer in the row changes.

```rule
id: legal-review-answer.verify.r.undo-puts-back-only-answer-never
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify.x.grace-undoes-one-verify]
sources:
  - pm:request-2026-11-30-review-tables.md "Undo puts back only that answer, never other answers in the row. (Fixes the prototype.)"
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
```

What the Undo writes in History is legal-review-answer.r.what-an-undo-writes-in-history, open as a question.

#### legal-review-answer.verify.r.off-on-two-possible-answers · Verify is off on two possible answers
**If** an answer holds two possible answers (legal-review-answer.f.two-answers is set), **then the system shall** show Verify off, with the hover legal-review-answer.verify.t.pick-one-of-the-two-first, refuse a verify call for it on the server, and leave the answer Not yet verified with Needs review until one is picked with Use (legal-review-answer.choose-an-answer).

```rule
id: legal-review-answer.verify.r.off-on-two-possible-answers
ears: unwanted
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.review-state, legal-review-answer.choose-an-answer]
cases: [server-check]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.verify.x.brightline-has-two-answers, legal-review-answer.choose-an-answer.x.grace-uses-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "Off on a cell with two possible answers: "
  - pm:request-2026-11-30-review-tables.md "**Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells: "
```

#### legal-review-answer.verify.r.in-review-mode-verify-moves-on · In review mode, Verify moves on
**While** a person is in review mode, **when** they verify an answer, **the system shall** take it out of the queue and move them on to the next answer in the queue, moving to the next document as needed; when the document they leave has nothing left to review, **the system shall** say legal-review-answer.verify.t.nothing-left-to-review, and when the queue is empty, say legal-review-answer.verify.t.everything-has-been-reviewed; there is no Previous, Next or Done (legal-review-answer.r.review-mode-moves-by-the-documents-list).

```rule
id: legal-review-answer.verify.r.in-review-mode-verify-moves-on
ears: complex
uses: [legal-review-answer.c.is-in-the-queue, legal-review-answer.r.review-mode-moves-by-the-documents-list]
cases: [where-items-show]
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.verify.x.lena-clears-her-queue]
sources:
  - pm:request-2026-11-30-review-tables.md "**Verify** — verified (a flag is cleared); moves on to the next answer in the queue."
  - pm:request-2026-11-30-review-tables.md "- Moving to the next document: "
  - pm:request-2026-12-02-review-tables-new-design.md "the document view's Previous, Next and Done"
```

The same two messages show when a saved edit moves the person on (legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on). The request of 2026-11-30 also turned Previous and Next off here; the request of 2026-12-02 took them out (dec.2026-12-02.the-document-view-has-no-previous-next-or-done).

## 3. Examples

```example
id: legal-review-answer.verify.x.grace-verifies-pylon
rules: [legal-review-answer.verify.r.sets-verified-person-today-clears-flag, legal-review-answer.verify.r.verified-undo-history-verified-verified-removed, legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Grace owns Supplier renewals; Pylon MSA's Renewal date reads 1 Mar 2027, Not yet verified, with Needs review
when: Grace opens the cell's card on 26 Oct and presses Verify
then:
  - the card shows Verified (hover Verified · click to unverify); the Needs review mark is gone; the answer still reads 1 Mar 2027 with its reasoning and citations
  - the message Verified shows with Undo
  - History's newest line, under Monday 26 October, reads You verified it
  - read back: Grace closes the card and reopens it; it shows Verified, and the footer under the grid counts one more answer verified and one fewer needing review
proof: none
```

```example
id: legal-review-answer.verify.x.lena-verifies-her-own-row
rules: [legal-review-answer.verify.r.sets-verified-person-today-clears-flag, legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer]
case: who-may
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Lena has Review on Supplier renewals; Pylon MSA is assigned to her
when: Lena verifies Pylon's Notice period from its card
then:
  - the answer is Verified by Lena
  - read back: Matt, who has Edit, opens the same card; History's newest line reads Lena verified it
proof: none
```

```example
id: legal-review-answer.verify.x.grace-verifies-the-flagged-ridge-answer
rules: [legal-review-answer.verify.r.verify-clears-a-flag, legal-review-answer.verify.r.verified-undo-history-verified-verified-removed]
case: n/a: verify on a flagged answer
states: [legal-review-answer.s.flagged, legal-review-answer.s.verified]
given:
  - Ridge DPA's Renewal date is Flagged by Matt, with his thread tagged Flagged
when: Grace presses Verify on its entry in the document view's answers panel
then:
  - the entry shows Verified; it no longer shows Flagged
  - Matt's thread stays in Comments with its Flagged tag
  - read back: Grace opens review mode; Ridge's Renewal date is not in the queue, and its History reads You verified it and removed the flag
proof: none
```

```example
id: legal-review-answer.verify.x.grace-undoes-one-verify
rules: [legal-review-answer.verify.r.undo-puts-back-only-answer-never]
case: time
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Pylon MSA's Renewal date and Notice period were verified by Matt yesterday; its Liability cap is Not yet verified with Needs review
when: Grace verifies the Liability cap, then presses Undo 4 seconds later
then:
  - the Liability cap is Not yet verified again with its Needs review mark, and no one is recorded as having verified it
  - the Renewal date and Notice period stay Verified by Matt
  - read back: Grace reloads the table; Pylon's row shows two Verified marks and the Liability cap's Needs review mark
proof: none
```

```example
id: legal-review-answer.verify.x.brightline-has-two-answers
rules: [legal-review-answer.verify.r.off-on-two-possible-answers]
case: n/a: a refusal
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline's Notice period holds two possible answers, 60 days in clause 9.1 and 90 days in Schedule 2
when: Grace hovers Verify on its card, and a verify call for it reaches the server
then:
  - Verify is off, with the hover Pick one of the two answers first.
  - the call is refused; the answer stays Not yet verified with Needs review and both choices
proof: none
```

```example
id: legal-review-answer.verify.x.lena-clears-her-queue
rules: [legal-review-answer.verify.r.in-review-mode-verify-moves-on]
case: n/a: review mode
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Lena's queue holds Pylon MSA's Notice period and Quill's Renewal date, both Needs review, in table order
when: Lena opens review mode, verifies Pylon's Notice period, then verifies Quill's Renewal date
then:
  - after the first, the message reads Pylon MSA has nothing left to review. Moved on to Quill. and Quill opens at its Renewal date
  - after the second, the message reads Everything has been reviewed.; the view shows no Previous, Next or Done
  - read back: Lena presses ‹ to go back to the table; the toolbar's Review mode hover reads Review your 0, and the footer shows no need review for her rows
proof: none
```

## 4. Ripple
None: verifying changes only the answer's own review fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.verify.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.verify.k.copy | copy | n/a: verifying copies nothing, and a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.verify.k.outside | outside | n/a: Verify changes one answer in the app; it sends nothing out and notifies no one |
| legal-review-answer.verify.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.verify.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.verify.k.time | time | legal-review-answer.verify.r.undo-puts-back-only-answer-never |
| legal-review-answer.verify.k.empty-input | empty-input | n/a: Verify takes no input; it acts on the answer it is pressed on, and an empty answer (Not found, Not applicable) is verified like any other |
| legal-review-answer.verify.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.verify.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.verify.k.read-cap | read-cap | n/a: it reads one answer and its one row, to know who may act; no list of rows is read |
| legal-review-answer.verify.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.verify.k.unreadable | unreadable | legal-review-answer.r.unreadable-cells-are-not-reviewed |
| legal-review-answer.verify.k.two-answers | two-answers | legal-review-answer.verify.r.off-on-two-possible-answers |

The `read-only`, `unreadable` and `two-answers` rows are kinds no CASES.md row asks: a table that is archived, a
row whose file had no text, and a cell holding two readings.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.verify.t.verified | screen.review-cell-card.verify | Verified | the answer is now Verified by this person, today, and any flag on it is cleared; Undo for 10 seconds puts back only this answer as it was | legal-review-answer.verify.r.verified-undo-history-verified-verified-removed | n/a: no code yet |
| legal-review-answer.verify.t.history-verified | screen.review-side-panel.tab-history | verified it | History's line for a verify of an answer that was not flagged, after the person's name | legal-review-answer.verify.r.verified-undo-history-verified-verified-removed | n/a: no code yet |
| legal-review-answer.verify.t.history-verified-and-removed-the-flag | screen.review-side-panel.tab-history | verified it and removed the flag | History's line for a verify of a Flagged answer: the flag is gone and the answer is Verified | legal-review-answer.verify.r.verify-clears-a-flag | n/a: no code yet |
| legal-review-answer.verify.t.pick-one-of-the-two-first | screen.review-cell-card.verify | Pick one of the two answers first. | Verify is off while the answer holds two readings; Use on one of them picks it and verifies it | legal-review-answer.verify.r.off-on-two-possible-answers | n/a: no code yet |
| legal-review-answer.verify.t.nothing-left-to-review | screen.review-document-view.entry-verify | <document> has nothing left to review. Moved on to <next>. | the document just left has no answer left in this person's queue, and the next document in table order with one is open | legal-review-answer.verify.r.in-review-mode-verify-moves-on | n/a: no code yet |
| legal-review-answer.verify.t.everything-has-been-reviewed | screen.review-document-view.entry-verify | Everything has been reviewed. | no answer is left in this person's queue (legal-review-answer.c.is-in-the-queue); ‹ or Escape goes back to the table | legal-review-answer.verify.r.in-review-mode-verify-moves-on | n/a: no code yet |

## 8. Open questions
None on this page. Two acts at once, an act on a removed answer and what an Undo writes in History are rules on
legal-review-answer/00-about.md (legal-review-answer.r.two-review-acts-at-once,
legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing, legal-review-answer.r.what-an-undo-writes-in-history).
