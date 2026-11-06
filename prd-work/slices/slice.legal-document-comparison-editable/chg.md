---
id: chg.2026-11-06.legal-document-comparison-editable
kind: change
title: The request page edits a comparison, takes a new version on one and compares it again
slice: slice.legal-document-comparison-editable
status: open
---

# The request page edits a comparison, takes a new version on one and compares it again

## 1. Why
The PM ruled on 2026-11-04 that a comparison is a normal document (LB-480). The backend took it in #372; the
request page still shows a comparison read only, hides Upload a New Version on one and leaves it out of Compare.
The fix touches app/src only: `fe:data/liveDoc.ts`, `fe:clavia/intake/RequestPage.tsx`,
`fe:clavia/intake/CompareDialog.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.add.r.a-comparison-takes-new-versions | changed | part-4-requests/legal-document/add.md | target text kept; the code must follow it; the "built" note adds the app half; why: rule-differs:legal-document.add.r.a-comparison-takes-new-versions, d.02, t.03, t.04 |
| legal-document.edit-in-place.r.a-read-only-document-says-why | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must follow it; the note no longer says the page shows the comparison line; why: d.01, t.01, t.02 |
| screen.request-page.live-doc | changed | screens/part-4-requests.md | the live doc shows for a comparison like any document, and while it is open in Word; why: d.03, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.legal-document-comparison-editable
why: the request page still refuses a comparison the PM ruled is a normal document
decisions: []
added: []
changed: [legal-document.add.r.a-comparison-takes-new-versions, legal-document.edit-in-place.r.a-read-only-document-says-why, screen.request-page.live-doc]
removed: []
```

### part-4-requests/legal-document/add.md, 2. Rules

#### legal-document.add.r.a-comparison-takes-new-versions · A comparison takes new versions like any document
**The system shall** take a new version on a comparison document exactly as on any other document — the same upload, the same naming, the same Version line — and **shall not** refuse one for its kind.

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.a-read-only-document-says-why · A document that cannot be typed into says why
**When** the version on show cannot be typed into, **the system shall** show it as before and **shall** put one line above it that says why, the first that applies of: "Only the legal team edits this document."; "This is an older version. Go back to the latest to edit."; "Out for signature or signed, so it is read only."; "This document was added before editing was ready. Upload it again as a new version to edit it here." An older version's line is the one already above it.

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.live-doc | the newest version's paragraphs and headings, typed into where they stand in the Word file's own look, with Saving… / Saved in the pane's header | the document pane, in place of the version's preview, for a lawyer or a legal admin on the newest version of a document with a live doc that is not locked (open in Word too, since LB-507); a comparison counts like any document since LB-480 | legal-document.edit-in-place | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "artifactId={doc.artifactId}" |
