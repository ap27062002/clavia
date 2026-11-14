---
finder: reference
slice: slice.legal-repository-document-set-terminated
status: done
---
<!-- TEMPLATE for finders/reference.md. One finder agent writes it, alone.
     id: reference.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `product-book.json`'s `folders.reference_docs` is `null` — Legal Brain copies no other product, so there is no reference product docs folder to read (per this app's own CLAUDE.md, "The PM team is the reference. Legal Brain copies no other product."). The PM's own request is the reference instead, and it is already quoted directly on `legal-repository-document.set-terminated.md` and `legal-repository-document.erase-after-retention.md` (`pm:request-2026-11-12-repository.md`), which the book finder reads, not this one.
