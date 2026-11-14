---
id: chg.2026-11-13.request-page-word-preview-safe
kind: change
title: A Word preview never runs the file's links or restyles the app
slice: slice.request-page-word-preview-safe
status: open
---

# A Word preview never runs the file's links or restyles the app

## 1. Why
A security review (2026-11-13) found that the request page's Word preview, and the two other places that draw an
uploaded .docx into the app's page, kept a file's javascript: and data: links live (one ran in the app's origin),
let its styles restyle the whole page, ran an altChunk's script in a same-origin frame, and drew a file of any size.
The book rows are right and keep their text: the pane shows the document. The fix touches app/src only: one seam,
`fe:clavia/shared/docxView/drawInPage.ts` (new), used by `fe:clavia/shared/DocxPreview.tsx`,
`fe:clavia/intake/docxRuns.ts` (h.01) and `fe:components/FileViewer.tsx` (h.02); the size limits are the view-only
viewer's `load.ts` (PR #478), carried over word for word. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-row | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: rule-differs:screen.request-page.doc-row.preview-runs-file-links, t.01 to t.04 |
| screen.request-page.version-menu-item | changed | screens/part-4-requests.md | target text kept; the code must follow it; t.01 to t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.request-page-word-preview-safe
why: a Word preview ran the file's links in the app and let the file's styles restyle the app
decisions: []
added: []
changed: [screen.request-page.doc-row, screen.request-page.version-menu-item]
removed: []
```

The rows keep their text.

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.doc-row | the document's short title | each row of the Documents tab and of the recent-documents block | no action: shows that document in the right-hand pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "data-doc={d.id}" |
| screen.request-page.version-menu-item | v<n>, <name> (· Latest on the newest), and under it <when> · <who>; a first version nobody named reads <document name> v1 (LB-437) | the version list, newest first, the one on show ticked | no action: shows that version in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx ">v{i + 1}</span>" |
