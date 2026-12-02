---
nebula: 3
slug: "legal-document-add-refuses-a-deleted-document"
name: "Legal Document | Add (refuses a version on a deleted document, LB-1204)"
summary: "A documentId whose row is gone or marked removed is refused with 'that document was deleted' and code document_deleted, before the which-request fall-through."
entities: [{"kind":"automation","name":"Legal Document | Add"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-12-01T00:00:00.000Z"
---
Automation `Legal Document | Add`, id `6add049cf14ba609d4f92000`, on QA (qa.unifyapps.com). Saved version 55 is live
(deployment 41, 2026-12-01); before it, v54 saved and v53 deployed (deployment 40). It is linked to the QA "Legal Brain"
solution (`e_6af4bf612d067e7ff85c719f`). Export: `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json`.
Ticket: LB-1204. Book: `legal-document.add.r.refuses-a-deleted-document`, `dec.2026-11-30.a-version-on-a-deleted-document-is-refused`.

## Why

A delete takes a document's row away. Add read no row for the `documentId`, so its check
`if (doc.id && doc.removed == true)` never fired, and the run fell through to
"which request? give requestId (or the documentId of one of its documents)", which the Upload v<n> dialog showed.

## What changed

One statement, in the main Groovy step (`n_build`): before the intoLiveDoc and which-request refusals,

```
String askedDoc = str(p.documentId)
if (askedDoc.startsWith('{' + '{')) askedDoc = ''
if (askedDoc && (!doc.id || doc.removed == true)) { out.error = 'that document was deleted'; out.code = 'document_deleted'; return out }
```

The old removed-only check is folded into it. Inputs and the answer's shape are unchanged. The .docx check and the
LB-561 who-may check still run first.

## QA standard flag

Add arrived on QA as standard ("User cannot update a standard automation"). It was cleared with the temp helper
`6afb30065d7fcf776683ccb1` (test run `6b0deb6b3f3b26613f92021f`, action clear; a find run read back `standard: false`, v54).
An import can flag it again: read it back before the next deploy.

## Tested

Test runs run as the bridge user, who is not legal, so the who-may check refuses them first (runs
`6b0debcd3f3b26613f920baf`, `6b0debd43f3b26613f920cbc`, `6b0debd93f3b26613f920d44`). The rest was checked in the browser as
the legal test user, on the worktree's dev server against QA, on RQ-2803 ("QA test only - LB-1207 v79 no papers"):

| Case | Result |
|---|---|
| Upload a document, twice | two documents "QA test only - LB-1204" at v1 (deployed runs `6b0decaf9d4e5105bc3ccb8a`, `6b0decbb9d4e5105bc3ccc01`) |
| Upload a New Version on a live document | v2 "Our revision" (run `6b0decf19d4e5105bc3ccf15`) |
| Delete that document in a second tab, then Upload v3 from the first tab | the red step reads "that document was deleted", with Try again and Close; no version, no document and no Version line written |

Test data left on QA: RQ-2803 holds one document "QA test only - LB-1204" (v1) and its lines.

## Not built

Close only (no Try again) and removing the stored file no version uses: see the decision page.
