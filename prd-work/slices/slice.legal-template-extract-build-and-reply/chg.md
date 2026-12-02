---
id: chg.2026-11-30.extract-build-and-reply-as-built
kind: change
title: Build Extract's building step and reply from the book rows already added
slice: slice.legal-template-extract-build-and-reply
status: open
---

# Build Extract's building step and reply from the book rows already added

## 1. Why
The Templates PM request asks that Extract build a Draft for each template of the grouping and reply with what it kept. The book rows were already added by the Templates book work in this PR (chg.2026-11-29.split-extract); this slice builds them. No new book rows in this slice.

## 2. Rows
None: no new book rows in this slice. It builds these existing rules:
legal-template.extract-build-and-reply.r.the-building-step, legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed, legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract-build-and-reply.r.the-reply-of-extract, legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part, legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds.

## 3. New and changed rows in full

```change
id: chg.2026-11-30.extract-build-and-reply-as-built
why: builds rows chg.2026-11-29.split-extract already put in the book
decisions: []
added: []
changed: []
removed: []
```
