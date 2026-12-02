---
id: tasks.playbook-versions-for-every-editor
kind: tasks
slice: slice.playbook-versions-for-every-editor
change: chg.2026-11-28.playbook-versions-for-every-editor
planned_by: planner-playbook-versions-for-every-editor
status: draft
---

# Tasks: slice.playbook-versions-for-every-editor

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-publish.scope.restore-version | the touched action's front matter |
| depth | n/a | no rule is added or changed |
| rows to cover | 1 | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore (kept, now followed) |
| rows that need no build | 0 | section 4 |
| rows to build | 1 | the code change below |
| proofs | 0 | the rule's proofs list is empty in the book; checked in the browser instead |
| build items | 1 | section 3 |
| layers | 1 | ui |
| data moves | 0 | nothing stored changes |

## 2. Build items
One frontend item, task.1.

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task.1 | titleMenuItems offers Versions to every editor; tests for a chat editor on the newest and on an older version | frontend | fe:clavia/playbooks/playbookTitleMenu.ts | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | none in prd/proofs.md for this rule yet (proofs: []) | none | ui | none: built by hand in app/ | n/a | none |

## 4. Rows that need no build
None.

## 5. Read limits
None relevant: the menu reads the versions already loaded.

## 6. Notes for the person
None: nothing for the person.
