---
slice: slice.legal-document-compare-preview-matches-word
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-837
made_at: 2026-11-15T08:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: a comparison's pane shows the stored redline file, Word shows the file made from its doc (Atlas LB-837)

Read on branch fix/lb-837-compare-preview-matches-word, off main (commit 2f2e6a60).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.comparison-from-its-doc | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | the pane shows a comparison's stored .docx; Open in Word and Download give the Word file made from its doc |

## 2. What the code does now

- **Compare (QA, `6add049d4c0e205463f2d4de`).** It stores the comparison's .docx from its redline
  rows, paragraphs paired in order, and writes its editable doc from the marked words. It stamps the
  version: `be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json "if ((p.docMarks == true || str(p.docMarks) == 'true') && version.docVersion != null) version.docMarks = true"`.
- **Word Comments op write (QA).** For a version with `docMarks` it makes the Word file from the doc
  (`n_pick` `marks: docBacked && v.docMarks == true`). Open in Word's SharePoint copy is made from
  the doc too.
- **The pane (app).** `docxChoice` sent every redline version to its stored file:
  `fe:clavia/intake/versionDocx.ts "return file ? { k: 'file', url: file } : { k: 'none' }"`.
- **Download (app, request page and the chat's request-document viewer, both `useDocumentFiles`).**
  `wordFile` returned the stored copy for every redline version before any call, so Download also
  gave the stored redline file.
- The app never read `docMarks` (`documentVersionsOf`, `readDocuments`).
- **UAT.** Compare there writes no `docMarks`, so every comparison is shown and downloaded from its
  stored file.

So on QA the pane and Download could show different differences from Word for one comparison.

## 3. The fix

- `documentVersionsOf` carries `doc_marks` (only when the stored version says `true`), and
  `readDocuments` carries it as the version's `docMarks`.
- `madeFromItsDoc`: a redline version with `docMarks` and a doc to make it from.
- The pane: `docxChoice` gives such a comparison `{ k: 'live', url: <stored file>, fromDoc: true }`,
  and `comparisonView` decides what is shown. It waits ("Opening the document…") while the doc's
  revision is read and the first file is made (after FIRST_SETTLE_MS, with the Word Comments op write
  Download uses), so the stored redline never shows first; then the made file. When the make fails,
  the stored .docx stays on show under "The comparison couldn’t be made as Word shows it: <reason>.
  This is the comparison as saved, which may differ from Word." with Try again. When the doc's
  revision cannot be read, the stored file shows with no line. Word's later edits to the comparison
  keep the made file on show under "Updating the comparison…". No "latest edits" wording.
- Download (`saveWordFile`, shared by the request page and the chat viewer): such a comparison is
  made by Word Comments op write; when that fails, is skipped or throws, the stored comparison is
  saved with a line saying so, the same fallback as the pane.
- Without `docMarks`, or with no doc: unchanged.

## 4. Known, not fixed here

- **Cost.** Each person viewing such a comparison makes one Word Comments write per tab (an Export
  and an asset upload), kept per person and revision (`makeOnce`, sessionStorage). This is the
  LB-506 pattern every version with no Word file of its own already follows.
- **Threads differ.** The pane's and Download's file carries only the threads the viewer may read;
  the SharePoint copy Open in Word opens carries every thread and is made once, so after later
  edits it can drift from a freshly made file. The differences shown are the same.

## 5. Why the book missed it

No rule says the pane, Download and Open in Word of one comparison show the same Word file, and no
proof row opens a comparison in all three. See f.2026-11-15-lb-837-compare-preview-differs-from-word.
