---
id: cases.lb-1654-long-type-names
kind: cases
slice: slice.lb-1654-long-type-names
change: chg.2026-12-02.lb-1654-long-type-names
status: draft
skill_version: git:082da3a2b files:d57ff6c2
---

# Cases: slice.lb-1654-long-type-names

## 1. What changes
Hitansh Chandra chose long type labels for both the Repository and Templates (LB-1654); the app keeps one list of the labels

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.clone | legal-template | copy | kind.legal-repository-type.mutual-nda calls it | yes |
| legal-template.set-detail | legal-template | update | kind.legal-repository-type.mutual-nda calls it | yes |
| legal-template.edit-with-chat-answer-other-asks | legal-template | domain | chg names legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | yes |
| legal-template.describe-use-the-question-sets | legal-template | domain | chg names legal-template.describe-use-the-question-sets.x.questions-mutual-nda | yes |
| legal-repository-document.set-type | legal-repository-document | update | chg names legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | yes |
| legal-repository-document.add | legal-repository-document | create | chg names legal-repository-document.add.x.acme-msa-arrives | yes |
| legal-review-row.add-from-the-repository | legal-review-row | domain | chg names legal-review-row.add-from-the-repository.x.no-match-in-the-picker | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.clone~legal-template.l.owner | ripple | legal-template.l.owner | clear | clear | only a type label changes; the stored type value is the same, so legal-template.l.owner gets what it gets today | none | two-way | see legal-template.l.owner |
| legal-template.clone~legal-template.l.shared-with | ripple | legal-template.l.shared-with | clear | clear | only a type label changes; the stored type value is the same, so legal-template.l.shared-with gets what it gets today | none | two-way | see legal-template.l.shared-with |
| legal-template.clone~legal-template.l.conversation | ripple | legal-template.l.conversation | clear | clear | only a type label changes; the stored type value is the same, so legal-template.l.conversation gets what it gets today | none | two-way | see legal-template.l.conversation |
| legal-template.clone~legal-template.l.editor-session-users | ripple | legal-template.l.editor-session-users | clear | clear | only a type label changes; the stored type value is the same, so legal-template.l.editor-session-users gets what it gets today | none | two-way | see legal-template.l.editor-session-users |
| legal-template.clone~legal-template-field.l.template | ripple | legal-template-field.l.template | copy | copy | only a type label changes; the stored type value is the same, so legal-template-field.l.template gets what it gets today | none | two-way | see legal-template-field.l.template |
| legal-template.clone~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | only a type label changes; the stored type value is the same, so legal-template-version.l.template gets what it gets today | none | two-way | see legal-template-version.l.template |
| legal-template.clone~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | keep | keep | only a type label changes; the stored type value is the same, so legal-template-suggestion.l.template gets what it gets today | none | two-way | see legal-template-suggestion.l.template |
| legal-template.clone~legal-template-comment.l.template | ripple | legal-template-comment.l.template | keep | keep | only a type label changes; the stored type value is the same, so legal-template-comment.l.template gets what it gets today | none | two-way | see legal-template-comment.l.template |
| legal-template.clone.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | templateIds[] holds template ids, never a type label, so nothing in it changes (h.01) | none | two-way | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| legal-template.set-detail.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | templateIds[] holds template ids, never a type label, so nothing in it changes (h.01) | none | two-way | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| legal-template.edit-with-chat-answer-other-asks.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | templateIds[] holds template ids, never a type label, so nothing in it changes (h.01) | none | two-way | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| legal-template.describe-use-the-question-sets.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | templateIds[] holds template ids, never a type label, so nothing in it changes (h.01) | none | two-way | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| legal-repository-document.add~legal-repository-document.l.envelope | ripple | legal-repository-document.l.envelope | keep | keep | only a type label changes; the stored type value is the same, so legal-repository-document.l.envelope gets what it gets today | none | two-way | see legal-repository-document.l.envelope |
| legal-review-row.add-from-the-repository~legal-review-row.l.repository-document | ripple | legal-review-row.l.repository-document | keep | keep | only a type label changes; the stored type value is the same, so legal-review-row.l.repository-document gets what it gets today | none | two-way | see legal-review-row.l.repository-document |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.clone~legal-template.history.cloned | history | legal-template.history.cloned | copies nothing; personal none | keep | the row copies no type label, so the label change leaves it as it is | none | two-way | see legal-template.history.cloned |
| legal-template.set-detail~legal-template.history.detail-changed | history | legal-template.history.detail-changed | copies legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction; personal none | keep | a detail-changed row keeps the words it was written with: rows written before keep the short label, new rows read the full name; no stored row is touched again | none | two-way | see legal-template.history.detail-changed |
| legal-repository-document.set-type~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | the row copies no type label, so the label change leaves it as it is | none | two-way | see legal-repository-document.history.none |
| legal-repository-document.add~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | the row copies no type label, so the label change leaves it as it is | none | two-way | see legal-repository-document.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-detail.k.type-search-short-name | other | legal-template.r.the-type-is-one-of-the-contract-types | none | unknown | hp.type-search-loses-abbreviations: the Details Type picker and the Templates Type filter menu match typed words against the label, now the full name, so typing MSA, NDA, DPA or SoW finds no type; no book rule says whether a type search also matches the short name. The builder recommends plain match on the shown words. Built today as the recommended default: plain match on the shown words | q.contract-type-search-matches-short-name | two-way | fe:clavia/templates/list/toolbar.tsx "c.label.toLowerCase().includes(k)" |
| legal-repository-document.set-type.k.long-label-in-chips | other | legal-repository-document.r.chips-or-within-and-and-across | none | keep | hp.long-labels-in-narrow-places: a filter chip with a full name, such as Type: One-way Non-Disclosure Agreement +1, may not fit the toolbar; legal-repository-document.r.chips-or-within-and-and-across sets the chip label (its name, a colon, the first value and +N), and the wrap keeps it whole. After the change the chips keep their whole words: the toolbar wraps a chip that does not fit to the next line rather than cut it, so the +N stays; menu rows and cells cut with an ellipsis and show the whole name on hover (title added to the Repository filter rows and the chat picker line) | none | two-way | fe:clavia/clavia.css ".mx-drops { display: flex; align-items: center; flex-wrap: wrap" |
| legal-template.clone.k.short-type-words-in-other-rows | other | legal-template.clone.x.nora-clones-vendor-msa | none | keep | hp.short-labels-left-in-other-book-rows: book rows outside the change still name a type by its short label (the clone read-back type MSA, the review picker chip Type: NDA +2 on screen.review-repository-picker.filter-type), and agreed proof rows of other rules expect short labels, while the build shows the full names there. Those rows keep their words in this slice; they are listed for write-proofs and the next book pass in findings F-2026-12-03-agreed-proofs-name-short-type-labels | none | two-way | see legal-template.clone.x.nora-clones-vendor-msa |

## 8. Questions

```question
id: q.contract-type-search-matches-short-name
blocks: [legal-template.set-detail.k.type-search-short-name]
ask: Contract types now show their full names (Master Services Agreement, not MSA). The type search in the Details Type picker and the Templates Type filter menu matches the words shown, so typing "MSA", "NDA", "DPA" or "SoW" finds no type. Should a type search also find a type by its short name?
options: [plain match on the shown words: typing MSA finds nothing, typing Master Services finds Master Services Agreement (recommended) | match the shown words and the short name too: typing MSA or Master Services both find Master Services Agreement]
recommended: plain match on the shown words: typing MSA finds nothing, typing Master Services finds Master Services Agreement
default_if_no_answer: plain match on the shown words: typing MSA finds nothing, typing Master Services finds Master Services Agreement
level: main
door: two-way
who: product owner
status: open
```
