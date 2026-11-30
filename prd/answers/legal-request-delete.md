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

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Delete (the request page's own menu keeps Delete Request)" on Intake list (the last item of screen.intake-list.row-more, the row kebab, separated from the rest and drawn as a danger item so it is not a click away from Open. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, and since 2026-11-23 (LB-1022) it is offered to a legal admin and to the person the request is assigned to (legal-request.delete.r.only-a-legal-admin-may-delete). It never deletes on its own — picking it opens a confirming dialog titled "Delete {key}?" with the words of legal-request.delete.t.row-item (LB-577, the prototype's), and the dialog's Delete is what calls `Legal Intake | Delete Request`; the message after it offers no Undo. What stands here is a permanent delete, not the `removed` flag: nothing in the app sets that flag on a request any more); "Delete Request" on Request page (the last item of screen.request-page.more, the request menu, after a rule and drawn as a danger item. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, and since 2026-11-04 (LB-336) it is offered to a legal admin only. The item itself deletes nothing — it opens the confirming dialog, titled "Delete {key}?", in the prototype's words (LB-577): the request's title, that its documents and its history are deleted, and that the requester is not told, as legal-request.delete.t.menu-item has it; its Delete is what calls the automation and Cancel closes it. The message after it, "{key} is deleted.", offers no Undo. The dialog's state is held on the page rather than in the menu, because the menu unmounts on select. The permanent delete the PM kept on 2026-10-29 is what runs here; the `removed` flag is set by nothing in the app).
- **Where the code starts it:** `screen.intake-list.row-delete`, `screen.request-page.more-delete`.
- **Its own rules:** 7 (6 decided, 1 removed).
- **Linked things it reaches:** 16 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade; legal-email.l.request → keep; legal-repository-document.l.request → cascade; legal-activity.l.request → cascade; legal-comment.l.request → cascade; legal-document.l.request → cascade; legal-comment.l.document → cascade; legal-email.l.attachment-document → keep; legal-email.l.document → keep; legal-request.l.main-document → clear; legal-email.l.request → keep; legal-repository-document.l.request → cascade; legal-repository-import.l.document → cascade; legal-review-row.l.repository-document → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

dec.2026-10-28.delete-is-a-hard-delete settles that Delete takes a request away for good, with its thread, its documents and its comments, refuses while a contract opened from it exists, and never hands its number out again. The PM confirmed on 2026-10-29 that this stands and that the code was the gap.

**The screens call it.** `Legal Intake | Delete Request` (`6ae43df83687116aedfd403d`) is the hard
delete, and since 2026-11-04 (LB-336) both Delete controls — the request menu and a list row — call
it through a confirming dialog, with no Undo afterwards. For a time they did not:
dec.2026-10-30.delete-is-reversible-for-now had them set the `removed` flag and offer an Undo. That
decision is superseded by the PM's answer that both deletes are permanent
(`pm:answers.md "no, they must not differ: Both permanent"`), and nothing in the app sets the flag on
a request any more. The flag still hides a request and keeps it when it is sent
(legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps); no screen sends it.

Two things about the code a reader of this page needs, because neither is a rule and both change what to expect:

**The delete is not atomic.** The platform offers no transaction across objects, so a failure part way through leaves rows already gone for good. The run therefore checks both guards before it writes anything, deletes children before the parent, and establishes what happened by re-counting rather than by trusting each delete's own answer. If anything remains it keeps the request row, so no row is ever left pointing at a request that has gone, and it refuses — naming what has already been destroyed. A refusal from this action does not mean nothing happened. Whether that is acceptable is q.legal-request-delete-is-not-atomic, which the developers now hold.

**Who may delete was a legal admin at both ends, and since 2026-11-23 the assignee as well.** The PM answered q.obj-lb-request-delete-who-may on 2026-10-29 under dec.2026-10-27.pm-is-the-reference: `pm:answers.md "a legal admin only, and nobody else sees Delete at all"`. She withdrew that on 2026-11-23 from row R-15 of the role test sheet, and the person a request is assigned to may now delete that one whatever their level (dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them). Nothing in the code has moved yet, so everything below describes the narrower gate that is built. Since 2026-11-03 the server holds it: `Legal Intake | Delete Request` refuses anyone who is not both on the Legal team and holding the Teams by Roles Admin role, before it deletes anything. Since 2026-11-04 the screens hold it too: the request menu and the list row show Delete only to a legal admin, by the same test. legal-request.delete.r.only-a-legal-admin-may-delete is the rule. So `f.delete-gate-admits-a-lawyer` and `f.delete-gate-admits-every-signed-in-user` are closed in the code, not yet checked on the deployed version. Since dec.2026-11-19.side-and-level-roles-given-by-six-teams a legal admin is read as legal-request.r.a-person-is-one-team-and-one-role says. Both ends still test the Legal team's id rather than the side role, which is a gap.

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

#### legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A request delete goes ahead while the platform cannot erase a version's copy
**If** a legal admin deletes a request and a document on it has a version's editable copy the platform cannot erase, **then the system shall** still delete the request, its thread, its documents with all their versions and their comments, as legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract says, and **shall** leave each such copy with its saved history inside the platform until the platform supports a doc delete, when it is purged, as legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased does for one document. A contract opened from the request still blocks the delete. Built on QA on 2026-11-14: Legal Intake | Delete Request (`6ae43df83687116aedfd403d`) deployed v5 (saved v9) no longer refuses such a delete, and still refuses while a version is out for signature. It was proven on its test copy, since only a legal admin may delete a request: the old code refused (run 6af75dd8158ead43a507e670), the new code deleted (run 6af75de9158ead43a507ebdc).
- Status: decided; answered: q.legal-document-delete-with-no-platform-doc-delete.
- Example legal-request.delete.x.a-copy-that-cannot-be-erased: Given RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, the platform cannot delete a doc, and no contract has been opened from RQ-1750. When Lena, a legal admin, deletes RQ-1750 and confirms. Then the delete goes through and the page says "RQ-1750 is deleted." with no Undo; no "cannot be deleted yet" message is shown; read back: the Intake list no longer lists RQ-1750, a link to it says Request not found, and no screen or call of the app opens any of the NDA's three editable docs.

#### legal-request.delete.r.refused-while-a-copy-cannot-be-erased · Removed 2026-11-14: a request delete was refused while a document's per-version copy could not be fully erased
**If** a legal admin deleted a request and a document on it had a per-version editable copy that could not be fully erased, **then the system would** refuse the delete. Sujal Aggarwal read the PM's "9B" this way on 2026-11-11. The PM overruled 9B on 2026-11-14 (q.legal-document-delete-with-no-platform-doc-delete): legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased holds now. Kept as the record.
- Status: removed; answered: q.legal-request-delete-refused-while-a-copy-cannot-be-erased.

#### legal-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** never give its number to another request. Numbers now come from a counter on the settings row that only moves on, so the code already holds to this.
- Status: decided.
- Example legal-request.delete.x.the-number-stays-used: Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back; read back: the Intake list shows the new request as RQ-1061, and no request as the deleted number.

#### legal-request.delete.r.also-deletes-the-repository-copy · Deleting a request also deletes its signed copy in the Repository
**When** a request is deleted and one or more of its documents was fetched into the Repository once signed (legal-repository-import.add-signed-in-clavia), **the system shall** delete that Repository document too, with its custom fields, its import and its stored file, found by the envelope and document ids it keeps (legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document), the same pair a DocuSign fetch uses, which also finds a document that landed before 2026-11-19 and so holds no request (legal-repository-document.f.request); the certificate of completion it keeps goes with it.
- Status: decided.
- Example legal-request.delete.x.the-repository-copy-goes-with-it: Given RQ-1070's document was signed by every party and fetched into the Repository as "Acme MSA", by its envelope and document ids. When a legal admin picks Delete on RQ-1070 and confirms. Then the dialog warned first that the Repository copy would go too, and suggested downloading it; RQ-1070 and the Repository document "Acme MSA", with its custom fields, its import and its file, are all gone for good; read back: the Repository list, opened next, has no "Acme MSA"; a search for it finds nothing.

