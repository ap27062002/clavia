---
slice: slice.lb-888-end-date-filter-options
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-888
made_at: 2026-11-16T13:30:00Z
status: draft
slice_kind: bug
book_change: dec.2026-11-16.end-date-filter-adds-status (origin/book/repository-qa-871-887-888, unmerged; prd/ on main untouched by this PR)
---

# Today: the End date filter's windows only look at the stored End date, never at status (Atlas LB-888)

Read on branch fix/lb-888-end-date-options, off origin/main (commit 53faf232).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.end-date-windows-count-from-today.windows-ignore-status | rule-differs | legal-repository-document.r.end-date-windows-count-from-today | the four windows (next90, later, passed, none) read only the stored End date; a Terminated or Expired document with a future End date is miscounted as due soon |

Pranshu (backend dev, Atlas LB-888) filed the UI ask verbatim: show five options, in order,
before Custom…: Already ended, Next 30 days, Next 31–90 days, Later, No end date; send
`ended`/`next30`/`next31to90`/`later`/`none` in `filters.endDate.windows` and the URL's `end=`;
read each option's count from `facets.endDate` by its value; keep `next90`/`passed` working on
the server for now, and never crash on an old URL.

## 2. What the code does now

- **The four old windows, date-only.** `app/src/data/repository.ts`:
  `export const END_WINDOWS = ['next90', 'later', 'passed', 'none'] as const` and
  `END_WINDOW_LABEL` ("In the next 90 days", "Later", "Already passed", "No end date of its own").
  Nothing here reads a document's status; the split into "next90"/"later"/"passed" is left to the
  server's own facet counts and to `RepositoryListScreen.tsx`'s `EndDateMenu`, which draws
  `END_WINDOWS.map(...)` in that order with each window's count from `facets.find((f) => f.value
  === w)`, then Custom range… below (unaffected, Vinay's open PRs #698/LB-886 own that part).
- **The URL.** `readRepositoryUrl` sends and reads `end=` with `all(PARAM.end).filter(oneOf(END_WINDOWS))` —
  an old value not in the closed set is silently dropped today (no crash either way; the bug is
  only the stale windows themselves, not a URL hazard).
- **The backend is already fixed.** `Legal Repository | List` is v24 on QA and now gives the five
  new values in `facets.endDate`; the frontend sending the old four, or reading them in the URL,
  is the only gap.

## 3. The fix

- `END_WINDOWS`/`END_WINDOW_LABEL` become the five LB-888 values, in order: `ended` "Already
  ended", `next30` "Next 30 days", `next31to90` "Next 31–90 days", `later` "Later", `none` "No end
  date". `RepositoryListScreen.tsx` needs no change: it already draws `END_WINDOWS` in array
  order and reads each count from `facets.endDate` by value.
- `readRepositoryUrl` maps a legacy URL value before filtering by the new closed set: `passed` ->
  `ended` (the closest of the five); `next90` is dropped (it spanned what are now two windows,
  `next30` and `next31to90`, with no way to tell which the old tick meant).
- No automation and no stored data change; the server already sends and reads the five new
  values (the server itself still accepts `next90`/`passed` too, per Pranshu, so this frontend
  change does not need a backend release to land).

## 4. Known, not fixed here

- Vinay's End date custom-range calendar (#698, LB-886) and the rest of `RepositoryListScreen.tsx`
  are untouched, by instruction, to keep this diff clear of his open PRs.
- The book change (`dec.2026-11-16.end-date-filter-adds-status`) sits on the unmerged
  `origin/book/repository-qa-871-887-888` branch; this PR does not merge it or touch `prd/`
  (`check.py`'s K79 fails repo-wide on an `prd/` change here), so the gap row above quotes that
  branch's decision text as the target, same as the PM's own ticket words.

## 5. Why the book missed it

The book did not miss it: `dec.2026-11-16.end-date-filter-adds-status` (Hitansh Chandra, 15 Nov
2026, Atlas LB-888) already decides the five windows and their order. The gap is only that the
decision has not yet reached `prd/` on `main` (it is on its own unmerged book branch) and the
frontend has not yet been built against it; this PR builds the frontend side.
