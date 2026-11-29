---
id: chg.2026-11-30.extract-check-the-contracts-as-built
kind: change
title: Build Extract's contract checks from the book rows already added
slice: slice.legal-template-extract-check-the-contracts
status: open
---

# Build Extract's contract checks from the book rows already added

## 1. Why
The Templates PM request asks that Extract check each signed contract before building. The book rows were already added by the Templates book work in this PR (chg.2026-11-29.split-extract); this slice builds them. No new book rows in this slice.

## 2. Rows
None: no new book rows in this slice. It builds these existing rules:
legal-template.extract-check-the-contracts.r.the-working-steps-of-extract, legal-template.extract-check-the-contracts.r.file-from-the-repository, legal-template.extract-check-the-contracts.r.file-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper, legal-template.extract-check-the-contracts.r.file-an-amendment, legal-template.extract-check-the-contracts.r.file-cannot-be-read, legal-template.extract-check-the-contracts.r.file-a-scan, legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing.
The edge rule legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked is built in slice.legal-template-extract-check-the-contracts-edge.

## 3. New and changed rows in full

```change
id: chg.2026-11-30.extract-check-the-contracts-as-built
why: builds rows chg.2026-11-29.split-extract already put in the book
decisions: []
added: []
changed: []
removed: []
```