#### legal-request.delete.r.only-a-legal-admin-may-delete · A legal admin deletes any request, the assignee deletes the one assigned to them, and nobody else sees Delete
**If** the caller is neither a legal admin nor the person the request is assigned to, **the system shall** refuse the delete with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted." before it deletes anything, **and shall** show Delete, on the request menu and on a list row, to nobody but those two. The assignee's level does not matter: a Senior or a Junior holding the assignment sees Delete on that request and on no other.
- Status: decided; answered: q.legal-request-delete-who-may-is-widened-to-the-assignee.
- Example legal-request.delete.x.a-lawyer-sees-no-delete: Given Tom is a lawyer (the Legal access role and the Senior level role, not the Admin level), and RQ-1052 is assigned to Priya, not to him. When he opens the ⋯ menu of RQ-1052, on the request page and on its Intake list row, and then sends a delete for it by hand. Then neither menu offers Delete; the delete sent by hand is refused with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted."; read back: RQ-1052, its thread and its documents are all still there.
- Example legal-request.delete.x.the-assignee-deletes-their-own-request: Given Priya holds the Legal access role and the Junior level role, not the Admin level, and RQ-1052 is assigned to her; RQ-1061 is assigned to Tom. When she opens the ⋯ menu of each request, on the request page and on the Intake list row. Then RQ-1052 offers Delete in both menus, and taking it deletes the request, its thread and its documents; RQ-1061 offers Delete in neither, and a delete she sends for it by hand is refused with the same words Tom was given; her level never comes into it: being the assignee is the whole test.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **cascade**. Every line of the thread is deleted in the same run.
  - Rule [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (its words are above).
- **legal-comment.l.request** (legal-comment → legal-request): **cascade**. Every comment on the request's documents is deleted.
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **cascade**. Every document on the request is deleted with its versions; a version's editable copy the platform cannot erase stays inside the platform, out of the app's reach, until it is purged (legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased, dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge).
  - Rule [legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract](../part-4-requests/legal-request/delete.md) · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (its words are above).
  - Rule [legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased](../part-4-requests/legal-request/delete.md) · A request delete goes ahead while the platform cannot erase a version's copy (its words are above).
- **legal-email.l.request** (legal-email → legal-request): **keep**. The request's emails are left untouched: each is a record of something that may already have reached the counterparty, so it stays readable after the request is gone.
  - Rule [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) (decided): **The system shall** leave an email's row untouched when the request it was sent from is deleted, because the email is evidence of something that may already have reached the counterparty, not a working part of the request that goes with it.
- **legal-repository-document.l.request** (legal-repository-document → legal-request): **cascade**. The Repository document the request sent, with its file and its certificate, is deleted with the request (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy).
  - Rule [legal-request.delete.r.also-deletes-the-repository-copy](../part-4-requests/legal-request/delete.md) · Deleting a request also deletes its signed copy in the Repository (its words are above).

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
    - Rule [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) (today): **When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** delete every comment thread on it, then the document row with every version on it, clear `mainDocumentId` on the request when it named this document, and write one activity line reading "deleted {title}", in that order, so a run that stops part way can be run again and finishes the rest.
- **legal-email.l.request** (legal-email stores it at `requestId`): **keep**. Home: [legal-email.l.request](../part-4-requests/legal-email/00-about.md).
  - Rule [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) · Deleting a request keeps its emails as a record, rather than destroying them (its words are above).
- **legal-repository-document.l.request** (legal-repository-document stores it at `request`): **cascade**. Home: [legal-repository-document.l.request](../part-6-vault/legal-repository-document/00-about.md).
  - Rule [legal-request.delete.r.also-deletes-the-repository-copy](../part-4-requests/legal-request/delete.md) · Deleting a request also deletes its signed copy in the Repository (its words are above).
  - **legal-repository-import.l.document** (legal-repository-import stores it at `repositoryDocumentId`): **cascade**. Home: [legal-repository-import.l.document](../part-6-vault/legal-repository-import/00-about.md).
    - Rule [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) (decided): **When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.
  - **legal-review-row.l.repository-document** (legal-review-row stores it at `repositoryDocumentId`): **unknown**. Home: [legal-review-row.l.repository-document](../part-10-review-tables/legal-review-row/00-about.md).
    - Not decided: [q.legal-review-row-repository-document-gone](../part-10-review-tables/legal-review-row/00-about.md). Open question: A Repository document that is a row in a review table is deleted from the Repository, or erased after its seven years. What happens to the row?

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased](../part-4-requests/legal-request/delete.md) · A request delete goes ahead while the platform cannot erase a version's copy (decided; answered: q.legal-document-delete-with-no-platform-doc-delete).
- **copy**: n/a, no automation copies a request, so there is no copy to delete beside it.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Answered question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running?
- **outside**: [legal-request.delete.x.everything-goes](../part-4-requests/legal-request/delete.md). Given RQ-1060 has nine thread lines, two documents with three versions, and one comment thread; no contract has been opened from RQ-1060, and RQ-1052 has one. When a legal admin deletes RQ-1060 and then RQ-1052. Then RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team; the delete of RQ-1052 is refused, naming its contract; read back: the Intake list, opened next, has no RQ-1060 and still has RQ-1052, and a link to RQ-1060 says Request not found.
- **part-done**: [q.legal-request-delete-is-not-atomic](../part-4-requests/legal-request/delete.md). Answered question: A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent?
- **same-time**: [legal-request.delete.x.the-number-stays-used](../part-4-requests/legal-request/delete.md). Given RQ-1060 is the highest number handed out, and it has been deleted. When a new ask is submitted. Then the new request is RQ-1061, because the counter never counts back; read back: the Intake list shows the new request as RQ-1061, and no request as the deleted number.
- **time**: [legal-request.delete.r.takes-the-thread](../part-4-requests/legal-request/delete.md) · Deleting a request takes its whole thread (decided).
- **who-may**: [legal-request.delete.r.only-a-legal-admin-may-delete](../part-4-requests/legal-request/delete.md) · A legal admin deletes any request, the assignee deletes the one assigned to them, and nobody else sees Delete (decided; answered: q.legal-request-delete-who-may-is-widened-to-the-assignee).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md) · Deleting a request keeps its emails as a record, rather than destroying them (decided).
- [legal-activity.r.a-request-delete-takes-the-whole-thread](../part-4-requests/legal-activity/00-about.md) · Deleting a request takes its whole thread with it (decided).
- [legal-comment.r.a-delete-takes-the-comments-with-it](../part-4-requests/legal-comment/00-about.md) · Deleting a document or a request destroys its comments for good (decided).
- [legal-document.r.a-request-delete-takes-every-document-and-version](../part-4-requests/legal-document/00-about.md) · A request's delete takes every document on it and every version of each (decided).
- [legal-email.r.an-email-outlives-its-document](../part-4-requests/legal-email/00-about.md) · Deleting the document an email was sent from does not touch the email (decided).
- [legal-document.delete.r.a-delete-takes-the-threads-and-the-row](../part-4-requests/legal-document/delete.md) · A delete takes the comment threads and the row with every version, for good (today).
- [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file](../part-6-vault/legal-repository-document/delete.md) · A delete takes the document's custom fields, its import and its stored file with it (decided).

