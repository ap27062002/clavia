---
id: kind.legal-repository-type
kind: kinds
title: Repository document types
of: legal-repository-document.f.type
closed: yes
status: draft
---

# Repository document types

## 1. What the list is
The kind of a Repository document. The value is stored on the document as `documentType`
(legal-repository-document.f.type), and is never blank. The list is closed for now: seven fixed types
and Other (pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal.").
It is not the company's templates. Nothing of it is built yet, so every kind is `planned`.

Two actions write the value, and no value calls one. When a document arrives, the type agent reads
it as a legal mind and picks the closest of the seven, or Other below 50% confidence
(legal-repository-document.r.type-is-matched-once-at-50-percent), through legal-repository-document.add.
A Legal user may pick another by hand (legal-repository-document.set-type). The list's Type chip
counts every value, Other too, and groups by it. The labels are the card's own spelling ("SoW").
Types set in settings are planned for later (feat.repository-details.scope.type-settings).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-repository-type.mutual-nda | `mutual_nda` | Mutual NDA | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.one-way-nda | `one_way_nda` | One-way NDA | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.msa | `msa` | MSA | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "MSA: Master Services Agreement" |
| kind.legal-repository-type.dpa | `dpa` | DPA | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "DPA: Data Processing Agreement" |
| kind.legal-repository-type.sow | `sow` | SoW | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "SOW: Statement of Work" |
| kind.legal-repository-type.order-form | `order_form` | Order Form | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.notice-of-non-renewal | `notice_of_non_renewal` | Notice of Non-renewal | planned | n/a: a stored value calls nothing; the add and the type change on the details page write it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.other | `other` | Other | planned | n/a: a stored value calls nothing; the add writes it when no type reaches 50%, and the type change on the details page when a person picks it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "otherwise just mention 'Other'" |

## 3. Open questions
None: the card fixes the seven types and Other for now. Changing the list waits for the settings
screen planned for later.
