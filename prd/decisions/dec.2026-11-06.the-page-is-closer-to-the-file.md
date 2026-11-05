---
id: dec.2026-11-06.the-page-is-closer-to-the-file
kind: decision
title: The editable page comes closer to the uploaded Word file
status: agreed
---

# The editable page comes closer to the uploaded Word file

## 1. Question
The request page shows the newest version as its live doc, which an upload makes from the Word
file's text. It did not look like the file (Atlas LB-506). How close should the editable page come?

## 2. Choice

```decision
id: dec.2026-11-06.the-page-is-closer-to-the-file
question: How close should the editable page come to the uploaded Word file?
options: [keep it as now | editable as now, but closer: clause numbering, alignment and indents, tables, and the file's tracked changes by author; page layout, headers, footers and fonts left out (recommended) | the Word file itself, read only]
chosen: editable as now, but closer: clause numbering, alignment and indents, tables, and the file's tracked changes by author; page layout, headers, footers and fonts left out (recommended)
reason: the PM's answer on Atlas LB-506, pm:answers.md "Editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author. Page layout, headers, footers and fonts stay out."
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-06
answers: [q.legal-document-the-page-is-closer-to-the-file]
changes: [legal-document.edit-in-place.r.the-page-follows-the-files-layout, legal-document.edit-in-place.r.paragraphs-and-headings-only]
may_change_if: the PM team wants the page to show the file's page layout, headers, footers or fonts too
```

## 3. Why
**Two-way door.** It changes how the page draws the document, not what is stored: alignment and
indents are kept in the form the page already saves (`<p style>`), and only once a paragraph is
typed into. Of the four pieces, two are the app's (tables, in #393; alignment and indents, read
off the Word file) and two are the backend's: the upload's live doc must carry the clause numbers
and the file's own changes before the page can show them
(f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).
