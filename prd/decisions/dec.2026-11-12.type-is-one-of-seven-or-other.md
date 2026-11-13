---
id: dec.2026-11-12.type-is-one-of-seven-or-other
kind: decision
title: A document's Type is one of seven fixed types, or Other
status: agreed
---

# A document's Type is one of seven fixed types, or Other

## 1. Question
The request first matched each document to the types the company has templates for. Templates are not a fixed list, and a document below 50% confidence had no type. What is a Type?

## 2. Choice

```decision
id: dec.2026-11-12.type-is-one-of-seven-or-other
question: What is a document's Type?
options: [one of seven fixed types, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form and Notice of Non-renewal, or Other when the agent cannot place it; one template, its key stored and its title shown; the template's kind]
chosen: one of seven fixed types, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form and Notice of Non-renewal, or Other when the agent cannot place it
reason: Hitansh Chandra answered on question cards in chat on 2026-11-12: pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now", the agent pm:request-2026-11-12-repository.md "should act as a legal mind and try to identify if documents is one of these", and below 50% confidence pm:request-2026-11-12-repository.md "It becomes 'Other'". pm:request-2026-11-12-repository.md "Later we will handle this via settings."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-type-is-a-template]
changes: [legal-repository-document.f.type, legal-repository-document.r.type-is-matched-once-at-50-percent, legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, kind.legal-repository-type.order-form, kind.legal-repository-type.notice-of-non-renewal, kind.legal-repository-type.other]
may_change_if: types are set in settings (feat.repository-details.scope.type-settings)
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: stored data shape. Type is never blank, and Other is counted, filtered and grouped like the seven. A document is matched once, when it arrives. A Type has no link to a template.
