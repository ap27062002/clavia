---
finder: reference
slice: slice.legal-repository-document-set-counterparty
status: done
---
<!-- TEMPLATE for finders/reference.md. One finder agent writes it, alone.
     id: reference.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: this app has no reference product. `product-book.json`'s `folders.reference_docs` is
`null`, and Legal Brain copies no other product (CLAUDE.md, "Legal Brain copies no other
product"); the PM team is the reference, quoted as `pm:answers.md` or `pm:request-*.md`, and the
`book` finder already reads those sources directly on the touched pages.
