---
id: chg.2026-11-30.legal-template-restore-a-version-edge
kind: change
title: Build legal-template.restore-a-version (edge cases) in the front end
slice: slice.legal-template-restore-a-version-edge
status: open
---

# Build legal-template.restore-a-version (edge cases) in the front end

## 1. Why
LB-1473: the feat.template-page.scope.versions rows are in the book (change notes chg.2026-11-29.split-template-publish and chg.2026-11-26.templates-feature); this slice builds them. No new book rows in this slice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
None: no book row is added, changed or removed; the rules built are listed below.

Rules this slice builds:

- legal-template.restore-a-version.r.not-on-an-archived-template
- legal-template.restore-a-version.r.others-at-work-on-the-draft
- legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-restore-a-version-edge
why: build legal-template.restore-a-version edge rules; no book change
decisions: []
added: []
changed: []
removed: []
```

