---
id: legal-review-answer.unverify
kind: action
thing: legal-review-answer
verb: update
title: Take the verification off an answer
feature: feat.review-table-review.scope.unverify
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.verified, screen.review-document-view.entry-verified]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on]
writes_history: [kind.legal-review-answer-event.removed-the-verification]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Take the verification off an answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-unverify.md](../../answers/legal-review-answer-unverify.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row clicks Verified on a Verified answer, in its card or on its open entry in the
answers panel ("Verified · click to unverify"). The answer goes back to Not yet verified and keeps its value; who
verified it and when are emptied. "Verification removed" shows with Undo, and History gets one line. Verified is
the same place on screen as Verify, shown in its pressed state, so it has its own control id
(screen.review-cell-card.verified). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified · Clicking Verified sets Not yet verified
**When** a person who may review the row clicks Verified on an answer, **the system shall** set its review state to Not yet verified, empty legal-review-answer.f.verified-by and legal-review-answer.f.verified-on, and leave its value, empty kind, reasoning, citations, flag and unreadable mark as they are.

```rule
id: legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-answer.f.needs-review, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.unverify.x.matt-unverifies-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md "Clicking **Verified** sets **Not yet verified**; the answer keeps its value."
```

Whether the Needs review mark Clavia once put on the answer comes back is
legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify.

#### legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification · Verification removed shows with Undo, and History gets one line
**When** a person takes a verification off, **the system shall** confirm it in the one message area with legal-review-answer.unverify.t.verification-removed and its Undo (legal-review-table.r.messages-appear-as-in-intake), and add legal-review-answer.unverify.t.history-removed-the-verification to the answer's History.

```rule
id: legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification
ears: event
uses: [legal-review-answer.f.review-state, legal-review-table.r.messages-appear-as-in-intake, legal-review-answer.r.an-answer-keeps-a-history-of-every-act]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.unverify.x.matt-unverifies-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md " with Undo. History: "
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Unverify"
```

#### legal-review-answer.unverify.r.undo-verifies-it-again · Undo puts the verification back
**When** a person presses Undo on the Verification removed message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that sets only that answer Verified again, by the person and on the date it had before.

```rule
id: legal-review-answer.unverify.r.undo-verifies-it-again
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.unverify.x.matt-undoes-the-unverify]
sources:
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Unverify"
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
```

#### legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify · The Needs review mark after an unverify
**When** an answer that Clavia had marked Needs review is verified and then unverified, **the system shall** not show the mark again, since a person has looked: the answer is Not yet verified with no Needs review mark; the answer is in the review queue only when it carries the mark (legal-review-answer.c.is-in-the-queue).

```rule
id: legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify
ears: event
uses: [legal-review-answer.f.needs-review, legal-review-answer.c.is-in-the-queue]
cases: []
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.unverify.x.the-mark-after-unverify]
sources:
  - pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified. Verifying, editing or flagging it ends the mark."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

## 3. Examples

```example
id: legal-review-answer.unverify.x.matt-unverifies-pylon
rules: [legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified, legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification]
case: happy path
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace on 26 Oct; Matt has Edit
when: Matt hovers Verified on its card (Verified · click to unverify) and clicks it
then:
  - the card shows Verify again; the answer still reads 1 Mar 2027 with its reasoning
  - the message Verification removed shows with Undo
  - History's newest line reads You removed the verification
  - read back: Grace reloads the table; Pylon's Renewal date cell shows the answer with no Verified mark, and the progress line counts one fewer verified
proof: none
```

```example
id: legal-review-answer.unverify.x.matt-undoes-the-unverify
rules: [legal-review-answer.unverify.r.undo-verifies-it-again]
case: time
states: [legal-review-answer.s.verified]
given:
  - Matt has just removed Grace's verification of Pylon's Renewal date
when: Matt presses Undo 5 seconds later
then:
  - the answer is Verified again, by Grace on 26 Oct, not by Matt today
  - read back: Matt reopens the card; it shows Verified, and History names Grace as the one who verified it
proof: none
```

```example
id: legal-review-answer.unverify.x.the-mark-after-unverify
rules: [legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify]
case: n/a: an open choice
states: [legal-review-answer.s.not-yet-verified]
given:
  - Clavia marked Brightline's Liability cap Needs review; Lena verified it, which ended the mark
when: Matt removes the verification
then:
  - the answer is Not yet verified with no Needs review mark, and it is not in the review queue
  - read back: Matt opens review mode; Brightline's Liability cap is not in the queue
proof: none
```

## 4. Ripple
None: an unverify changes only the answer's own review fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.unverify.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.unverify.k.copy | copy | n/a: an unverify copies nothing, and a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.unverify.k.outside | outside | n/a: it changes one answer in the app; nothing is sent and no one is notified, the person who verified it included |
| legal-review-answer.unverify.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.unverify.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.unverify.k.time | time | legal-review-answer.unverify.r.undo-verifies-it-again |
| legal-review-answer.unverify.k.empty-input | empty-input | n/a: it takes no input; it acts on the Verified answer it is pressed on, and Verified shows only on a Verified answer |
| legal-review-answer.unverify.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.unverify.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.unverify.k.read-cap | read-cap | n/a: it reads one answer and its one row, to know who may act; no list of rows is read |
| legal-review-answer.unverify.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.unverify.t.click-to-unverify | screen.review-cell-card.verified | Verified · click to unverify | the answer is Verified; clicking sets it back to Not yet verified and keeps its value | legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | n/a: no code yet |
| legal-review-answer.unverify.t.verification-removed | screen.review-cell-card.verified | Verification removed | the answer is Not yet verified again, its value unchanged; Undo for 10 seconds verifies it again, by whoever had verified it | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | n/a: no code yet |
| legal-review-answer.unverify.t.history-removed-the-verification | screen.review-side-panel.tab-history | removed the verification | History's line, after the person's name, for taking the verification off | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-unverify-and-needs-review
blocks: [legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify]
ask: Clavia marked an answer Needs review; a person verified it, which ended the mark; then someone removes the verification. Does the Needs review mark come back, putting the answer in the review queue again?
options: [no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark (recommended) | yes: the mark comes back, and the answer is in the queue again]
recommended: no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark
default_if_no_answer: no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark, carried into legal-review-answer.remove-flag.r.no-message-and-no-undo, legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify
```

The request says verifying ends the mark and says nothing of an unverify.
