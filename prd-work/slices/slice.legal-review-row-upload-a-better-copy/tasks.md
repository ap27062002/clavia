---
id: tasks.legal-review-row-upload-a-better-copy
kind: tasks
slice: slice.legal-review-row-upload-a-better-copy
change: chg.2026-12-04.legal-review-row-upload-a-better-copy
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-row-upload-a-better-copy

This is a build-only slice on the frontend: the change touches one action page and one thing page of the book
but adds no grid row of its own — `legal-review-row.upload-a-better-copy` writes `legal-review-row.f.file` and
`.f.file-kind`, and `cases.md` holds two ripple rows and no one-way row — so `plan-tasks`' `start.py` refuses
for want of an agreed proof row. The plan below is the same shape the merged build-only slices
`slice.lb-1989-review-table-chat-panel` and `slice.lb-1988-review-table-cells-and-columns` use, one row per
piece of the change. Everything it builds reads and writes `app/src/data/reviewTables.ts` over
`app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The store's one write, `app/src/data/reviewTables.ts`: `uploadBetterCopy(tableId, rowId, file)` refuses a file that is not PDF, DOC or DOCX with `REFUSED_FILE_KIND_WORDS` before any write, refuses a caller who is not owner/Edit/Legal Admin through `mayChangeDocuments`, replaces the row's own `documentId` document's name and the row's file kind in place (the row keeps its name, place and assignee), pushes a reading of that row, and returns the outcome the screen says the two sentences from — keeping a Repository or watched-folder row's copy in the table only. Its unit test `app/src/data/reviewTables.uploadBetterCopy.test.ts` covers each branch | UI | legal-review-row.upload-a-better-copy, legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text, legal-review-row.upload-a-better-copy.r.another-type-is-refused, legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable, legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document | proof.review-table-upload-a-better-copy (to be written by write-proofs for feat.review-table-documents) | this PR |
| task.2 | The row's line and link, `app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the Unreadable lane reads "No text could be read from this file." with an Upload a better copy link under the row's name, shown only when `mayChange` and the table is not archived, and the link opens the dialog for that row | UI | legal-review-row.r.an-unreadable-row-says-so-under-its-name, legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, screen.review-table.better-copy-link | proof.review-table-upload-a-better-copy (to be written by write-proofs for feat.review-table-documents) | this PR |
| task.3 | The dialog, `ReviewTableScreen.tsx` and `ReviewTableScreen.css`: a floating thing joining the screen's one Escape reader (`useCloseOnEscapeOrOutside`), saying "<file> has no text Clavia could read. Upload a PDF or Word copy and Clavia reads it again." with Choose a file (PDF, DOC, DOCX) and Cancel; Cancel closes it changing nothing; a refused kind shows `REFUSED_FILE_KIND_WORDS` and leaves the row as it was; Escape closes the topmost thing first (legal-review-table.r.escape-closes-the-topmost-first) | UI | legal-review-row.upload-a-better-copy.t.dialog, legal-review-row.upload-a-better-copy.r.another-type-is-refused, screen.review-better-copy-dialog.choose-file, screen.review-better-copy-dialog.cancel | proof.review-table-upload-a-better-copy (to be written by write-proofs for feat.review-table-documents) | this PR |
| task.4 | The two sentences and the mark, `ReviewTableScreen.tsx` over the store: "Reading <file>…" while the row's reading runs, then "<name> read. Its answers are in the table."; the Unreadable mark clears once text is read and the row's new answers read Not yet verified; a copy that still gives no text keeps the row Unreadable with its line and link | UI | legal-review-row.upload-a-better-copy.t.reading, legal-review-row.upload-a-better-copy.t.read, legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable, legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | proof.review-table-upload-a-better-copy (to be written by write-proofs for feat.review-table-documents) | this PR |
| task.5 | The screen's DOM tests beside the screen (`ReviewTableScreen.dom.test.ts`): the link shows for owner/Edit/Legal Admin and not for Review, an archived table shows none, the dialog's sentence and its two controls, Cancel changing nothing, a refused kind, the two sentences, and the mark clearing on one copy and staying on another | UI | legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, legal-review-row.upload-a-better-copy.t.dialog, legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable, legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | proof.review-table-upload-a-better-copy (to be written by write-proofs for feat.review-table-documents) | this PR |

## Not run
None: this slice builds no backend item (`backend/` is untouched, the store is sample data in the app), so no
task waits on UnifyApps Headless, a tenant, or a Studio case. The page's `r.two-copies-at-once` stays as it is
(status unknown, question q.legal-review-row-two-better-copies open with engineering); nothing in this plan
settles it.
