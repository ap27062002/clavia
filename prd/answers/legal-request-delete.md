---
id: book.answer-legal-request-delete
kind: generated
title: What happens when someone does this: Delete a request for good
status: generated
---

# What happens when: Delete a request for good

Action `legal-request.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/delete.md](../part-4-requests/legal-request/delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete (the request page's own menu keeps Delete Request)" on Intake list (the last item of screen.intake-list.row-more, the row kebab, separated from the rest and drawn as a danger item so it is not a click away from Open. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, and it is offered only to a lawyer or a legal admin. It never deletes on its own — picking it opens the same confirming dialog the request page uses, and the dialog's action is what calls `Legal Intake | Delete Request`. What stands here is a permanent delete, not the `removed` flag: the PM answered on 2026-10-29 that the decision stands and the code was the one in the wrong, and nothing in the app sets that flag on a request any more); "Delete Request" on Request page (the last item of screen.request-page.more, the request menu, after a rule and drawn as a danger item. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, for a lawyer or a legal admin only. The item itself deletes nothing — it opens the confirming dialog, whose title asks `Delete <request key> for good?` and whose words name the requester and say the thread and the replies that person can read go too, as legal-request.delete.t.menu-item requires; `Delete it for good` is what calls the automation and `Keep this request` closes it. The dialog's state is held on the page rather than in the menu, because the menu unmounts on select. The permanent delete the PM kept on 2026-10-29 is what runs here; the `removed` flag is set by nothing in the app).
- **Where the code starts it:** `screen.intake-list.row-delete`, `screen.request-page.more-delete`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 12 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade; legal-email.l.request → keep; legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade; legal-comment.l.document → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → clear; legal-email.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

dec.2026-10-28.delete-is-a-hard-delete settles that Delete takes a request away for good, with its thread, its documents and its comments, refuses while a contract opened from it exists, and never hands its number out again. The PM confirmed on 2026-10-29 that this stands and that the code was the gap.

**That gap was closed and then stood down.** `Legal Intake | Delete Request`
(`6ae43df83687116aedfd403d`) is the hard delete and is still deployed, but **no screen calls
it**. dec.2026-10-30.delete-is-reversible-for-now overrides the decision above: Vinay chose the
reversible delete on 2026-10-30, after seeing the permanent one, so the request menu and the
list row now set the `removed` flag and offer an Undo. That decision is his and not the PM's,
its door is two-way, and restoring the hard delete is repointing two call sites.

So the rules on this page describe what Delete is DECIDED to do and what the automation does
when it is called. They do not describe what the control currently does. It is not the `removed` flag: that flag still hides a request and keeps it (legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps), and no screen sends it.

Two things about the code a reader of this page needs, because neither is a rule and both change what to expect:

**The delete is not atomic.** The platform offers no transaction across objects, so a failure part way through leaves rows already gone for good. The run therefore checks both guards before it writes anything, deletes children before the parent, and establishes what happened by re-counting rather than by trusting each delete's own answer. If anything remains it keeps the request row, so no row is ever left pointing at a request that has gone, and it refuses — naming what has already been destroyed. A refusal from this action does not mean nothing happened. Whether that is acceptable is q.legal-request-delete-is-not-atomic, which the developers now hold.

**Who may delete was settled, and the shipped gate is wider than the answer.** The PM answered q.obj-lb-request-delete-who-may on 2026-10-29 under dec.2026-10-27.pm-is-the-reference: `pm:answers.md "a legal admin only, and nobody else sees Delete at all"`. The control that shipped on 2026-10-30 admitted a lawyer as well. Since 2026-10-31 it admits any signed-in user, until roles exist (dec.2026-10-31.intake-people-are-platform-users): `fe:clavia/intake/RequestPage.tsx "const mayDelete = !!followerId(people.me)"`, and the list row is gated the same way at `fe:clavia/intake/IntakeListScreen.tsx:200`. So anybody signed in can delete a request the answer puts out of their reach. **Since 2026-11-03 the server holds the answer:** `Legal Intake | Delete Request` reads the caller's teams and app roles, the way `Legal Intake | Update Field` v11 does, and refuses anyone who is not both on the Legal team and holding the Teams by Roles Admin role, before it deletes anything (`be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "Only a legal admin can delete a request, so nothing was deleted."`). The screens still offer Delete to any signed-in user and still call the reversible hide of dec.2026-10-30.delete-is-reversible-for-now, so `f.delete-gate-admits-every-signed-in-user` is closed on the server and open on the screen. The action itself is what was asked for and only its gate is not, which makes this a defect for the developers to close rather than a second answer: `f.delete-gate-admits-a-lawyer` carries it, and `f.delete-gate-admits-every-signed-in-user` carries the wider gate. The `who_may` line of this page and the who-may column of the screens page still name a lawyer and a legal admin, the last gate a person chose by role; they are not widened here, because who may delete is the PM's to decide.

It replaced the retired delete page under chg.2026-10-29.intake-moves-to-legal-objects, carrying its decided rules under new ids. The follower and deal-team lists go with the request, because they are fields of it (dec.2026-10-29.people-are-lists-on-the-request).

(from [part-4-requests/legal-request/delete.md](../part-4-requests/legal-request/delete.md))

## 2. Rules it follows

#### legal-request.delete.r.takes-the-thread · Deleting a request takes its whole thread
**When** a request is deleted, **the system shall** delete every line of its thread in the same run, so no line is left pointing at a request that has gone.
- Status: decided.
- Example legal-request.delete.x.everything-goes: Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract; read back: the Intake list, opened next, has no RQ-1060 and still has RQ-1052, and a link to RQ-1060 says Request not found.

#### legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete
**When** a request is deleted, **the system shall** delete every document on it with all its versions and every comment on those documents, and **if** a contract has been opened from the request, **then it shall** refuse the delete and name that contract.
- Status: decided.
- Example legal-request.delete.x.everything-goes: Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract; read back: the Intake list, opened next, has no RQ-1060 and still has RQ-1052, and a link to RQ-1060 says Request not found.

#### legal-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** never give its number to another request. Numbers now come from a counter on the settings row that only moves on, so the code already holds to this.
- Status: decided.
- Example legal-request.delete.x.the-number-stays-used: Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back; read back: the Intake list shows the new request as RQ-1061, and no request as the deleted number.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **cascade**. Every line of the thread is deleted in the same run.
  - Rule [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (its words are above).
- **legal-comment.l.request** (legal-comment → legal-request): **cascade**. Every comment on the request's documents is deleted.
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **cascade**. Every document on the request is deleted with its versions.
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
- **legal-email.l.request** (legal-email → legal-request): **keep**. The request's emails are left untouched: each is a record of something that may already have reached the counterparty, so it stays readable after the request is gone.
  - Rule [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) (decided): **The system shall** leave an email's row untouched when the request it was sent from is deleted, because the email is evidence of something that may already have reached the counterparty, not a working part of the request that goes with it.

### Things that point at this legal-request, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-activity.l.request** (legal-activity stores it at `requestId`): **cascade**. Home: [legal-activity.l.request](../part-4-requests/legal-activity/00-about.md).
  - Rule [legal-activity.r.a-request-delete-takes-the-whole-thread](../part-4-requests/legal-activity/00-about.md) (decided): **When** a request is deleted, **the system shall** take every activity line on it away for good in the same run, so no line is left naming a request that has gone.
- **legal-comment.l.request** (legal-comment stores it at `requestId`): **cascade**. Home: [legal-comment.l.request](../part-4-requests/legal-comment/00-about.md).
  - Rule [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) (decided): **When** a document or a request is deleted, **the system shall** destroy every comment thread on it in the same run and for good, so nothing of a thread is left hidden or orphaned behind a record that has gone.
- **legal-document.l.request** (legal-document stores it at `requestId`): **cascade**. Home: [legal-document.l.request](../part-4-requests/legal-document/00-about.md).
  - Rule [legal-document.r.a-request-delete-takes-every-document-and-version](../part-4-requests/legal-document/00-about.md) (decided): **When** a request is deleted, **the system shall** destroy every document on it and every version of each in the same run, along with the request's thread and its comments, so nothing is left behind naming a request that has gone.
  - **legal-comment.l.document** (legal-comment stores it at `documentId`): **cascade**. Home: [legal-comment.l.document](../part-4-requests/legal-comment/00-about.md).
    - Rule [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (its words are above).
  - **legal-email.l.attachment-document** (legal-email stores it at `attachments[].docId`): **keep**. Home: [legal-email.l.attachment-document](../part-4-requests/legal-email/00-about.md).
    - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) (decided): **The system shall** keep an email's row and its activity line unchanged when the document it was sent from, or any document it attached, is later deleted, because the email is the record of what already left the mailbox, not a live view of the document today.
  - **legal-email.l.document** (legal-email stores it at `documentId`): **keep**. Home: [legal-email.l.document](../part-4-requests/legal-email/00-about.md).
    - Rule [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (its words are above).
  - **legal-request.l.main-document** (legal-request stores it at `mainDocumentId`): **clear**. Home: [legal-request.l.main-document](../part-4-requests/legal-request/00-about.md).
    - Rule [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) (today): **When** someone with a Legal role deletes a document, **the system shall** delete every comment thread on it, then the document row with every version on it, clear `mainDocumentId` on the request when it named this document, and write one activity line reading "deleted {title}", in that order, so a run that stops part way can be run again and finishes the rest.
- **legal-email.l.request** (legal-email stores it at `requestId`): **keep**. Home: [legal-email.l.request](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) · Deleting a request keeps its emails as a record, rather than destroying them (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, no automation copies a request, so there is no copy to delete beside it.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running?
- **outside**: [legal-request.delete.x.everything-goes](../part-4-requests/legal-request/delete.md). Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract; read back: the Intake list, opened next, has no RQ-1060 and still has RQ-1052, and a link to RQ-1060 says Request not found.
- **part-done**: [q.legal-request-delete-is-not-atomic](../part-4-requests/legal-request/delete.md). Open question: A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent?
- **same-time**: [legal-request.delete.x.the-number-stays-used](../part-4-requests/legal-request/delete.md). Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back; read back: the Intake list shows the new request as RQ-1061, and no request as the deleted number.
- **time**: [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (decided).
- **who-may**: [q.obj-lb-request-delete-who-may](../part-4-requests/obj-lb-request/delete.md). Open question: Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) · Deleting a request keeps its emails as a record, rather than destroying them (decided).
- [legal-activity.r.a-request-delete-takes-the-whole-thread](../part-4-requests/legal-activity/00-about.md) · Deleting a request takes its whole thread with it (decided).
- [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (decided).
- [legal-document.r.a-request-delete-takes-every-document-and-version](../part-4-requests/legal-document/00-about.md) · A request's delete takes every document on it and every version of each (decided).
- [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (decided).
- [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) · A delete takes the comment threads and the row with every version, for good (today).

## 10. Open questions on the way

- [q.legal-request-delete-is-not-atomic](../part-4-requests/legal-request/delete.md) (two-way door, answered): A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent? If no answer: accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job.
- [q.obj-lb-request-delete-who-may](../part-4-requests/obj-lb-request/delete.md) (two-way door, answered): Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. If no answer: a legal admin only.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
