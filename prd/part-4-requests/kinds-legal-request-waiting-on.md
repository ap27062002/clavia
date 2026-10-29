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
The closed list of sides a request can be held up on. The value is stored on a request in `waitingOn`; each value is also a part-way state on the request's own page. The store declares the three values as the field's pick list. The retired record had two, requester and legal; counterparty is new. The values were read from `legal_request_1.json` by hand: the inventory has no `waitingOn` list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-waiting-on.requester | `requester` | Requester | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:408 "requester" |
| kind.legal-request-waiting-on.counterparty | `counterparty` | Counterparty | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:412 "counterparty" |
| kind.legal-request-waiting-on.legal | `legal` | Legal | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:416 "legal" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
