---
id: chg.2026-10-30.intake-list-clavia-look
kind: change
title: The Intake list takes the prototype's filters, counts and row menu
status: open
---

# The Intake list takes the prototype's filters, counts and row menu

## 1. Why

LB-190 asked the Intake list to match the prototype. The PM's own list of what the list shows
(pm:request-2026-10-28.md, section 1) is the same as the prototype's, so the change moves the code
toward rows the book already held as targets, under dec.2026-10-28.prototype-is-the-target.

- **The filters are the PM's five.** Status, Assigned to, Submitted by, Source and Due, in that
  order. Type is gone as a filter and as a column: the PM's list names neither.
- **Every view and every filter option shows its count.** Each count is a one-row server read that
  states the total. The menus read their counts only while they are open.
- **A ticked filter names its value** on the button ("Due: This week", "Assigned to: Grace +1").
- **Two limits of the read are on the screen.** The read can only AND its filters. So Due takes one
  window at a time, and Unassigned stands alone among the people.
- **The row menu draws the prototype's glyphs** beside Open, Follow, Mark as Completed and Delete
  Request. Follow on a row was already built; its row now says so.

**Not built:** the Needs My Approval view and the Due filter's custom date range. Both stay targets.

No decided rule changed, so no decision's `changes` list moves.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.intake-list.filter-status | added | screens/part-4-requests.md | the Status filter, first in the bar |
| screen.intake-list.filter-type | changed | screens/part-4-requests.md | gone from the code, on purpose |
| screen.intake-list.filter-due | changed | screens/part-4-requests.md | built, one window at a time |
| screen.intake-list.filter-assigned-to | changed | screens/part-4-requests.md | Unassigned and (You), with counts |
| screen.intake-list.filter-submitted-by | changed | screens/part-4-requests.md | (You) first, with counts |
| screen.intake-list.filter-source | changed | screens/part-4-requests.md | logos and counts |
| screen.intake-list.filter-option-tick | changed | screens/part-4-requests.md | five menus, each option with its count |
| screen.intake-list.clear-filters | changed | screens/part-4-requests.md | empties five filter sets |
| screen.intake-list.view-picker | changed | screens/part-4-requests.md | shows the view's count |
| screen.intake-list.row-open | changed | screens/part-4-requests.md | panel glyph |
| screen.intake-list.row-follow | changed | screens/part-4-requests.md | built, eye glyph |
| feat.intake-list.scope.filters | changed | part-4-requests/feature-intake-list.md | the five filters |
| feat.intake-list.scope.status-filter | changed | part-4-requests/feature-intake-list.md | now in |
| feat.intake-list.scope.option-counts | changed | part-4-requests/feature-intake-list.md | now in |
| feat.intake-list.scope.prototype-controls | changed | part-4-requests/feature-intake-list.md | what is still a target |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-10-30.intake-list-clavia-look
why: LB-190 matched the Intake list to the prototype; the PM's list of filters and counts is the same as the prototype's
decisions: [dec.2026-10-28.prototype-is-the-target]
added: [screen.intake-list.filter-status]
changed: [screen.intake-list.filter-type, screen.intake-list.filter-due, screen.intake-list.filter-assigned-to, screen.intake-list.filter-submitted-by, screen.intake-list.filter-source, screen.intake-list.filter-option-tick, screen.intake-list.clear-filters, screen.intake-list.view-picker, screen.intake-list.row-open, screen.intake-list.row-follow, feat.intake-list.scope.filters, feat.intake-list.scope.status-filter, feat.intake-list.scope.option-counts, feat.intake-list.scope.prototype-controls]
removed: []
```
