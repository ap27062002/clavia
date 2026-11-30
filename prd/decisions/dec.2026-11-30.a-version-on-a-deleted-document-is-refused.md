---
id: dec.2026-11-30.a-version-on-a-deleted-document-is-refused
kind: decision
title: A new version put on a document that is gone is refused with "that document was deleted" and the code document_deleted
status: agreed
---

# A new version put on a document that is gone is refused with "that document was deleted" and the code document_deleted

## 1. Question
A lawyer uploads a new version on a document that somebody deleted in another tab. A delete takes the
document's row away, so `Legal Document | Add` read no row, skipped its own "that document was deleted"
refusal (it only fired for a row still there and marked removed), and fell through to the developer
sentence "which request? give requestId (or the documentId of one of its documents)", which the Upload
v<n> dialog showed as the red step's reason (Atlas LB-1204). What does Add answer when the document a
version is put on is gone?

## 2. Choice

```decision
id: dec.2026-11-30.a-version-on-a-deleted-document-is-refused
slice: slice.lb-1204-a-version-on-a-deleted-document-is-refused
question: What does Legal Document | Add answer when it is given a documentId whose row is gone or marked removed?
options: [refuse with the reason "that document was deleted" and the code document_deleted, before the refusal that asks which request, writing nothing; keep the which-request refusal and let the screen word it; make a new document on the request instead]
chosen: refuse with the reason "that document was deleted" and the code document_deleted, before the refusal that asks which request, writing nothing
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1204 ("Legal Document Add refuses with code document_deleted and a plain reason"). The book already said a version never goes on a deleted document (legal-document.add.r.refuses-a-deleted-document) and the automation already held those words for a row marked removed; a row that is gone is the same case. The reason reaches the person through the Upload v<n> dialog's red step, as legal-document.add.r.an-upload-shows-the-working-card says. Built and deployed on QA on 2026-12-01 (Legal Document | Add v55, deploy 41): RQ-2803's v2 document deleted in a second tab, then Upload v3 from the first tab shows "that document was deleted" and writes no version and no line.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-document.add.r.refuses-a-deleted-document]
door_tests:
- stored data: no, nothing is written and no field changes shape
- people part way: no, it only answers a call made on a document already gone
- deletes data: no, nothing is removed
- sends to real people: no, no message goes out
- money: no
- law or privacy: no, the reason names no person and no content
- permissions: no, who may add is unchanged (legal-document.add.r.who-may-add) and runs first
may_change_if: the PM wants other words for the reason, or a way to put the file on the request as a new document instead
```

## 3. Why
Two-way: it is the words and code of a refusal that writes nothing. The rest of the same Atlas comment is
not decided here and not built: offering only Close (no Try again) goes against the PM's
legal-document.add.r.an-upload-shows-the-working-card ("a red step with Try again"), and removing the
uploaded file no version uses waits on a proven remove call, as dec.2026-11-11.a-failed-add-removes-what-it-made
already records.
