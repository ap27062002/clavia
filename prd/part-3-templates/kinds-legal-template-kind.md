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
The closed list of what sort of paper a template is. The value is stored on a template in `kind`. The store declares the four values as the field's pick list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-kind.agreement | `agreement` | Agreement | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:63 "agreement" |
| kind.legal-template-kind.addendum | `addendum` | Addendum | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:67 "addendum" |
| kind.legal-template-kind.order-form | `order_form` | Order form | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:71 "order_form" |
| kind.legal-template-kind.letter | `letter` | Letter | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_template_0.json:75 "letter" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list.
