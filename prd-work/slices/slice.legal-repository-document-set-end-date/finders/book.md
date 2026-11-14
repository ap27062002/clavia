---
finder: book
slice: slice.legal-repository-document-set-end-date
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A plain build could rework the retention clock only when a new day is picked, and miss doing the same when the calendar is Cleared. | The decided rule covers both in one EARS statement ("changes or clears the End date"), so the UI and the one Update call behind it must treat Clear the same as a new day, not as a separate no-clock-touch path. | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock |
| book.2 | A plain build could treat "what happens to a document already waiting for the retention erase" and "what happens if the document is deleted or being edited by someone else while this save runs" as open questions for this ticket, and re-ask or skip them. | Both are already decided on this exact action's own page: the part-way row for legal-repository-document.s.past-retention answers "clear" (decided), and section 6's same-time and deleted-link rows point at already-decided rules (legal-repository-document.r.two-people-change-one-document, with a worked example, and legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends). | legal-repository-document.set-end-date~legal-repository-document.s.past-retention; legal-repository-document.set-end-date.k.deleted-link; legal-repository-document.set-end-date.k.same-time |
| book.3 | A plain build of "save the picked day" could stop at the date write and miss that some saves must stop first and ask the person to confirm an erase, 24 hours out. | The action's own "What it does" text and its screen-text row (`legal-repository-document.set-end-date.t.erase-warning`) require the erase-warning dialog before saving whenever the new day (or a Clear) would put the document more than 7 years past its end; this is part of set-end-date's own UI, not a separate ticket. | legal-repository-document.set-end-date.t.erase-warning |
