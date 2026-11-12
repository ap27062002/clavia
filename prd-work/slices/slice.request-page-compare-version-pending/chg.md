---
id: chg.2026-11-11.compare-version-pending
kind: change
title: A comparison kept as the next version adds no pending row; its document's row says it is being made
slice: slice.request-page-compare-version-pending
status: open
skill_version: git:none files:e3b0c442
---

# A comparison kept as the next version adds no pending row; its document's row says it is being made

## 1. Why
Vinay Khatri's report: pressing Compare with New version showed a pending row as if a new document were
being made (prd-work/pm/request-2026-11-11-compare-version-pending-row.md). The book row described one
pending row for both ways a comparison is kept, so it was changed first (book class). The fix touches
app/src only: `fe:clavia/intake/compareRun.ts`, `fe:clavia/intake/RequestPage.tsx` and
`fe:clavia/clavia.css`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.compare-pending | changed | screens/part-4-requests.md | the pending row only for a new document; a new version is said on its document's row; Overview keeps that document in view; why: rule-differs:screen.request-page.compare-pending.version-adds-no-row, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.compare-version-pending
why: a comparison kept as the next version showed a new-document row while it was made
decisions: []
added: []
changed: [screen.request-page.compare-pending]
removed: []
```

The row keeps the text this PR gave it in screens/part-4-requests.md.
