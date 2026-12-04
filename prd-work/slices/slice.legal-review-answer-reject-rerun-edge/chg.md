---
id: chg.2026-12-03.lb-1831-reject-rerun-history-line
kind: change
title: A Reject's History line reads the book's words, with no message and no Undo
slice: slice.legal-review-answer-reject-rerun-edge
status: open
---

# A Reject's History line reads the book's words, with no message and no Undo

## 1. Why
Atlas LB-1831: the cell card's Reject under a re-run's different reading keeps the answer, drops the waiting
reading and shows no message with no Undo, exactly as
legal-review-answer.reject-rerun.r.no-message-after-a-reject says. The one gap is History's line: the book's
screen text legal-review-answer.reject-rerun.t.history-kept reads `kept <old> over the re-run <new>`, and the
sample store writes `rejected a new reading` instead. The book is right and the code follows it; here it
names the same text and the code must write it. The sample store standing in for the backend is a fact of the
build and has no book row (d.02). No stored field changes and no backend item is touched.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-answer.reject-rerun | changed | part-10-review-tables/legal-review-answer/reject-rerun.md | target text kept; the code must follow it: a Reject keeps the answer, drops the waiting reading, writes History's kept-over-rerun line and shows no message; why: d.01, d.02, t.01, t.02, t.03 |
| legal-review-answer.reject-rerun.t.history-kept | changed | part-10-review-tables/legal-review-answer/reject-rerun.md | target text kept; the code must follow it: History's line reads `kept <old> over the re-run <new>`; why: d.01, t.01, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1831-reject-rerun-history-line
why: a Reject's History line read `rejected a new reading`; the decided screen text says `kept <old> over the re-run <new>` and the code follows it
decisions: [dec.2026-11-30.answer-history-lives-as-long-as-the-answer]
added: []
changed: [legal-review-answer.reject-rerun, legal-review-answer.reject-rerun.t.history-kept]
removed: []
```

### part-10-review-tables/legal-review-answer/reject-rerun.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.reject-rerun.t.history-kept | screen.review-side-panel.tab-history | kept <old> over the re-run <new> | History's line for a Reject: the answer stayed as it was and the re-run's reading was dropped | legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading | n/a: no code yet |
