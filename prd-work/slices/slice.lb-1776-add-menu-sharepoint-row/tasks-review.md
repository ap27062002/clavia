---
id: tasks-review.lb-1776-add-menu-sharepoint-row
kind: tasks-review
slice: slice.lb-1776-add-menu-sharepoint-row
reviewed_by: lb-build-size-check
verdict: pass
goes_to: none
cost: 1 reader run, ~10 minutes, no tokens charged beyond the run
task_count: 3
range: 3 to 5
judged: 1913e243c608ffd0bab628f376eaa08b7232684cdfc38f25767fac7b66e85a1c
---

# Size check: slice.lb-1776-add-menu-sharepoint-row

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (feat.template-describe) | yes |
| c.rows | rows to cover | 4 | 4 (cases.md section 7) | yes |
| c.count | tasks | 3 | 3, inside 3 to 5 | yes |
| c.per-row | tasks per row to build | 4 rows, 2 build tasks | 4 rows, 2 build tasks and 1 test task | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | c.menus | task:sharepoint-row-in-the-three-menus | yes: the three callers pass the SharePoint row into sourceMenu, which already draws it after the Repository | fe:clavia/templates/chat/marks.tsx "sharePoint ? [{ label: 'SharePoint', img: sharepointLogo" |
| s.2 | c.picker | task:sharepoint-row-in-the-three-menus | yes: the row opens SharePointPicker on the company's connection (useSharePointSource.tsx) | fe:clavia/chat/SharePointPicker.tsx "getAccessToken" |
| s.3 | c.not-connected | task:sharepoint-row-only-when-connected | yes: the row is returned only for `sp.row === 'add'`, which `sharePointRow` reaches only when the connection is active | fe:clavia/chat/useSharePoint.ts "const connected = !status.loading && organization === 'connected'" |
| s.4 | c.empty | task:sharepoint-row-only-when-connected | yes: the hook is enabled only on `menu !== null`, so a closed menu reads nothing | fe:clavia/templates/chat/useSharePointSource.tsx "const sp = useSharePoint(enabled)" |

## 3. Send back
None: nothing to send back. The three tasks cover the four rows, the one agreed proof and the one feature.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
