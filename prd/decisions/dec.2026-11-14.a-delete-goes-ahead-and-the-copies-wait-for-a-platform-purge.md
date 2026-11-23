---
id: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
kind: decision
title: A delete goes ahead while the platform cannot erase a version's copy; the copies wait inside the platform for a purge
status: agreed
---

# A delete goes ahead while the platform cannot erase a version's copy; the copies wait inside the platform for a purge

## 1. Question
Once every version is editable, each version has its own editable doc on the platform. The platform has no supported way to delete a doc: `DELETE /api/doc` answers 405, and Naman Kumar confirmed there is no supported delete (o.06). Under "9B" a document's delete, and a request's delete that would take such a document, was refused until a full erase is possible, so no document added since every version became editable could ever be deleted. Asked again on Atlas LB-561 (comment e_6af59f9b2a78505607ef4eee): A. delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it. B. blank the words first. C. keep 9B: refuse.

## 2. Choice

```decision
id: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
slice: slice.legal-document-every-version-editable
question: The platform has no supported doc delete. What does deleting a document, or a request with such a document, do?
options: [delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it | blank the words first: the delete overwrites each copy with nothing, then deletes the document | keep 9B: the delete is refused until a full erase is possible]
chosen: delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it
reason: the PM's answer, relayed by Sujal Aggarwal on 2026-11-14: pm:answers.md "the document disappears from the app and nobody can open its copies"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-14 (relayed by Sujal Aggarwal in chat)
date: 2026-11-14
answers: [q.legal-document-delete-with-no-platform-doc-delete]
replaces: [dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased, dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased]
cases: [legal-document.delete.k.call-fails, legal-request.delete.k.call-fails, legal-request.delete~legal-document.l.request]
row_answer: cascade
changes: [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-document.delete.r.refused-until-every-copy-can-be-erased, legal-request.delete.r.refused-while-a-copy-cannot-be-erased, legal-document.delete.k.call-fails, legal-document.delete~legal-document.l.artifact, legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-request.delete.k.call-fails, legal-request.delete~legal-document.l.request]
rule_text:
- legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A delete goes ahead while the platform cannot erase a version's copy: **If** someone with a Legal role deletes a document and the platform cannot erase one of its versions' editable copies, **then the system shall** still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says, so it leaves the app and nobody can open its copies from the app, and **shall** leave each copy with its saved history inside the platform until the platform supports a doc delete, when it is purged. Not built yet.
- legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A request delete goes ahead while the platform cannot erase a version's copy: **If** a legal admin deletes a request and a document on it has a version's editable copy the platform cannot erase, **then the system shall** still delete the request, its thread, its documents with all their versions and their comments, as legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract says, and **shall** leave each such copy inside the platform as legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased does. Not built yet.
reference: pm:answers.md "the document disappears from the app and nobody can open its copies"
reference_option: delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it
door_tests:
- stored data: no new field; the document and request rows go as they do today, and each copy stays on the platform as it is
- people part way: yes, once built a delete that 9B would have refused goes through; a person typing into a version when it is deleted loses the words not yet saved, as legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost says
- deletes data: yes, the delete erases the document from the app for good, and leaves the copies on the platform until a purge
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a contract's words stay in the platform's store after the delete, out of the app's reach, until the platform supports a doc delete; a client's erase request (GDPR Art. 17) is met in the app, and not yet in the platform's store
- permissions: no, who may delete is unchanged (legal-document.delete.r.only-legal-may-delete, legal-request.delete.r.only-a-legal-admin-may-delete)
may_change_if: the platform gives a supported doc delete (asked of Rishi Patel); then the copies are purged and a delete erases them in the same run, as legal-document.delete.r.a-delete-erases-every-versions-editable-doc says
```

## 3. Why
Sujal Aggarwal relayed the PM's answer in chat on 2026-11-14: "For the doc API delete thing, the document upload can be deleted. I have confirmed with the apoorva. We can delete the document". That is option A of the LB-561 question. It ends dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased (the PM's own "9B"), and with it dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased (Sujal Aggarwal's reading of 9B for a request): a request delete now goes ahead too.

### 1. Restate the case
Ana deletes the Northwind NDA on RQ-1750, whose v1 to v3 each have their own editable doc. The platform cannot delete a doc (`DELETE /api/doc` answers 405). Under 9B the delete was refused for good. Now the NDA leaves the app, and its three docs stay on the platform with nothing in the app naming them.

### 2. Who is hurt, and how many
Legal people who could not delete any newly added document under 9B are no longer stuck. The client whose words are in the copies: until the platform supports a doc delete, the words stay in the platform's store, out of the app's reach (count unknown: 0 today on QA before the build).

### 3. What the reference product does
The PM team is the reference. His answer: pm:answers.md "the document disappears from the app and nobody can open its copies".

### 4. What our code does today
The app's door to the platform's docs takes GET, POST and PUT only: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json "method must be GET, POST or PUT". A real `DELETE /api/doc` answers 405, and Naman Kumar confirmed the platform has no supported doc delete (finding f.2026-11-14-the-platform-has-no-doc-delete). The QA automations Legal Document | Change (6add049e…) and Legal Intake | Delete Request (6ae43df8…) were changed to match on 2026-11-14: Change deployed v9 on QA (test run 6af75d4bebff035f1a4f96a9, live run 6af75e11ebff035f1a500b35) and Delete Request deployed v5 on QA (old code refused in run 6af75dd8158ead43a507e670, new code deleted in run 6af75de9158ead43a507ebdc). Both still refuse while a version is out for signature (run 6af75d32ebff035f1a4f7af8).

### 5. Options
1. Delete now; the copies stay in the platform and are purged once it supports a delete (the PM's pick).
2. Blank each copy's words first, then delete.
3. Keep 9B: refuse.

### 6. Cost to people part way through
Someone typing into a version at the moment of the delete is told the unsaved words are lost, the same as for any other delete. A Word session open on a version ends with its file (legal-document.delete.r.each-versions-word-file-on-delete).

### 7. Data shape and undo
No shape changes. The delete cannot be undone in the app. The copies left on the platform are not reachable from the app.

### 8. Law and privacy
GDPR Art. 17: the document is gone from the app; its words stay in the platform's store until a purge. Legal should know that an erase request is not fully met there until the platform supports a doc delete. How the purge will find the left copies is not said yet (finding f.2026-11-14-the-platform-has-no-doc-delete). No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's answer. Pre-mortem: a year later the platform still has no doc delete and the copies pile up. Guard: the finding asks Rishi Patel for a supported doc delete, and the purge is owed once it exists.

### 10. Proof that it works
Given RQ-1750's Northwind NDA has v1 to v3, each with its own editable doc, and the platform cannot delete a doc
When Ana deletes the Northwind NDA and confirms
Then the NDA, its versions and its threads are gone from the app, the Activity tab shows "deleted Northwind NDA", and no screen or call of the app opens any of its three copies
