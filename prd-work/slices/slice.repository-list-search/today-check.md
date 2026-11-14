---
slice: slice.repository-list-search
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the search box

Sample from `check.py --sample`: t.03 (1 of 5 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | listParams (repository.ts:358-374) sends search: state.q.trim() in the same params object as filters; useLiveList posts those params to the List workflow; rows are shown as returned (no browser-side text match), so the name/counterparty/type matching is the server's |
