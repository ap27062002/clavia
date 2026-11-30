---
id: book.answer-legal-review-answer-unverify
kind: generated
title: What happens when someone does this: Take the verification off an answer
status: generated
---

# What happens when: Take the verification off an answer

Action `legal-review-answer.unverify`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/unverify.md](../part-10-review-tables/legal-review-answer/unverify.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Verified (Verified · click to unverify)" on Cell card (ours: the card's header tools, first, in Verify's place on a verified answer); "Verified" on Document view (ours: an open entry, in Verify's place on a verified answer); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the removed the verification kind on Answer history events; the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.verified`, `screen.review-document-view.entry-verified`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person who may review the row clicks Verified on a Verified answer, in its card or on its open entry in the
answers panel ("Verified · click to unverify"). The answer goes back to Not yet verified and keeps its value; who
verified it and when are emptied. "Verification removed" shows with Undo, and History gets one line. Verified is
the same place on screen as Verify, shown in its pressed state, so it has its own control id
(screen.review-cell-card.verified). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/unverify.md](../part-10-review-tables/legal-review-answer/unverify.md))

## 2. Rules it follows

#### legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified · Clicking Verified sets Not yet verified
**When** a person who may review the row clicks Verified on an answer, **the system shall** set its review state to Not yet verified, empty legal-review-answer.f.verified-by and legal-review-answer.f.verified-on, and leave its value, empty kind, reasoning, citations, flag and unreadable mark as they are.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.unverify.x.matt-unverifies-pylon: Given Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace on 26 Oct; Matt has Edit. When Matt hovers Verified on its card (Verified · click to unverify) and clicks it. Then the card shows Verify again; the answer still reads 1 Mar 2027 with its reasoning; the message Verification removed shows with Undo; History's newest line reads You removed the verification; read back: Grace reloads the table; Pylon's Renewal date cell shows the answer with no Verified mark, and the progress line counts one fewer verified.

#### legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification · Verification removed shows with Undo, and History gets one line
**When** a person takes a verification off, **the system shall** confirm it in the one message area with legal-review-answer.unverify.t.verification-removed and its Undo (legal-review-table.r.messages-appear-as-in-intake), and add legal-review-answer.unverify.t.history-removed-the-verification to the answer's History.
- Status: decided.
- Example legal-review-answer.unverify.x.matt-unverifies-pylon: Given Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace on 26 Oct; Matt has Edit. When Matt hovers Verified on its card (Verified · click to unverify) and clicks it. Then the card shows Verify again; the answer still reads 1 Mar 2027 with its reasoning; the message Verification removed shows with Undo; History's newest line reads You removed the verification; read back: Grace reloads the table; Pylon's Renewal date cell shows the answer with no Verified mark, and the progress line counts one fewer verified.

#### legal-review-answer.unverify.r.undo-verifies-it-again · Undo puts the verification back
**When** a person presses Undo on the Verification removed message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that sets only that answer Verified again, by the person and on the date it had before.
- Status: decided.
- Example legal-review-answer.unverify.x.matt-undoes-the-unverify: Given Matt has just removed Grace's verification of Pylon's Renewal date. When Matt presses Undo 5 seconds later. Then the answer is Verified again, by Grace on 26 Oct, not by Matt today; read back: Matt reopens the card; it shows Verified, and History names Grace as the one who verified it.

#### legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify · The Needs review mark after an unverify
**When** an answer that Clavia had marked Needs review is verified and then unverified, **the system shall** show or not show the mark again as q.legal-review-answer-unverify-and-needs-review settles; the answer is in the review queue only when it carries the mark (legal-review-answer.c.is-in-the-queue).
- Status: unknown; open: q.legal-review-answer-unverify-and-needs-review.
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-answer.unverify.x.the-mark-after-unverify: Given Clavia marked Brightline's Liability cap Needs review; Lena verified it, which ended the mark. When Matt removes the verification. Then on the recommended option, the answer is Not yet verified with no Needs review mark, and it is not in the review queue; read back: Matt opens review mode; Brightline's Liability cap is not in the queue.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- removed the verification (kind.legal-review-answer-event.removed-the-verification): the removed the verification kind on Answer history events. Home: [kind.legal-review-answer-event.removed-the-verification](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Not yet verified — Clavia read it and no one has checked it (kind.legal-review-cell-status.not-yet-verified): the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-yet-verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- removed the verification (kind.legal-review-answer-event.removed-the-verification). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type removed the verification (kind.legal-review-answer-event.removed-the-verification); see [kind.legal-review-answer-event.removed-the-verification](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, an unverify copies nothing, and a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, it takes no input; it acts on the Verified answer it is pressed on, and Verified shows only on a Verified answer.
- **outside**: n/a, it changes one answer in the app; nothing is sent and no one is notified, the person who verified it included.
- **read-cap**: n/a, it reads one answer and its one row, to know who may act; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.unverify.r.undo-verifies-it-again](../part-10-review-tables/legal-review-answer/unverify.md) · Undo puts the verification back (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.verified shows: Verified · click to unverify. What really happens: the answer is Verified; clicking sets it back to Not yet verified and keeps its value (rule [legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified](../part-10-review-tables/legal-review-answer/unverify.md)).
- screen.review-cell-card.verified shows: Verification removed. What really happens: the answer is Not yet verified again, its value unchanged; Undo for 10 seconds verifies it again, by whoever had verified it (rule [legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification](../part-10-review-tables/legal-review-answer/unverify.md)).
- screen.review-side-panel.tab-history shows: removed the verification. What really happens: History's line, after the person's name, for taking the verification off (rule [legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification](../part-10-review-tables/legal-review-answer/unverify.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.
- [q.legal-review-answer-unverify-and-needs-review](../part-10-review-tables/legal-review-answer/unverify.md) (two-way door, open): Clavia marked an answer Needs review; a person verified it, which ended the mark; then someone removes the verification. Does the Needs review mark come back, putting the answer in the review queue again? If no answer: no: the mark stays ended, since a person has looked; the answer is Not yet verified with no mark.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
