---
finder: code
slice: slice.repository-list-status-marks
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the Intake list must keep its own marks | Intake's StatusCell (RequestsListScreen.tsx) and the prototype's MX_HALF, MX_DONE and MX_CANCEL are not touched; the Repository has its own table and the prototype its own RP_ST_* marks | fe:clavia/repository/marks.tsx "Active green with a tick, Expired grey with a dash" |
| code.2 | one table feeds three places | the list cell (StatusCell), the Status filter (StatusIcon) and the details page (StatusCell) all read STATUS_MARK, so one change reaches all three and none can drift | fe:clavia/repository/marks.tsx "Active green with a tick, Expired grey with a dash" |
