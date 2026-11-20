---
slice: slice.lb-932-repository-column-widths
kind: today-check
checker: today-checker-lb-932
made_at: 2026-11-19T20:00:30Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: the Repository list keeps its column widths on a sort

Sample: t.01, t.03 (2 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RepositoryListScreen.tsx: deps `[showTable, cols.map((c) => c.key).join(), group]`; origin/main had `[showTable, keepGroups, cols.map((c) => c.key).join(), list.rows.length > 0, group]`. Browser: Status, Counterparty, Name, End date sorts left every heading at 90,335,513,634,789,933,1111 px; origin/main moved them (Name sort 90,476,623,723,832,955,1111) |
| t.03 | yes | yes | yes | ListPage.tsx: `let width = -1` set after each fit (`width = table.getBoundingClientRect().width`), observer returns on `now === 0 \|\| now === width`. Browser: grouped Status, Name, Counterparty sorts sampled every 30 ms, headings never moved; a resize to 1500 px refit |
