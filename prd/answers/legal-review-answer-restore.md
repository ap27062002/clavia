---
id: book.answer-legal-review-answer-restore
kind: generated
title: What happens when someone does this: Restore an earlier answer from History
status: generated
---

# What happens when: Restore an earlier answer from History

Action `legal-review-answer.restore`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/restore.md](../part-10-review-tables/legal-review-answer/restore.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Restore this answer" on Comments and History panel (ours: under every earlier value in History that differs from the current one); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the restored <value> kind on Answer history events; the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-side-panel.restore`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In an answer's History (the Comments and History panel), Restore this answer sits under every earlier value that
differs from the current one, Clavia's first reading included, for who may review the row. Restoring puts that
value back as the answer, Not yet verified; when the value is one of Clavia's readings, its reasoning and
citations come back with it. "Restored <value>. It needs verifying again." shows with Undo, and History gets one
line. Answers that mention this column are then marked as for an edit (legal-review-answer.mark-a-mentioning-answer).
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/restore.md](../part-10-review-tables/legal-review-answer/restore.md))

## 2. Rules it follows

#### legal-review-answer.restore.r.history-restore-answer-sits-under-every · Restore sits under every earlier value that differs
**While** an answer's History is open, **the system shall** show Restore this answer under each earlier value that differs from the current answer, Clavia's first reading included, and under no line whose value is the current one.
- Status: decided.
- Example legal-review-answer.restore.x.grace-restores-clavias-reading: Given Pylon MSA's Notice period: Clavia found 60 days in clause 14.2; Matt edited it to 90 days, then Lena edited it to 45 days, Verified by Lena; Notice deadline mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace opens History and presses Restore this answer under Clavia's 60 days. Then Restore this answer showed under 60 days and under Matt's 90 days, and not under Lena's current 45 days; the answer reads 60 days, Not yet verified, with Clavia's reasoning for 60 days and [1] to clause 14.2; the message Restored 60 days. It needs verifying again. shows with Undo; History's newest line reads You restored 60 days; Pylon's Notice deadline gets the Needs review mark; read back: Lena reloads the table; Pylon's Notice period cell shows 60 days with no Verified mark.

#### legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value · Restore shows only to who may edit the answer
**While** History is open for someone who may not review the row (View; Review on a row not their own; anyone while the table is Archived), **the system shall** show the earlier values with no Restore this answer under them; the server refuses a restore call from them (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer).
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.restore.x.sam-sees-no-restore: Given Sam has View on Supplier renewals; Pylon's Notice period has three earlier values. When Sam opens the answer's History, and a restore call in his name reaches the server. Then the earlier values show, with no Restore this answer under any of them; the call is refused, and the answer is unchanged.
- Example legal-review-answer.restore.x.grace-restores-clavias-reading: Given Pylon MSA's Notice period: Clavia found 60 days in clause 14.2; Matt edited it to 90 days, then Lena edited it to 45 days, Verified by Lena; Notice deadline mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace opens History and presses Restore this answer under Clavia's 60 days. Then Restore this answer showed under 60 days and under Matt's 90 days, and not under Lena's current 45 days; the answer reads 60 days, Not yet verified, with Clavia's reasoning for 60 days and [1] to clause 14.2; the message Restored 60 days. It needs verifying again. shows with Undo; History's newest line reads You restored 60 days; Pylon's Notice deadline gets the Needs review mark; read back: Lena reloads the table; Pylon's Notice period cell shows 60 days with no Verified mark.

