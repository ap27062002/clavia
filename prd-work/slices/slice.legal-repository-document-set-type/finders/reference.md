---
finder: reference
slice: slice.legal-repository-document-set-type
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `product-book.json`'s `folders.reference_docs` is `null` and `reference.aliases` names only `pm` (the Legal Brain PM team), not a copied product's docs — Legal Brain copies no other product, so there is no reference-docs folder for this app to read for this feature. The PM team is the reference instead (CLAUDE.md: "The PM team is the reference. Legal Brain copies no other product."); the PM's own answers for Type already live in `pm:request-2026-11-12-repository.md` and `pm:answers.md`, which are book sources read by the book finder and by decide-cases, not by this one.
