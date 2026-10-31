---
id: kind.legal-request-waiting-on
kind: kinds
title: Who a legal request waits on
of: legal_request.waitingOn
closed: yes
status: draft
---

# Who a legal request waits on

## 1. What the list is
The closed list of sides a request can be held up on: the person who asked, the other company, or legal. The value is stored on a request in `waitingOn`; each value is also a part-way state on the request's own page. The store declares the three values as the field's pick list. The retired record had two, requester and legal; counterparty is new. The values were read from `legal_request_1.json` by hand: the inventory has no `waitingOn` list. The screens label them in lower case, as words inside a sentence (`fe:data/intakeRecords.ts:660 "requester: 'the requester',"`).

It names a **side, never a person**. Because a side is not a person, a waiting request adds no name to anything, and nothing on this page reaches the keep-and-erase rules.

The list is closed by a refusal. `Legal Intake | Update Field` checks the value against the three and reports an error instead of storing anything else (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "!(w in ['requester','counterparty','legal'])"`). An empty value is allowed and clears the field.

Two more facts about how the field is filled, both held by the same automation and both belonging to its own page rather than to this list. Moving a request to the waiting status sets the side to the requester when none is given (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }"`), and moving it out of waiting clears the side again. So a request can carry a waiting side only while it is waiting, which is what the PM asked for (`pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting"`) and what the senior lead upheld on 2026-10-30 (`pm:ruling-2026-10-30-abhishek.md:34 "9-> Stick with Apoorva's verdict"`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-waiting-on.requester | `requester` | Requester | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: a side is not a person, so no user id is stored; the person who asked is the request's own embedded submitter | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:408 "requester" |
| kind.legal-request-waiting-on.counterparty | `counterparty` | Counterparty | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: a side is not a person; the other company is the request's own embedded counterparty object | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:412 "counterparty" |
| kind.legal-request-waiting-on.legal | `legal` | Legal | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: a side is not a person, and no team record is stored for it | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:416 "legal" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list, `Legal Intake | Update Field` refuses a fourth, and the PM's answer and the senior lead's ruling both speak of these same three.
