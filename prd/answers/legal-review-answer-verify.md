---
id: book.answer-legal-review-answer-verify
kind: generated
title: What happens when someone does this: Verify an answer
status: generated
---

# What happens when: Verify an answer

Action `legal-review-answer.verify`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/verify.md](../part-10-review-tables/legal-review-answer/verify.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Verify; off on a cell with two possible answers (Pick one of the two answers first.)" on Cell card (ours: the card's header tools, first); "Verify, on hover of a closed entry or in an open one" on Document view (ours: each answer entry); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the verified it kind on Answer history events; the verified it and removed the flag kind on Answer history events; the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell; the Verified — a person has checked it against the document kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.verify`, `screen.review-document-view.entry-verify`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person who may review the row (the owner, Edit and Legal Admins on every row; a Review person on their own
rows: legal-review-table.c.may-review-the-row) presses Verify on an answer, in its card or on its entry in the
document view's answers panel. The answer becomes Verified, by that person, today; a flag on it is cleared and a
Needs review mark ends. The answer's value, reasoning and citations do not change. "Verified" shows with Undo,
and History gets one line. In review mode the person is moved on to the next answer in the queue. Clicking
Verified again is legal-review-answer.unverify, which has its own control. Clavia never verifies
(conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/verify.md](../part-10-review-tables/legal-review-answer/verify.md))

## 2. Rules it follows

#### legal-review-answer.verify.r.sets-verified-person-today-clears-flag · Verify sets Verified, by the person, today
**When** a person who may review the row presses Verify on an answer, **the system shall** set its review state to Verified, record the person as legal-review-answer.f.verified-by and today as legal-review-answer.f.verified-on, end its Needs review mark, and leave its value, empty kind, reasoning, citations and unreadable mark as they are; who is then shown as having verified it follows legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.verify.x.grace-verifies-pylon: Given Grace owns Supplier renewals; Pylon MSA's Renewal date reads 1 Mar 2027, Not yet verified, with Needs review. When Grace opens the cell's card on 26 Oct and presses Verify. Then the card shows Verified (hover Verified · click to unverify); the Needs review mark is gone; the answer still reads 1 Mar 2027 with its reasoning and citations; the message Verified shows with Undo; History's newest line, under Monday 26 October, reads You verified it; read back: Grace closes the card and reopens it; it shows Verified, and the progress line under the grid counts one more answer verified and one fewer needing review.
- Example legal-review-answer.verify.x.lena-verifies-her-own-row: Given Lena has Review on Supplier renewals; Pylon MSA is assigned to her. When Lena verifies Pylon's Notice period from its card. Then the answer is Verified by Lena; read back: Matt, who has Edit, opens the same card; History's newest line reads Lena verified it.

#### legal-review-answer.verify.r.verify-clears-a-flag · Verify on a flagged answer clears the flag
**When** a person verifies a Flagged answer, **the system shall** set it to Verified and empty legal-review-answer.f.flagged-by, so the answer is no longer Flagged and leaves the review queue; the thread that was sent with the flag stays, with its tag.
- Status: decided.
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-answer.verify.x.grace-verifies-the-flagged-ridge-answer: Given Ridge DPA's Renewal date is Flagged by Matt, with his thread tagged Flagged. When Grace presses Verify on its entry in the document view's answers panel. Then the entry shows Verified; it no longer shows Flagged; Matt's thread stays in Comments with its Flagged tag; read back: Grace opens review mode; Ridge's Renewal date is not in the queue, and its History reads You verified it and removed the flag.

