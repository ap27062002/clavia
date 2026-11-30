---
id: book.answer-legal-review-answer-remove-flag
kind: generated
title: What happens when someone does this: Remove the flag from an answer
status: generated
---

# What happens when: Remove the flag from an answer

Action `legal-review-answer.remove-flag`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/remove-flag.md](../part-10-review-tables/legal-review-answer/remove-flag.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Flagged (Flagged · click to remove the flag)" on Cell card (ours: the card's header tools, in Flag's place on a flagged answer); "Flagged" on Document view (ours: an open entry, in Flag's place on a flagged answer); the removed the flag kind on Answer history events; the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell; the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.flagged`, `screen.review-document-view.entry-flagged`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person who may review the row clicks Flagged on a Flagged answer ("Flagged · click to remove the flag"), in its
card or on its open entry in the answers panel. The answer goes back to Not yet verified, keeping its value, and
History gets one line. The threads on it, the one tagged Flagged included, stay. Flagged is the same place on
screen as Flag, in its pressed state, so it has its own control id (screen.review-cell-card.flagged). Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/remove-flag.md](../part-10-review-tables/legal-review-answer/remove-flag.md))

## 2. Rules it follows

#### legal-review-answer.remove-flag.r.back-to-not-yet-verified · Removing the flag sets Not yet verified
**When** a person who may review the row clicks Flagged on an answer, **the system shall** set its review state to Not yet verified, empty legal-review-answer.f.flagged-by, write the History line legal-review-answer.remove-flag.t.history-removed-the-flag, and leave its value, empty kind, reasoning, citations, unreadable mark and comments as they are; it does not verify the answer.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.remove-flag.x.grace-removes-matts-flag: Given Brightline's Liability cap is Flagged by Matt, with his thread the cap looks wrong tagged Flagged. When Grace hovers Flagged on its card (Flagged · click to remove the flag) and clicks it. Then the card shows Flag and Verify again; the answer reads as before; on the recommended options no message shows and no Needs review mark comes back; Matt's thread stays, with its tag; read back: Matt reloads the table; the cell shows the answer with no Flagged mark, History's newest line reads Grace removed the flag, and the progress line counts one fewer flagged.

#### legal-review-answer.remove-flag.r.no-message-and-no-undo · Removing a flag shows no message
**When** a flag is removed, **the system shall** show no message and offer no Undo, as for a flag, the card showing Flag again at once; whether a Needs review mark Clavia had put on the answer shows again is q.legal-review-answer-unverify-and-needs-review.
- Status: unknown; open: q.legal-review-answer-unverify-and-needs-review, q.legal-review-answer-remove-flag-message.
- Example legal-review-answer.remove-flag.x.grace-removes-matts-flag: Given Brightline's Liability cap is Flagged by Matt, with his thread the cap looks wrong tagged Flagged. When Grace hovers Flagged on its card (Flagged · click to remove the flag) and clicks it. Then the card shows Flag and Verify again; the answer reads as before; on the recommended options no message shows and no Needs review mark comes back; Matt's thread stays, with its tag; read back: Matt reloads the table; the cell shows the answer with no Flagged mark, History's newest line reads Grace removed the flag, and the progress line counts one fewer flagged.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- removed the flag (kind.legal-review-answer-event.removed-the-flag): the removed the flag kind on Answer history events. Home: [kind.legal-review-answer-event.removed-the-flag](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Flagged — a person thinks the answer is wrong or risky and wants it looked at (kind.legal-review-cell-status.flagged): the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.flagged](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not yet verified — Clavia read it and no one has checked it (kind.legal-review-cell-status.not-yet-verified): the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-yet-verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- removed the flag (kind.legal-review-answer-event.removed-the-flag). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type removed the flag (kind.legal-review-answer-event.removed-the-flag); see [kind.legal-review-answer-event.removed-the-flag](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing, and a duplicated table copies no flags (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, it takes no input; it acts on the Flagged answer it is pressed on, and Flagged shows only on a Flagged answer.
- **outside**: n/a, it changes one answer in the app and notifies no one, the person who flagged it included.
- **read-cap**: n/a, it reads one answer and its one row, to know who may act; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.remove-flag.r.no-message-and-no-undo](../part-10-review-tables/legal-review-answer/remove-flag.md) · Removing a flag shows no message (unknown; open: q.legal-review-answer-unverify-and-needs-review, q.legal-review-answer-remove-flag-message).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.flagged shows: Flagged · click to remove the flag. What really happens: the answer is Flagged; clicking sets it back to Not yet verified, without verifying it (rule [legal-review-answer.remove-flag.r.back-to-not-yet-verified](../part-10-review-tables/legal-review-answer/remove-flag.md)).
- screen.review-side-panel.tab-history shows: removed the flag. What really happens: History's line, after the person's name, for taking a flag off (rule [legal-review-answer.remove-flag.r.back-to-not-yet-verified](../part-10-review-tables/legal-review-answer/remove-flag.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-remove-flag-message](../part-10-review-tables/legal-review-answer/remove-flag.md) (two-way door, open): When a person removes a flag (clicks Flagged), does a message show, and is there an Undo? A flag itself shows no message; the request's message list has no row for removing one. If no answer: no message and no Undo, as for a flag; the card shows Flag again at once.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.
- [q.legal-review-answer-unverify-and-needs-review](../part-10-review-tables/legal-review-answer/unverify.md) (two-way door, open): Clavia marked an answer Needs review; a person verified it, which ended the mark; then someone removes the verification. Does the Needs review mark come back, putting the answer in the review queue again? If no answer: no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
