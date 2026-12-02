---
id: chg.2026-11-30.start-extracting-as-built
kind: change
title: Build Extract's start (the dialog and Continue in Chat) from the book rows already added
slice: slice.legal-template-start-extracting
status: open
---

# Build Extract's start from the book rows already added

## 1. Why
The Templates PM request asks for Extract from signed contracts. The book rows were already added by the Templates book work in this PR (chg.2026-11-29.split-extract and the earlier Templates notes); this slice builds them. No new book rows in this slice.

## 2. Rows
None: no new book rows in this slice. It builds these existing rules:
legal-template.start-extracting.r.who-may, legal-template.start-extracting.r.only-pdf-doc-docx-scans-included, legal-template.start-extracting.r.renaming-a-file-changes-nothing, legal-template.start-extracting.r.continue-in-chat-opens-a-chat, legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts, legal-template.start-extracting.r.case-one-signed-contract, legal-template.start-extracting.r.case-many-signed-contracts.

## 3. New and changed rows in full

```change
id: chg.2026-11-30.start-extracting-as-built
why: builds rows chg.2026-11-29.split-extract already put in the book
decisions: []
added: []
changed: []
removed: []
```
