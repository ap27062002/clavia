---
id: kind.legal-repository-type
kind: kinds
title: Repository document types
of: legal-repository-document.f.type and legal-template.f.type
closed: yes
status: draft
---

# Repository document types

## 1. What the list is
The kind of a Repository document. The value is stored on the document as `documentType`
(legal-repository-document.f.type), and is never blank. The list is closed for now: seven fixed types
and Other (pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal.").
It is not the company's templates. Nothing of it is built yet, so every kind is `planned`.

**Templates reads the same list.** A template's Type (legal-template.f.type) is one of these eight, the
seven plus Other, and is never blank either (legal-template.r.the-type-is-one-of-the-contract-types). There is
one list, not a copy: the Repository and Templates pick from it alike, with the same ids and the same stored
values (pm:request-2026-11-26-templates.md "The Repository picks from the same list. Until Settings manages them, the list is the seven the Repository uses"; pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository. But keep note for future please.").
The list stays on this page, with its ids unchanged, under dec.2026-11-26.contract-types-stay-in-part-6. On a
template the value is written by the flow that makes it (Clavia sets the closest type at 50% or more, else
Other: conv.template-drafting.r.how-the-type-is-set), by legal-template.clone, which copies it, and by a change
in Details (legal-template.set-detail). Several Published templates may share one type
(legal-template.r.several-published-templates-may-share-a-type). It is still not the company's templates: a
type names what kind of contract a document or a template is, and a template is a record of its own.

Two actions write the value, and no value calls one. When a document arrives, the type agent reads
it as a legal mind and picks the closest of the seven, or Other below 50% confidence
(legal-repository-document.r.type-is-matched-once-at-50-percent), through legal-repository-document.add.
A Legal user may pick another by hand (legal-repository-document.set-type). The list's Type chip
counts every value, Other too, and groups by it. The labels are the full names, the same for the Repository and
Templates, wherever a type is shown: a filter and its chip, a column, a group header, the Type picker and its
message (pm:answers.md "long for both", under dec.2026-12-02.contract-type-labels-are-the-full-names). The full
names are the request's own (pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work").
Only the label changed: the stored values stay as they are.
Types set in settings are planned for later (feat.repository-details.scope.type-settings). When Settings
manages the contract types (adding, renaming and removing them), this list moves to Settings for the
Repository and Templates together, a later row of Templates as well
(feat.templates-library.scope.contract-types-in-settings); until then it is the eight below
(pm:request-2026-11-26-templates.md "**Contract types managed in Settings** (add, rename, remove); until then the seven plus Other.").

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-repository-type.mutual-nda | `mutual_nda` | Mutual Non-Disclosure Agreement | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" · pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement" · pm:answers.md "long for both" |
| kind.legal-repository-type.one-way-nda | `one_way_nda` | One-way Non-Disclosure Agreement | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" · pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement" · pm:answers.md "long for both" |
| kind.legal-repository-type.msa | `msa` | Master Services Agreement | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "MSA: Master Services Agreement" · pm:answers.md "long for both" |
| kind.legal-repository-type.dpa | `dpa` | Data Processing Agreement | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "DPA: Data Processing Agreement" · pm:answers.md "long for both" |
| kind.legal-repository-type.sow | `sow` | Statement of Work | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "SOW: Statement of Work" · pm:answers.md "long for both" |
| kind.legal-repository-type.order-form | `order_form` | Order Form | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.notice-of-non-renewal | `notice_of_non_renewal` | Notice of Non-renewal | planned | n/a: a stored value calls nothing; on a Repository document the add and the type change on the details page write it, and on a template its making, legal-template.clone and legal-template.set-detail | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal" |
| kind.legal-repository-type.other | `other` | Other | planned | n/a: a stored value calls nothing; on a Repository document the add writes it when no type reaches 50%, and the type change on the details page when a person picks it; on a template Clavia writes it when no type reaches 50% (conv.template-drafting.r.how-the-type-is-set), and legal-template.set-detail when a person picks it | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "otherwise just mention 'Other'" · pm:request-2026-11-26-templates.md "Until Settings manages them, the list is the seven the Repository uses" |

## 3. Open questions
The card fixes the seven types and Other for now, and the Templates request takes the same eight. Changing
the list waits for the settings screen planned for later, for the Repository and Templates alike. Where the list
lives was q.legal-template-where-the-contract-types-live, answered: here, until Settings is built.

```question
id: q.legal-repository-type-label-short-or-long
blocks: [kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, legal-template.r.the-type-is-one-of-the-contract-types]
ask: The Type filter, column and Details picker show the short labels (Mutual NDA, MSA, DPA, SoW); the design shows the full names. Should the type labels be long for both the Repository and Templates, or stay short?
options: [long for both the Repository and Templates, from the request's own full names (Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work), the stored values unchanged | short for both, as today]
recommended: long for both the Repository and Templates, from the request's own full names (Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work), the stored values unchanged
default_if_no_answer: short for both, as today
door: two-way
level: main
who: [product]
status: answered
answer: long for both, Hitansh Chandra on 2026-12-02, replying on LB-1654 - pm:answers.md "long for both". Carried by dec.2026-12-02.contract-type-labels-are-the-full-names into the labels of kind.legal-repository-type
```
