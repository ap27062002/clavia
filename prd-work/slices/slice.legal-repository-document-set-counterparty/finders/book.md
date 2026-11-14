---
finder: book
slice: slice.legal-repository-document-set-counterparty
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | the book promises a stored name is kept "once", but the same book admits the check that enforces this reads the whole list with no cap, on an action every document save may run | `legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list` hands every save, picked or typed, to `legal-counterparty-name.add`, whose own `legal-counterparty-name.add.k.read-cap` row says the match "reads every stored name on the server to compare one name with them, with no row cap" — and `legal-counterparty-name.r.names-only-never-removed` says the list "never remov[es] a name, whatever is later deleted or erased," so it only grows. The two facts together mean the per-save dedup check this action depends on gets slower, and (per the scale finder's reading of the code behind it) less safe, as the book's own design keeps adding to the one list it never caps. | legal-counterparty-name.add.k.read-cap · legal-counterparty-name.r.names-only-never-removed |
| book.2 | the dropdown's own read-cap rule names the unbounded list as the reason it needs paging, but says nothing about the exact-match write path this action also depends on | `legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time` says plainly "The stored counterparty list only grows, since no name is ever removed" and pages the dropdown at 25 for that reason; the save path's own exact-match step (used by `a-picked-name-becomes-the-counterparty` and `every-saved-name-goes-to-the-name-list`) is covered by neither this rule's `read-cap` case nor any other rule on this page, so the one thing the book treats as a scale problem for reading has no matching rule for the write that decides whether a save is a duplicate. | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time |

No reference-docs row applies (see `reference.md`); no history, ripple or part-way row is open on this page (section 4, 5 and 8 of `set-counterparty.md` are closed, and its one open question is `status: answered`).
