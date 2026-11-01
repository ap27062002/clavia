---
id: chg.2026-11-01.open-in-word-through-sharepoint
kind: change
title: Open in Word opens the document's one SharePoint file, for legal only
status: done
---

# Open in Word opens the document's one SharePoint file, for legal only

## 1. Why
The Clavia Word Comments hand-off (1 Nov 2026) put `Legal Document | SharePoint` (`op: "open"`)
live on orbit: one SharePoint file per document, made on the first open with every thread and
reused after, a view link while the document is out for signature or signed, and a refusal for
anyone who is not legal. The app's Open in Word was still a stub that gave a Word copy. It now
calls the automation, under the rules legal-document.open-in-editor already held. One thing the
hand-off asks that no PM answer covers, the page re-reading while Word has the file, is written as
an `unknown` rule with a two-way question.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | added | part-4-requests/legal-document/open-in-editor.md | the page re-reads documents and comments while a file is open in Word |
| legal-document.open-in-editor.k.changed-while-open | changed | part-4-requests/legal-document/open-in-editor.md | points at the new rule |
| legal-document.open-in-editor.t.menu-item | changed | part-4-requests/legal-document/open-in-editor.md | the control now does what its label says |
| screen.request-page.open-in-word | changed | screens/part-4-requests.md | built; legal only; read-only label |
| legal-document.f.editor-file | changed | part-4-requests/legal-document/00-about.md | written for Word since 2026-11-01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-01.open-in-word-through-sharepoint
why: Open in Word now opens the document's SharePoint file
decisions: []
added: [legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file]
changed: [legal-document.open-in-editor.k.changed-while-open, legal-document.open-in-editor.t.menu-item, screen.request-page.open-in-word, legal-document.f.editor-file]
removed: []
```

See the pages named above.
