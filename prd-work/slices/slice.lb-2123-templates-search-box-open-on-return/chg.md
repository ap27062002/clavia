---
id: chg.2026-12-03.lb-2123-templates-search-box-open-on-return
kind: change
title: Search templates' box stays open while it holds words
slice: slice.lb-2123-templates-search-box-open-on-return
status: open
---

# Search templates' box stays open while it holds words

## 1. Why
Atlas LB-2123: a search brought back on return to the Templates list narrowed the list while its box showed closed.
This is a code error: the book text is kept and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.templates-list.search | changed | screens/part-3-templates.md | target text kept; the code must follow it; why: rule-differs:screen.templates-list.search.lb-2123 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-2123-templates-search-box-open-on-return
why: a search brought back on return to the Templates list keeps its box open, as the book already says
decisions: []
added: []
changed: [screen.templates-list.search]
removed: []
```
