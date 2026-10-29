---
id: kind.obj-lb-request-due-source
kind: kinds
title: Where a due date came from
of: OBJ_lb_request.due_source
closed: yes
status: removed
---

# Where a due date came from

## 1. What the list is
**Superseded: not what Intake does now.** On `legal_request` where a due date came from is plain text with no pick list, and the words its description names differ from these three; legal-request.conflict.due-source-is-text asks what the list should be. So nothing replaces this page with a kinds page of its own. The old object still declares the three values, and the app no longer reads them; the rows are marked removed under chg.2026-10-29.intake-moves-to-legal-objects.

The closed list of answers to "who decided this due date". The value is stored on the request in `due_source`. The routing rules read it and keep a date the person who asked for it gave, rather than counting their own working days over it. A rule that fits but counts no working days leaves this value exactly as it was, so a routed request can still carry the default one. And under obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept the requester value records that the person answered, not that the stored date is the one they named: when the rule's working days are a floor the person undercut, the stored date is the rule's and this value still reads requester. q.obj-lb-request-due-source-hides-the-real-origin asks how the real origin should be recorded. The detail check reads it too, and counts a date detail as given only when this value says the requester gave it. A request made before the value was recorded carries none of the three, which means nobody wrote down where its date came from.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.obj-lb-request-due-source.requester | `requester` | Requester gave a date, whether or not the date stored is theirs | removed | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: it is a value on the request, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:591 "requester" · be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:900 "dueSource = 'requester'" |
| kind.obj-lb-request-due-source.rule | `rule` | Set by a routing rule | removed | obj-lb-request.lb-intake-route-request | n/a: the rule itself is stored separately; see obj-lb-request.l.rule | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:595 "rule" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "dueSource = hasDue ? 'rule'" |
| kind.obj-lb-request-due-source.default | `default` | Default, nobody asked | removed | obj-lb-request.lb-intake-create-request | n/a: it is a value on the request, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:599 "default" · be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:900 "def dueSource = 'default'" |

The form has no date field, so every request raised inside the app starts with the default one, and the detail check then reports a date as still missing even though a date is stored. Which source should win when a routing rule counts working days over a date the person who asked for it gave is [q.intake-due-date-winner](../part-0-front/goals-duties-cost.md).

## 3. Open questions
None on the list itself: the object declares these three values and nothing else writes the field. Which of them should win is asked on the goals page, under the duty rows, and is carried by obj-lb-request.lb-intake-route-request.
