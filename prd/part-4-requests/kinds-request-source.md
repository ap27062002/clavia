---
id: kind.obj-lb-request-source
kind: kinds
title: Where an ask arrived from
of: OBJ_lb_request.source
closed: yes
status: removed
---

# Where an ask arrived from

## 1. What the list is
**Superseded: not what Intake does now.** A request's channel is now stored on `legal_request`, and its ten values, `form` and `chat` included, are kind.legal-request-source. That list is **longer than this one**: it adds two places the eight below never had, so a row-for-row mapping is not enough and whoever writes it has to say what the new places are and who sends from them.

This list of eight still sits on the retired object in the repo, at version 2 (`be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:6 "version"`), and the create run that refused a value off the list is still on disk too, unchanged (`fe:data/automationTypes.ts:33 "The five retired intake automations"`). No screen or automation the app calls reads it: the Source filter and every other reader of this field now read `legal_request` (`fe:data/intakeRecords.ts:5 "LB-72: requests, their activity and their documents are read from the agent team"`). Its rows are marked removed and kept as the old layer's record (chg.2026-10-29.intake-moves-to-legal-objects).

The closed list of places an ask can reach legal from. The value is stored on the request in `source`, beside the one channel or mailbox inside it. The list's Source filter reads it. The routing rules may test it as a condition. The thread reference stored next to it says where to answer the person who asked. The create automation refuses a value that is not on this list, and falls back to the manual one when the caller gives none.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.obj-lb-request-source.teams | `teams` | Teams | removed | obj-lb-request.lb-intake-create-request | n/a: the channel handle is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:337 "teams" |
| kind.obj-lb-request-source.slack | `slack` | Slack | removed | obj-lb-request.lb-intake-create-request | n/a: the channel handle is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:341 "slack" |
| kind.obj-lb-request-source.outlook | `outlook` | Outlook | removed | obj-lb-request.lb-intake-create-request | n/a: the mailbox is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:345 "outlook" |
| kind.obj-lb-request-source.gmail | `gmail` | Gmail | removed | obj-lb-request.lb-intake-create-request | n/a: the mailbox is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:349 "gmail" · pm:request-2026-10-28.md:121 "Gmail needs setting up" |
| kind.obj-lb-request-source.jira | `jira` | Jira | removed | obj-lb-request.lb-intake-create-request | n/a: the issue is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:353 "jira" · pm:request-2026-10-28.md:121 "Jira needs reconnecting" |
| kind.obj-lb-request-source.servicenow | `servicenow` | ServiceNow | removed | obj-lb-request.lb-intake-create-request | n/a: the ticket is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:357 "servicenow" · pm:request-2026-10-28.md:121 "ServiceNow is waiting on IT" |
| kind.obj-lb-request-source.salesforce | `salesforce` | Salesforce | removed | obj-lb-request.lb-intake-create-request | n/a: the deal the ask came from is stored on the request; see obj-lb-request.l.deal | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:361 "salesforce" |
| kind.obj-lb-request-source.manual | `manual` | Manual | removed | obj-lb-request.lb-intake-create-request | n/a: nothing outside is named, so no handle is stored | no | n/a: a person pressing Submit Request is not a trigger kind | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:365 "manual" |

No screen sends the manual one any more: the form on Submit Request now sends `form`, which is not a value this object declares at all — `fe:clavia/intake/RequestForm.tsx:172 "source: 'form'"`. So nothing in the app writes any of the eight values on this page today, and `manual` is the value a request raised inside the app carried while this object was the one being written. The other seven could only ever be set by a caller that brings an ask in from outside, which is the Channels part of Settings and is not written this run.

## 3. Open questions
None: the list is closed and the object declares every value. Which of the seven outside ones is switched on, and what each one listens to, belongs to the Channels page in Settings.
