---
id: chg.2026-11-28.playbook-delete-long-name-wraps
kind: change
title: A long name with no spaces wraps inside the Delete question
slice: slice.playbook-delete-long-name-wraps
status: open
---

# A long name with no spaces wraps inside the Delete question

## 1. Why
LB-1417 (QA run 2026-11-28): a 64-letter playbook name with no spaces ran about 40px past the Delete Playbook question's right edge. The book's proof says the whole name shows, wrapped. The fix is in app/src only, on the shared `fe:clavia/clavia.css` .pb-confirm-lead. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | n/a | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | kept as written; the code now follows it; why: rule-differs:obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first.long-name-wraps, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbook-delete-long-name-wraps
why: a long unbroken name ran out of the question; the code now wraps it, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
