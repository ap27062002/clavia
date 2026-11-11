---
id: chg.2026-11-11.legal-document-open-in-editor-no-word-behind-band
kind: change
title: The request page shows no "reach Word after everyone closes it" band
slice: slice.legal-document-open-in-editor-no-word-behind-band
status: open
skill_version: git:none files:e3b0c442
---

# The request page shows no "reach Word after everyone closes it" band

## 1. Why
LB-598: the PM asked to remove the band above the latest version ("Remove the upper band which says
that. everyone needs to close it"). The book had it as decided, so the book changes first, then the
code. The fix touches app/src only: `fe:clavia/intake/RequestPage.tsx`,
`fe:clavia/intake/requestDocuments.ts` and the bar style. No backend change: the rebuild at the next
open after everyone closes Word stays.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | changed | part-4-requests/legal-document/open-in-editor.md | the page shows no note; decided by the PM answer q.legal-document-word-behind-band-removed |
| legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it | changed | part-4-requests/legal-document/open-in-editor.md | its example: no note |
| legal-document.open-in-editor.t.word-gets-it-later | removed | part-4-requests/legal-document/open-in-editor.md | the band's words are off the screen |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-open-in-editor-no-word-behind-band
why: the PM removed the Word-is-behind band from the request page
decisions: []
added: []
changed: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later, legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it]
removed: [legal-document.open-in-editor.t.word-gets-it-later]
```

The rows are written in full on their pages in this PR.
