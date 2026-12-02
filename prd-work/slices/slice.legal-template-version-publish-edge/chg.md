---
id: chg.2026-11-30.legal-template-version-publish-edge
kind: change
title: Build legal-template-version.publish (edge cases) in the front end
slice: slice.legal-template-version-publish-edge
status: open
---

# Build legal-template-version.publish (edge cases) in the front end

## 1. Why
LB-1455: the feat.templates-library.scope.publish rows are in the book (change notes chg.2026-11-29.split-template-publish and chg.2026-11-26.templates-feature); this slice builds them. No new book rows in this slice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
None: no book row is added, changed or removed; the rules built are listed below.

Rules this slice builds:

- legal-template-version.publish.r.changes-by-hand-after-a-clavia-version
- legal-template-version.publish.r.a-taken-name-is-refused
- legal-template-version.publish.r.an-archived-template-is-not-published
- legal-template-version.publish.r.two-same-name-publishes-at-once
- legal-template-version.publish.r.two-publishes-at-once-make-one-version
- legal-template-version.publish.r.the-draft-as-it-stands-at-the-press
- legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft
- legal-template-version.publish.r.a-lost-answer-looks-again
- legal-template-version.publish.r.the-version-and-the-status-land-together

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-version-publish-edge
why: build legal-template-version.publish edge rules; no book change
decisions: []
added: []
changed: []
removed: []
```

