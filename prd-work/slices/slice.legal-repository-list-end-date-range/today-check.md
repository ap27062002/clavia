---
slice: slice.legal-repository-list-end-date-range
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the End date windows and custom range

Sample from `check.py --sample`: t.01, t.09, t.10 (3 of 10 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | repository.ts:67 END_WINDOWS order next90, later, passed, none with labels at 69-74; EndDateMenu (RepositoryListScreen.tsx:905-960) maps them in that order with countOf from facets.endDate (the List answer), then a second section with Custom range… |
| t.09 | yes | yes | yes | RangeCalendar :988 seeds picks from start = {value.from, value.to}, and the shown month from start.start; :951-955 the × (aria-label Remove the range) shows only when hasRange and calls onChange with from and to emptied; not-in-book is the reader's book comparison, not checked against code |
| t.10 | yes | yes | yes | :223 useState(todayIso) is computed once per mount; todayIso (repository.ts:247) formats the browser's local Date; today is passed to every ListBatch and into listParams (repository.ts:358-366) as today |
