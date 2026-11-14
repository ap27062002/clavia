---
slice: slice.repository-list-filters
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the five filter chips

Sample from `check.py --sample`: t.01, t.04, t.07 (3 of 7 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | CHIPS (:73-79) is Counterparty, Type, Status, End date, Source in that order; the toolbar maps CHIPS in order after the All button (:333) |
| t.04 | yes | yes | yes | chipLabel (repository.ts:380-383) returns the name alone with no values, else name: first +N; listParams (:366) sends state.filters whole in one List call; the any-within/all-across match is done server side, no row filtering in the browser |
| t.07 | yes | yes | yes | :470-474 offered = the facets for the chip plus each ticked value not in them, added with count 0 and its label; it stays tickable since onToggle removes it from filters |
