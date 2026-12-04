---
id: chg.2026-12-04.review-table-rename-edge-cites-the-right-rule
kind: change
title: The rename keeps the later save live, and its comment names the book's rule
slice: slice.legal-review-table-rename-edge
status: open
---

# The rename keeps the later save live, and its comment names the book's rule

## 1. Why
Atlas LB-1955 (parent LB-1985, Review table lifecycle › Rename). Two people rename a table at once: the later save
must win and reach the other person's screen live, with no refusal; a name is kept to at most 100 characters, and an
empty name keeps the old one. `app/src/data/reviewTables.ts` already does both — `renameReviewTable` trims the new
name, cuts it to 100, keeps the old name for an empty box, and `changed()` tells every open screen — but its doc
comment cites `legal-review-table.r.table-name-100-characters`, an id the book no longer has; the rule it means is
`legal-review-table.r.table-name-100-characters-empty-name`. No book page changes: every row keeps its text and the
code follows it. This closes d.01 of today.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-table.r.table-name-100-characters-empty-name | changed | part-10-review-tables/legal-review-table/00-about.md | target text kept; the code must follow it; why: d.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.review-table-rename-edge-cites-the-right-rule
why: two renames at once keep the later save live, and the rename's comment names the book's rule instead of an old id
decisions: []
added: []
changed: [legal-review-table.r.table-name-100-characters-empty-name]
removed: []
```

### part-10-review-tables/legal-review-table/00-about.md, 9. Always-true rules

#### legal-review-table.r.table-name-100-characters-empty-name · A name is up to 100 characters, and an empty name keeps the old one
**If** a name is longer than 100 characters, or a rename leaves it empty, **the system shall** keep a table name to at most 100 characters and keep the old name in place of an empty one.
