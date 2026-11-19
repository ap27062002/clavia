---
finder: reference
slice: slice.legal-repository-document-grouped-list-one-call
status: done
---
<!-- TEMPLATE for finders/reference.md. One finder agent writes it, alone.
     id: reference.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: this app has no reference product docs. `product-book.json`'s `folders.reference_docs`
is `null` (checked directly), so there is no reference-docs folder to read and no `reference.aliases`
to quote from. Legal Brain's book says it "copies no other product" and the PM team is its own
reference (CLAUDE.md, "The PM team is the reference"), so this source does not apply to this app
at all, not only to this slice.
