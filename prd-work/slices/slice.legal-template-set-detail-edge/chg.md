---
id: chg.2026-11-30.legal-template-set-detail-edge
kind: change
title: Build legal-template.set-detail (edge cases) in the front end
slice: slice.legal-template-set-detail-edge
status: open
---

# Build legal-template.set-detail (edge cases) in the front end

## 1. Why
LB-1461: the feat.template-page.scope.details rows are in the book (change notes chg.2026-11-29.split-template-publish and chg.2026-11-26.templates-feature); this slice builds them. No new book rows in this slice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
None: no book row is added, changed or removed; the rules built are listed below.

Rules this slice builds:

- legal-template.set-detail.r.read-only-details-take-no-change
- legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-set-detail-edge
why: build legal-template.set-detail edge rules; no book change
decisions: []
added: []
changed: []
removed: []
```

