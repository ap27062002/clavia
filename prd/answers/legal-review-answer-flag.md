---
id: book.answer-legal-review-answer-flag
kind: generated
title: What happens when someone does this: Flag an answer
status: generated
---

# What happens when: Flag an answer

Action `legal-review-answer.flag`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/flag.md](../part-10-review-tables/legal-review-answer/flag.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Flag" on Cell card (ours: the card's header tools, after Verify; on a verified answer too); "Flag, on hover of a closed entry or in an open one" on Document view (ours: each answer entry, after Verify); the flagged it kind on Answer history events; the flagged it and removed the verification kind on Answer history events; the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.flag`, `screen.review-document-view.entry-flag`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person who may review the row presses Flag on an answer they think is wrong or risky, in its card or on its
entry in the answers panel. Any answer can be flagged, verified or not: the answer becomes Flagged, and a
verification on it is removed (one review state at a time). The card's comment box takes focus so the person can
say why; a comment sent then carries the tag Flagged (legal-review-comment.add). No message shows. Clicking
Flagged again is legal-review-answer.remove-flag, which has its own control. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/flag.md](../part-10-review-tables/legal-review-answer/flag.md))

## 2. Rules it follows

#### legal-review-answer.flag.r.answer-verified-not-sets-flagged-opens · Flag sets Flagged on any answer
**When** a person who may review the row presses Flag on an answer, verified or not, **the system shall** set its review state to Flagged, record the person as legal-review-answer.f.flagged-by, end its Needs review mark, leave its value, empty kind, reasoning, citations and unreadable mark as they are, and show no message.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.flag.x.matt-flags-brightline: Given Brightline's Liability cap reads 12 months of fees, Not yet verified with Needs review; Matt has Edit. When Matt presses Flag on its card, types the cap looks wrong, and presses Enter. Then the card shows Flagged (hover Flagged · click to remove the flag); no message shows; the Needs review mark is gone; the comment box took focus with Say why you flagged it (optional), and the sent thread is tagged Flagged; History reads You commented and You flagged it; read back: Grace reloads the table; the cell shows the Flagged mark and a comment mark, and the progress line counts 1 flagged.

#### legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state · Flagging a verified answer removes the verification
**When** a person flags a Verified answer, **the system shall** empty legal-review-answer.f.verified-by and legal-review-answer.f.verified-on, so the answer holds one review state, Flagged, and write the History line legal-review-answer.flag.t.history-flagged-and-removed-the-verification; a flag on an answer that was not verified writes legal-review-answer.flag.t.history-flagged.
- Status: decided.
- Example legal-review-answer.flag.x.grace-flags-a-verified-answer: Given Pylon MSA's Notice period is Verified by Lena. When Grace opens its card, sees Flag beside Verified, and presses Flag without typing a comment. Then the answer is Flagged and no longer Verified; no one is recorded as having verified it; read back: Lena reopens the card; it shows Flagged and Verify, and History's newest line reads Grace flagged it and removed the verification.
- Example legal-review-answer.flag.x.matt-flags-brightline: Given Brightline's Liability cap reads 12 months of fees, Not yet verified with Needs review; Matt has Edit. When Matt presses Flag on its card, types the cap looks wrong, and presses Enter. Then the card shows Flagged (hover Flagged · click to remove the flag); no message shows; the Needs review mark is gone; the comment box took focus with Say why you flagged it (optional), and the sent thread is tagged Flagged; History reads You commented and You flagged it; read back: Grace reloads the table; the cell shows the Flagged mark and a comment mark, and the progress line counts 1 flagged.

#### legal-review-answer.flag.r.shown-on-a-verified-answer-too · Flag shows on a verified answer too
**While** an answer is Verified, **the system shall** still show Flag in its card and on its entry in the answers panel, to who may review the row; it is never shown on an Unreadable cell (legal-review-answer.r.unreadable-cells-are-not-reviewed).
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.flag.x.grace-flags-a-verified-answer: Given Pylon MSA's Notice period is Verified by Lena. When Grace opens its card, sees Flag beside Verified, and presses Flag without typing a comment. Then the answer is Flagged and no longer Verified; no one is recorded as having verified it; read back: Lena reopens the card; it shows Flagged and Verify, and History's newest line reads Grace flagged it and removed the verification.

