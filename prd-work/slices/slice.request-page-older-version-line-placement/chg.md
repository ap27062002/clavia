---
id: chg.2026-11-12.older-version-line-placement
kind: change
title: On the typed words, the older version's line sits under the view's toolbar
slice: slice.request-page-older-version-line-placement
status: open
skill_version: git:none files:e3b0c442
---

# On the typed words, the older version's line sits under the view's toolbar

## 1. Why
Vinay Khatri asked to move the line below the Show clean copy toolbar. A code error: the line's place in the pane.
The fix touches `fe:clavia/intake/RequestPage.tsx`, `fe:clavia/intake/SnapshotView.tsx` and `fe:clavia/intake/LiveDocEditor.tsx`; the newest version's read-only reason gets the same placement in the read-only editor.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.back-to-latest | unchanged | screens/part-4-requests.md | the code follows it; why: rule-differs:screen.request-page.back-to-latest.line-under-toolbar, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.older-version-line-placement
why: the older version's line sat above the typed-words view's toolbar
decisions: []
added: []
changed: []
removed: []
```

No row changes.
