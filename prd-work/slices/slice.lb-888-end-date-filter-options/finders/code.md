---
finder: code
slice: slice.lb-888-end-date-filter-options
status: done
---

# Hard parts found by reading: code

1. **No other caller of the windows.** `END_WINDOWS`/`END_WINDOW_LABEL` and the `EndWindow` type
   are read in exactly three places: `app/src/data/repository.ts` (their own definition, and
   `readRepositoryUrl`'s URL filter), `app/src/data/repository.test.ts`, and
   `app/src/clavia/repository/RepositoryListScreen.tsx`'s `EndDateMenu` (`END_WINDOWS.map`,
   `countOf`). `RepositoryListScreen.tsx` needs no edit: it already draws the array in order and
   reads each count from `facets.find((f) => f.value === w)`, so renaming the five values and
   reordering the array is enough.
2. **The URL needs a legacy map, not just a closed-set filter.** `readRepositoryUrl` already drops
   any `end=` value outside the closed set, so an old URL would not crash even with no change; the
   actual risk was losing the chosen window silently and unhelpfully. `passed` maps onto `ended`,
   the closest of the five (and a safe direction: `ended` is a superset — it also now covers a
   Terminated document with any End date). `next90` cannot map onto one of the two windows it
   used to span (`next30`, `next31to90`) without guessing which the person meant, so it is dropped.
3. **Custom range is untouched by this rename.** `EndDateMenu`'s Custom range… row, and the
   calendar it opens (`RangeCalendar`), are not part of `END_WINDOWS` at all — they read
   `value.from`/`value.to` directly. Vinay's open PRs (#698, LB-886) touch that part of
   `RepositoryListScreen.tsx`; this change does not go near it.
4. **The backend already sends and reads the five new values** (Legal Repository | List v24 on
   QA, per Pranshu), and still accepts the two old ones too, so this frontend-only change needs no
   backend release to land, and is safe to ship ahead of, or behind, any further backend work.
