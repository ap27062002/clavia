---
id: chg.2026-12-03.legal-review-column-rename-edge
kind: change
title: A rename to a name the table has, or to nothing, keeps the old name, and every mention shows the new one
slice: slice.legal-review-column-rename-edge
status: open
---

# A rename to a name the table has, or to nothing, keeps the old name, and every mention shows the new one

## 1. Why
Atlas LB-1845 (parent LB-1985): the column card's rename follows no rule. The sample store's `editColumn`
assigns the name straight onto the column with no taken-name or empty-name check, and the card replaces a
cleared name with one made from the prompt and always says "Column saved" (t.01, t.03, t.04). Nothing
renders a mention by its column's name, so a renamed column's prompt would read a column id (t.05). The book
already decides both behaviours: legal-review-column.rename.r.a-taken-or-empty-name saves no rename, keeps
the old name and shows the name-taken words, and legal-review-column.rename.r.renaming-renames-the-mention
shows the new name in the header and in every prompt at once, reading no answer again. The book is right; the
code follows it. No stored field, automation or object changes: the Review Tables backend is hard coded in
the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-column.rename.r.a-taken-or-empty-name | changed | part-10-review-tables/legal-review-column/rename.md | target text kept; the code must follow it: save no rename, keep the old name and show the name-taken words for a name the table has or no name; why: d.01, d.02, d.04, t.01, t.03 |
| legal-review-column.rename.r.renaming-renames-the-mention | changed | part-10-review-tables/legal-review-column/rename.md | target text kept; the code must follow it: the new name shows in the header and in every prompt that mentions the column, at once, reading no answer again; why: d.03, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.legal-review-column-rename-edge
why: the column card's rename followed no rule: a taken or cleared name was saved silently and a mention rendered as a column id; the book is right and the code follows it
decisions: []
added: []
changed: [legal-review-column.rename.r.a-taken-or-empty-name, legal-review-column.rename.r.renaming-renames-the-mention]
removed: []
```

### part-10-review-tables/legal-review-column/rename.md, 2. Rules

#### legal-review-column.rename.r.renaming-renames-the-mention · A rename renames every mention
**When** a column is renamed, **the system shall** show the new name in its header and in every prompt of the table that mentions it, at once, read no answer again, and keep each mention on the same column.

#### legal-review-column.rename.r.a-taken-or-empty-name · A name the table has, or no name
**If** the new name is already another column's name in the table (legal-review-column.add.r.a-name-already-in-the-table-is-refused), **then the system shall** save no rename, keep the old name and show legal-review-column.add.t.name-taken; a name left empty keeps the old one (the PM's answer to q.legal-review-column-rename-to-nothing).
