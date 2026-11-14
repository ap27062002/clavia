---
slice: slice.repository-list-empty-clear-filters
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the empty states and Clear filters

Sample from `check.py --sample`: t.01, t.04 (2 of 4 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | :550-557 the no-match-filters EmptyState titled No documents match these filters with a Clear filters action calling clearFilters; clearFilters (:240) is setList({filters: NO_FILTERS}), which merges onto readRepositoryUrl of the current address, so q, group and sort stay; listBody (repositoryView.ts:67-75) picks this state only when shown is 0, no query and filtersOn |
| t.04 | yes | yes | yes | repositoryView.ts:74 listBody falls through to none-yet when shown 0, no query, no filters; RepositoryListScreen.tsx:547-548 renders title No documents yet.; grep of prd/ finds No documents yet only in part-4 request rows, none for the Repository, so not-in-book stands |
