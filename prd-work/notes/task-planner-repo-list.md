---
agent: task-planner-repo-list
skill: plan-tasks
date: 2026-11-14
slices: [slice.legal-repository-list-count, slice.legal-repository-list-end-date-range, slice.legal-repository-list-group, slice.legal-repository-list-table, slice.repository-list-column-sort, slice.repository-list-empty-clear-filters, slice.repository-list-filters, slice.repository-list-list-end, slice.repository-list-search]
---

# Notes: task planner, Repository list slices

## For the person
- Five open two-way PM questions hold tasks, all screen words only, each recommended answer being what the code shows now: q.repository-list-range-taken-off-alone, q.repository-list-empty-repository-words, q.repository-list-filters-and-search-both-empty, q.repository-list-in-process-beside-empty-state, q.repository-list-ticked-value-no-document-has.
- proof.repository-details-opens-in-place-and-gives-the-list-back opens the Renewal dropdown on screen.repository-details. That page is a placeholder until feat.repository-details is built, so its two tests cannot pass before then.

## Missing source
- The orbit automation Legal Repository | List (6af6f0d52b51f02afcc9084b, through data source e_6af78154bba6107ebbf1bd88) does the counts, OR/AND, the search match, blanks last and group order. Its export is in neither backend/entities/ nor prd-work/inventory.json on this branch. No slice changes it, so it is no section 2 item; the automation-agent test runs re-check what it answers. Sync it (sync_items.py --only automation:6af6f0d52b51f02afcc9084b) and re-run the code reader before any slice changes it.

## Rows I think are missing
- None.

## About the skill
- When an unknown k row waits on a question and its slice has one proof, that proof's rule must sit in the waiting build task (P05 needs a proof proving a row of every task), so a rule the code already follows counts as a build row and its tests also wait on the question (P10). Seen in slice.repository-list-empty-clear-filters, slice.repository-list-filters and slice.legal-repository-list-end-date-range.
