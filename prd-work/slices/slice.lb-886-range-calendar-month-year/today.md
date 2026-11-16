---
slice: slice.lb-886-range-calendar-month-year
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb886
made_at: 2026-11-16T13:00:00Z
status: draft
slice_kind: bug
---

# Today: the Repository's custom-range calendar had its own one-letter weekdays and no month/year jump

The code was read on branch fix/lb-886-range-calendar-month-year, merge base origin/main (HEAD
fd0900d5: "LB-889: Apply leaves the other side's tracked changes as they are, so Undo restores
the clause exactly (#692)").

## 1. The ask
> Atlas LB-886: Repository → End date filter → Custom range… No month or year jump: clicking the
> header ("November 2026") does nothing. Reaching a date two years away takes 24 arrow clicks. In
> Intake's due-date picker and the Repository document page's date fields, clicking the header
> switches to a month grid (Jan-Dec), and clicking again to a 12-year grid. Weekday labels differ:
> this calendar shows "M T W T F S S"; the others show "Mo Tu We Th Fr Sa Su". Expected: the
> custom-range calendar uses the same header behaviour (day → month → year) and weekday labels
> as the other calendars. The range parts stay: the "Pick a start date" hint, Back and Apply.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.repository-end-date-calendar.header-and-weekdays-differ-from-datepicker | rule-differs | screen.repository-end-date-calendar | `RangeCalendar` (RepositoryListScreen.tsx) built its own month-only header (a plain `<span>`, prev/next month arrows only) and its own one-letter `RANGE_WEEKDAYS` row, rather than reusing DatePicker.tsx's day→month→year header and its `WEEKDAYS` row, though the book already says this calendar is built like the app's own date picker, quoting the PM request directly |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.repository-end-date-calendar | screens/part-6-vault.md | reads | seed; "built like Intake's own date picker ... in look and keys, but with no Today link" | t.01, t.02 |
| screen.repository-end-date-calendar.prev-month | screens/part-6-vault.md | reads | seed; "Previous month / Next month arrows and the month title; weekdays start on Monday" | t.02 |
| screen.repository-end-date-calendar.day | screens/part-6-vault.md | not touched | the day grid and its pick behaviour are unchanged by this fix | n/a: not touched by this slice |
| screen.repository-end-date-calendar.back | screens/part-6-vault.md | not touched | unchanged | n/a: not touched by this slice |
| screen.repository-end-date-calendar.apply | screens/part-6-vault.md | not touched | unchanged | n/a: not touched by this slice |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | yes | `RangeCalendar`'s header was a non-interactive `<span className="cv-cal-m">{monthTitle(shown)}</span>` with prev/next-month arrows only, and its day grid used `RANGE_WEEKDAYS` for weekday heads; now it has the same `view: 'day' \| 'month' \| 'year'` state, header button and `step`/heading logic as `DatePicker.tsx`, plus month and year grids, and its weekday heads come from `DatePicker.tsx`'s own `WEEKDAYS` |
| fe:clavia/shared/DatePicker.tsx | yes, unchanged | already exports `WEEKDAYS`, `monthGrid`, `yearPage`, `YEAR_PAGE`, `MONTHS_SHORT` — all reused as-is by the fix, nothing added here |
| fe:clavia/repository/repositoryView.ts | yes | `RANGE_WEEKDAYS` (the one-letter row) removed; `pickDay`, `rangeLine`, `inRange`, `monthTitle` unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix, `RangeCalendar`'s header was not a button: clicking "November 2026" did nothing, and the only way to reach a date far off was the prev/next-month arrows, one month at a time. | screen.repository-end-date-calendar | fe:clavia/repository/RepositoryListScreen.tsx "<span className=\"cv-cal-m\" aria-live=\"polite\">" (pre-fix) | no |
| t.02 | Now the header is a button that steps the view from day to month to year (and narrows back down on a pick), exactly as `DatePicker.tsx`'s own header does, and the weekday heads are `DatePicker.tsx`'s own `WEEKDAYS` ("Mo Tu We Th Fr Sa Su") rather than a one-letter row of this calendar's own. | screen.repository-end-date-calendar; screen.repository-end-date-calendar.prev-month | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setView(view === 'day' ? 'month' : 'year')}" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for every caller of `RANGE_WEEKDAYS` and of `RangeCalendar` | 1 (this screen, and its own unit test) |

### Found
`repositoryView.test.ts`'s own LB-855 test asserted the old one-letter row; updated in this same
branch to assert `DatePicker.tsx`'s `WEEKDAYS` instead (the row this fix now reuses).

## 6. Book and code disagree
No disagreement: the book already says this calendar is built like the app's own date picker,
"in look and keys" (screen.repository-end-date-calendar), quoting the PM request's own words
("make sure this calendar picker and all is same as it is for the intake fields"). The code did
not follow its own already-decided rule. Code error.

## 7. Already true?
Answer: no — t.01 shows the gap was real (no month/year jump, a one-letter weekday row); t.02
shows the fix on this branch closes it, proven by the new DOM test
(`RepositoryListScreen.rangeCalendar.dom.test.ts`), which fails 3 of 4 cases against
`origin/main`'s copy of `RepositoryListScreen.tsx`/`repositoryView.ts` and passes all 4 with this
branch's.

## 8. Open points for decide-cases
None: this reuses an already-built, already-tested component (`DatePicker.tsx`) wholesale, adds
no new stored shape, no ripple and no part-way case; `decide-cases`/`make-decisions` are not run
for this short-path slice (dev-loop SKILL.md).
