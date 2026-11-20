---
slice: slice.lb-932-repository-column-widths
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-932
made_at: 2026-11-19T20:00:30Z
status: draft
slice_kind: bug
skill_version: git:746d10f06 files:882d9a07
---

# Today: the Repository list keeps its column widths on a sort

Read on branch fix/lb-932-repository-column-widths (PR #810), and on origin/main (5fd182ab) with `git show origin/main:<path>`.
On origin/main the Repository ran its own column fit, `useFitColumns(tableRef, [showTable, keepGroups, cols.map((c) => c.key).join(), list.rows.length > 0, group])`.
A sort changes the read's key, `useBatches` starts again with no batches, so `list.rows` is empty until the new first
batch answers: `list.rows.length > 0` went false then true and the fit measured the new first page. Grouped, `keepGroups`
flipped the same way, and the table, hidden while the held groups showed, came back at the same width and the
ResizeObserver read 0 to that width as a change. Measured in the browser against UAT: a Name sort moved Counterparty
from 335px to 476px, and every sort moved some column.

On this branch the fit is measured once when the table first shows, and again only when the set of columns changes
(group by Counterparty or Type, or ungroup) or the table's real width changes. The held groups shown while a grouped
sort is out copy the fitted tracks when the grouping is the same.

The inventory was made earlier, not today. The code reader was not run again. The only code this slice reads is
frontend files, read directly on this branch; no automation or stored record is involved.

Bug or feature: a bug, classed `code`. The book is right: the rule says the list re-sorts as the Intake list does, and
screen.intake-list.column-sort says the widths measured from the first rows are kept, so a press does not resize the
table. Missed because proof.repository-a-failed-read-and-a-re-sort, which fails a resize on a sort, is still draft and
was never run.

## 1. The ask
> When the sorted rows arrive, the columns resize to fit the new first page of rows, so the columns move on header clicks.

> Expected (as Intake list does): Measure the column widths once, when the list first loads. Keep them while sorting and while more rows load on scroll. A longer value than the first rows held is cut with "…". Refit only when the set of columns changes: grouping by Counterparty or Type hides that column, and ungrouping brings it back.

(Atlas LB-932, "Column widths change when sorting the Repository list".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.columns-refit-on-sort | rule-differs | legal-repository-document.r.the-list-loads-as-the-intake-list-does | On origin/main every sort refit the columns to the new first page (list.rows emptied during the read; keepGroups and a hidden-then-shown table did the same when grouped). Now measured once and kept |

Seeds given to find_touched.py: legal-repository-document.r.the-list-loads-as-the-intake-list-does (the gap row's book id), screen.repository-list.column-sort (the heading press).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | changes | seed | t.01, t.02, t.03, t.04, t.05 |
| screen.repository-list.column-sort | screens/part-6-vault.md | changes | seed | t.01, t.02 |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | thing of the rule | n/a: the thing the rule lists; only read, nothing about it changes |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list, its reads (useBatches), its held rows and groups, and its column fit |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: the shared useFitColumns hook, and Intake's server-sorted fit that measures once |
| fe:clavia/shared/fitColumns.ts | n/a | n/a | yes | added by reader: the fit's arithmetic, unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Repository's columns are fitted when the table shows, when its columns change and when the grouping changes; a sort, a filter or a new batch on scroll does not refit them, because the old rows stay on screen and `showTable` stays true through the read. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "useFitColumns(tableRef, [showTable, cols.map((c) => c.key).join(), group])" | yes |
| t.02 | While a sort's read is out the rows already drawn stay, faded. | screen.repository-list.column-sort | fe:clavia/repository/RepositoryListScreen.tsx "const stale = list.loading && !!held.current.answer" | yes |
| t.03 | The fit's ResizeObserver refits only on a real change of width: a hidden table (width 0) is skipped, and a table shown again at the width it was last fitted at keeps its columns. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/shared/ListPage.tsx "if (now === 0 \|\| now === width) return" | yes |
| t.04 | While a grouped sort, filter or search is out, the held groups draw in the table's fitted tracks; after a switch to another grouping they keep the plain start until the table is refitted. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "const heldFits = keepGroups && heldGroup === group" | yes |
| t.05 | Intake's own server-sorted list still measures once, when its first rows arrive. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/shared/ListPage.tsx "onSortChange ? [shown.length > 0, columns.map((c) => c.key).join()]" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the fit stores nothing | 0 |
| used-by | grep `useFitColumns(`: ListPage's ListTable and RepositoryListScreen only, both read in this slice; the shared reach is the shared-code row | 0 |
| history | a look change writes no history row | 0 |
| timer | the fit's requestAnimationFrame is cancelled on cleanup | 0 |
| shared-code | useFitColumns is shared by every ListPage list (Intake, Playbooks, Templates, Settings lists); the ResizeObserver change applies to all | 1 |
| copy | grep `pbFitWatch` in prototype/src: the prototype refits on its own, outside the code roots, left as is | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the shared useFitColumns | every ListPage list | none, code only | nothing breaks: those lists are never hidden and shown again at the same width while their rows change; a real resize still refits (Intake sort checked in the browser: columns unchanged) | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/shared/ListPage.tsx "if (now === 0 \|\| now === width) return" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main every sort refit the columns; t.01, t.03 and t.04 hold only on this branch. t.02 and t.05 hold on both.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
