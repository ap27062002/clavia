---
slice: slice.legal-document-every-version-editable
kind: notes
by: case-decider (first pass)
---

# Case decider notes for the judge

Points seen while answering rows. None changed an answer.

1. Save version and per-version docs. dec.2026-11-10.every-version-stays-editable-when-saved says every version stays editable and Save version still adds the next version from the newest. The save-version page has no rule saying the saved version gets its own editable doc and the version before keeps its doc (legal-document.save-version.r.save-as-version-freezes-the-live-doc still freezes "the live doc"). legal-document.add.r.each-new-version-gets-its-own-editable-doc names only uploads and template drafts. A possible book gap.
2. A stored file named by no version. Under the recommended option of q.legal-document-add-a-versions-editable-doc-cannot-be-made (o.02), the file is stored and no version names it. Nothing says what removes that file.
3. Each version's Word file on delete (dec.2026-11-11.a-delete-removes-each-versions-word-file) has no link row: the Word file is not legal-document.l.artifact, so no ripple row of this slice carries it.
4. Erase order. legal-document.delete.r.a-delete-erases-every-versions-editable-doc erases docs before the row; t.44 says today a stop part way leaves nothing half done. With erases in the run, a stop after some docs are erased leaves a row whose versions point at erased docs until the re-run. o.06: the platform's erase call is not known (t.46: the app's door takes GET, POST, PUT only).
5. Step-kind rows. The book says n/a for all four, and check.py C09 makes any answer from the list one-way, so all four are one-way and name decided questions even where nobody is part way (the two Google rows).

## Second pass
- Note 1 is settled by the judge: Save as Version was removed (dec.2026-11-03.save-as-version-is-removed); both save-version rows now say so.
- Notes 3 and 4 are carried by legal-document.delete.k.erase-stops-part-way.
- I filled the 24 judge rows and made the 5 reason changes notes/judge.md asked for. No new question.
