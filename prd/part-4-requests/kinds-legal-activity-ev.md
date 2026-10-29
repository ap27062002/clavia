---
id: kind.legal-activity-ev
kind: kinds
title: Legal activity events
of: legal_activity.ev
closed: yes
status: draft
---

# Legal activity events

## 1. What the list is
The closed list of what one line of a request's thread is. The value is stored on a line in `ev`, and the request page reads it to decide how to draw the line. The store declares these eleven values as the field's pick list, and each one is written by at least one automation in the export; the source cell names one place for each. None of the eleven is in the inventory, whose reader skipped the `ev` list, so every one was read by hand.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-activity-ev.submit | `submit` | Submitted | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:95 "submit" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "ev: 'submit'" |
| kind.legal-activity-ev.clavia | `clavia` | Clavia | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:99 "clavia" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "ev: 'clavia'" |
| kind.legal-activity-ev.assign | `assign` | Assigned | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:103 "assign" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_1.json:514 "act('unassigned this', 'assign')" |
| kind.legal-activity-ev.version | `version` | Version | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:107 "version" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "ev: 'version'" |
| kind.legal-activity-ev.status | `status` | Status | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:111 "status" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_1.json:514 "'moved this to ' + STATUS_LABEL[k], 'status'" |
| kind.legal-activity-ev.email | `email` | Email | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:115 "email" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "act(me, 'email', 'reminded '" |
| kind.legal-activity-ev.team | `team` | Team | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:119 "team" · be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "ev: 'team'" |
| kind.legal-activity-ev.event | `event` | Event | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:123 "event" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_1.json:514 "'restored this request', 'event'" |
| kind.legal-activity-ev.reply | `reply` | Reply | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:127 "reply" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "ev: reply ? 'reply' : 'note'" |
| kind.legal-activity-ev.note | `note` | Note | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:131 "note" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "ev: reply ? 'reply' : 'note'" |
| kind.legal-activity-ev.field | `field` | Field changed | built | n/a: a history line calls nothing; the pages of the automations that write it come in part 2 of LB-102 | n/a: it is a value on the record, and stores no id | no | n/a: a history line is not a trigger | be:entities/ENTITY_TYPE/legal_activity_1.json:135 "field" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_1.json:514 "act('changed who follows this', 'field')" |

It replaces kind.obj-lb-request-activity-kind, the retired thread's list, which nothing the app calls writes any more. A comment's changes are written as event lines, not lines of their own kind.

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
