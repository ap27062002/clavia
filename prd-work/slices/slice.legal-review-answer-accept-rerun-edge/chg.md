---
id: chg.2026-12-03.lb-1829-accept-rerun-undo
kind: change
title: Undo after an Accept puts the old answer back, and the book's own row for it is kept
slice: slice.legal-review-answer-accept-rerun-edge
status: open
---

# Undo after an Accept puts the old answer back, and the book's own row for it is kept

## 1. Why
Atlas LB-1829 (parent LB-1985, after LB-1988's merged PR #1293) builds the Undo of an Accept: pressing Undo on the
Answer updated message after an Accept puts back only that answer as it was before the Accept, verified or edited
as it was, with the new reading waiting under it again with Accept and Reject, and writes History's line for the
undid re-run. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six tickets under
LB-1985 against the app's own sample store (the backend hard coded in the app). The book already names every
behaviour here (legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer, decided, ours: yes), so this
is a code error: the app has none of it. The book's row keeps its text and the code follows it (d.01 to d.04). The
sample store standing in for the backend is a fact of the build and has no book row (d.05). No stored field,
automation or object changes: the Review Tables backend is hard coded in the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | changed | part-10-review-tables/legal-review-answer/accept-rerun.md | target text kept; the code must follow it: an Undo after an Accept puts back only that answer as it was before the Accept, verified or edited as it was, with the new reading waiting under it again with Accept and Reject, and writes History's line for the undid re-run; why: d.01, d.02, d.03, d.04, d.05, rule-differs:legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer.lb-1829 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1829-accept-rerun-undo
why: the Undo after an Accept is built, and the book's own row for it keeps its text
decisions: []
added: []
changed: [legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer]
removed: []
```

### part-10-review-tables/legal-review-answer/accept-rerun.md, 2. Rules

#### legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer · Undo after an Accept goes back to the old answer
**When** a person presses Undo on the Answer updated message that follows an Accept, while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** put back only that answer as it was before the Accept, verified or edited as it was, with the new reading waiting under it again with Accept and Reject, and write the History line legal-review-answer.reread.t.history-undid-rerun.
