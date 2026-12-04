---
slice: slice.legal-review-table-rename-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1955
made_at: 2026-12-04T02:20:00Z
status: draft
slice_kind: bug
---

# Today: two renames at once, and a rename comment that names a rule the book no longer has

The code was read on origin/main (217936b40).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-table.r.table-name-100-characters-empty-name.lb-1955 | rule-differs | legal-review-table.r.table-name-100-characters-empty-name | the doc comment above renameReviewTable cites the old rule id legal-review-table.r.table-name-100-characters, which the book no longer has |
| rule-differs:legal-review-table.rename.r.two-saves-at-once-the-later-wins.lb-1955 | rule-differs | legal-review-table.rename.r.two-saves-at-once-the-later-wins | renameReviewTable keeps the later save and tells every open screen through changed(), so the other person sees the later name live with no refusal |

(Atlas LB-1955, parent LB-1985, Review table lifecycle › Rename.) The ticket also carries the slice's two asks: a
table name held to at most 100 characters with an empty name keeping the old one, and two renames at once where the
later save wins and reaches the other person's screen live, with no refusal.

Seeds given to find_touched.py: legal-review-table.rename.r.two-saves-at-once-the-later-wins,
legal-review-table.r.table-name-100-characters-empty-name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | not touched by this slice: the decision both rules cite | n/a: the decision is read, not changed |
| legal-review-table | part-10-review-tables/legal-review-table/00-about.md | reads | the thing whose name field the two rules govern | n/a: the thing row is not changed |
| legal-review-table.f.general-access | part-10-review-tables/legal-review-table/00-about.md | reads | named by the later-save rule; a rename leaves it as it was | n/a: the field row is not changed |
| legal-review-table.f.name | part-10-review-tables/legal-review-table/00-about.md | reads | the field both rules are about | n/a: the field row is not changed |
| legal-review-table.f.people | part-10-review-tables/legal-review-table/00-about.md | reads | named by the later-save rule; a rename leaves it as it was | n/a: the field row is not changed |
| legal-review-table.r.table-name-100-characters-empty-name | part-10-review-tables/legal-review-table/00-about.md | changes | the code's comment must name this rule, and the code must follow it | t.02, t.03 |
| legal-review-table.rename | part-10-review-tables/legal-review-table/rename.md | reads | the action the later-save rule is a rule of | n/a: the action row is not changed |
| legal-review-table.rename.k.same-time | part-10-review-tables/legal-review-table/rename.md | reads | the same-time case the rule answers | t.01 |
| legal-review-table.rename.r.two-saves-at-once-the-later-wins | part-10-review-tables/legal-review-table/rename.md | reads | the rule the store already follows: the later save wins and every open screen is told | t.01, t.04 |
| legal-review-table.rename.x.grace-and-matt-rename-at-once | part-10-review-tables/legal-review-table/rename.md | reads | the example the ticket's check follows | t.01 |
| legal-review-table.s.active | part-10-review-tables/legal-review-table/00-about.md | reads | both rules hold while the table is Active | n/a: the state row is not changed |
| legal-review-table.share.k.same-time | part-10-review-tables/legal-review-table/share.md | reads | the same-time case the later-save rule also covers | t.01 |
| legal-review-table.tell-new-people.k.same-time | part-10-review-tables/legal-review-table/tell-new-people.md | reads | a same-time case that reads the same rule | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the two rules quote; a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the in-memory sample store; renameReviewTable trims the new name, cuts it to 100, keeps the old name for an empty box, and changed() tells every listener |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the table screen; the pencil calls renameReviewTable, and the screen reads the store through useSyncExternalStore |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A table keeps one name, so a second rename overwrites the first, and every open screen is told through the listener list — the later save wins and is shown live, with no refusal. | legal-review-table.rename.r.two-saves-at-once-the-later-wins | fe:data/reviewTables.ts "for (const l of listeners) l()" | yes |
| t.02 | renameReviewTable trims the new name, keeps at most 100 characters, and returns null for an empty name, so the old name stays. | legal-review-table.r.table-name-100-characters-empty-name | fe:data/reviewTables.ts "t.name = name.trim().slice(0, 100)" | yes |
| t.03 | The doc comment above renameReviewTable cites legal-review-table.r.table-name-100-characters, a rule id the book no longer has; the rule it means is legal-review-table.r.table-name-100-characters-empty-name. | legal-review-table.r.table-name-100-characters-empty-name | fe:data/reviewTables.ts "an empty name keeps the old one (legal-review-table.r.table-name-100-characters)" | no |
| t.04 | The table screen draws the name from the store through useSyncExternalStore and its pencil calls renameReviewTable, so a rename is drawn again on every open screen with no error. | legal-review-table.rename.r.two-saves-at-once-the-later-wins | fe:clavia/reviewTables/ReviewTableScreen.tsx "useSyncExternalStore(subscribeReviewTables, reviewTablesVersion)" | yes |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | inventory json_id_paths for legal-review-table: none; grep `tableId` and `table.id` in app/src/data/reviewTables.ts — every link is a plain field, no id kept inside a JSON field | 0 |
| used-by | grep `renameReviewTable` across app/src: one caller, the table screen | 0 |
| history | grep `touch(` and `history.push` in app/src/data/reviewTables.ts: a rename writes `renamed the table` with the table's id, and nothing reads it back as proof | 0 |
| timer | grep `setTimeout`, `setInterval` in app/src/data/reviewTables.ts and app/src/clavia/reviewTables: none reads or changes these rows | 0 |
| shared-code | renameReviewTable is called by the screen alone; changed() is shared by every write, but it only tells listeners the version moved | 0 |
| copy | grep `duplicateReviewTable` and `(copy)` in app/src/data/reviewTables.ts: a duplicate names itself `<name> (copy)` and copies nothing of the rename | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-review-table.r.table-name-100-characters-empty-name | the rule that keeps a name to 100 characters and keeps the old name for an empty one is legal-review-table.r.table-name-100-characters-empty-name | the doc comment above renameReviewTable names the old id legal-review-table.r.table-name-100-characters | source-stale |

## 7. Already true?
Answer: part
- t.01 and t.02: the store already does both — renameReviewTable trims, cuts to 100 and keeps the old name for an empty box, and changed() tells every open screen, so the later rename wins and is shown live with no refusal.
- t.03: only the citation is wrong; the code's behaviour follows legal-review-table.r.table-name-100-characters-empty-name already, and the comment must name that rule instead of the old id.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
