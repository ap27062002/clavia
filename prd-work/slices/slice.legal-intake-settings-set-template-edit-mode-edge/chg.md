---
id: chg.2026-11-30.legal-intake-settings-set-template-edit-mode-edge
kind: change
title: Build legal-intake-settings.set-template-edit-mode (edge cases) in the front end
slice: slice.legal-intake-settings-set-template-edit-mode-edge
status: open
---

# Build legal-intake-settings.set-template-edit-mode (edge cases) in the front end

## 1. Why
LB-1451: the feat.templates-library.scope.edit-in-word-or-in-clavia rows are in the book (change notes chg.2026-11-29.split-template-publish and chg.2026-11-26.templates-feature); this slice builds them. No new book rows in this slice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
None: no book row is added, changed or removed; the rules built are listed below.

Rules this slice builds:

- legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it
- legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched
- legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint
- legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-intake-settings-set-template-edit-mode-edge
why: build legal-intake-settings.set-template-edit-mode edge rules; no book change
decisions: []
added: []
changed: []
removed: []
```

