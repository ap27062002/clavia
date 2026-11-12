---
id: chg.2026-11-12.older-version-line-layout
kind: change
title: The older version's line reads whole, its links on one line, above the toolbar
slice: slice.request-page-older-version-line-layout
status: open
skill_version: git:none files:e3b0c442
---

# The older version's line reads whole, its links on one line, above the toolbar

## 1. Why
Vinay Khatri's screenshot: on v1 shown with its typed words, the line's links wrapped and its foot was covered by the
read-only toolbar. A code error: the book row is right. The fix is two CSS rules in `fe:clavia/clavia.css`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.back-to-latest | unchanged | screens/part-4-requests.md | the code follows it; why: rule-differs:screen.request-page.back-to-latest.line-layout, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.older-version-line-layout
why: the older version's line was cut at its foot and its links wrapped
decisions: []
added: []
changed: []
removed: []
```

No row changes: the code is brought to the row.
