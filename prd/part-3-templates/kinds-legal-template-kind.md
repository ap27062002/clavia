---
id: kind.legal-template-kind
kind: kinds
title: Legal template kinds
of: legal_template.kind
closed: yes
status: draft
---

# Legal template kinds

## 1. What the list is
The closed list of what sort of paper a template is: a whole agreement, an addendum to one, an order form, or a letter. The value is stored on a template in `kind`. The store declares the four values as the field's pick list.

Nothing in the app writes a template. All three automations that name the template table only read it — each one fetches records and none writes any back — so every template is workspace data that arrived another way, and so every value of this list arrived with it. The automation that lists the live ones hands the kind straight back for the form's picker and for the agent (`be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:189 "kind: str(p.kind)"`, `be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:26 "The live templates, for the form's picker and the agent."`). That is why the list is closed: with no writer in the app, nothing can widen it.

The kind is not what matches a template to a request. A second field does that, `legal_template.requestType`, which holds one of the seven labels kind.legal-request-type lists. So the kind says what shape of paper comes out, and the request type says which contracts the template is for.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-kind.agreement | `agreement` | Agreement | built | n/a: a stored value calls nothing, and no action in the app creates or edits a template, so nothing writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:63 "agreement" |
| kind.legal-template-kind.addendum | `addendum` | Addendum | built | n/a: a stored value calls nothing, and no action in the app creates or edits a template, so nothing writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:67 "addendum" |
| kind.legal-template-kind.order-form | `order_form` | Order form | built | n/a: a stored value calls nothing, and no action in the app creates or edits a template, so nothing writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:71 "order_form" |
| kind.legal-template-kind.letter | `letter` | Letter | built | n/a: a stored value calls nothing, and no action in the app creates or edits a template, so nothing writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:75 "letter" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list and nothing in the app can add a fifth. Who may create or change a template, and where a template is authored at all, is q.legal-template-who-writes-one, which the senior lead's ruling of 2026-10-30 left deferred to the Templates chapter (`pm:ruling-2026-10-30-abhishek.md:47 "accept apoorva's stance in all except for docusign one"`).
