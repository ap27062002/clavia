---
id: chg.2026-11-29.legal-template-field-delete-placeholder-edge
kind: change
title: Delete one placeholder, and its field with its last place (edge rules), built from the book
slice: slice.legal-template-field-delete-placeholder-edge
status: open
---

# Delete one placeholder, and its field with its last place (edge rules), built from the book

## 1. Why
Ticket LB-1471 builds the edge rules of legal-template-field.delete-placeholder. No new book rows in this slice: the rows were added by the Templates book work (chg.2026-11-26.templates-feature, then the split change notes prd/changes/done/chg.2026-11-29.split-*.md). This note lists the rule ids the slice builds, so write-back has nothing to move.

## 2. Rows
None: no book row is added, changed or removed. The slice builds these rows as they stand:

| id | builds | page |
|---|---|---|
| legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia | yes | part-3-templates/legal-template-field/delete-placeholder.md |
| legal-template-field.delete-placeholder.r.read-only-placeholders-stay | yes | part-3-templates/legal-template-field/delete-placeholder.md |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.legal-template-field-delete-placeholder-edge
why: build the edge rules of legal-template-field.delete-placeholder as the book has them; no book change
decisions: []
added: []
changed: []
removed: []
```
