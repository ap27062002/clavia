---
slice: slice.lb-1237-a-carried-clause-lands-before
kind: today-check
checker: lb-1237-checker
made_at: 2026-11-28T14:40:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a carried clause can land after the clause it is put on

Sample from `check.py --sample`: t.01, t.03, t.04, t.06, t.07 (5 of 7 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | origin/main PlaybookView.tsx line 727 has the quote inside sheetPlace's `under` (lines 725-728): true when the pointer is above the row's top plus half its height. One copy in sheetPlace; the index has its own two copies with ev.clientY (565, 574), not sheetPlace's |
| t.03 | yes | yes | yes | origin/main line 735 found the first `.pbv-cl:not(.is-slot), .pbv-sec-head` passing `under`. A pointer on the lower half of clause A fails A's middle, so `next` is the row after A, the stop is that row and placeClause (playbookOrder.ts) splices the carried clause in before it: after A. Matches the QA repro (Indemnity on Liability landed after Liability). HEAD line 739 now uses `over` (bottom edge) |
| t.04 | yes | yes | yes | origin/main sheetScroll (lines 756-770): zones are r.top + 110 and r.bottom - 70; it moves scrollTop by up to 16 px a frame and calls sheetPlace when scrollTop changed (line 767), with d.y unchanged, so the same middle test runs on rows that moved |
| t.06 | yes | yes | yes | origin/main sheetDrop line 782 commits d.order, the order the last sheetPlace stored (d.order = order, line 741). commitOrder (522-530) writes the clauses in that order with their new section, so the slot is what is saved; the repro's reload kept the order |
| t.07 | yes | yes | yes | origin/main: headings (`.pbv-sec-head`) are in the same query and the same `under` test, so a pointer on a heading's lower half skips the heading and stops at that section's first clause: the carried clause lands at the start of the section, not the end of the one before (playbookOrder.ts: a heading means "the end of the section before it") |
