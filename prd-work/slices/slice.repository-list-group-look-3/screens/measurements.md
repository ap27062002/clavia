---
slice: slice.repository-list-group-look-3
kind: screens
---

# Side-by-side measurements: app vs. the local prototype

Taken live in the session's browser pane (app at `localhost:5190` on QA data, the prototype at
`localhost:4327`, both at the same width), via `getBoundingClientRect`/`getComputedStyle` reads —
not saved as image files (the browser pane tool used in this session has no screenshot-to-file
export; the numbers below are the verification evidence in its place, grouped by Counterparty on
both sides).

## Group button icon (LB-851)

| | before | design (prototype) | after |
|---|---|---|---|
| viewBox | `0 0 16 16` | `0 0 24 24` | `0 0 24 24` |
| stroke-width (computed) | `1.3px` | `1.7px` | `1.7px` |
| box geometry | `{x:2.5,y:2.75,w:11,h:4.5}` (a 16-grid rescale) | `{x:3.75,y:4.1,w:16.5,h:6.75}` (RP_ROWS) | `{x:3.75,y:4.1,w:16.5,h:6.75}` (exact) |

## Group button "on" state (LB-851)

| | before | after |
|---|---|---|
| `className` once "Group: Counterparty" is chosen and the menu closes | `mx-dd rp-group is-on` | `mx-dd rp-group is-on` (unchanged — the fix is CSS only) |
| `background-color` (computed) | `rgb(244, 242, 239)` (a sunk fill, persists) | `rgba(0, 0, 0, 0)` (transparent, matches `.mx-dd.is-on`) |

## Group header icon and row indent (LB-853 points 1-2) — already matched, no change

| | app | prototype |
|---|---|---|
| `.rp-grp-ic` size | `20x20` | `20x20` |
| `.rp-grp-ic` color | `rgb(181, 176, 167)` (#B5B0A7) | `rgb(181, 176, 167)` (#B5B0A7) |
| `.rp-grp-ic svg` stroke-width | `1.4px` | `1.4px` |
| `.pb-row.is-in-grp .pb-td-name` padding-left | `46px` | `46px` |

## Name column (LB-853 point 4)

Measured on QA data with the document "Northwind Charging Holdings and Quillmere Incorporated
Amended and Restated Master Services Agreement for Fleet Charging Stations Maintenance Support
and Data Services Including All Schedules and Annexes Signed XXXXXRNINEQ" in the list (grouped by
Counterparty, table width 897px):

| | before | after |
|---|---|---|
| Name column track (`--pb-fit`) | `400px` | `minmax(0, 340px)` |
| gap between columns | `24px` (the algorithm's minimum) | `36px` |
| other columns (Type/Status/End date/Source) | `74px / 64px / 77px / 110px`, cramped against Name | unchanged widths, now with visible breathing room |
