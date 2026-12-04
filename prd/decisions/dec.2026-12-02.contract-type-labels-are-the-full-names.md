---
id: dec.2026-12-02.contract-type-labels-are-the-full-names
kind: decision
title: Contract types show their full names, in the Repository and Templates alike
status: agreed
---

# Contract types show their full names, in the Repository and Templates alike

## 1. Question
The Type filter, column and Details picker show the short labels (Mutual NDA, MSA, DPA, SoW); the design shows
the full names. Should the labels be long for both the Repository and Templates, or stay short?

## 2. Choice

```decision
id: dec.2026-12-02.contract-type-labels-are-the-full-names
question: The Type filter, column and Details picker show the short labels (Mutual NDA, MSA, DPA, SoW); the design shows the full names. Should the labels be long for both the Repository and Templates, or stay short?
options: [long for both the Repository and Templates, from the request's own full names, the stored values unchanged | short for both, as today]
chosen: long for both the Repository and Templates, from the request's own full names, the stored values unchanged
reason: Hitansh Chandra, for the PM team, replying on LB-1654 on 2026-12-02 to "should we update it to long for both repository and template, or let the type name be short": pm:answers.md "long for both". The full names are the PM's own, in the Repository request: pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work". So the labels are Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement and Statement of Work; Order Form, Notice of Non-renewal and Other stay as they are.
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-repository-type-label-short-or-long]
changes: [kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, legal-template.r.the-type-is-one-of-the-contract-types, legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat-answer-other-asks.t.detail-set, legal-template.edit-with-chat-answer-other-asks.t.translate-or-label, screen.templates-list.filter-type, screen.repository-details.type-option]
may_change_if: Settings manages the contract types (feat.templates-library.scope.contract-types-in-settings), and a company names its own
```

## 3. Why
Only the label changes. The stored values (`mutual_nda`, `msa`, `dpa`, `sow` and the rest) stay as they are, so no
record is rewritten and nothing outside the app reads a label. The words are the PM's own expansion of the short
names, "Data Processing Agreement", not the design's "Data Processing Addendum". One list serves both parts
(dec.2026-11-26.contract-types-stay-in-part-6), so the Repository and Templates change together. Built under
slice.lb-1654-long-type-names (LB-1654).
