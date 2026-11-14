---
id: chg.2026-11-14.lb-618-word-writes-fail-honestly
kind: change
title: Word add-in writes run one at a time, have a time limit, and say what happened
slice: slice.lb-618-word-writes-fail-honestly
status: open
---

# Word add-in writes run one at a time, have a time limit, and say what happened

## 1. Why
LB-618: the Word engine's writes ran side by side, had no time limit, and could say "unchanged" or "done"
when that was not known; with the reader's Track Changes setting unknown an Apply left it changed. The fix
touches app/src only: `fe:word/engine/office.ts` runs one Word batch at a time with a 60 s limit;
an Apply or Undo Word never answers says it may have changed the clause and keeps Undo; an Apply that stops
after accepting the other side's changes says Word stopped part way; a failed read-back is not shown as done;
the Track Changes setting is read twice, and an Apply refuses with the reason when Word still will not say.
No backend change and no book row changes: the book is right (code error).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | n/a | part-4-requests/legal-document/apply-suggestion.md | kept as written; the Word engine now follows it under failure; why: the three gap rows, t.01 to t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-618-word-writes-fail-honestly
why: the Word engine's failed writes gave a wrong reason or none; the code now follows the book's rule, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
