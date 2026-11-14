---
slice: slice.legal-repository-list-group
kind: today-check
checker: today-checker-repo-list-2
made_at: 2026-11-13T22:20:35Z
status: done
---

# Today check: grouping the table

Re-check after today.md t.05 was rewritten (listParams in fe:data/repository.ts now sends group only for a group's own read). Sample from `check.py --sample`: t.05, t.08 (2 of 8 claims), the same two as before. Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a. Read at commit 58f350a0 (repository.ts last changed 2026-11-14T03:38:03+05:30).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.05 | yes | yes | yes | fe:data/repository.ts:370-371 `...(state.group && page.group !== undefined ? { group: page.group } : {})`: the key is sent only while grouped and only when the caller passes a group; groupBy is always state.group. Callers: listParams has one caller, ListBatch (RepositoryListScreen.tsx:156); the main read's ListBatch (:623) passes no group, so the grouped main read names none; GroupRows' ListBatch (:871) passes group={g.value}, so a group's own read names its value, and a blank value goes as '' (the No counterparty group), not dropped. :281 groups come from answer.groups only while grouped. GroupSection (:792, :830) draws GroupRows only when open && reached (useInReach). :793 a blank name falls back to No counterparty when grouped by counterparty. The three quotes in t.05 are found as written |
| t.08 | yes | yes | yes | GroupSection header (:804-813) unchanged: onClick toggles; onKeyDown returns on a bubbled key (e.target !== e.currentTarget), Enter or Space toggles with preventDefault, ArrowLeft closes only when open, ArrowRight opens only when shut. Both quotes found as written |
