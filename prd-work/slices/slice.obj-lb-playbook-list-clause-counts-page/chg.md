---
id: chg.2026-11-11.obj-lb-playbook-list-clause-counts-page
kind: change
title: The Playbooks list counts every clause, page by page
slice: slice.obj-lb-playbook-list-clause-counts-page
status: open
skill_version: git:none files:e3b0c442
---

# The Playbooks list counts every clause, page by page

## 1. Why
LB-568: the Clauses column was empty for anyone who could see more than 300 clause rows. The PM
asked to remove the cut ("Please remove this filter"). The book allowed the cut, so the book
changes first, then the code. The fix touches app/src only: `fe:data/playbooks.ts`,
`fe:lib/data.ts` and `fe:clavia/playbooks/PlaybooksListScreen.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-says-what-went-wrong | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the count read pages to the stated total; the cut moves to 6000 rows; why: request |
| obj-lb-playbook.x.many-clauses-are-all-counted | added | part-2-playbooks/obj-lb-playbook/00-about.md | 996 clause rows are all counted; why: request |
| obj-lb-playbook.x.a-cut-count-shows-dashes | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the cut example is past 6000 rows; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.obj-lb-playbook-list-clause-counts-page
why: the PM removed the 300-row cut on the Playbooks list's clause counts
decisions: []
added: [obj-lb-playbook.x.many-clauses-are-all-counted]
changed: [obj-lb-playbook.r.the-list-says-what-went-wrong, obj-lb-playbook.x.a-cut-count-shows-dashes]
removed: []
```

The rows are written in full on their pages in this PR.
