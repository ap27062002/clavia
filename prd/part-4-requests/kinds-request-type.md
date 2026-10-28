---
id: kind.obj-lb-request-type
kind: kinds
title: Request types
of: OBJ_lb_request.type
closed: yes
status: draft
---

# Request types

## 1. What the list is
The closed list of kinds of work the business asks legal for. The value is stored on the request in `type`, and three things read it: the create automation derives the request's pipeline and opening stage from it, the detail check reads the workspace's checklist for it, and the routing rules may test it as a condition. The list is closed: the object declares these values and the create automation refuses any other.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.obj-lb-request-type.nda | `nda` | NDA | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:97 "nda" |
| kind.obj-lb-request-type.contract-review | `contract_review` | Contract review | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:101 "contract_review" |
| kind.obj-lb-request-type.drafting | `drafting` | Drafting | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:105 "drafting" |
| kind.obj-lb-request-type.advice | `advice` | Advice | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:109 "advice" |
| kind.obj-lb-request-type.termination | `termination` | Termination | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:113 "termination" |
| kind.obj-lb-request-type.privacy | `privacy` | Privacy | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:117 "privacy" |
| kind.obj-lb-request-type.signature | `signature` | Signature | built | obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-check-details | n/a: a type is a value on the request, and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:121 "signature" |

Which stage ladder each type walks is on the request's own page, under its stage states: advice and termination and signature each have a ladder of their own, contract review and anything on the other side's paper walk the review ladder, and everything else walks the draft one.

## 3. Open questions
None: the list is closed, the object declares every value, and the create automation refuses any other. What each type's checklist asks for is kept in the workspace settings and is read, not declared here.
