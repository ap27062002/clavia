---
id: kind.legal-request-pipe
kind: kinds
title: Legal request paths
of: legal_request.pipe
closed: yes
status: draft
---

# Legal request paths

## 1. What the list is
The closed list of stage ladders a request can walk. The value is stored on a request in `pipe`, and its `stage` is a place on that ladder, counted from zero. The store declares the five values as the pick list of `pipe`, and they were read from `legal_request_1.json` by hand: the inventory's reader read no `pipe` list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-pipe.draft | `draft` | Draft | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:160 "draft" |
| kind.legal-request-pipe.review | `review` | Review | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:164 "review" |
| kind.legal-request-pipe.advice | `advice` | Advice | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:168 "advice" |
| kind.legal-request-pipe.notice | `notice` | Notice | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:172 "notice" |
| kind.legal-request-pipe.sign | `sign` | Sign | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:176 "sign" |

The names of each ladder's rungs are not stored: `Legal Intake | Update Field` holds them in its own code, for example Intake, Drafting, Negotiation, Signing and Signed for the draft path (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "draft: ['Intake','Drafting','Negotiation','Signing','Signed']"`).

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
