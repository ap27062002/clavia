---
agent: task-planner-lb1020
slice: slice.legal-document-delete
date: 2026-11-24
---

# Notes: task-planner-lb1020

- Range 6 to 12 (first range, unchanged). Round 1: 7 tasks. After size check round 1: 11 tasks, 1 build (done in 5c0cb13d) and 10 tests, two per proof. check.py: every blocking check 0; P15 waits for the size checker.
- Rows I think are missing from cases.md: none.
- Questions for decide-cases: none. No task changes stored data, deletes data beyond the decided delete, sends to people or changes people part way through.
- Size check round 1 (tasks-review-round-1.md) sent the plan back. Fixed: a ua:test-author-agent task for each of the four other proofs; dropped the claim that their screen parts only read what the API returns (5c0cb13d shows the screen and the read disagree); the two eight-cases tasks now name every part of the proof (no Delete for Lena and Dev with legalAccess empty and absent, U shows no word of TS, no Activity line names DK). weigh.py not run again: rows, proofs, items, layers and data moves are unchanged.
- Owed (see tasks.md section 6): the write-prd fix of bug.deleted-document-stays-in-tab, then five new proofs.md rows from hard-parts.md through write-proofs, then plan-tasks again.
- Not done here, as asked: skills_todo.py (it writes outside the slice folder), sync_items.py, nebula.mjs, the ua CLI.