## 10. Open questions on the way

- [q.legal-document-delete-with-no-platform-doc-delete](../part-4-requests/legal-document/delete.md) (one-way door, answered): The platform has no supported doc delete: `DELETE /api/doc` answers 405, and Naman Kumar confirmed there is none (o.06). Under 9B no document added since every version became editable can ever be deleted, and no request holding one. What does deleting a document, or a request with such a document, do? If no answer: wait.
- [q.legal-request-delete-refused-while-a-copy-cannot-be-erased](../part-4-requests/legal-request/delete.md) (one-way door, answered): Deleting a document was refused while one of its versions' editable copies cannot be fully erased (the PM's 9B of 2026-11-11). Deleting a request deletes every document on it with all its versions, and had no such refusal. When a request's documents have per-version editable copies that cannot be fully erased, what does deleting the request do? If no answer: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document.
- [q.legal-request-delete-who-may-is-widened-to-the-assignee](../part-4-requests/legal-request/delete.md) (one-way door, answered): Who may delete a request? The PM answered a legal admin only on 2026-10-29, and nobody else sees Delete at all; the automation has refused everyone else since 2026-11-03 and both screens have drawn Delete for an admin alone since 2026-11-04. Row R-15 of the role test sheet of 21 November expects a Legal Non Admin to delete a request they are the assignee of. If no answer: wait.
- [q.legal-review-row-repository-document-gone](../part-10-review-tables/legal-review-row/00-about.md) (one-way door, open): A Repository document that is a row in a review table is deleted from the Repository, or erased after its seven years. What happens to the row? If no answer: wait.
- [q.legal-request-delete-is-not-atomic](../part-4-requests/legal-request/delete.md) (two-way door, answered): A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent? If no answer: accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
