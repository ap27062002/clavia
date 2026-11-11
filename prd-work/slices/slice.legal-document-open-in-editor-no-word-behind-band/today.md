---
slice: slice.legal-document-open-in-editor-no-word-behind-band
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb598
made_at: 2026-11-11T13:30:00Z
status: draft
slice_kind: feature
skill_version: git:none files:e3b0c442
---

# Today: the request page shows a "reach Word after everyone closes it" band

The code was read on origin/main 4f6ed886. While a document had a live Word session and the Word
file lacked the page's newest words (`editorFile.behind`, Open in Word answering `behind`, or a save
on the page during the session), `RequestPage.tsx` drew "Changes made here reach Word after everyone
closes it." above the latest version (LB-514). The claims below quote the PR's code, which no longer
draws it.

## 1. The ask
> Remove the upper band which says that. everyone needs to close it

(Atlas LB-598, a child of LB-270. The screenshot is the request page's document pane with the band
above the latest version.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later.no-band | rule-differs | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | the request page showed the band above the latest version while the Word file was behind |

Seeds given to find_touched.py: legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | part-4-requests/legal-document/open-in-editor.md | changes | seed: the page shows no note; the rebuild stays | t.01 |
| legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it | part-4-requests/legal-document/open-in-editor.md | changes | its example: no note | t.01 |
| legal-document.open-in-editor.t.word-gets-it-later | part-4-requests/legal-document/open-in-editor.md | changes | removed: the band's words are off the screen | t.01 |
| legal-document.f.editor-file | part-4-requests/legal-document/00-about.md | reads | `behind` is still written by the backend and drives the rebuild | t.02 |

## 3. Claims
| id | claim | source |
|---|---|---|
| t.01 | Open in Word takes no "behind" callback, so nothing on the page tracks or draws the band | fe:clavia/intake/RequestPage.tsx "const { download, openWord, busy: wordBusy } = useDocumentFiles()" |
| t.02 | the request page still reads `editorFile.behind` from the stored row | fe:clavia/intake/requestDocuments.ts "behind: editorFileBehind(d.editorFile)," |
