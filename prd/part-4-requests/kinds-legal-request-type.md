---
id: kind.legal-request-type
kind: kinds
title: Legal request types
of: legal_request.type
closed: yes
status: draft
---

# Legal request types

## 1. What the list is
The closed list of kinds of work a legal request can be. The value is stored on a request in `type`, and a template names the same seven values in `requestType`, so the type filters the template picker. The store declares these values as the field's pick list, and `Legal Intake | Update Field` refuses any other. Unlike the retired list, kind.obj-lb-request-type, the stored value is the label itself: `NDA`, not `nda` — which is what the frontend says where it sends them (`fe:data/intakeActions.ts:175 "is the LABEL the legal object stores"`).

Three things read it. The create automation derives the request's path from the type and from whose paper it is, which is what picks the ladder its stage number is read against. A template says which type it is for. The routing rules may test it as a condition.

The create automation holds the seven in a list of its own, and when it is given anything else it reads a type out of the request's own words instead (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (!TYPES.contains(type)) {"`). So an unknown type is never stored on create either; it is replaced.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-type.nda | `NDA` | NDA | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:122 "NDA" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "List TYPES = ['NDA','Contract review','Drafting','Advice','Termination','Privacy','Signature']" |
| kind.legal-request-type.contract-review | `Contract review` | Contract review | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:126 "Contract review" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String need = type == 'Contract review' ? 'Review theirs'" |
| kind.legal-request-type.drafting | `Drafting` | Drafting | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:130 "Drafting" |
| kind.legal-request-type.advice | `Advice` | Advice | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:134 "Advice" |
| kind.legal-request-type.termination | `Termination` | Termination | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:138 "Termination" |
| kind.legal-request-type.privacy | `Privacy` | Privacy | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:142 "Privacy" |
| kind.legal-request-type.signature | `Signature` | Signature | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:146 "Signature" |

Which path a type walks is picked when the request is submitted: advice for Advice, notice for Termination, sign for Signature, review for their paper, and draft otherwise (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "type == 'Termination' ? 'notice'"`). The paths are kind.legal-request-pipe.

## 3. Open questions
None: the list is closed: the store declares every value in its pick list, and both writers keep anything else out.
