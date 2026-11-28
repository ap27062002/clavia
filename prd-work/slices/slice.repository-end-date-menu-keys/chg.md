---
id: chg.2026-11-28.repository-end-date-menu-keys
kind: change
title: The keys move from a chip into its menu, and Escape gives the focus back to the chip
slice: slice.repository-end-date-menu-keys
status: open
---

# The keys move from a chip into its menu, and Escape gives the focus back to the chip

## 1. Why
LB-1404 (QA run 2026-11-28): the End date chip's menu opened with Enter, but the Down key did not move into it, so
Custom range... could not be reached with keys. The book says the arrow keys move between items. The fix is in app/src
only, in the shared `fe:clavia/shared/Menus.tsx` (usePopover, Popover) and the End date menu. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the code now follows it; why: rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.end-date-menu-arrows, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.repository-end-date-menu-keys
why: a chip's menu took no arrow keys from the chip; the code now moves into it, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
