---
id: dec.2026-11-30.a-delete-erases-each-versions-doc-record
kind: decision
title: A document's delete erases each version's doc record, since the platform has no doc delete call
status: agreed
---

# A document's delete erases each version's doc record, since the platform has no doc delete call

## 1. Question
legal-document.delete.r.a-delete-erases-every-versions-editable-doc says a delete erases every version's editable
doc. It was not built, because the platform has no doc delete call (o.06: `DELETE /api/doc` answers 405). The QA case
`qa.api.every-version-editable.a-deleted-documents-v1-copy-cannot-be-opened` read a deleted document's first version
by its handle after the delete, and the read was accepted (Atlas LB-1322). How is a deleted document's copy made
unreadable?

## 2. Choice

```decision
id: dec.2026-11-30.a-delete-erases-each-versions-doc-record
question: How does a document's delete make every version's editable doc unreadable by its handle?
options: [delete each version's e_artifact_doc record (by the row's artifactId and every versions[].artifactId) in Legal Document | Change's delete, before the row goes, so the Doc API answers 404 for a read or a write | keep a list of deleted handles and make Legal Document | Doc API refuse any call for a handle on it]
chosen: delete each version's e_artifact_doc record (by the row's artifactId and every versions[].artifactId) in Legal Document | Change's delete, before the row goes, so the Doc API answers 404 for a read or a write
reason: engineering decided it on 2026-11-30 (Harshal Kotti, Atlas LB-1322): "When a document is deleted, mark every version's doc id as deleted, or delete the copies." Deleting the copies needs no new object and no Doc API change: once a doc record is gone the platform answers 404, and the Doc API answers ok false with status 404. That every copy is erased is the PM's (pm:answers.md "deleting a document erases every version's copy"); this decides only how
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
changes: [legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-document.delete~legal-document.l.artifact, legal-document.keep.for-ever]
may_change_if: the platform gets a doc delete call, or the PM wants a delete to go ahead when a doc record cannot be erased (F-2026-11-30-927783)
```

## 3. Why
**Not a new one-way door.** Erasing every version's copy on delete is the PM's (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy).
Two things this choice touches are left to a person and are not decided here: a failed erase now stops the delete
before the row goes, where legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased says it goes ahead
(F-2026-11-30-927783); and copies of documents deleted before this was built stay readable (F-2026-11-30-861134).

**Built on QA on 2026-11-30.** Legal Document | Change (`6add049ef14ba609d4f9200e`) v34, deployment 24 (the same deploy
as dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run). Legal Document | Doc API (`6adf4d01dc9159704c386e3d`)
is unchanged. Test run 6b0c92bda101da58109db6cf erased both copies; Doc API reads after it, 6b0c92d791f33f70ab7e2695,
6b0c92d8a101da58109dbfcf, 6b0c92daa101da58109dbffd and 6b0c92dba101da58109dc04e, each answered ok false, 404. A document out
for signature was refused and kept its copy (Doc API read 6b0c92dda101da58109dc164 still ok).
