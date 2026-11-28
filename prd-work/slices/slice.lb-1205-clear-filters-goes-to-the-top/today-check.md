---
slice: slice.lb-1205-clear-filters-goes-to-the-top
kind: today-check
checker: lb-1205-checker
made_at: 2026-11-28T14:20:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: Clear filters on the Intake list does not start again at the top

Sample from `check.py --sample`: t.03, t.04 (2 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | IntakeListScreen.tsx has the quote at line 253 (line 245 on origin/main, one copy each). `asked` is JSON.stringify([filters, query, sort]) (origin/main line 239), so emptying the filters changes `asked` and `now` is { asked, at: 0, batches: {} } in the same render: the rows start again from the first batch |
| t.04 | yes | yes | yes | clavia.css line 303 has the quote (.view scrolls, overflow-y auto); Shell.tsx line 240 has the section with class view around the Outlet. `git show origin/main:app/src/clavia/intake/IntakeListScreen.tsx` has 0 hits for scrollTo or scrollTop, and the old Clear filters handlers were only setPicked(NO_FILTERS). Join checked: ListPage.tsx has no scrollTo or scrollTop; ScrollMore (app/src/clavia/shared/ScrollMore.tsx) only finds the scroller (scrollerOf) as its observer root and never moves it. So nothing moved the scroller on a clear, matching the QA run's 1200 to 1260 |
