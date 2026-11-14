---
finder: book
slice: slice.legal-repository-details-layout
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rule's own words say Escape "shall first close any open menu, editor, calendar or dialog" before going back, but the layout ticket (this slice) wires only the base listener, with no editor, calendar, menu or dialog built yet to close first (today.md t.02). The rule is a standing contract on every control the later tickets (LB-745/749/750/752/753/756) add to this page, not something this slice alone can finish. | legal-repository-document.r.the-details-page-opens-in-place |
| book.2 | The rule names exactly four things the list keeps "as they were" on Back, Close or Escape: filters, search, grouping and sort. It does not name scroll position. A build that assumes "as they were" also means the scroll offset would add behaviour the book never asked for; a build that resets the scroll to the top could also read as wrong to a reviewer skimming the plain words. | legal-repository-document.r.the-details-page-opens-in-place |
| book.3 | A sibling rule gives "focus goes back to the control that opened it" only for the Upload menu, the Document Field dropdowns, the calendars, the switcher and the delete dialog. It says nothing about focus after the details page itself closes (Back, Close or Escape back to the list) — the exact case this slice builds. | legal-repository-document.r.the-keys-the-request-does-not-give |

No reference docs, no findings-file match and no scale limit are claimed here; those live in the other four files.