#### legal-review-answer.verify.r.verified-undo-history-verified-verified-removed · Verified shows with Undo, and History gets one line
**When** an answer is verified, **the system shall** show the message legal-review-answer.verify.t.verified with Undo, as legal-review-table.r.messages-appear-as-in-intake says, and write one History line on the answer: legal-review-answer.verify.t.history-verified when it was not flagged, or legal-review-answer.verify.t.history-verified-and-removed-the-flag when it was.
- Status: decided.
- Example legal-review-answer.verify.x.grace-verifies-pylon: Given Grace owns Supplier renewals; Pylon MSA's Renewal date reads 1 Mar 2027, Not yet verified, with Needs review. When Grace opens the cell's card on 26 Oct and presses Verify. Then the card shows Verified (hover Verified · click to unverify); the Needs review mark is gone; the answer still reads 1 Mar 2027 with its reasoning and citations; the message Verified shows with Undo; History's newest line, under Monday 26 October, reads You verified it; read back: Grace closes the card and reopens it; it shows Verified, and the progress line under the grid counts one more answer verified and one fewer needing review.
- Example legal-review-answer.verify.x.grace-verifies-the-flagged-ridge-answer: Given Ridge DPA's Renewal date is Flagged by Matt, with his thread tagged Flagged. When Grace presses Verify on its entry in the document view's answers panel. Then the entry shows Verified; it no longer shows Flagged; Matt's thread stays in Comments with its Flagged tag; read back: Grace opens review mode; Ridge's Renewal date is not in the queue, and its History reads You verified it and removed the flag.

