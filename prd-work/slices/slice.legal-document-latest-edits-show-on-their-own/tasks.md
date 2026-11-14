---
id: tasks.legal-document-latest-edits-show-on-their-own
kind: tasks
slice: slice.legal-document-latest-edits-show-on-their-own
change: chg.2026-11-14.latest-edits-show-on-their-own
status: draft
---

# Tasks: slice.legal-document-latest-edits-show-on-their-own

| task | side | rows | proofs | files |
|---|---|---|---|---|
| t1: poll the live doc's revision while the pane is in view (`?sinceRev=`) | page | legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | versionDocx.test.ts "pollWhileVisible", "revisionPath" | app/src/clavia/intake/versionDocx.ts |
| t2: make the latest file on its own after a settle, one at a time, one per person per revision; the seam for its source | page | legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | versionDocx.test.ts "LB-506", "makeOnce", "wordCopyFrom" | app/src/clavia/intake/versionDocx.ts |
| t3: the Updating and failure lines, and a swap that never blanks the pane (request page and chat panel) | page | screen.request-page.version-docx-behind, screen.request-document-artifact.latest-edits-line | versionDocx.test.ts lines; by hand: open in Word, type, wait | app/src/clavia/intake/VersionDocxView.tsx, app/src/clavia/clavia.css |

No backend task: the same `Legal Document | Doc API` read and `Legal Document | Word Comments` write.
