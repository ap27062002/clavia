---
id: legal-review-answer.flag
kind: action
thing: legal-review-answer
verb: update
title: Flag an answer
feature: feat.review-table-review.scope.flag
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.flag, screen.review-document-view.entry-flag]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.flagged, kind.legal-review-answer-event.flagged-and-removed-the-verification]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Flag an answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-flag.md](../../answers/legal-review-answer-flag.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row presses Flag on an answer they think is wrong or risky, in its card or on its
entry in the answers panel. Any answer can be flagged, verified or not: the answer becomes Flagged, and a
verification on it is removed (one review state at a time). The card's comment box takes focus so the person can
say why; a comment sent then carries the tag Flagged (legal-review-comment.add). No message shows. Clicking
Flagged again is legal-review-answer.remove-flag, which has its own control. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.flag.r.answer-verified-not-sets-flagged-opens · Flag sets Flagged on any answer
**When** a person who may review the row presses Flag on an answer, verified or not, **the system shall** set its review state to Flagged, record the person as legal-review-answer.f.flagged-by, end its Needs review mark, leave its value, empty kind, reasoning, citations and unreadable mark as they are, and show no message.

```rule
id: legal-review-answer.flag.r.answer-verified-not-sets-flagged-opens
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.flag.x.matt-flags-brightline]
sources:
  - pm:request-2026-11-30-review-tables.md "On any answer, verified or not. Sets **Flagged**"
  - pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified. Verifying, editing or flagging it ends the mark."
```

A flag has no Undo, since no message shows: it is taken off with Remove the flag
(legal-review-answer.remove-flag.r.back-to-not-yet-verified) or by verifying or editing the answer. Who flagged
it is shown as legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table says.

#### legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state · Flagging a verified answer removes the verification
**When** a person flags a Verified answer, **the system shall** empty legal-review-answer.f.verified-by and legal-review-answer.f.verified-on, so the answer holds one review state, Flagged, and write the History line legal-review-answer.flag.t.history-flagged-and-removed-the-verification; a flag on an answer that was not verified writes legal-review-answer.flag.t.history-flagged.

```rule
id: legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.r.one-review-state-at-a-time, legal-review-answer.r.an-answer-keeps-a-history-of-every-act]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.flag.x.grace-flags-a-verified-answer, legal-review-answer.flag.x.matt-flags-brightline]
sources:
  - pm:request-2026-11-30-review-tables.md "- Flagging a **verified** answer removes the verification (one state at a time). History: "
  - pm:request-2026-11-30-review-tables.md "- S8 Flag shows on a verified answer; flagging removes the verification."
```

#### legal-review-answer.flag.r.shown-on-a-verified-answer-too · Flag shows on a verified answer too
**While** an answer is Verified, **the system shall** still show Flag in its card and on its entry in the answers panel, to who may review the row; it is never shown on an Unreadable cell (legal-review-answer.r.unreadable-cells-are-not-reviewed).

```rule
id: legal-review-answer.flag.r.shown-on-a-verified-answer-too
ears: state
uses: [legal-review-answer.f.review-state, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.flag.x.grace-flags-a-verified-answer]
sources:
  - pm:request-2026-11-30-review-tables.md "Shown on a verified answer too; flagging it removes the verification (19.3)."
  - pm:request-2026-11-30-review-tables.md "- S8 Flag shows on a verified answer; flagging removes the verification."
```

The decisions log's E3 said Flag is not offered on a verified answer; S8 and the description, the later word,
replace it.

#### legal-review-answer.flag.r.flag-opens-the-comment-box · Flag opens the comment box
**When** an answer is flagged from its card, **the system shall** give the card's comment box focus with legal-review-answer.flag.t.say-why; a comment sent from it then is a thread tagged Flagged (legal-review-comment.f.flag-reason), and sending nothing leaves the flag without a comment.

```rule
id: legal-review-answer.flag.r.flag-opens-the-comment-box
ears: event
uses: [legal-review-comment.f.flag-reason, legal-review-comment.add]
cases: [empty-input]
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.flag.x.matt-flags-brightline]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Say why you flagged it (optional)"
  - pm:request-2026-11-30-review-tables.md "- After **Flag**, the box takes focus with "
  - pm:request-2026-11-30-review-tables.md " A comment sent then is shown in the thread with the tag "
```

The words in the box say the reason is optional. The document view has no comments
(legal-review-comment.r.the-document-view-has-no-comments), so a flag from the answers panel opens no box.

#### legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue · In review mode, a flagged answer stays in the queue
**While** a person is in review mode, **when** they flag an answer, **the system shall** keep the answer in the queue (legal-review-answer.c.is-in-the-queue), open the comment box, and not move on; picking another document in the documents list or the document name ▾ moves them on, as there is no Next (legal-review-answer.r.review-mode-moves-by-the-documents-list).

```rule
id: legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue
ears: complex
uses: [legal-review-answer.c.is-in-the-queue, legal-review-answer.r.review-mode-moves-by-the-documents-list]
cases: []
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.flag.x.lena-flags-in-review-mode]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "the document view's Previous, Next and Done"
  - pm:request-2026-11-30-review-tables.md "- **Flag** — flagged, the comment box opens; **Next** moves on. The answer stays in the queue."
```

## 3. Examples

```example
id: legal-review-answer.flag.x.matt-flags-brightline
rules: [legal-review-answer.flag.r.answer-verified-not-sets-flagged-opens, legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state, legal-review-answer.flag.r.flag-opens-the-comment-box]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
given:
  - Brightline's Liability cap reads 12 months of fees, Not yet verified with Needs review; Matt has Edit
when: Matt presses Flag on its card, types the cap looks wrong, and presses Enter
then:
  - the card shows Flagged (hover Flagged · click to remove the flag); no message shows; the Needs review mark is gone
  - the comment box took focus with Say why you flagged it (optional), and the sent thread is tagged Flagged
  - History reads You commented and You flagged it
  - read back: Grace reloads the table; the cell shows the Flagged mark and a comment mark, and the footer counts 1 flagged
proof: none
```

```example
id: legal-review-answer.flag.x.grace-flags-a-verified-answer
rules: [legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state, legal-review-answer.flag.r.shown-on-a-verified-answer-too]
case: n/a: flag on a verified answer
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Pylon MSA's Notice period is Verified by Lena
when: Grace opens its card, sees Flag beside Verified, and presses Flag without typing a comment
then:
  - the answer is Flagged and no longer Verified; no one is recorded as having verified it
  - read back: Lena reopens the card; it shows Flagged and Verify, and History's newest line reads Grace flagged it and removed the verification
proof: none
```

```example
id: legal-review-answer.flag.x.lena-flags-in-review-mode
rules: [legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue]
case: n/a: review mode
states: [legal-review-answer.s.flagged]
given:
  - Lena is in review mode on Pylon MSA's Notice period, the first of two answers in her queue
when: Lena presses Flag, then picks Quill, the next document, in the documents list
then:
  - after Flag the answer is Flagged, the comment box opens, and the panel stays on it
  - picking Quill moves her to the second answer
  - read back: Lena picks Pylon MSA in the documents list again; the flagged Notice period is still in her queue, shown with its flag
proof: none
```

## 4. Ripple
None: a flag changes only the answer's own review fields and no link (legal-review-answer, section 6). The
comment sent with it is legal-review-comment.add's own write.

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.flag.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.flag.k.copy | copy | n/a: a flag is never copied; a duplicated table copies no flags (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.flag.k.outside | outside | n/a: a flag changes one answer in the app and notifies no one; only an @mention in the comment sent with it notifies (legal-review-comment.add) |
| legal-review-answer.flag.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.flag.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.flag.k.time | time | n/a: a flag stays until someone removes it, verifies or edits the answer; a re-run keeps it (legal-review-answer.reread.r.a-flag-survives-a-rerun), and no timer takes it off |
| legal-review-answer.flag.k.empty-input | empty-input | legal-review-answer.flag.r.flag-opens-the-comment-box |
| legal-review-answer.flag.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.flag.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.flag.k.read-cap | read-cap | n/a: it reads one answer and its one row, to know who may act; no list of rows is read |
| legal-review-answer.flag.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.flag.k.unreadable | unreadable | legal-review-answer.r.unreadable-cells-are-not-reviewed |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.flag.t.say-why | screen.review-cell-card.comment-box | Say why you flagged it (optional) | the flag is already set; a comment sent now becomes a thread tagged Flagged, and sending none leaves the flag as it is | legal-review-answer.flag.r.flag-opens-the-comment-box | n/a: no code yet |
| legal-review-answer.flag.t.history-flagged | screen.review-side-panel.tab-history | flagged it | History's line for a flag on an answer that was not verified | legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state | n/a: no code yet |
| legal-review-answer.flag.t.history-flagged-and-removed-the-verification | screen.review-side-panel.tab-history | flagged it and removed the verification | History's line for a flag on a Verified answer: the answer is Flagged and its verification is gone | legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state | n/a: no code yet |

## 8. Open questions
None on this page. Two acts at once and an act on a removed answer are open on legal-review-answer/00-about.md.
