---
id: cases.lb-1845-legal-review-column-rename-edge
kind: cases
slice: slice.legal-review-column-rename-edge
change: chg.2026-12-03.legal-review-column-rename-edge
status: draft
---

# Cases: slice.legal-review-column-rename-edge

## 1. What changes
the column card's rename keeps the old name for a name the table has or no name, and shows a renamed column's new name in its header and in every prompt that mentions it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-column.rename | legal-review-column | update | chg names legal-review-column.rename.r.a-taken-or-empty-name and .r.renaming-renames-the-mention; the store's `editColumn` and the column card are its code | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-column.rename~legal-review-column.l.mentions | ripple | legal-review-column.l.mentions | keep | keep | each column that mentions the renamed one keeps the mention, which now reads the new name; its answers are not read again (legal-review-column.rename.r.renaming-renames-the-mention) | none | two-way | see legal-review-column.rename.r.renaming-renames-the-mention |
| legal-review-column.rename~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | keep | keep | a reading that still runs on the column goes on to its end; the rename changes only the header (legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs) | none | two-way | see legal-review-column.rename.r.renaming-renames-the-mention |

## 4. Part-way rows
None: a column holds nobody part way through anything, and a reading that waits or runs is the ripple row above.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes; a rename moves the table's Last updated and writes the sample store's own history line, for the session.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. Both rules it builds are decided
(legal-review-column.rename.r.a-taken-or-empty-name, the PM's answer to q.legal-review-column-rename-to-nothing;
legal-review-column.rename.r.renaming-renames-the-mention), and o.01-o.02 of today.md are two-way: the sample
store keeps the rename for the session and no stored shape changes.
