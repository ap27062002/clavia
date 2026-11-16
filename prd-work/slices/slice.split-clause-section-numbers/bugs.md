---
slice: slice.split-clause-section-numbers
kind: bugs
skill_version: git:746d10f0 files:882d9a07
---

# Bugs: slice.split-clause-section-numbers

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.split-clause-no-number | write-prd | The playbook clause "General Provisions" is split across the Mutual NDA as 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between, so the run's analysis sends no `clauseText` for it. The book's rule said such a clause, "whose place is not found, shall show no number" — it never named a clause the document holds in two places, so before the fix the card showed no number and opening it made Word search for the clause's title, text the document does not carry | request | book | write-prd action-page-writer: the card's thinking examples for legal-document.run-playbook.r.a-clause-shows-its-section-number covered only one clause, one place (an NDA numbered by Word, a missing clause); it never asked what a clause with reasons but no single place looks like, so the rule's "missing, or whose place is not found" wording was written as if those were the only two cases. Fixed in the book by chg.2026-11-16.split-clause-section-numbers: the rule's sentence now covers a clause the document holds in two places, status moves from `decided` back to `unknown` (Legal Brain's book only marks a rule `decided` once a PM answer confirms it — CLAUDE.md), and a new question (q.legal-document-split-clause-section-number) asks Apoorva Ankit to confirm Sujal's built behaviour (recommended option) | chg.2026-11-16.split-clause-section-numbers | todo.726529 |
