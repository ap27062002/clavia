---
id: kind.legal-request-type
kind: kinds
title: Kinds of work legal is asked for
of: legal_request.type
closed: yes
status: draft
---

# Kinds of work legal is asked for

## 1. What the list is
The seven kinds of work the business asks legal for, on the request record Intake reads and writes
today. The value is stored in `type`.

**It is stored as the label, not as a code.** The object declares the seven as labels, and the
frontend says so where it sends them
(`fe:data/intakeActions.ts:130 "is the LABEL the legal object stores"`). This is the one thing that
differs from the superseded list on kinds-request-type.md, whose eight values were lower-case codes.

Three things read it. The create automation derives the request's path from the type and from whose
paper it is, which is what picks the ladder its stage number is read against. A template says which type
it is for, in `legal_template.requestType`, so the type filters the picker. The routing rules may
test it as a condition.

The list is closed, and it is held closed by the create automation rather than by a refusal: it
holds the seven in a list, and when it is given anything else it reads a type out of the request's
own words instead
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (!TYPES.contains(type)) {"`).
So an unknown type is never stored; it is replaced.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-type.nda | `NDA` | NDA | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:122 "NDA" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "List TYPES = ['NDA','Contract review','Drafting','Advice','Termination','Privacy','Signature']" |
| kind.legal-request-type.contract-review | `Contract review` | Contract review | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:126 "Contract review" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String need = type == 'Contract review' ? 'Review theirs'" |
| kind.legal-request-type.drafting | `Drafting` | Drafting | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:130 "Drafting" |
| kind.legal-request-type.advice | `Advice` | Advice | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:134 "Advice" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String pipe = type == 'Advice' ? 'advice' : type == 'Termination' ? 'notice' : type == 'Signature' ? 'sign' : (paper == 'theirs' ? 'review' : 'draft')" |
| kind.legal-request-type.termination | `Termination` | Termination | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:138 "Termination" |
| kind.legal-request-type.privacy | `Privacy` | Privacy | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:142 "Privacy" |
| kind.legal-request-type.signature | `Signature` | Signature | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: a type is a value on the request and stores no id | no | n/a: a type is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:146 "Signature" |

Which ladder a type leads to is settled through the path value, not here: see
kind.legal-request-pipe, which lists the five paths and the ladder each one names.

## 3. Open questions
None: the object declares the seven, the create automation keeps anything else out, and no value
needs a person's answer. Whether a value is stored as a label or as a code is settled by the code
quoted above, and the one stale frontend comment that says otherwise is a defect for the developers,
not a question for the PM.
