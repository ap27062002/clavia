---
id: dec.2026-11-17.one-counterparty-name-by-hand
kind: decision
title: A Legal user keeps one counterparty name by hand; an empty Counterparty reads "Set"
status: agreed
---

# A Legal user keeps one counterparty name by hand; an empty Counterparty reads "Set"

## 1. Question
Since dec.2026-11-15.counterparty-is-free-text-on-each-document, a document's details page listed
its counterparty names with "Add counterparty" under them, so a Legal user could add a second name
and more. Atlas LB-893 made an empty Counterparty read as the greyed "Set" placeholder. Should "Add
counterparty" stay for a document that already holds a name?

## 2. Choice

```decision
id: dec.2026-11-17.one-counterparty-name-by-hand
question: On a document's details page, may a Legal user add a second counterparty name with "Add counterparty", and how does an empty Counterparty look?
options: [no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name | keep Add counterparty under the names to add one more]
chosen: no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name
reason: Hitansh Chandra answered on Atlas LB-893, pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document". Names a document already holds are kept; nothing stored changes.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-17
answers: [q.legal-repository-document-one-counterparty-name]
changes: [legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set, legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand, legal-repository-document.set-counterparty.x.the-last-name-is-removed, legal-repository-document.set-counterparty.t.set, legal-repository-document.set-counterparty.t.set-link, legal-repository-document.r.nine-document-fields-in-order]
may_change_if: the PM brings back several counterparties on one document ("For now")
```

## 3. Why
Hitansh Chandra decided this for the PM team on Atlas LB-893 on 2026-11-17, after re-testing the
empty Counterparty on QA. Two-way: it changes only which controls the details page shows. The field
stays a list, and the names a document already holds, read on arrival or saved before, are kept
with their × (legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand). Whether
the extractor should keep only one name on arrival would change stored data and is not decided here
(prd-work/findings.md).
