---
id: chg.2026-11-06.word-behind-band
kind: change
title: While Word has the file, the page says its changes reach Word after everyone closes it (LB-514)
status: done
---

# While Word has the file, the page says its changes reach Word after everyone closes it (LB-514)

## 1. Why
LB-514 asked that edits made on the page reach Word. Apoorva Ankit answered yes on the ticket (comment e_6aece9a32a78505607a6cfdd): edits made on the page while someone has the document open in Word reach Word at the next open, after everyone closes it, and the page says so. `Legal Document | SharePoint` does the rebuild since PR #407 and marks the file behind. The book **missed** this: it had no rule for the page while the Word file is behind the page.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | added | part-4-requests/legal-document/open-in-editor.md | the band and the rebuild at the next open; why: request |
| legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it | added | part-4-requests/legal-document/open-in-editor.md | its example; why: request |
| legal-document.open-in-editor.t.word-gets-it-later | added | part-4-requests/legal-document/open-in-editor.md | the band's words on screen; why: request |
| q.legal-document-word-gets-page-changes-after-close | added | part-4-requests/legal-document/open-in-editor.md | the PM's answered question; why: request |
| legal-document.f.editor-file | changed | part-4-requests/legal-document/00-about.md | its meaning names `behind` and `rebuildError`, which Legal Document \| SharePoint writes since PR #407; why: request |
| q.legal-document-word-rebuild-error-shown | added | part-4-requests/legal-document/open-in-editor.md | open: is `editorFile.rebuildError` shown; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.word-behind-band
why: the page shows the PM's band while the Word file is behind the page
decisions: []
added: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later, legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it, q.legal-document-word-gets-page-changes-after-close, q.legal-document-word-rebuild-error-shown]
changed: [legal-document.f.editor-file]
removed: []
```

The rows are written in full on `part-4-requests/legal-document/open-in-editor.md`.

legal-document.open-in-editor.t.word-gets-it-later, the band's words, was added here and removed
by chg.2026-11-11.lb-598-no-word-behind-band, so it leaves this note's `added` list.
