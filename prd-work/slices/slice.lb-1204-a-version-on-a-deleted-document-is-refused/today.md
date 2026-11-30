---
id: today.slice.lb-1204-a-version-on-a-deleted-document-is-refused
kind: today
slice: slice.lb-1204-a-version-on-a-deleted-document-is-refused
tickets: [LB-1204]
status: done
---

# Today: a new version on a deleted document (LB-1204)

Read on QA, 2026-12-01, `Legal Document | Add` (6add049cf14ba609d4f92000), draft v54, deployed definition v53
(deploy 40, by user -1), before the change. The repo export was v49.

## 1. The refusal never fires for a deleted document
- Add reads the document by the given id (`storage2`, `eq("id", groovy.result.doc)`), where `doc` is
  `str(p.documentId) ?: 'none'`.
- Its main step checks `if (doc.id && doc.removed == true) { out.error = 'that document was deleted'; return out }`.
- A delete takes the row away (QA: only 1 legal_document row is marked removed; a deleted document's row is gone,
  e.g. RQ-2803's v2 document after its delete on 2026-12-01). So `doc.id` is empty, the check is skipped, and the run
  reaches `if (!requestId) { out.error = 'which request? give requestId (or the documentId of one of its documents)'; return out }`
  (`requestId = str(p.requestId) ?: str(doc.requestId)`, both empty).
- The app passes `result.error` to the Upload v<n> dialog (`fe:data/intakeActions.ts "throw new Error(result.error || 'This document could not be added.')"`),
  which shows it as the red step's reason: the developer sentence the ticket saw.

## 2. What runs before it
The .docx check is the run's first step, and the who-may check (LB-561, legal or the submit run) runs before the
main step, so both still win over this refusal. A test run as the bridge user is refused by the who-may check
("Only legal can add a document or a new version."), so the refusal can only be seen as a legal user.

## 3. Callers
The app (Upload a document, Upload a New Version, ownDoc), the gated submit (`requestId` only, never `documentId`),
Take Channel Reply, Join Channel Ask and Clavia's add_document action. The inputs and the answer's shape are not
changed; only a call naming a gone document gets a new answer (it already failed, with other words).

## 4. QA state
Add was flagged standard on QA ("User cannot update a standard automation"); cleared with the helper
6afb30065d7fcf776683ccb1 (test run 6b0deb6b3f3b26613f92021f, action clear; read back standard=false, v54).
