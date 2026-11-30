---
id: book.answer-legal-review-answer-reject-rerun
kind: generated
title: What happens when someone does this: Reject a re-run's different answer
status: generated
---

# What happens when: Reject a re-run's different answer

Action `legal-review-answer.reject-rerun`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/reject-rerun.md](../part-10-review-tables/legal-review-answer/reject-rerun.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Reject ✕" on Cell card (ours: the outcome line, after Accept); "Reject ✕" on Document view (ours: an open entry's re-run outcome line, after Accept); the kept <old> over the re-run <new> kind on Answer history events; the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer.
- **Where the code starts it:** `screen.review-cell-card.reject`, `screen.review-document-view.entry-reject`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Reject is the other choice under a re-run's different reading of a verified or hand-edited answer, offered to
the same people as Accept and in the same three places. The answer stays exactly as it
was, verified or edited, and the new reading is dropped. History says what was kept over what. Clavia never rejects
for a person. Accepting is legal-review-answer.accept-rerun. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/reject-rerun.md](../part-10-review-tables/legal-review-answer/reject-rerun.md))

## 2. Rules it follows

#### legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading · Reject keeps the answer and drops the new reading
**When** a person who may review the row presses Reject under a waiting re-run reading, **the system shall** leave the answer, its value, review state, verification, flag, reasoning, citations, Needs review and unreadable marks as they were, empty legal-review-answer.f.waiting-reading so Accept and Reject go, and write the History line legal-review-answer.reject-rerun.t.history-kept.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.reject-rerun.x.grace-keeps-1-mar: Given Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace; a re-run's 1 Apr 2027 waits under it. When Grace presses Reject on its entry in the document view. Then the answer still reads 1 Mar 2027, Verified by Grace; Accept, Reject and 1 Apr 2027 are gone; on the recommended option no message shows; read back: Matt reloads the table and opens the card; it shows 1 Mar 2027 with no waiting reading, and History's newest line reads Grace kept 1 Mar 2027 over the re-run 1 Apr 2027.

#### legal-review-answer.reject-rerun.r.no-message-after-a-reject · A Reject shows no message
**When** a Reject is done, **the system shall** show no message and offer no Undo, as q.legal-review-answer-reject-message settles.
- Status: unknown; open: q.legal-review-answer-reject-message.
- Example legal-review-answer.reject-rerun.x.grace-keeps-1-mar: Given Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace; a re-run's 1 Apr 2027 waits under it. When Grace presses Reject on its entry in the document view. Then the answer still reads 1 Mar 2027, Verified by Grace; Accept, Reject and 1 Apr 2027 are gone; on the recommended option no message shows; read back: Matt reloads the table and opens the card; it shows 1 Mar 2027 with no waiting reading, and History's newest line reads Grace kept 1 Mar 2027 over the re-run 1 Apr 2027.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- kept <old> over the re-run <new> (kind.legal-review-answer-event.kept-over-rerun): the kept <old> over the re-run <new> kind on Answer history events. Home: [kind.legal-review-answer-event.kept-over-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) (kind.legal-review-rerun-outcome.different): the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer. Home: [kind.legal-review-rerun-outcome.different](../part-10-review-tables/kinds-legal-review-rerun-outcome.md).

History types it writes, and the triggers that listen to them:

- kept <old> over the re-run <new> (kind.legal-review-answer-event.kept-over-rerun). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type kept <old> over the re-run <new> (kind.legal-review-answer-event.kept-over-rerun); see [kind.legal-review-answer-event.kept-over-rerun](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing; a waiting reading is never copied.
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, Reject takes no input; it shows only under a waiting reading.
- **outside**: n/a, it changes one answer in the app; nothing is sent and no one is notified.
- **read-cap**: n/a, it reads one answer and its one row; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.reject-rerun.r.no-message-after-a-reject](../part-10-review-tables/legal-review-answer/reject-rerun.md) · A Reject shows no message (unknown; open: q.legal-review-answer-reject-message).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-side-panel.tab-history shows: kept <old> over the re-run <new>. What really happens: History's line for a Reject: the answer stayed as it was and the re-run's reading was dropped (rule [legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading](../part-10-review-tables/legal-review-answer/reject-rerun.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-reject-message](../part-10-review-tables/legal-review-answer/reject-rerun.md) (two-way door, open): After Reject under a re-run's different answer, does a message show, with an Undo that brings the new reading back to wait again? The request gives Accept a message with Undo and says nothing for Reject. If no answer: no message and no Undo; the reading is gone, and another re-run reads it again.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
