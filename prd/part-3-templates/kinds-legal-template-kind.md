---
id: kind.legal-template-kind
kind: kinds
title: Kinds of template
of: legal_template.kind
closed: yes
status: draft
---

# Kinds of template

## 1. What the list is
The four kinds of paper a template produces: a whole agreement, an addendum to one, an order form,
or a letter. The value is stored in `kind`.

Nothing in the app writes a template. All three automations that name the template table read it and
none of them changes it, so every template is workspace data that arrived another way, and so every
value of this list arrived with it. The automation that lists the live ones hands the kind straight
back for the form's picker and for the agent
(`be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:189 "kind: str(p.kind)"`,
`be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:26 "The live templates, for the form's picker and the agent."`).
That is why the list is closed: with no writer in the app, nothing can widen it.

The kind is not what matches a template to a request. A second field does that,
`legal_template.requestType`, which holds one of the seven labels kind.legal-request-type lists. So
the kind says what shape of paper comes out, and the request type says what work it is for.

This page sits in the Templates part. That part is being opened by another owner in the same pass; at
the time this page was written the folder held no other file.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-kind.agreement | `agreement` | Agreement | built | n/a: a stored value starts no action, and no action in the app creates or edits a template, so nothing writes this value | n/a: the request type a template is for is a value, not an id; the blocks and fields it holds are kept inside the template row | no | n/a: a template kind is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:63 "agreement" · be:entities/ENTITY_TYPE/legal_template_0.json:64 "Agreement" |
| kind.legal-template-kind.addendum | `addendum` | Addendum | built | n/a: a stored value starts no action, and no action in the app creates or edits a template, so nothing writes this value | n/a: the request type a template is for is a value, not an id; the blocks and fields it holds are kept inside the template row | no | n/a: a template kind is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:67 "addendum" · be:entities/ENTITY_TYPE/legal_template_0.json:68 "Addendum" |
| kind.legal-template-kind.order-form | `order_form` | Order form | built | n/a: a stored value starts no action, and no action in the app creates or edits a template, so nothing writes this value | n/a: the request type a template is for is a value, not an id; the blocks and fields it holds are kept inside the template row | no | n/a: a template kind is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:71 "order_form" · be:entities/ENTITY_TYPE/legal_template_0.json:72 "Order form" |
| kind.legal-template-kind.letter | `letter` | Letter | built | n/a: a stored value starts no action, and no action in the app creates or edits a template, so nothing writes this value | n/a: the request type a template is for is a value, not an id; the blocks and fields it holds are kept inside the template row | no | n/a: a template kind is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:75 "letter" · be:entities/ENTITY_TYPE/legal_template_0.json:76 "Letter" |

## 3. Open questions
None about the values: the object declares the four and nothing in the app can add a fifth. Who may
create or change a template, and where a template is authored at all, is work no code answers yet and
belongs to the template thing's own page.
