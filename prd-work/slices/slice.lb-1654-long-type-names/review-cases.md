---
slice: slice.lb-1654-long-type-names
round: 1
status: done
checked: [legal-template.clone~legal-template-field.l.template, legal-template.set-detail.k.json-legal-request-templateids, legal-template.clone~legal-template.history.cloned, legal-repository-document.set-type.k.long-label-in-chips]
skill_version: git:082da3a2b files:d57ff6c2
---

# Review of cases: slice.lb-1654-long-type-names, round 1

Rows checked: 4. One-way rows checked: 0 (cases.md has no one-way row and no "no one is part way through" line). Sample: the 21 rows of sections 3 to 7 numbered in file order; numbers 5, 10, 15 and 20 checked.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.set-type.k.long-label-in-chips | unclear | book:part-6-vault/legal-repository-document/00-about.md "label the chip with its name, a colon, the first value" · fe:clavia/repository/repository.css ".rp-bar .mx-drops { flex: 1 1 auto; flex-wrap: wrap; }" · fe:clavia/clavia.css "cursor: pointer; white-space: nowrap;" — the answer keep holds (chips never cut, the bar wraps), but the reason says the book "says nothing for a chip"; the chip rule does set the chip label with its first value and +N, so the reason should cite legal-repository-document.r.chips-or-within-and-and-across as the rule the wrap keeps, not a gap the build fills | no | open |

## Notes on the rows that hold
- legal-template.clone~legal-template-field.l.template: the book row is copy (book:part-3-templates/legal-template/clone.md "the copy holds the same fields, with their names and examples"); a type label is not a field, so the change leaves it as it is.
- legal-template.set-detail.k.json-legal-request-templateids: fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" is worked out on read and used only for the request form's search (fe:clavia/intake/RequestForm.tsx "`${t.name} ${t.typeName}`.toLowerCase()"); nothing writes typeName into a stored request, and templateIds[] holds ids only.
- legal-template.clone~legal-template.history.cloned: book:part-3-templates/legal-template/00-about.md "n/a: ids only"; the row holds no type label.
- Outside sample, read and holds: hp.chat-type-card-reads-the-new-label. A kind card asked before the release and answered with a short label after it still resolves, since fe:clavia/templates/api/chat.ts "typeFromWords(said) ??" runs first and fe:clavia/templates/api/chatLibrary.ts "[/\bmsa\b|master services|services agreement|\bagreement\b/i, 'msa']" matches both words.
