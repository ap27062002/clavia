---
id: chg.2026-11-17.lb-893-one-counterparty-name
kind: change
title: "LB-893: one counterparty name by hand; an empty Counterparty reads Set"
status: open
---

# LB-893: one counterparty name by hand; an empty Counterparty reads Set

## 1. Why
Hitansh Chandra, on the PM team, commented on Atlas LB-893 on 2026-11-17
(pm:request-2026-11-17-lb-893-one-counterparty-name.md): pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document".
It answers q.legal-repository-document-one-counterparty-name, carried by
dec.2026-11-17.one-counterparty-name-by-hand. His QA re-test of 16 Nov asked for the full "Set", the
same width and style as an empty End date; that is now written into the empty state's rule. The
messages follow what the app shows for every field save since Atlas LB-874: "Counterparty set to
<names>." or "Counterparty cleared.". The action is built (no longer `ours: no-code-yet`).

Names a document already holds are kept, each with its box and ×: nothing stored changes. Whether
the extractor should keep only one name read on arrival is a one-way door left in
prd-work/findings/part-6-vault.md (F-2026-11-17-893001).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-repository-document-one-counterparty-name | added | part-6-vault/legal-repository-document/set-counterparty.md | the question, answered by Hitansh Chandra; why: PM answer |
| legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | added | part-6-vault/legal-repository-document/set-counterparty.md | an empty Counterparty reads the full greyed "Set" and its box sets the one name; why: PM answer |
| legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | added | part-6-vault/legal-repository-document/set-counterparty.md | no "Add counterparty"; names already held are kept; why: PM answer |
| legal-repository-document.set-counterparty.x.orbit-ltd-is-set | added | part-6-vault/legal-repository-document/set-counterparty.md | example for the empty state; why: PM answer |
| legal-repository-document.set-counterparty.x.no-add-beside-acme-corp | added | part-6-vault/legal-repository-document/set-counterparty.md | example for no Add; why: PM answer |
| screen.repository-details.counterparty-set | added | screens/part-6-vault.md | the greyed "Set" of an empty Counterparty; why: PM answer |
| legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | status removed: no "Add counterparty"; why: PM answer |
| legal-repository-document.set-counterparty.x.beta-llc-is-added | removed | part-6-vault/legal-repository-document/set-counterparty.md | the example of the removed rule; why: PM answer |
| screen.repository-details.counterparty-add | changed | screens/part-6-vault.md | gone since 2026-11-17; why: PM answer |
| screen.repository-details.counterparty-name-input | changed | screens/part-6-vault.md | the empty box the greyed "Set" opens; why: PM answer |
| legal-repository-document.set-counterparty.t.set | added | part-6-vault/legal-repository-document/set-counterparty.md | "Counterparty set to <name>." after the Set box's save; why: PM answer, the app's message since LB-874 |
| legal-repository-document.set-counterparty.t.set-link | added | part-6-vault/legal-repository-document/set-counterparty.md | the greyed Set of an empty Counterparty; why: PM answer |
| feat.repository-details.step.counterparty-set | added | part-6-vault/feature-repository-details.md | sets the counterparty of a document that has none; why: PM answer |
| legal-repository-document.set-counterparty.t.added | removed | part-6-vault/legal-repository-document/set-counterparty.md | the add message; no Add counterparty; why: PM answer |
| legal-repository-document.set-counterparty.t.add-link | removed | part-6-vault/legal-repository-document/set-counterparty.md | the Add counterparty link; why: PM answer |
| feat.repository-details.step.counterparty-add | removed | part-6-vault/feature-repository-details.md | the add step; why: PM answer |
| legal-repository-document.r.nine-document-fields-in-order | changed | part-6-vault/legal-repository-document/00-about.md | Counterparty's names each with its ×, the greyed Set when empty, no Add counterparty; why: PM answer |
| legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | message "Counterparty set to <names>."; why: the app's message since LB-874 |
| legal-repository-document.set-counterparty.r.the-cross-removes-that-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | message "Counterparty set to <names left>." or "Counterparty cleared."; why: the app's message since LB-874 |
| legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh | changed | part-6-vault/legal-repository-document/set-counterparty.md | its message; why: the app's message since LB-874 |
| legal-repository-document.set-counterparty.t.set-to | changed | part-6-vault/legal-repository-document/set-counterparty.md | its message; why: the app's message since LB-874 |
| legal-repository-document.set-counterparty.t.removed | changed | part-6-vault/legal-repository-document/set-counterparty.md | its message; why: the app's message since LB-874 |
| q.legal-repository-document-several-counterparty-names-matching-on-arrival | changed | part-6-vault/legal-repository-document/set-counterparty.md | superseded in part: no name is added by hand; why: PM answer |
| legal-repository-document.set-counterparty.x.the-last-name-is-removed | changed | part-6-vault/legal-repository-document/set-counterparty.md | the last name's × leaves the greyed "Set"; why: PM answer |
| feat.repository-details.scope.document-fields | changed | part-6-vault/feature-repository-details.md | no "Add counterparty"; why: PM answer |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-893-one-counterparty-name
why: PM answer on Atlas LB-893, pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document"
decisions: [dec.2026-11-17.one-counterparty-name-by-hand]
added: [q.legal-repository-document-one-counterparty-name, legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set, legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand, legal-repository-document.set-counterparty.x.orbit-ltd-is-set, legal-repository-document.set-counterparty.x.no-add-beside-acme-corp, screen.repository-details.counterparty-set, legal-repository-document.set-counterparty.t.set, legal-repository-document.set-counterparty.t.set-link, feat.repository-details.step.counterparty-set]
changed: [legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, screen.repository-details.counterparty-add, screen.repository-details.counterparty-name-input, legal-repository-document.set-counterparty.x.the-last-name-is-removed, feat.repository-details.scope.document-fields, legal-repository-document.r.nine-document-fields-in-order, legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name, legal-repository-document.set-counterparty.r.the-cross-removes-that-name, legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh, legal-repository-document.set-counterparty.t.set-to, legal-repository-document.set-counterparty.t.removed, q.legal-repository-document-several-counterparty-names-matching-on-arrival]
removed: [legal-repository-document.set-counterparty.x.beta-llc-is-added, legal-repository-document.set-counterparty.t.added, legal-repository-document.set-counterparty.t.add-link, feat.repository-details.step.counterparty-add]
```

The rows are written in the book as this change gave them.
