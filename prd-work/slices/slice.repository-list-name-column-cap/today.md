---
slice: slice.repository-list-name-column-cap
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: bug
---

# Today: one outlier document name sets the whole table's Name column

The code was read on branch fix/lb-851-853-group-design-2, merge base origin/main 53faf232.

## 1. The ask
> Hitansh Chandra, LB-853, 16 Nov, point 4: "The Name column is taking a lot of space in the list
> view, and there is lot of column gap between Name and Type, please check the design and
> accordingly have suitable column widths such that the list view does not look weird."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.name-column-balloons | rule-differs | legal-repository-document.r.the-list-loads-as-the-intake-list-does | `useFitColumns`/`fitColumns.ts` measures every rendered row's intrinsic width and sizes the Name column to the widest one it finds, with no ceiling of its own |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/repository.css | `.rp-card .pb-td > .pb-row-name` (no existing cap on the Name cell) |
| fe:clavia/shared/fitColumns.ts, fe:clavia/shared/ListPage.tsx | `fitColumns`/`useFitColumns`: measures every `.pb-row`'s cells at `max-content`, picks the widest as the "lead" column, shares the rest as an even gap; `shrinkTo` only narrows the *other* columns once the table is too narrow (LB-273) — nothing caps the lead's own growth when the table has room |
| prototype/src/repository.js | `RP_COLS`: the design's own column tracks have no cap on Name either |

Reproduced on QA data: a document named "Northwind Charging Holdings and Quillmere Incorporated
Amended and Restated Master Services Agreement for Fleet Charging Stations Maintenance Support and
Data Services Including All Schedules and Annexes Signed XXXXXRNINEQ" (230 characters) set the
Name column's grid track to 400px with a 24px gap, against 74-110px for Type/Status/End
date/Source — measured with `getBoundingClientRect`/the computed `--pb-fit` value in a real
browser.

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | `.rp-card .rp-c-name.pb-td-name { max-width: 340px }` caps the one grid item `useFitColumns` measures (a `max-width` on the row-name span, one level further in, is not read back during `max-content` track sizing — measured and confirmed in a real render before settling on the cell itself); the same QA document now sizes the Name column to 340px with a 36px gap, instead of 400px with a 24px gap and the columns after it crowded | legal-repository-document.r.the-list-loads-as-the-intake-list-does | yes |

## 4. Already true?
Answer: no (see "Code read").

## 5. Open points
None. No one-way door is touched: nothing stored, no message to a real person, no permission
change. The cap is scoped to `.rp-card .rp-c-name` (the Repository list's own Name column class),
so no other list that shares `fitColumns`/`useFitColumns` (Intake, Playbooks, Templates, Settings)
is affected.
