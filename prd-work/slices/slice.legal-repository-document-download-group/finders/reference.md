---
finder: reference
slice: slice.legal-repository-document-download-group
status: done
---
<!-- TEMPLATE for finders/reference.md. One finder agent writes it, alone.
     id: reference.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. Checked `product-book.json` first: `folders.reference_docs` is `null`, and the top-level
`reference` key only names the PM team itself as the floor decision's reference ("the Legal Brain
PM team" / `pm-is-the-reference`), not a reference-product docs folder. There is no reference-docs
alias for this app. No reference docs for this app.
