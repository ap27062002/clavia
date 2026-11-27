---
id: kind.legal-template-kind
kind: kinds
title: Legal template kinds
of: legal_template.kind
closed: yes
status: removed
---

# Legal template kinds

## 1. What the list is
**Removed on 2026-11-26.** A template no longer has a kind. Its type is one of the company's contract
types, the same list the Repository uses (kind.legal-repository-type, legal-template.f.type), under
dec.2026-11-26.templates-use-the-contract-types; the list stays on part-6, with its ids unchanged, until
Settings manages contract types (dec.2026-11-26.contract-types-stay-in-part-6,
feat.templates-library.scope.contract-types-in-settings). The `kind` column is a removed field
(legal-template.f.kind). The four rows are kept as the record of the old store.

What follows is the list as it stood before.

The closed list of what sort of paper a template is: a whole agreement, an addendum to one, an order form, or a letter. The value is stored on a template in `kind`. The store declares the four values as the field's pick list.

Nothing in the app writes a template. All three automations that name the template table only read it — each one fetches records and none writes any back — so every template is workspace data that arrived another way, and so every value of this list arrived with it. The automation that lists the live ones hands the kind straight back for the form's picker and for the agent (`be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "kind: str(p.kind)"`, `be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "The live templates, for the form's picker and the agent."`). That is why the list is closed: with no writer in the app, nothing can widen it.

The kind is not what matches a template to a request. A second field does that, `legal_template.requestType`, which holds one of the seven labels kind.legal-request-type lists. So the kind says what shape of paper comes out, and the request type says which contracts the template is for.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-kind.agreement | `agreement` | Agreement | removed | n/a: removed; a template's type is a contract type now, and no action writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_12.json "agreement" |
| kind.legal-template-kind.addendum | `addendum` | Addendum | removed | n/a: removed; a template's type is a contract type now, and no action writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_12.json "addendum" |
| kind.legal-template-kind.order-form | `order_form` | Order form | removed | n/a: removed; a template's type is a contract type now, and no action writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_12.json "order_form" |
| kind.legal-template-kind.letter | `letter` | Letter | removed | n/a: removed; a template's type is a contract type now, and no action writes this value | n/a: it is a value on the record, and stores no id; the request type a template is for is a value too, and the blocks and fields it holds are kept inside the template row | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_12.json "letter" |

## 3. Open questions
None: the list is removed. Who writes a template, the question this page once pointed at, is answered:
the stored object is the library, and the owner or a Legal Admin publishes
(dec.2026-11-26.owner-or-legal-admin-publishes). Where the contract-type list lives is answered too
(q.legal-template-where-the-contract-types-live).
