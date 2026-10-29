---
id: kind.legal-request-handling
kind: kinds
title: Who handles a legal request
of: legal_request.handling
closed: yes
status: draft
---

# Who handles a legal request

## 1. What the list is
The closed list of how much Clavia does alone with a request. The value is stored on a request in `handling`, and the routing rule that places a request sets it. The three values are the pick list of `handling`, read from `legal_request_1.json` by hand, because the inventory's reader read no `handling` list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-handling.ai | `ai` | Clavia, end to end | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:360 "ai" |
| kind.legal-request-handling.ai-then-lawyer | `ai_then_lawyer` | Clavia first, then a lawyer | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:364 "ai_then_lawyer" |
| kind.legal-request-handling.lawyer | `lawyer` | A lawyer | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:368 "lawyer" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