#### legal-review-answer.verify.r.undo-puts-back-only-answer-never · Undo puts back only that answer
**When** a person presses Undo on the Verified message while it shows (10 seconds, legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that puts back only that answer as it was just before: its review state, its flag and who set it, its Needs review mark, and empty who verified it and when; no other answer in the row changes.
- Status: decided.
- Example legal-review-answer.verify.x.grace-undoes-one-verify: Given Pylon MSA's Renewal date and Notice period were verified by Matt yesterday; its Liability cap is Not yet verified with Needs review. When Grace verifies the Liability cap, then presses Undo 4 seconds later. Then the Liability cap is Not yet verified again with its Needs review mark, and no one is recorded as having verified it; the Renewal date and Notice period stay Verified by Matt; read back: Grace reloads the table; Pylon's row shows two Verified marks and the Liability cap's Needs review mark.

#### legal-review-answer.verify.r.off-on-two-possible-answers · Verify is off on two possible answers
**If** an answer holds two possible answers (legal-review-answer.f.two-answers is set), **then the system shall** show Verify off, with the hover legal-review-answer.verify.t.pick-one-of-the-two-first, refuse a verify call for it on the server, and leave the answer Not yet verified with Needs review until one is picked with Use (legal-review-answer.choose-an-answer).
- Status: decided.
- Example legal-review-answer.verify.x.brightline-has-two-answers: Given Brightline's Notice period holds two possible answers, 60 days in clause 9.1 and 90 days in Schedule 2. When Grace hovers Verify on its card, and a verify call for it reaches the server. Then Verify is off, with the hover Pick one of the two answers first.; the call is refused; the answer stays Not yet verified with Needs review and both choices.
- Example legal-review-answer.choose-an-answer.x.grace-uses-90-days: Given Brightline's Notice period holds two possible answers, 60 days (clause 9.1, page 4) and 90 days (Schedule 2, page 18), with Needs review; Verify is off; Notice deadline mentions @Notice period; Brightline's Notice deadline is Not yet verified. When Grace presses Use under 90 days. Then the answer reads 90 days, Verified by Grace; the two choices and the Needs review mark are gone; the message Answer chosen and verified. shows with Undo; History's newest line reads You chose 90 days from Schedule 2, and verified it; Brightline's Notice deadline gets the Needs review mark; read back: Matt reloads the table; Brightline's cell shows 90 days with the Verified mark, not 60 days or 90 days.

#### legal-review-answer.verify.r.in-review-mode-verify-moves-on · In review mode, Verify moves on
**While** a person is in review mode, **when** they verify an answer, **the system shall** take it out of the queue and move them on to the next answer in the queue, moving to the next document as needed; when the document they leave has nothing left to review, **the system shall** say legal-review-answer.verify.t.nothing-left-to-review, and when the queue is empty, say legal-review-answer.verify.t.everything-has-been-reviewed and turn Previous and Next off.
- Status: decided.
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-answer.verify.x.lena-clears-her-queue: Given Lena's queue holds Pylon MSA's Notice period and Quill's Renewal date, both Needs review, in table order. When Lena opens review mode, verifies Pylon's Notice period, then verifies Quill's Renewal date. Then after the first, the message reads Pylon MSA has nothing left to review. Moved on to Quill. and Quill opens at its Renewal date; after the second, the message reads Everything has been reviewed. and Previous and Next are off; read back: Lena presses Done; the toolbar's Review mode hover reads Review your 0, and the progress line shows no need review for her rows.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- verified it (kind.legal-review-answer-event.verified): the verified it kind on Answer history events. Home: [kind.legal-review-answer-event.verified](../part-10-review-tables/kinds-legal-review-answer-event.md).
- verified it and removed the flag (kind.legal-review-answer-event.verified-and-removed-the-flag): the verified it and removed the flag kind on Answer history events. Home: [kind.legal-review-answer-event.verified-and-removed-the-flag](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Flagged — a person thinks the answer is wrong or risky and wants it looked at (kind.legal-review-cell-status.flagged): the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.flagged](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Verified — a person has checked it against the document (kind.legal-review-cell-status.verified): the Verified — a person has checked it against the document kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- verified it (kind.legal-review-answer-event.verified). Triggers that listen: none.
- verified it and removed the flag (kind.legal-review-answer-event.verified-and-removed-the-flag). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type verified it (kind.legal-review-answer-event.verified); see [kind.legal-review-answer-event.verified](../part-10-review-tables/kinds-legal-review-answer-event.md).
- A person's history row of type verified it and removed the flag (kind.legal-review-answer-event.verified-and-removed-the-flag); see [kind.legal-review-answer-event.verified-and-removed-the-flag](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, verifying copies nothing, and a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, Verify takes no input; it acts on the answer it is pressed on, and an empty answer (Not found, Not applicable) is verified like any other.
- **outside**: n/a, Verify changes one answer in the app; it sends nothing out and notifies no one.
- **read-cap**: n/a, it reads one answer and its one row, to know who may act; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.verify.r.undo-puts-back-only-answer-never](../part-10-review-tables/legal-review-answer/verify.md) · Undo puts back only that answer (decided).
- **two-answers**: [legal-review-answer.verify.r.off-on-two-possible-answers](../part-10-review-tables/legal-review-answer/verify.md) · Verify is off on two possible answers (decided).
- **unreadable**: [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.verify shows: Verified. What really happens: the answer is now Verified by this person, today, and any flag on it is cleared; Undo for 10 seconds puts back only this answer as it was (rule [legal-review-answer.verify.r.verified-undo-history-verified-verified-removed](../part-10-review-tables/legal-review-answer/verify.md)).
- screen.review-side-panel.tab-history shows: verified it. What really happens: History's line for a verify of an answer that was not flagged, after the person's name (rule [legal-review-answer.verify.r.verified-undo-history-verified-verified-removed](../part-10-review-tables/legal-review-answer/verify.md)).
- screen.review-side-panel.tab-history shows: verified it and removed the flag. What really happens: History's line for a verify of a Flagged answer: the flag is gone and the answer is Verified (rule [legal-review-answer.verify.r.verify-clears-a-flag](../part-10-review-tables/legal-review-answer/verify.md)).
- screen.review-cell-card.verify shows: Pick one of the two answers first.. What really happens: Verify is off while the answer holds two readings; Use on one of them picks it and verifies it (rule [legal-review-answer.verify.r.off-on-two-possible-answers](../part-10-review-tables/legal-review-answer/verify.md)).
- screen.review-document-view.entry-verify shows: <document> has nothing left to review. Moved on to <next>.. What really happens: the document just left has no answer left in this person's queue, and the next document in table order with one is open (rule [legal-review-answer.verify.r.in-review-mode-verify-moves-on](../part-10-review-tables/legal-review-answer/verify.md)).
- screen.review-document-view.entry-verify shows: Everything has been reviewed.. What really happens: no answer is left in this person's queue (legal-review-answer.c.is-in-the-queue), so Previous and Next turn off; Done goes back to the table (rule [legal-review-answer.verify.r.in-review-mode-verify-moves-on](../part-10-review-tables/legal-review-answer/verify.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
