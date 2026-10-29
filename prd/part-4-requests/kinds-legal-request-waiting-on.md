---
id: kind.legal-request-waiting-on
kind: kinds
title: Which side a request is waiting on
of: legal_request.waitingOn
closed: yes
status: draft
---

# Which side a request is waiting on

## 1. What the list is
The three sides a request can be waiting on: the person who asked, the other company, or legal. The
value is stored in `waitingOn`, and it names a **side, never a person**. The request page and the
list read it to say who the ball is with.

No inventory row names these three (see kind.legal-request-pipe).

These are exactly the three the PM spoke of when they settled what a waiting side means, so the
values themselves need no re-asking.

The list is closed by a refusal. The field-change automation checks the value against the three and
reports an error instead of storing anything else
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "!(w in ['requester','counterparty','legal'])"`).
An empty value is allowed and clears the field.

Two more facts about how the field is filled, both held by the same automation and both belonging to
its own page rather than to this list. Moving a request to the waiting status sets the side to the
requester when none is given
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "if (k == 'waiting') set('waitingOn', 'requester')"`),
and moving it out of waiting clears the side again. So a request can carry a waiting side only while
it is waiting, which is what the PM's answer about a side without a waiting status asked for.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-waiting-on.requester | `requester` | the requester | built | n/a: a stored value starts no action; the field-change automation that writes it gets its page in this same pass | n/a: a side is not a person, so no user id is stored; the person who asked is the request's own embedded submitter | no | n/a: a waiting side is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:408 "requester" · fe:data/intakeRecords.ts:465 "requester: 'the requester'," |
| kind.legal-request-waiting-on.counterparty | `counterparty` | the counterparty | built | n/a: a stored value starts no action; the field-change automation that writes it gets its page in this same pass | n/a: a side is not a person; the other company is the request's own embedded counterparty object | no | n/a: a waiting side is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:412 "counterparty" · fe:data/intakeRecords.ts:466 "counterparty: 'the counterparty'," |
| kind.legal-request-waiting-on.legal | `legal` | legal | built | n/a: a stored value starts no action; the field-change automation that writes it gets its page in this same pass | n/a: a side is not a person, and no team record is stored for it | no | n/a: a waiting side is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:416 "legal" · fe:data/intakeRecords.ts:467 "legal: 'legal'," |

Because a side is not a person, a waiting request adds no name to anything, and nothing on this page
reaches the keep-and-erase rules.

## 3. Open questions
None: the object declares the three, the automation refuses a fourth, and the PM's answer about a
waiting side speaks of these same three.
