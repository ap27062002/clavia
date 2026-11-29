---
id: legal-request.delete
kind: action
thing: legal-request
verb: delete
title: Delete a request for good
feature: feat.intake-work.scope.prototype-controls
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.intake-list.row-delete, screen.request-page.more-delete]
started_by: []
touches: [legal-activity.l.request, legal-document.l.request, legal-comment.l.request, legal-email.l.request, legal-repository-document.l.request]
writes_fields: []
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Delete a request for good

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-delete.md](../../answers/legal-request-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-request.delete.r.takes-the-thread · Deleting a request takes its whole thread
**When** a request is deleted, **the system shall** delete every line of its thread in the same run, so no line is left pointing at a request that has gone.

```rule
id: legal-request.delete.r.takes-the-thread
ears: event
uses: [legal-activity.f.request-id]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-request.delete.x.everything-goes]
proofs: []
sources:
  - pm:answers.md "its thread, its documents and their versions away for good at once"
  - pm:answers.md "the decision stands and the code is wrong"
```

#### legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract · A deleted request's documents and comments go with it, and a contract opened from it blocks the delete
**When** a request is deleted, **the system shall** delete every document on it with all its versions and every comment on those documents, and **if** a contract has been opened from the request, **then it shall** refuse the delete and name that contract.

```rule
id: legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract
ears: complex
uses: [legal-document.f.request-id, legal-comment.f.request-id, legal-request.f.contract-id]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-request.delete.x.everything-goes]
proofs: []
sources:
  - pm:answers.md "refuse the delete while a contract opened from it exists"
```

#### legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A request delete goes ahead while the platform cannot erase a version's copy
**If** a legal admin deletes a request and a document on it has a version's editable copy the platform cannot erase, **then the system shall** still delete the request, its thread, its documents with all their versions and their comments, as legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract says, and **shall** leave each such copy with its saved history inside the platform until the platform supports a doc delete, when it is purged, as legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased does for one document. A contract opened from the request still blocks the delete. Built on QA on 2026-11-14: Legal Intake | Delete Request (`6ae43df83687116aedfd403d`) deployed v5 (saved v9) no longer refuses such a delete, and still refuses while a version is out for signature. It was proven on its test copy, since only a legal admin may delete a request: the old code refused (run 6af75dd8158ead43a507e670), the new code deleted (run 6af75de9158ead43a507ebdc).

```rule
id: legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased
ears: unwanted
uses: [legal-document.f.request-id, legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails]
states: []
level: edge
status: decided
decision: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
questions: [q.legal-document-delete-with-no-platform-doc-delete]
examples: [legal-request.delete.x.a-copy-that-cannot-be-erased]
proofs: []
sources:
  - pm:answers.md "a request delete goes ahead too"
  - pm:answers.md "the document disappears from the app and nobody can open its copies"
```

#### legal-request.delete.r.refused-while-a-copy-cannot-be-erased · Removed 2026-11-14: a request delete was refused while a document's per-version copy could not be fully erased
**If** a legal admin deleted a request and a document on it had a per-version editable copy that could not be fully erased, **then the system would** refuse the delete. Sujal Aggarwal read the PM's "9B" this way on 2026-11-11. The PM overruled 9B on 2026-11-14 (q.legal-document-delete-with-no-platform-doc-delete): legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased holds now. Kept as the record.

```rule
id: legal-request.delete.r.refused-while-a-copy-cannot-be-erased
ears: unwanted
uses: [legal-document.f.request-id, legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails]
states: []
level: edge
status: removed
decision: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
questions: [q.legal-request-delete-refused-while-a-copy-cannot-be-erased]
examples: []
proofs: []
sources:
  - pm:answers.md "deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased"
```

#### legal-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** never give its number to another request. Numbers now come from a counter on the settings row that only moves on, so the code already holds to this.

```rule
id: legal-request.delete.r.a-number-is-never-used-again
ears: event
uses: [legal-request.f.number, legal-intake-settings.f.next-number]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-request.delete.x.the-number-stays-used]
proofs: []
sources:
  - pm:answers.md "keep the number reserved so it is never handed out again"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "INCREMENT"
```

#### legal-request.delete.r.also-deletes-the-repository-copy · Deleting a request also deletes its signed copy in the Repository
**When** a request is deleted and one or more of its documents was fetched into the Repository once signed (legal-repository-import.add-signed-in-clavia), **the system shall** delete that Repository document too, with its custom fields, its import and its stored file, found by the envelope and document ids it keeps (legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document), the same pair a DocuSign fetch uses, which also finds a document that landed before 2026-11-19 and so holds no request (legal-repository-document.f.request); the certificate of completion it keeps goes with it.

```rule
id: legal-request.delete.r.also-deletes-the-repository-copy
ears: event
uses: [legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document]
cases: [link]
states: []
status: decided
decision: dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy
questions: []
examples: [legal-request.delete.x.the-repository-copy-goes-with-it]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "B, with a warning: the signed copy is deleted with the request."
```

Atlas LB-781. Before this delete runs, the confirming dialog must warn that the Repository copy
goes too and suggest downloading or exporting it first: legal-request.delete.t.menu-item and
legal-request.delete.t.row-item carry that warning.

#### legal-request.delete.r.only-a-legal-admin-may-delete · A legal admin deletes any request, the assignee deletes the one assigned to them, and nobody else sees Delete
**If** the caller is neither a legal admin nor the person the request is assigned to, **the system shall** refuse the delete with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted." before it deletes anything, **and shall** show Delete, on the request menu and on a list row, to nobody but those two. The assignee's level does not matter: a Senior or a Junior holding the assignment sees Delete on that request and on no other.

```rule
id: legal-request.delete.r.only-a-legal-admin-may-delete
ears: unwanted
uses: [legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them
questions: [q.legal-request-delete-who-may-is-widened-to-the-assignee]
examples: [legal-request.delete.x.a-lawyer-sees-no-delete, legal-request.delete.x.the-assignee-deletes-their-own-request]
proofs: []
sources:
  - pm:answers.md "a legal admin may delete any request, and the person a request is assigned to may delete that one whatever their level; this withdraws the legal-admin-only answer of 2026-10-29"
  - be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted."
  - fe:clavia/intake/RequestPage.tsx "const mayDelete = isLegalAdmin(signedIn) || (!!r?.assignee_user_id && r.assignee_user_id === followerId(people.me))"
  - fe:clavia/intake/IntakeListScreen.tsx "const mayDelete = (row: RequestRow) => isLegalAdmin(signedIn) || (!!meId && row.assignee_user_id === meId)"
```

**Written on 2026-11-23, and built narrower.** The id above is kept for the thirty-odd
places that cite it; its wording is the old answer's and no longer what the rule says.
Until 2026-11-23 this was `pm:answers.md "a legal admin only, and nobody else sees Delete at all"`
(2026-10-29, under dec.2026-10-27.pm-is-the-reference), and the code holds exactly that:
the automation refuses anyone who is not both on the Legal team and holding its Admin role,
and both screens draw Delete from `isLegalAdmin` alone. Row R-15 of the role test sheet of
21 November put the assignee's case to the PM, who widened it —
dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them. So three things are
now owed: the automation's caller test, the two screens' test, and the refusal's wording,
which names the admin alone. That is f.2026-11-23-delete-gate-is-still-admin-only, and it
is an undo of a gate built to this book's own instruction rather than a defect. Since
dec.2026-11-19.side-and-level-roles-given-by-six-teams a legal admin is whoever
legal-request.r.a-person-is-one-team-and-one-role counts as one; the code still tests the
Legal team's id and the Admin role id it holds itself, so it does not yet read the side role
either.

**What a non-admin is now handed cannot be undone.** The note above on atomicity is not
decoration here: a failure part way through leaves rows gone for good, and a refusal from
this action does not mean nothing happened. That reach used to stop at admins.

## 3. Examples

```example
id: legal-request.delete.x.a-lawyer-sees-no-delete
rules: [legal-request.delete.r.only-a-legal-admin-may-delete]
case: who-may
states: []
given:
  - Tom is a lawyer (the Legal access role and the Senior level role, not the Admin level), and RQ-1052 is assigned to Priya, not to him
when: he opens the ⋯ menu of RQ-1052, on the request page and on its Intake list row, and then sends a delete for it by hand
then:
  - neither menu offers Delete
  - the delete sent by hand is refused with "Only a legal admin, or the person this request is assigned to, can delete a request, so nothing was deleted."
  - read back: RQ-1052, its thread and its documents are all still there
proof: none
```

```example
id: legal-request.delete.x.the-assignee-deletes-their-own-request
rules: [legal-request.delete.r.only-a-legal-admin-may-delete]
case: who-may
states: []
given:
  - Priya holds the Legal access role and the Junior level role, not the Admin level, and RQ-1052 is assigned to her; RQ-1061 is assigned to Tom
when: she opens the ⋯ menu of each request, on the request page and on the Intake list row
then:
  - RQ-1052 offers Delete in both menus, and taking it deletes the request, its thread and its documents
  - RQ-1061 offers Delete in neither, and a delete she sends for it by hand is refused with the same words Tom was given
  - her level never comes into it: being the assignee is the whole test
proof: none
```

```example
id: legal-request.delete.x.everything-goes
rules: [legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract]
case: outside
states: []
given:
  - RQ-1060 has nine thread lines, two documents with three versions, and one comment thread
  - no contract has been opened from RQ-1060, and RQ-1052 has one
when: a legal admin deletes RQ-1060 and then RQ-1052
then:
  - RQ-1060, its lines, its documents, their versions and the comment thread are gone for good, with its followers and its deal team
  - the delete of RQ-1052 is refused, naming its contract
  - read back: the Intake list, opened next, has no RQ-1060 and still has RQ-1052, and a link to RQ-1060 says Request not found
proof: none
```

```example
id: legal-request.delete.x.the-repository-copy-goes-with-it
rules: [legal-request.delete.r.also-deletes-the-repository-copy]
case: link
states: []
given:
  - RQ-1070's document was signed by every party and fetched into the Repository as "Acme MSA", by its envelope and document ids
when: a legal admin picks Delete on RQ-1070 and confirms
then:
  - the dialog warned first that the Repository copy would go too, and suggested downloading it
  - RQ-1070 and the Repository document "Acme MSA", with its custom fields, its import and its file, are all gone for good
  - read back: the Repository list, opened next, has no "Acme MSA"; a search for it finds nothing
proof: none
```

```example
id: legal-request.delete.x.a-copy-that-cannot-be-erased
rules: [legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased]
case: call-fails
states: []
given:
  - RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, the platform cannot delete a doc, and no contract has been opened from RQ-1750
when: Lena, a legal admin, deletes RQ-1750 and confirms
then:
  - the delete goes through and the page says "RQ-1750 is deleted." with no Undo
  - no "cannot be deleted yet" message is shown
  - read back: the Intake list no longer lists RQ-1750, a link to it says Request not found, and no screen or call of the app opens any of the NDA's three editable docs
proof: none
```

```example
id: legal-request.delete.x.the-number-stays-used
rules: [legal-request.delete.r.a-number-is-never-used-again]
case: same-time
states: []
given:
  - RQ-1060 is the highest number handed out, and it has been deleted
when: a new ask is submitted
then:
  - the new request is RQ-1061, because the counter never counts back
  - read back: the Intake list shows the new request as RQ-1061, and no request as the deleted number
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.delete~legal-activity.l.request | legal-activity.l.request | cascade | every line of the thread is deleted in the same run | legal-request.delete.r.takes-the-thread | decided | pm:answers.md "its thread, its documents and their versions away for good at once" |
| legal-request.delete~legal-repository-document.l.request | legal-repository-document.l.request | cascade | the Repository document the request sent, with its file and its certificate, is deleted with the request (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy) | legal-request.delete.r.also-deletes-the-repository-copy | decided | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Deleted with request" |
| legal-request.delete~legal-document.l.request | legal-document.l.request | cascade | every document on the request is deleted with its versions; a version's editable copy the platform cannot erase stays inside the platform, out of the app's reach, until it is purged (legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased, dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge) | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | decided | pm:answers.md "its thread, its documents and their versions away for good at once" |
| legal-request.delete~legal-comment.l.request | legal-comment.l.request | cascade | every comment on the request's documents is deleted | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | decided | pm:answers.md "its thread, its documents and their versions away for good at once" |
| legal-request.delete~legal-email.l.request | legal-email.l.request | keep | the request's emails are left untouched: each is a record of something that may already have reached the counterparty, so it stays readable after the request is gone | legal-email.r.an-email-survives-its-request | decided | see legal-email.r.an-email-survives-its-request |

Since 2026-11-19 a Repository document keeps its request (legal-repository-document.l.request), and its
ripple row above says legal-request.delete.r.also-deletes-the-repository-copy cascades to it, found by
the envelope and document ids it keeps; the delete dialog warns of this first (Atlas LB-781).

## 5. People part way through
None: a delete takes the request away, so nobody is left waiting on it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.delete.k.same-time | same-time | legal-request.delete.x.the-number-stays-used |
| legal-request.delete.k.copy | copy | n/a: no automation copies a request, so there is no copy to delete beside it |
| legal-request.delete.k.outside | outside | legal-request.delete.x.everything-goes |
| legal-request.delete.k.who-may | who-may | legal-request.delete.r.only-a-legal-admin-may-delete |
| legal-request.delete.k.time | time | legal-request.delete.r.takes-the-thread |
| legal-request.delete.k.input-while-busy | input-while-busy | q.obj-lb-request-input-while-a-call-runs |
| legal-request.delete.k.part-done | part-done | q.legal-request-delete-is-not-atomic |
| legal-request.delete.k.call-fails | call-fails | legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-request.delete.t.menu-item | screen.request-page.more-delete | Delete Request | shown to a legal admin only, which is narrower than the rule wants since 2026-11-23: the person the request is assigned to should see it too, on that request alone (f.2026-11-23-delete-gate-is-still-admin-only). Under dec.2026-10-28.delete-is-a-hard-delete the item opens a dialog and never deletes. The dialog is titled "Delete {key}?" and says, in the prototype's words (LB-577, proto:src/modules-work.js "its documents and its history are deleted"): "“{title}”, its documents and its history are deleted. {requester's first name} is not told." Since Atlas LB-781 (2026-11-14), when the request has a document fetched into the Repository once signed, the dialog also warns that its signed copy in the Repository is removed too and suggests downloading or exporting it first. `Legal Intake \| Delete Request` sends nothing to anybody, so the second sentence is true. Only its Delete calls `Legal Intake \| Delete Request`; the message "{key} is deleted." offers no Undo. | legal-request.delete.r.takes-the-thread, legal-request.delete.r.also-deletes-the-repository-copy | yes |
| legal-request.delete.t.row-item | screen.intake-list.row-delete | Delete | shown to a legal admin only, which is narrower than the rule wants since 2026-11-23: the person the request is assigned to should see it too, on that request alone (f.2026-11-23-delete-gate-is-still-admin-only). Under dec.2026-10-28.delete-is-a-hard-delete, the same dialog and the same words from a list row, where a delete is cheaper to reach than it is on the request page, including the Repository warning since Atlas LB-781; the message "{key} is deleted." offers no Undo | legal-request.delete.r.takes-the-thread, legal-request.delete.r.also-deletes-the-repository-copy | yes |

## 8. Open questions
Who may delete is answered twice over: a legal admin only on 2026-10-29, and on 2026-11-23 the assignee as well, which withdrew the first. §1 and the rule's own note tell both, legal-request.delete.r.only-a-legal-admin-may-delete carries the second, and q.legal-request-delete-who-may-is-widened-to-the-assignee records how it changed. q.legal-request-delete-is-not-atomic is this page's own, answered as the developers' call. q.legal-request-delete-refused-while-a-copy-cannot-be-erased came from feat.every-version-editable and was answered on 2026-11-11; the PM overruled it on 2026-11-14 with q.legal-document-delete-with-no-platform-doc-delete (on legal-document.delete), and legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased carries that.

```question
id: q.legal-request-delete-is-not-atomic
blocks: [legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract]
ask: A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent?
options: [accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job; make the delete reversible for a short window by writing the rows aside before removing them, so a part-way failure can be undone, which reopens dec.2026-10-28.delete-is-a-hard-delete; refuse the delete up front when a request has more rows than one run can take, so the failure cannot arise, at the cost of some requests never being deletable from the app]
recommended: accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job
default_if_no_answer: accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job
door: two-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-request-delete-refused-while-a-copy-cannot-be-erased
blocks: [legal-request.delete.r.refused-while-a-copy-cannot-be-erased]
ask: Deleting a document was refused while one of its versions' editable copies cannot be fully erased (the PM's 9B of 2026-11-11). Deleting a request deletes every document on it with all its versions, and had no such refusal. When a request's documents have per-version editable copies that cannot be fully erased, what does deleting the request do?
options: [deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document; the request delete goes ahead and leaves those copies on the platform with nothing naming them; keep today: the request delete deletes no more than it does today]
recommended: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
default_if_no_answer: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
door: one-way
level: edge
who: the PM, Apoorva Ankit, and Sujal Aggarwal
status: answered
answer: the recommended option — pm:answers.md "deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased". Sujal Aggarwal, in chat, 2026-11-11. Overruled on 2026-11-14 by the PM's answer to q.legal-document-delete-with-no-platform-doc-delete: a request delete goes ahead too, and legal-request.delete.r.refused-while-a-copy-cannot-be-erased is removed
```

```question
id: q.legal-request-delete-who-may-is-widened-to-the-assignee
blocks: [legal-request.delete.r.only-a-legal-admin-may-delete]
ask: Who may delete a request? The PM answered a legal admin only on 2026-10-29, and nobody else sees Delete at all; the automation has refused everyone else since 2026-11-03 and both screens have drawn Delete for an admin alone since 2026-11-04. Row R-15 of the role test sheet of 21 November expects a Legal Non Admin to delete a request they are the assignee of.
options: [a legal admin only, as answered on 2026-10-29; a legal admin, or the person the request is assigned to, whatever their level; the assignee only, so a legal admin who is not the assignee loses Delete]
recommended: a legal admin only, as answered on 2026-10-29
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option — pm:answers.md "a legal admin may delete any request, and the person a request is assigned to may delete that one whatever their level; this withdraws the legal-admin-only answer of 2026-10-29". Apoorva Ankit on 2026-11-23. Not the recommended option: the recommendation was to leave a shipped gate alone, and taking this means the devs widen working code on the server and both screens, and a Junior assignee gains an action the page's own note says can leave rows gone for good. Carried by legal-request.delete.r.only-a-legal-admin-may-delete under dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them; built narrower today, f.2026-11-23-delete-gate-is-still-admin-only
```
