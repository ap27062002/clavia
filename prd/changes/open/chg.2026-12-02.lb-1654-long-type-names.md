---
id: chg.2026-12-02.lb-1654-long-type-names
kind: change
title: Contract types show their full names, in the Repository and Templates alike
status: open
---

# Contract types show their full names, in the Repository and Templates alike

## 1. Why
LB-1654: QA saw the Type filter read "DPA, MSA, Mutual NDA" where the design shows full names. Asked "should we
update it to long for both repository and template, or let the type name be short", Hitansh Chandra, for the PM
team, answered on 2026-12-02: pm:answers.md "long for both". It is
dec.2026-12-02.contract-type-labels-are-the-full-names. The full names are the PM's own, from the Repository
request: pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work".

| stored value | label before | label now |
|---|---|---|
| `mutual_nda` | Mutual NDA | Mutual Non-Disclosure Agreement |
| `one_way_nda` | One-way NDA | One-way Non-Disclosure Agreement |
| `msa` | MSA | Master Services Agreement |
| `dpa` | DPA | Data Processing Agreement |
| `sow` | SoW | Statement of Work |
| `order_form`, `notice_of_non_renewal`, `other` | unchanged | unchanged |

Only the label changes; the stored values stay. Prose that names a type in passing (a template called "Vendor
MSA", Clavia's question sets for an MSA) is not screen text and stays. Steps 14 and 21 of journey.kestrel-msa-from-ask-to-repository
and step 10 of journey.ana-fills-and-corrects-the-repository now read the full names too.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-repository-type-label-short-or-long | added | part-6-vault/kinds-legal-repository-type.md | the PM's question, answered "long for both" |
| dec.2026-12-02.contract-type-labels-are-the-full-names | added | decisions/dec.2026-12-02.contract-type-labels-are-the-full-names.md | new |
| kind.legal-repository-type.mutual-nda | changed | part-6-vault/kinds-legal-repository-type.md | label Mutual Non-Disclosure Agreement |
| kind.legal-repository-type.one-way-nda | changed | part-6-vault/kinds-legal-repository-type.md | label One-way Non-Disclosure Agreement |
| kind.legal-repository-type.msa | changed | part-6-vault/kinds-legal-repository-type.md | label Master Services Agreement |
| kind.legal-repository-type.dpa | changed | part-6-vault/kinds-legal-repository-type.md | label Data Processing Agreement |
| kind.legal-repository-type.sow | changed | part-6-vault/kinds-legal-repository-type.md | label Statement of Work |
| legal-template.r.the-type-is-one-of-the-contract-types | changed | part-3-templates/legal-template/00-about.md | the list by its full names, shown so wherever a type is shown |
| legal-template.x.the-type-filter-shows-full-names | added | part-3-templates/legal-template/00-about.md | the Type filter, column and Details read the full names |
| legal-template.x.msa-or-dpa-in-german | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.type-msa-plus-one | changed | part-3-templates/legal-template/00-about.md | "Type: Master Services Agreement +1" |
| legal-template.x.opening-owner-closes-type | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.clear-keeps-published-and-nda | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.counts-with-the-type-filter-on | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.escape-empties-nda | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.dpa-in-french | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.x.back-to-grouped-published | changed | part-3-templates/legal-template/00-about.md | full names |
| legal-template.set-detail.x.nora-finds-dpa | changed | part-3-templates/legal-template/set-detail.md | full names |
| legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | changed | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | "Type set to Data Processing Agreement." |
| legal-template.edit-with-chat-answer-other-asks.t.detail-set | changed | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | "Type set to Data Processing Agreement." |
| legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german | changed | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | full names |
| legal-template.describe-use-the-question-sets.x.questions-mutual-nda | changed | part-3-templates/legal-template/describe-use-the-question-sets.md | Details show Type One-way Non-Disclosure Agreement |
| legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | changed | part-6-vault/legal-repository-document/set-type.md | each type by its full name |
| legal-repository-document.set-type.x.other-becomes-dpa | changed | part-6-vault/legal-repository-document/set-type.md | full names |
| legal-repository-document.x.a-type-change-on-a-hand-set-expired-nda | changed | part-6-vault/legal-repository-document/00-about.md | full names |
| legal-repository-document.x.two-types-and-one-status | changed | part-6-vault/legal-repository-document/00-about.md | "Type: Master Services Agreement +1" |
| legal-repository-document.x.grouped-by-type | changed | part-6-vault/legal-repository-document/00-about.md | group headers by full name |
| legal-repository-document.x.type-picked-again | changed | part-6-vault/legal-repository-document/00-about.md | full names |
| legal-repository-document.x.a-group-header-stays-pinned | changed | part-6-vault/legal-repository-document/00-about.md | full names |
| legal-repository-document.x.type-from-the-keyboard | changed | part-6-vault/legal-repository-document/00-about.md | full names |
| legal-repository-document.add.x.acme-msa-arrives | changed | part-6-vault/legal-repository-document/add.md | Type Master Services Agreement |
| legal-review-row.add-from-the-repository.x.no-match-in-the-picker | changed | part-10-review-tables/legal-review-row/add-from-the-repository.md | "Type: Data Processing Agreement" |
| screen.templates-list.filter-type | changed | screens/part-3-templates.md | "Type: Master Services Agreement +1" |
| screen.repository-details.type-option | changed | screens/part-6-vault.md | the eight full names |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1654-long-type-names
why: Hitansh Chandra, for the PM team, chose long type labels for both the Repository and Templates (LB-1654)
decisions: [dec.2026-12-02.contract-type-labels-are-the-full-names]
added: [q.legal-repository-type-label-short-or-long, dec.2026-12-02.contract-type-labels-are-the-full-names, legal-template.x.the-type-filter-shows-full-names]
changed: [kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, legal-template.r.the-type-is-one-of-the-contract-types, legal-template.x.msa-or-dpa-in-german, legal-template.x.type-msa-plus-one, legal-template.x.opening-owner-closes-type, legal-template.x.clear-keeps-published-and-nda, legal-template.x.counts-with-the-type-filter-on, legal-template.x.escape-empties-nda, legal-template.x.dpa-in-french, legal-template.x.back-to-grouped-published, legal-template.set-detail.x.nora-finds-dpa, legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat-answer-other-asks.t.detail-set, legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german, legal-template.describe-use-the-question-sets.x.questions-mutual-nda, legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, legal-repository-document.set-type.x.other-becomes-dpa, legal-repository-document.x.a-type-change-on-a-hand-set-expired-nda, legal-repository-document.x.two-types-and-one-status, legal-repository-document.x.grouped-by-type, legal-repository-document.x.type-picked-again, legal-repository-document.x.a-group-header-stays-pinned, legal-repository-document.x.type-from-the-keyboard, legal-repository-document.add.x.acme-msa-arrives, legal-review-row.add-from-the-repository.x.no-match-in-the-picker, screen.templates-list.filter-type, screen.repository-details.type-option]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until LB-1654 is built.
