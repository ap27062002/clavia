---
id: chg.2026-11-13.missing-clause-suggestions
kind: change
title: A clause missing from the document gets a suggestion card and a place to insert it (LB-632)
slice: slice.legal-document-apply-suggestion-missing-clause-card
status: open
---

# A clause missing from the document gets a suggestion card and a place to insert it (LB-632)

This slice builds the rows chg.2026-11-13.missing-clause-suggestions already put in the book
(write-prd's way for a feature ran first; see `prd/changes/open/chg.2026-11-13.missing-clause-suggestions.md`).
No row is added, changed or removed here beyond what that note already carries: the pane side
(card, wording, insert, Undo, stays-under-Missing) is built; the run's own place-finding analysis
stays `ours: no-code-yet`, owned by the agent team, as legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause
already says ("Not built: the run's analysis ... names no place today").

## 1. Why
LB-632; the book rows are decided (chg.2026-11-13.missing-clause-suggestions, Apoorva Ankit's
answers in `prd-work/pm/answers.md`); the code on this branch follows them for the Word pane and
the request page's display, and not yet for the request page's Add (open point o.01, a gap: the
web `DocumentHost` has no `addPoint`, blocked on a pending QA change to `should_add`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-missing-clause-gets-a-card | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: t.01, t.06 |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: t.02 |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: t.03 |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: t.05 |
| legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: t.06 |
| legal-document.undo-suggestion.r.undo-takes-an-insert-out | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the code must follow it; why: t.07 |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: t.04, t.09; the run's analysis itself stays not-built, per the row's own "Not built" note |
| legal-document.run-playbook.r.an-inserted-clause-stays-under-missing | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: t.08 |
| feat.request-doc-playbook-ask.scope.missing-clause-card | changed | part-4-requests/feature-request-doc-playbook-ask.md | target text kept; the code must follow it; why: this slice builds the in-scope item |
| feat.request-doc-playbook-ask.step.insert-missing | changed | part-4-requests/feature-request-doc-playbook-ask.md | target text kept; the code must follow it; why: this slice builds the journey step |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.missing-clause-suggestions
why: LB-632, a clause missing from the document has no suggestion card and no place to insert it
decisions: [dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it]
added: []
changed: [legal-document.apply-suggestion.r.a-missing-clause-gets-a-card, legal-document.apply-suggestion.r.where-a-missing-clause-goes, legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted, legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number, legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording, legal-document.undo-suggestion.r.undo-takes-an-insert-out, legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause, legal-document.run-playbook.r.an-inserted-clause-stays-under-missing, feat.request-doc-playbook-ask.scope.missing-clause-card, feat.request-doc-playbook-ask.step.insert-missing]
removed: []
```

The rows are written in full already, on the pages chg.2026-11-13.missing-clause-suggestions names
in `prd/changes/open/`. This slice note does not restate them; it only says the code now follows
them, with t.01-t.09 in `today.md` as the evidence.
