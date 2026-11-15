---
id: chg.2026-11-15.legal-document-compare-preview-matches-word
kind: change
title: A comparison's pane shows the Word file Word and Download give (Atlas LB-837)
slice: slice.legal-document-compare-preview-matches-word
status: open
---

# A comparison's pane shows the Word file Word and Download give (Atlas LB-837)

## 1. Why
On QA a comparison's stored .docx is paired paragraph by paragraph from its redline rows, while
Open in Word makes its Word file from its doc (`docMarks`). The pane and Download (request page and
the chat's request-document viewer) gave the stored file, so they could differ from Word. Both now
make the file from the doc, and fall back to the stored comparison, saying so, when that fails. legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
and legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file already ask for the
version's Word file and the exact version on show; the code now follows them.

## 2. Rows
No rows are added, changed or removed. The missing sentence (the pane, Download and Open in Word
show the same file) is written as a finding for the PM, not decided here.

## 3. New and changed rows in full

```change
id: chg.2026-11-15.legal-document-compare-preview-matches-word
why: the pane and Download gave a comparison's stored redline file while Word gives the file made from its doc (Atlas LB-837); the book's rules already ask for the version's own Word file
decisions: []
added: []
changed: []
removed: []
```