#### legal-review-answer.flag.r.flag-opens-the-comment-box · Flag opens the comment box
**When** an answer is flagged from its card, **the system shall** give the card's comment box focus with legal-review-answer.flag.t.say-why; a comment sent from it then is a thread tagged Flagged (legal-review-comment.f.flag-reason), and sending nothing leaves the flag without a comment.
- Status: decided.
- Example legal-review-answer.flag.x.matt-flags-brightline: Given Brightline's Liability cap reads 12 months of fees, Not yet verified with Needs review; Matt has Edit. When Matt presses Flag on its card, types the cap looks wrong, and presses Enter. Then the card shows Flagged (hover Flagged · click to remove the flag); no message shows; the Needs review mark is gone; the comment box took focus with Say why you flagged it (optional), and the sent thread is tagged Flagged; History reads You commented and You flagged it; read back: Grace reloads the table; the cell shows the Flagged mark and a comment mark, and the progress line counts 1 flagged.

#### legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue · In review mode, a flagged answer stays in the queue
**While** a person is in review mode, **when** they flag an answer, **the system shall** keep the answer in the queue (legal-review-answer.c.is-in-the-queue), open the comment box, and not move on; Next moves them on.
- Status: decided.
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-answer.flag.x.lena-flags-in-review-mode: Given Lena is in review mode on Pylon MSA's Notice period, the first of two answers in her queue. When Lena presses Flag, then Next. Then after Flag the answer is Flagged, the comment box opens, and the panel stays on it; Next moves her to the second answer; read back: Lena presses Previous; the flagged Notice period is still in her queue, shown with its flag.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- flagged it (kind.legal-review-answer-event.flagged): the flagged it kind on Answer history events. Home: [kind.legal-review-answer-event.flagged](../part-10-review-tables/kinds-legal-review-answer-event.md).
- flagged it and removed the verification (kind.legal-review-answer-event.flagged-and-removed-the-verification): the flagged it and removed the verification kind on Answer history events. Home: [kind.legal-review-answer-event.flagged-and-removed-the-verification](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Flagged — a person thinks the answer is wrong or risky and wants it looked at (kind.legal-review-cell-status.flagged): the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.flagged](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- flagged it (kind.legal-review-answer-event.flagged). Triggers that listen: none.
- flagged it and removed the verification (kind.legal-review-answer-event.flagged-and-removed-the-verification). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type flagged it (kind.legal-review-answer-event.flagged); see [kind.legal-review-answer-event.flagged](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type flagged it and removed the verification (kind.legal-review-answer-event.flagged-and-removed-the-verification); see [kind.legal-review-answer-event.flagged-and-removed-the-verification](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a flag is never copied; a duplicated table copies no flags (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: [legal-review-answer.flag.r.flag-opens-the-comment-box](../part-10-review-tables/legal-review-answer/flag.md) · Flag opens the comment box (decided).
- **outside**: n/a, a flag changes one answer in the app and notifies no one; only an @mention in the comment sent with it notifies (legal-review-comment.add).
- **read-cap**: n/a, it reads one answer and its one row, to know who may act; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: n/a, a flag stays until someone removes it, verifies or edits the answer; a re-run keeps it (legal-review-answer.reread.r.a-flag-survives-a-rerun), and no timer takes it off.
- **unreadable**: [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.comment-box shows: Say why you flagged it (optional). What really happens: the flag is already set; a comment sent now becomes a thread tagged Flagged, and sending none leaves the flag as it is (rule [legal-review-answer.flag.r.flag-opens-the-comment-box](../part-10-review-tables/legal-review-answer/flag.md)).
- screen.review-side-panel.tab-history shows: flagged it. What really happens: History's line for a flag on an answer that was not verified (rule [legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state](../part-10-review-tables/legal-review-answer/flag.md)).
- screen.review-side-panel.tab-history shows: flagged it and removed the verification. What really happens: History's line for a flag on a Verified answer: the answer is Flagged and its verification is gone (rule [legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state](../part-10-review-tables/legal-review-answer/flag.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- [legal-review-answer.reread.r.a-flag-survives-a-rerun](../part-10-review-tables/legal-review-answer/reread.md) · A flag survives a re-run (decided).
- [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