#### legal-review-answer.restore.r.answer-goes-back-value-not-yet · The answer goes back to that value, Not yet verified
**When** a person who may review the row presses Restore this answer under an earlier value, **the system shall** make that value (or that empty kind) the answer, set it Not yet verified with no one recorded as having verified or flagged it, and, when the value is one of Clavia's readings, bring back that reading's reasoning and citations and clear the edited-by-hand mark; a person's earlier edit comes back still marked edited by hand, under the reasoning the answer has now; the unreadable mark stays as it is.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.restore.x.grace-restores-clavias-reading: Given Pylon MSA's Notice period: Clavia found 60 days in clause 14.2; Matt edited it to 90 days, then Lena edited it to 45 days, Verified by Lena; Notice deadline mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace opens History and presses Restore this answer under Clavia's 60 days. Then Restore this answer showed under 60 days and under Matt's 90 days, and not under Lena's current 45 days; the answer reads 60 days, Not yet verified, with Clavia's reasoning for 60 days and [1] to clause 14.2; the message Restored 60 days. It needs verifying again. shows with Undo; History's newest line reads You restored 60 days; Pylon's Notice deadline gets the Needs review mark; read back: Lena reloads the table; Pylon's Notice period cell shows 60 days with no Verified mark.

#### legal-review-answer.restore.r.restored-value-needs-verifying-again-undo · Restored shows with Undo, and History gets one line
**When** an answer is restored, **the system shall** show the message legal-review-answer.restore.t.restored with Undo (legal-review-table.r.undo-stays-10-seconds) and write the History line legal-review-answer.restore.t.history-restored; Undo sends a second call that puts back only that answer as it was just before: its value, review state, who verified or flagged it, reasoning and edited-by-hand mark.
- Status: decided.
- Example legal-review-answer.restore.x.grace-restores-clavias-reading: Given Pylon MSA's Notice period: Clavia found 60 days in clause 14.2; Matt edited it to 90 days, then Lena edited it to 45 days, Verified by Lena; Notice deadline mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace opens History and presses Restore this answer under Clavia's 60 days. Then Restore this answer showed under 60 days and under Matt's 90 days, and not under Lena's current 45 days; the answer reads 60 days, Not yet verified, with Clavia's reasoning for 60 days and [1] to clause 14.2; the message Restored 60 days. It needs verifying again. shows with Undo; History's newest line reads You restored 60 days; Pylon's Notice deadline gets the Needs review mark; read back: Lena reloads the table; Pylon's Notice period cell shows 60 days with no Verified mark.
- Example legal-review-answer.restore.x.grace-undoes-the-restore: Given Grace has just restored 60 days over Lena's verified 45 days. When Grace presses Undo. Then the answer reads 45 days again, Verified by Lena; read back: Grace reopens the card; it shows 45 days and Verified.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- restored <value> (kind.legal-review-answer-event.restored): the restored <value> kind on Answer history events. Home: [kind.legal-review-answer-event.restored](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Not yet verified — Clavia read it and no one has checked it (kind.legal-review-cell-status.not-yet-verified): the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-yet-verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- restored <value> (kind.legal-review-answer-event.restored). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type restored <value> (kind.legal-review-answer-event.restored); see [kind.legal-review-answer-event.restored](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a restore copies an earlier value of the same answer into it; a duplicated table carries no History (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, Restore takes no input; it shows only under a value that differs from the current one, and an earlier empty answer (Not found, Not applicable) is restored as that empty kind.
- **outside**: n/a, it changes one answer in the app; nothing is sent and no one is notified.
- **read-cap**: n/a, it reads one answer's History, which lists every line of that one answer; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.restore.r.restored-value-needs-verifying-again-undo](../part-10-review-tables/legal-review-answer/restore.md) · Restored shows with Undo, and History gets one line (decided).
- **who-may**: [legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value](../part-10-review-tables/legal-review-answer/restore.md) · Restore shows only to who may edit the answer (decided).

## 8. Where the screen says something else

- screen.review-side-panel.restore shows: Restored <value>. It needs verifying again.. What really happens: the earlier value is the answer again, Not yet verified, with Clavia's reasoning when it was Clavia's reading; Undo for 10 seconds puts back the answer it replaced (rule [legal-review-answer.restore.r.restored-value-needs-verifying-again-undo](../part-10-review-tables/legal-review-answer/restore.md)).
- screen.review-side-panel.tab-history shows: restored <value>. What really happens: History's line, after the person's name, for a restore (rule [legal-review-answer.restore.r.restored-value-needs-verifying-again-undo](../part-10-review-tables/legal-review-answer/restore.md)).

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

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
