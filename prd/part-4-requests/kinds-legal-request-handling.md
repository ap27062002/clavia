---
id: kind.legal-request-handling
kind: kinds
title: Who handles a request
of: legal_request.handling
closed: no
status: draft
---

# Who handles a request

## 1. What the list is
The three ways a request can be handled: Clavia on its own, Clavia first and then a lawyer, or a
lawyer. The value is stored in `handling`, and the routing rule that assigned the request is what
chose it. The request page shows it as Handled by, and the Routing rules page in Settings shows the
same three words against each rule.

The three below were read off the object (see kind.legal-request-pipe).

These are exactly the three the PM spoke of when they answered how a routed request should be
marked, so nothing here needs re-asking.

Two writers, and the list is closed by neither. When the routing rules decide, the create automation
maps the settings key onto one of the three
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "Map HANDLING = [clavia: 'ai', first: 'ai_then_lawyer', lawyer: 'lawyer']"`).
When the screen passes a route it worked out itself, the value is taken as given and only defaulted
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String handling = str(rt.handling) ?: 'lawyer'"`),
with no check against a list. The frontend's own converter can only answer one of the three
(`fe:data/intakeRecords.ts:650 "h === 'clavia' ? 'ai' : h === 'first' ? 'ai_then_lawyer' : 'lawyer'"`),
so the list holds in the app as built; it is not held by a refusal, which is why the front matter
says it is not closed.

The field-change automation cannot set `handling` at all: it is not one of the twenty fields that
action names. So who handles a request is settled when the request is raised.

The screen and the store use different words for the same three things. The store has `ai`,
`ai_then_lawyer` and `lawyer`; the screen has `clavia`, `first` and `lawyer`, and two converters sit
between them (`fe:data/intakeRecords.ts:641 "Handling: legal ai"`). The value stored is the one in
the table below.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-handling.ai | `ai` | Clavia, end to end | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: handling is a value on the request and stores no id; the request's own `delegatedTo` field is set beside it | no | n/a: handling is not a trigger; Clavia's own turn is started by the conversation, not by this value | be:entities/ENTITY_TYPE/legal_request_1.json:360 "ai" · be:entities/ENTITY_TYPE/legal_request_1.json:361 "Clavia, end to end" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (handling == 'ai') req.delegatedTo = 'clavia' else if (handling == 'ai_then_lawyer') req.delegatedTo = 'clavia_first_pass'" |
| kind.legal-request-handling.ai-then-lawyer | `ai_then_lawyer` | Clavia first, then a lawyer | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: handling is a value on the request and stores no id; the request's own `delegatedTo` field is set beside it | no | n/a: handling is not a trigger; Clavia's own turn is started by the conversation, not by this value | be:entities/ENTITY_TYPE/legal_request_1.json:364 "ai_then_lawyer" · be:entities/ENTITY_TYPE/legal_request_1.json:365 "Clavia first, then a lawyer" · fe:data/intakeRecords.ts:644 "ai_then_lawyer: 'first'," |
| kind.legal-request-handling.lawyer | `lawyer` | A lawyer | built | n/a: a stored value starts no action; the create automation that writes it gets its page in this same pass | n/a: handling is a value on the request and stores no id, and no `delegatedTo` is written for it | no | n/a: handling is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:368 "lawyer" · be:entities/ENTITY_TYPE/legal_request_1.json:369 "A lawyer" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String handling = str(rt.handling) ?: 'lawyer'" |

`lawyer` is also what a request gets when no routing rule fits it, because it is the default of the
one line that reads the value.

## 3. Open questions
None: the object declares the three, the PM's answer about a routed request speaks of these same
three, and no value waits on a person. That no writer checks the value against the list is a code
defect for the developers, not a product question.
