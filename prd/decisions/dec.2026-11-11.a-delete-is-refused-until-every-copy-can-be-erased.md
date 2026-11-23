---
id: dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased
kind: decision
title: A document delete is refused until every version's editable copy can be fully erased
status: agreed
---

# A document delete is refused until every version's editable copy can be fully erased

**Superseded on 2026-11-14** by dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge: Apoorva Ankit (relayed by Sujal Aggarwal) chose that a delete goes ahead and the copies stay in the platform until it supports a doc delete. What stands below is the 11 November ruling itself, unedited, so the three days it governed can be read back.

## 1. Question
Once every version is editable, deleting a document must erase every version's own editable doc (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). Whether the platform can erase a doc at all is not proven (o.06: the app's door to the platform's docs takes GET, POST and PUT only). If a version's editable copy cannot be fully erased, what does the delete do?

## 2. Choice

```decision
id: dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased
slice: slice.legal-document-every-version-editable
question: If the platform cannot fully erase a version's editable copy, what does deleting the document do?
options: [blank its words: the delete overwrites the copy with nothing and then takes the row; refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible; leave the copy unreachable: the row goes and the copy stays on the platform with nothing naming it]
chosen: refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible
reason: the PM's answer 9B: pm:answers.md "if the platform cannot fully erase a version's editable copy, deleting the document is refused until a full erase is possible"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-delete-when-a-copy-cannot-be-erased]
cases: [legal-document.delete.k.copy-cannot-be-erased]
row_answer: block
changes: [legal-document.delete.r.refused-until-every-copy-can-be-erased, legal-document.delete.k.call-fails]
rule_text:
- legal-document.delete.r.refused-until-every-copy-can-be-erased · A delete is refused until every version's editable copy can be fully erased: **If** someone deletes a document and the platform cannot fully erase one of its versions' editable copies, **then the system shall** refuse the delete before anything is erased, keep the document, its versions, its threads and its Word files as they are, and tell the person "This document cannot be deleted yet: one of its versions' copies cannot be fully erased.", until a full erase is possible. Since the platform's erase call is not proven (o.06), deleting a document that has per-version editable copies **shall** be refused until it is; a document with no per-version copy (every version stored before every version was editable) is deleted as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says. Not built yet.
reference: pm:answers.md "if the platform cannot fully erase a version's editable copy, deleting the document is refused until a full erase is possible"
reference_option: refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible
door_tests:
- stored data: no, nothing new is stored; a refused delete leaves every row as it is
- people part way: no, a delete takes effect in one call and holds nobody in a wait; a refused one changes nothing for anybody inside
- deletes data: yes, the pick decides when a delete may erase data: it refuses rather than erase only part, so the delete erases nothing until a full erase is possible
- sends to real people: no, the refusal is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a client's erase request (GDPR Art. 17) on a document with per-version copies cannot be met in the app until the erase call is proven; under the other options a copy of the words could outlive the delete
- permissions: no, who may delete is unchanged (legal-document.delete.r.only-legal-may-delete); the pick refuses the act for everybody until erase is possible
may_change_if: the platform's erase call is proven (o.06), or proven not to exist
```

## 3. Why
Apoorva Ankit answered "9B" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f): refuse the delete. The question was new in this round: it came out of answer 2 (dec.2026-11-11.a-failed-add-removes-what-it-made), which also waits on the erase call. The rule is legal-document.delete.r.refused-until-every-copy-can-be-erased; it stands beside legal-document.delete.r.a-delete-erases-every-versions-editable-doc, which says what a delete erases once it may run.

### 1. Restate the case
Ana deletes the Northwind NDA on RQ-1750, whose v1 to v3 were added after every version became editable, each with its own editable doc. The platform's erase call is not proven (o.06), so the copies cannot be fully erased. Row: legal-document.delete.k.copy-cannot-be-erased.

### 2. Who is hurt, and how many
Every legal person who deletes a document with per-version copies before the erase call is proven: each such delete is refused (unknown: count on the tenant, 0 today since nothing is built). The client whose words are in the copies keeps them out of the app's reach under no option but this one.

### 3. What the reference product does
The PM team is the reference. His answer: pm:answers.md "if the platform cannot fully erase a version's editable copy, deleting the document is refused until a full erase is possible". It keeps his delete rule whole: pm:answers.md "deleting a document erases every version's copy".

### 4. What our code does today
The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json "method must be GET, POST or PUT". The delete erases no doc today (legal-document.delete.r.a-delete-erases-every-versions-editable-doc, not built yet).

### 5. Options
1. Blank its words: overwrite the copy with nothing, then take the row.
2. Refuse the delete, with the reason, until a full erase is possible (the PM's pick).
3. Leave the copy unreachable: the row goes, the copy stays with nothing naming it.

### 6. Cost to people part way through
Nobody is part way: a delete is one call. A person typing into a version keeps typing; a Word session stays open, since the refused delete removes nothing.

### 7. Data shape and undo
Nothing is stored or erased under the pick: a refused delete can be run again once erase is proven, with no loss. Options 1 and 3 could not be undone.

### 8. Law and privacy
GDPR Art. 17: under the pick no copy outlives a delete, because no delete runs part way. Until o.06 is proven, an erase request on such a document cannot be met in the app, and legal must know that. No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Option 2, the PM's answer: a delete either erases everything or nothing. Pre-mortem: three months later o.06 is still unproven and legal cannot delete any new document. Guard: the build proves the erase call first (o.06), and the refusal says why.

### 10. Proof that it works
Given RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, and the platform's erase call for a doc is not available
When Ana deletes the Northwind NDA and confirms
Then the delete is refused with "This document cannot be deleted yet: one of its versions' copies cannot be fully erased.", and the NDA, its three versions, their editable docs and its threads are all still there
