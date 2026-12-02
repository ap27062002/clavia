---
id: chg.2026-11-28.repository-row-menu-keys
kind: change
title: The arrow keys move through a ⋯ menu, and Escape gives the focus back to its opener
slice: slice.repository-row-menu-keys
status: open
---

# The arrow keys move through a ⋯ menu, and Escape gives the focus back to its opener

## 1. Why
LB-1405 (QA run 2026-11-28): a Repository row's ⋯ menu opened with Enter, but the Down key did not move into it, so
View details could not be reached with keys. The book says the arrow keys move between items. The fix is in app/src
only, in the shared `fe:clavia/chat/PopMenu.tsx`, so the Upload menu and the other screens' ⋯ menus get the same keys.
No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the code now follows it; why: rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.row-menu-arrows, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.repository-row-menu-keys
why: a ⋯ menu took no arrow keys; the code now moves through its items, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
