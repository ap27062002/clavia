---
slice: slice.obj-lb-playbook-list-like-intake
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb569
made_at: 2026-11-11T13:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Playbooks list says "Showing the first 200 playbooks" under 25 rows

The code was read on origin/main 050364cf. `app/src/data/playbooks.ts` read the list in one read
of `PLAYBOOKS_LIMIT` (200) rows (fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200"), and
`listNotes` put "Showing the first 200 playbooks." under the table when that read came back full
(fe:clavia/playbooks/playbookListRules.ts "notes.push(`Showing the first ${args.playbooksLimit} playbooks.`)").
The table drew 25 rows at a time as you scroll (fe:clavia/playbooks/PlaybooksListScreen.tsx "revealBy={25}"),
so the line spoke of 200 under a list showing 25, and playbooks past 200 were never read.
The clause counts already page to their end since LB-568 (fe:lib/data.ts "export function useStorageChunks<T>(").

## 1. The ask
> I do not want any showing the first 200 playbooks and whatever text is coming at the bottom. Keep the behavior same as this intake page. And maybe keep pagination size 25.

(Harshal Kotti in chat on Atlas LB-569, a child of LB-200 "Playbooks QA". Saved in
`prd-work/pm/request-2026-11-11-lb-568-569-playbook-list.md`. Intake draws 25 rows at a time as you
scroll, and has no count line: fe:clavia/shared/ScrollMore.tsx "the prototype's lists have no count line".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time.like-intake | rule-differs | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | stops at 200 playbooks and says "Showing the first 200 playbooks." under the table |

## 2. Rows it touches
| id | page | role | why |
|---|---|---|---|
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | part-2-playbooks/obj-lb-playbook/00-about.md | changed | reads every playbook, no count line |
| obj-lb-playbook.x.sixty-playbooks-scroll-in | part-2-playbooks/obj-lb-playbook/00-about.md | changed | no line under the table |
| obj-lb-playbook.r.the-list-says-what-went-wrong | part-2-playbooks/obj-lb-playbook/00-about.md | changed | cut means the page cap was reached |
| feat.playbooks-list.scope.paging | part-2-playbooks/feature-playbooks-list.md | changed | as Intake |
