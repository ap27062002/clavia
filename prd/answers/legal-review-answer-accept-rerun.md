---
id: book.answer-legal-review-answer-accept-rerun
kind: generated
title: What happens when someone does this: Accept a re-run's different answer
status: generated
---

# What happens when: Accept a re-run's different answer

Action `legal-review-answer.accept-rerun`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/accept-rerun.md](../part-10-review-tables/legal-review-answer/accept-rerun.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Accept ✓, under Re-run found a different answer" on Cell card (ours: the outcome line under the answer, after a re-run found a different answer for a verified or hand-edited one); "Accept ✓" on Document view (ours: an open entry's re-run outcome line); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the accepted the re-run <new> in place of <old> kind on Answer history events; the undid the re-run and went back to <old> kind on Answer history events; the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell; the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer.
- **Where the code starts it:** `screen.review-cell-card.accept`, `screen.review-document-view.entry-accept`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

When a re-run read a verified or hand-edited answer differently, the new reading waits under the answer with
Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits). A person who may edit
the answer presses Accept, in the card, on the answer's entry in the document view or in review mode. The new
reading becomes the answer, with its own reasoning, Not yet verified, and "Answer updated" with Undo follows.
History says what was accepted in place of what. Clavia never accepts for a person. Rejecting is
legal-review-answer.reject-rerun. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/accept-rerun.md](../part-10-review-tables/legal-review-answer/accept-rerun.md))

## 2. Rules it follows

#### legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer · Accept makes the new reading the answer, Not yet verified
**When** a person who may review the row presses Accept under a waiting re-run reading, **the system shall** make that reading the answer with its own reasoning, citations and Needs review mark, keep it as Clavia's reading, clear the edited-by-hand mark, set it Not yet verified with no one recorded as having verified it (a flag on it stays, legal-review-answer.reread.r.a-flag-survives-a-rerun), empty legal-review-answer.f.waiting-reading, set the outcome to updated, write the History line legal-review-answer.accept-rerun.t.history-accepted, and show legal-review-answer.reread.t.answer-updated with Undo; the unreadable mark stays as it is.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.accept-rerun.x.grace-accepts-1-apr: Given Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace; a re-run's 1 Apr 2027 waits under it with Accept and Reject; Notice deadline mentions @Renewal date; Pylon's Notice deadline is Not yet verified. When Grace presses Accept on the card. Then the answer reads 1 Apr 2027 with the new reading's reasoning, Not yet verified; Accept and Reject are gone; Answer updated shows with Undo; History's newest line reads You accepted the re-run 1 Apr 2027 in place of 1 Mar 2027; Pylon's Notice deadline gets the Needs review mark; read back: Matt reloads the table; the cell shows 1 Apr 2027 with no Verified mark, and the progress line counts one fewer verified.

#### legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer · Undo after an Accept goes back to the old answer
**When** a person presses Undo on the Answer updated message that follows an Accept, while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** put back only that answer as it was before the Accept, verified or edited as it was, with the new reading waiting under it again with Accept and Reject, and write the History line legal-review-answer.reread.t.history-undid-rerun.
- Status: decided.
- Example legal-review-answer.accept-rerun.x.grace-undoes-the-accept: Given Grace has just accepted 1 Apr 2027 over her verified 1 Mar 2027. When Grace presses Undo. Then the answer reads 1 Mar 2027, Verified by Grace, and 1 Apr 2027 waits under it again with Accept and Reject; read back: Grace reopens the card; History's newest line reads You undid the re-run and went back to 1 Mar 2027.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- accepted the re-run <new> in place of <old> (kind.legal-review-answer-event.accepted-rerun): the accepted the re-run <new> in place of <old> kind on Answer history events. Home: [kind.legal-review-answer-event.accepted-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).
- undid the re-run and went back to <old> (kind.legal-review-answer-event.undid-rerun): the undid the re-run and went back to <old> kind on Answer history events. Home: [kind.legal-review-answer-event.undid-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Not yet verified — Clavia read it and no one has checked it (kind.legal-review-cell-status.not-yet-verified): the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-yet-verified](../part-10-review-tables/kinds-legal-review-cell-status.md).
- A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) (kind.legal-review-rerun-outcome.different): the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer. Home: [kind.legal-review-rerun-outcome.different](../part-10-review-tables/kinds-legal-review-rerun-outcome.md).

History types it writes, and the triggers that listen to them:

- accepted the re-run <new> in place of <old> (kind.legal-review-answer-event.accepted-rerun). Triggers that listen: none.
- undid the re-run and went back to <old> (kind.legal-review-answer-event.undid-rerun). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type accepted the re-run <new> in place of <old> (kind.legal-review-answer-event.accepted-rerun); see [kind.legal-review-answer-event.accepted-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type undid the re-run and went back to <old> (kind.legal-review-answer-event.undid-rerun); see [kind.legal-review-answer-event.undid-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing; a waiting reading is never copied, and a duplicated table reads its answers from the start.
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, Accept takes no input; it shows only under a waiting reading, an empty one (Not found, Not applicable) included.
- **outside**: n/a, it changes one answer in the app; nothing is sent and no one is notified.
- **read-cap**: n/a, it reads one answer and its one row; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer](../part-10-review-tables/legal-review-answer/accept-rerun.md) · Undo after an Accept goes back to the old answer (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-side-panel.tab-history shows: accepted the re-run <new> in place of <old>. What really happens: History's line for an Accept: the re-run's reading is the answer now, in place of the answer that had been verified or edited (rule [legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer](../part-10-review-tables/legal-review-answer/accept-rerun.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
