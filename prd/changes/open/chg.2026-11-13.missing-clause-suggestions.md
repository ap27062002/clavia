---
id: chg.2026-11-13.missing-clause-suggestions
kind: change
title: A clause missing from the document gets a suggestion card and a place to insert it (LB-632)
status: open
---

# A clause missing from the document gets a suggestion card and a place to insert it (LB-632)

## 1. Why
Atlas LB-632, raised under LB-228 (Word Add-in QA) and flagged to Sujal Aggarwal by Harshal Kotti: the review list's "Missing from this document" section shows a summary and View playbook clause only. The ticket asks for a suggestion card for each missing clause, from the playbook's Starting Position and Fallbacks, with the suggested language and an insertion location (prd-work/pm/request-2026-11-13-missing-clause-suggestions.md). The book said nothing about a card, a place or an insert for a missing clause. Every new rule is `unknown`, with one round of six questions for the PM, Apoorva Ankit. The place question is a one-way door: the run must start keeping a place with each missing clause, and the analysis (the agent team's) must find it. Nothing is built.

Apoorva Ankit answered all six on Atlas LB-632 on 2026-11-14 (comment e_6af758ee2167333e4f11965c, replying to the six picks of e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". Five take the recommended option and are decided under dec.2026-10-27.pm-is-the-reference. The place question is his one-way decision, dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it: the run names the place, and with none the clause goes at the end of the document. The ticket comment called the button Add; the book keeps Add. One row per answer is in prd-work/pm/answers.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-missing-clause-gets-a-card | added | part-4-requests/legal-document/apply-suggestion.md | decided: a missing clause gets a card, Starting Position first, Fallbacks in the picker, in both panes |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | added | part-4-requests/legal-document/apply-suggestion.md | decided: the card names the place; no place, no Add |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | added | part-4-requests/legal-document/apply-suggestion.md | decided: Add as tracked change, without tracking, with comment; a changed place is refused |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | added | part-4-requests/legal-document/apply-suggestion.md | decided: the next number after the clause it follows |
| legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording | added | part-4-requests/legal-document/apply-suggestion.md | decided: no drafted wording, no Add, with a line saying so |
| legal-document.apply-suggestion.x.ana-sees-a-card-for-a-missing-clause | added | part-4-requests/legal-document/apply-suggestion.md | example |
| legal-document.apply-suggestion.x.ana-inserts-after-9-2 | added | part-4-requests/legal-document/apply-suggestion.md | example |
| legal-document.apply-suggestion.x.no-place-found | added | part-4-requests/legal-document/apply-suggestion.md | example |
| legal-document.apply-suggestion.x.the-place-changed-since | added | part-4-requests/legal-document/apply-suggestion.md | example |
| legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3 | added | part-4-requests/legal-document/apply-suggestion.md | example |
| legal-document.apply-suggestion.x.no-drafted-wording | added | part-4-requests/legal-document/apply-suggestion.md | example |
| q.legal-document-missing-clause-card | added | part-4-requests/legal-document/apply-suggestion.md | answered, two-way |
| q.legal-document-missing-clause-how-inserted | added | part-4-requests/legal-document/apply-suggestion.md | answered, two-way |
| q.legal-document-missing-clause-number | added | part-4-requests/legal-document/apply-suggestion.md | answered, two-way |
| q.legal-document-missing-clause-no-wording | added | part-4-requests/legal-document/apply-suggestion.md | answered, two-way |
| legal-document.undo-suggestion.r.undo-takes-an-insert-out | added | part-4-requests/legal-document/undo-suggestion.md | decided: Undo takes a tracked insert back out whole |
| legal-document.undo-suggestion.x.ana-undoes-an-insert | added | part-4-requests/legal-document/undo-suggestion.md | example |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | added | part-4-requests/legal-document/run-playbook.md | decided: the run names and keeps a place for each missing clause |
| legal-document.run-playbook.r.an-inserted-clause-stays-under-missing | added | part-4-requests/legal-document/run-playbook.md | decided: an inserted clause stays under Missing until the next run |
| legal-document.run-playbook.x.the-run-names-the-place | added | part-4-requests/legal-document/run-playbook.md | example |
| legal-document.run-playbook.x.an-inserted-clause-after-a-rerun | added | part-4-requests/legal-document/run-playbook.md | example |
| q.legal-document-missing-clause-place | added | part-4-requests/legal-document/run-playbook.md | answered, one-way: stored place, agent-side analysis; decided by Apoorva Ankit |
| q.legal-document-missing-clause-after-insert | added | part-4-requests/legal-document/run-playbook.md | answered, two-way |
| dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it | added | decisions/dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it.md | one-way, decided by Apoorva Ankit: the run names the place; with none, the end of the document |
| feat.request-doc-playbook-ask.scope.missing-clause-card | added | part-4-requests/feature-request-doc-playbook-ask.md | in: the missing-clause card and its insert |
| feat.request-doc-playbook-ask.step.insert-missing | added | part-4-requests/feature-request-doc-playbook-ask.md | journey step: insert a missing clause from its card |
| legal-document.apply-suggestion | changed | part-4-requests/legal-document/apply-suggestion.md | §1 names the missing-clause card and its open questions |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.missing-clause-suggestions
why: LB-632, a clause missing from the document has no suggestion card and no place to insert it
decisions: [dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it]
added: [legal-document.apply-suggestion.r.a-missing-clause-gets-a-card, legal-document.apply-suggestion.r.where-a-missing-clause-goes, legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted, legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number, legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording, legal-document.apply-suggestion.x.ana-sees-a-card-for-a-missing-clause, legal-document.apply-suggestion.x.ana-inserts-after-9-2, legal-document.apply-suggestion.x.no-place-found, legal-document.apply-suggestion.x.the-place-changed-since, legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3, legal-document.apply-suggestion.x.no-drafted-wording, q.legal-document-missing-clause-card, q.legal-document-missing-clause-how-inserted, q.legal-document-missing-clause-number, q.legal-document-missing-clause-no-wording, legal-document.undo-suggestion.r.undo-takes-an-insert-out, legal-document.undo-suggestion.x.ana-undoes-an-insert, legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause, legal-document.run-playbook.r.an-inserted-clause-stays-under-missing, legal-document.run-playbook.x.the-run-names-the-place, legal-document.run-playbook.x.an-inserted-clause-after-a-rerun, q.legal-document-missing-clause-place, q.legal-document-missing-clause-after-insert, feat.request-doc-playbook-ask.scope.missing-clause-card, feat.request-doc-playbook-ask.step.insert-missing, dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it]
changed: [legal-document.apply-suggestion]
removed: []
```

The rows are written in full on the pages named in section 2. This note does not restate them.
