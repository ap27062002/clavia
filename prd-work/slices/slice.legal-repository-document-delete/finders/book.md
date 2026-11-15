---
finder: book
slice: slice.legal-repository-document-delete
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The server-held timing this change wires the toast/Undo to is still an open one-way door | `legal-repository-document.delete.r.when-the-delete-is-made` (the rule this slice's code must follow, per chg's own "why: t.05, d.05") is itself `status: unknown`, blocked by an *open* question. Wiring the dialog's Undo window and the "leaves the page sends it" trigger to the already-built server automation means betting on a server contract the book has not actually closed yet, not merely reading a settled rule | legal-repository-document.delete.r.when-the-delete-is-made · q.legal-repository-document-delete-when-the-browser-is-cut-off |
| book.2 | The four-part delete can stop part way, with no agreed UI signal for that state, while this change must still make the row disappear and later be treated as deleted everywhere | `legal-repository-document.delete.r.a-delete-that-stops-part-way` is `status: unknown` behind an *open* question (`q.legal-repository-document-delete-stops-part-way`). The UI this slice builds removes the row at once and shows "<name> deleted." on every Delete press, with no way yet to tell a clean delete from one that is still retrying some of document/fields/import/file | legal-repository-document.delete.r.a-delete-that-stops-part-way · q.legal-repository-document-delete-stops-part-way |
| book.3 | Leaving the Repository, opening a document, or closing the browser while the toast still shows must itself send the delete at once, not just the timeout | `legal-repository-document.delete.r.leaving-the-page-sends-it` goes past the plain "toast + timed Undo" pattern: a nav-away or browser-close event has to trigger the same delete the timer would, and the decided answer went further than the PM's own recommended option ("Not the recommended option: a closed browser no longer keeps the document") | legal-repository-document.delete.r.leaving-the-page-sends-it |
| book.4 | Delete on an In-process row must be refused before the confirm dialog ever opens, unlike every other row | `legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted` requires the row-menu's Delete to check the row's own status and refuse with "<name> is still being imported." while opening "no dialog" at all — a different client path than the normal pick-Delete-then-confirm flow this slice otherwise wires up | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted |
| book.5 | Two Legal users deleting the same document at the same time leaves one of them with an optimistically-removed row that the server later refuses | The example shows both people's deletes are each sent through the same dialog/toast flow, but only the first to land succeeds; the second's own toast later resolves as a refusal ("This document was deleted.") on a row the person's own screen already took off the list when they pressed Delete | legal-repository-document.delete.x.two-people-delete-one-document · legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
