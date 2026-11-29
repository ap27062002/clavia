---
id: tasks.lb-1299-link-name-rides-on-publish
kind: tasks
slice: slice.lb-1299-link-name-rides-on-publish
change: chg.2026-11-30.lb-1299-link-name-rides-on-publish
planned_by: lb-build
status: draft
---

# Tasks: slice.lb-1299-link-name-rides-on-publish

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-publish.scope.set-link-name | the action page front matter |
| rows to cover | 4 | chg.md |
| build items | 3 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: LB / playbook.publish 6ae185a10b29da15b96fce87 | automation | takes link_name, refuses a taken one before a version | deployed on QA, deploy #14 | 6ae185a10b29da15b96fce87 |
| automation: LB / playbook.edit 6ae9162c9be7ac5b0797fb4b | automation | refuses set_link_name and set_audience for a non-owner | deployed on QA, deploy #22 | 6ae9162c9be7ac5b0797fb4b |
| code-app: PublishPlaybookDialog | code-app | sends the name with the publish, never for a non-owner | fe:data/playbookAccess.ts "export function linkNameWrites(args: {" | screen.publish-playbook-dialog |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:publish-takes-link-name | the publish automation claims link_name before it writes a version | BE | automation: playbook.publish | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | qa.flow.playbooks-publish.two-pick-one-name | none | QA tenant | done (QA deploy #14) |
| task:edit-owner-only | set_link_name and set_audience refuse every non-owner | BE | automation: playbook.edit | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | qa.access.playbooks-publish.admin-cannot-set-link-name-r | none | QA tenant | done (QA deploy #22) |
| task:dialog-sends-with-publish | the dialog sends the name inside the publish; set_link_name only when nothing is published; none for a non-owner | UI | code-app: PublishPlaybookDialog | obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | app/src/clavia/playbooks/PublishPlaybookDialog.linkName.dom.test.ts | task:publish-takes-link-name | app/src/clavia/playbooks/PublishPlaybookDialog.tsx | done |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| obj-lb-playbook.set-link-name.t.taken | fe:clavia/playbooks/playbookModel.ts "return message.replace(/^\s*Refused:\s*/i, '').trim()" | a publish refused for a taken name | task:dialog-sends-with-publish |

## 5. Read limits
None: one playbook per call.

## 6. Proofs
| proof | state |
|---|---|
| app/src/clavia/playbooks/PublishPlaybookDialog.linkName.dom.test.ts (4 cases) | pass |
| qa.flow.playbooks-publish.two-pick-one-name | owed on QA after release |
