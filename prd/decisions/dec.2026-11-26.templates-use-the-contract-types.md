---
id: dec.2026-11-26.templates-use-the-contract-types
kind: decision
title: A template's type is one of the company's contract types, and the four kinds go
status: agreed
---

# A template's type is one of the company's contract types, and the four kinds go

## 1. Question
A stored template says it is an agreement, an addendum, an order form or a letter. The request gives it a contract type from the list the Repository uses, the seven plus Other. Replace the four kinds?

## 2. Choice

```decision
id: dec.2026-11-26.templates-use-the-contract-types
question: A stored template says it is an agreement, an addendum, an order form or a letter. The request gives it a contract type from the list the Repository uses, the seven plus Other. Replace the four kinds?
options: [replace them: a template's type is one of the contract types, the seven plus Other, and the kind column goes | keep the four kinds beside the type]
chosen: replace them: a template's type is one of the contract types, the seven plus Other, and the kind column goes
reason: Hitansh Chandra answered in chat on 2026-11-26, pm:request-2026-11-26-templates.md "Replace both (Recommended)", whose line reads pm:request-2026-11-26-templates.md "contract types (the seven plus Other) replace the four kinds."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-26
answers: []
changes: [feat.templates-library.scope.contract-types, feat.templates-library.scope.the-four-kinds, kind.legal-template-kind.addendum, kind.legal-template-kind.agreement, kind.legal-template-kind.letter, kind.legal-template-kind.order-form, legal-template.f.kind, legal-template.f.type, legal-template.r.the-type-is-one-of-the-contract-types, legal-template.set-detail.r.the-type-list-is-the-contract-types]
may_change_if: the company needs a template's shape of paper (an addendum, a letter) as well as its contract type
```

## 3. Why
One-way: stored data. The `kind` column comes off the template and kinds-legal-template-kind.md is kept as removed. Where the contract-type list itself lives is a separate choice, dec.2026-11-26.contract-types-stay-in-part-6.
