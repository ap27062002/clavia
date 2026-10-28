---
id: kind.obj-lb-request-source
kind: kinds
title: Where an ask arrived from
of: OBJ_lb_request.source
closed: yes
status: draft
---

# Where an ask arrived from

## 1. What the list is
The closed list of places an ask can reach legal from. The value is stored on the request in `source`, beside the one channel or mailbox inside it. The list's Source filter reads it. The routing rules may test it as a condition. The thread reference stored next to it says where to answer the person who asked. The create automation refuses a value that is not on this list, and falls back to the manual one when the caller gives none.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.obj-lb-request-source.teams | `teams` | Teams | built | obj-lb-request.lb-intake-create-request | n/a: the channel handle is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:337 "teams" |
| kind.obj-lb-request-source.slack | `slack` | Slack | built | obj-lb-request.lb-intake-create-request | n/a: the channel handle is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:341 "slack" |
| kind.obj-lb-request-source.outlook | `outlook` | Outlook | built | obj-lb-request.lb-intake-create-request | n/a: the mailbox is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:345 "outlook" |
| kind.obj-lb-request-source.gmail | `gmail` | Gmail | gated | obj-lb-request.lb-intake-create-request | n/a: the mailbox is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:349 "gmail" · pm:request-2026-10-28.md:121 "Gmail needs setting up" |
| kind.obj-lb-request-source.jira | `jira` | Jira | gated | obj-lb-request.lb-intake-create-request | n/a: the issue is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:353 "jira" · pm:request-2026-10-28.md:121 "Jira needs reconnecting" |
| kind.obj-lb-request-source.servicenow | `servicenow` | ServiceNow | gated | obj-lb-request.lb-intake-create-request | n/a: the ticket is stored on the request's own thread reference; see obj-lb-request.l.thread | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:357 "servicenow" · pm:request-2026-10-28.md:121 "ServiceNow is waiting on IT" |
| kind.obj-lb-request-source.salesforce | `salesforce` | Salesforce | built | obj-lb-request.lb-intake-create-request | n/a: the deal the ask came from is stored on the request; see obj-lb-request.l.deal | yes | n/a: the connector that listens is a Settings record, not written this run | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:361 "salesforce" |
| kind.obj-lb-request-source.manual | `manual` | Manual | built | obj-lb-request.lb-intake-create-request | n/a: nothing outside is named, so no handle is stored | no | n/a: a person pressing Submit Request is not a trigger kind | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:365 "manual" · fe:clavia/intake/RequestForm.tsx:157 "source: 'manual'" |

The form always sends the manual one, so every request raised inside the app carries it. The other seven can only be set by a caller that brings an ask in from outside, which is the Channels part of Settings and is not written this run.

## 3. Open questions
None: the list is closed and the object declares every value. Which of the seven outside ones is switched on, and what each one listens to, belongs to the Channels page in Settings.
