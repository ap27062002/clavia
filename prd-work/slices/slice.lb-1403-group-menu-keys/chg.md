---
id: chg.2026-11-28.lb-1403-group-menu-keys
kind: change
title: A group's menu on Repository moves with the keys, and a pick gives the focus back
slice: slice.lb-1403-group-menu-keys
status: open
---

# A group's menu on Repository moves with the keys, and a pick gives the focus back

## 1. Why
LB-1403 (QA run 2026-11-28): the group's ⋯ menu on Repository could not be moved through with ↓, and Enter closed it with no Download ZIP. The fix is in `fe:clavia/repository/RepositoryListScreen.tsx` and `fe:clavia/chat/PopMenu.tsx`. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the code now follows it; why: rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.group-menu-keys, t.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1403-group-menu-keys
why: the group's menu hears the keys, and a pick from the keys gives the focus back; the book is kept
decisions: []
added: []
changed: []
removed: []
```
