---
slice: slice.obj-lb-playbook-list-clause-counts-page
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb568
made_at: 2026-11-11T13:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Playbooks list's Clauses column is empty past 300 clause rows

The code was read on origin/main 4f6ed886. `usePlaybookClauseCounts` in `app/src/data/playbooks.ts`
read every listed playbook's clause rows in ONE storage read of `CLAUSES_LIMIT` (300) rows and
returned `complete: !hasMore`. `clauseCell` in `playbookListRules.ts` shows a dash in every cell
when the read is not complete, and `listNotes` says "Clause counts are not shown: there are more
than 300 clauses to count." The QA tenant holds 996 clause rows, so anyone who could see more than
300 of them got an empty column. The claims below quote the PR's code, which pages the read.

## 1. The ask
> Clauses column in the list view should show number of clauses in the playbook for all the users
> Please remove this filter

(Atlas LB-568, a child of LB-200 "Playbooks QA". The comment's screenshot is the note "Clause counts
are not shown: there are more than 300 clauses to count.")

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.the-list-says-what-went-wrong.clause-count-cut-at-300 | rule-differs | obj-lb-playbook.r.the-list-says-what-went-wrong | one read of 300 clause rows; past that every Clauses cell is a dash |

Seeds: obj-lb-playbook.r.the-list-says-what-went-wrong.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.the-list-says-what-went-wrong | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed: the cut moves from 300 to 6000 rows, and the read pages | t.01, t.02 |
| obj-lb-playbook.x.many-clauses-are-all-counted | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added example: 996 rows are all counted | t.01 |
| obj-lb-playbook.x.a-cut-count-shows-dashes | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the cut example moves to 6100 rows | t.02 |
| obj-lb-playbook.r.the-list-figures | part-2-playbooks/obj-lb-playbook/00-about.md | reads | its note quoted the old one-page read | t.02 |

## 3. Claims
| id | claim | source |
|---|---|---|
| t.01 | after the first page, the rest are read 300 at a time to the stated total | fe:data/playbooks.ts "for (let offset = CLAUSES_LIMIT; offset < total; offset += CLAUSES_LIMIT) offsets.push(offset)" |
| t.02 | the count is cut only past 6000 rows or with no stated total | fe:data/playbooks.ts "const cut = first.hasMore === true && (first.total === undefined || first.total > CLAUSE_COUNT_LIMIT)" |
| t.03 | each page is its own storage read on the same object, so a refresh re-reads it | fe:lib/data.ts "export function useStorageChunks<T>(" |
