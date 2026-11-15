---
id: chg.2026-11-15.repository-no-counterparty-chip
kind: change
title: The Counterparty chip offers "No counterparty", last
slice: slice.repository-list-no-counterparty
status: open
---

# The Counterparty chip offers "No counterparty", last

## 1. Why
QA (Atlas LB-848, under LB-843 Repository QA) found documents with no counterparty split into a "-" group and a "No counterparty" group, and no "No counterparty" value in the Counterparty chip. The "-" breaks the decided legal-repository-document.r.a-value-not-found-stays-blank (pm:request-2026-11-12-repository.md "If a value is not found in the document, the field stays blank."): a code error, fixed by the backend team in the Check and List automations (t.03, d.02). The chip value is not in the book: the PM request lists the names in use and is silent on documents with none, and the prototype lists "No counterparty" last (t.01, t.02, d.01, d.03). So the book gets a new rule, unknown, with its question for the PM; the app shows the value when List sends it. The fix touches app/src only.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | changed | part-6-vault/legal-repository-document/00-about.md | the Counterparty chip offers No counterparty after the names, with its count, and a "-" counts as none; unknown until the PM answers; why: rule-differs:legal-repository-document.r.the-counterparty-chip-offers-no-counterparty.option, rule-differs:legal-repository-document.r.a-value-not-found-stays-blank.dash, t.01, t.02, t.03, d.01, d.02, d.03 |
| legal-repository-document.x.four-with-no-counterparty | changed | part-6-vault/legal-repository-document/00-about.md | the rule's example; why: t.01, d.01 |
| q.legal-repository-document-no-counterparty-in-the-chip | changed | part-6-vault/legal-repository-document/00-about.md | open, for product, two-way, the prototype way recommended; why: t.01, d.01 |
| screen.repository-list.filter-counterparty | changed | screens/part-6-vault.md | its menu ends with No counterparty when some document has none; why: t.01, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-no-counterparty-chip
why: the Counterparty chip offers No counterparty after the names, as the prototype draws it, pending the PM
bug: bug.repository-no-counterparty-chip
decisions: []
added: []
changed: [legal-repository-document.r.the-counterparty-chip-offers-no-counterparty, legal-repository-document.x.four-with-no-counterparty, q.legal-repository-document-no-counterparty-in-the-chip, screen.repository-list.filter-counterparty]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-counterparty-chip-offers-no-counterparty · The Counterparty chip offers "No counterparty", last
**Where** some added document has no counterparty, **the system shall** offer "No counterparty" in the Counterparty chip, after the names, with the number of documents that have none, and a tick on it shall match those documents as any other value matches its own; a counterparty with no letter or digit, such as "-", counts as none, in the chip and in the "No counterparty" group alike.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.filter-counterparty | Counterparty, or Counterparty: the first value +N | ours: the toolbar, first of the five chips | no action: opens its menu of names in use, then No counterparty last when some document has none (legal-repository-document.r.the-counterparty-chip-offers-no-counterparty; see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · proto:src/repository.js "none: 'No counterparty', order: (v) => v ? 0 : 1" |
