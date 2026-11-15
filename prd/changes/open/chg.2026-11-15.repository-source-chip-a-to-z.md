---
id: chg.2026-11-15.repository-source-chip-a-to-z
kind: change
title: The Source chip lists its sources A to Z
slice: slice.repository-list-source-order
status: open
---

# The Source chip lists its sources A to Z

## 1. Why
QA (Atlas LB-856, under LB-843 Repository QA) found that the Source chip listed the sources in the order the List automation sent them, Device upload before Clavia. The PM request says otherwise
(pm:request-2026-11-12-repository.md "The sources that appear on at least one document (Clavia, Device upload, Google Drive, SharePoint)"), and the rule had dropped those words, so the book is
fixed first (t.01, d.01). The fix touches app/src only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-chip-offers-only-values-in-use | changed | part-6-vault/legal-repository-document/00-about.md | the Source chip lists its sources A to Z by name, as the PM request lists them; why: rule-differs:legal-repository-document.r.a-chip-offers-only-values-in-use.source-order, t.01, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-source-chip-a-to-z
why: the Source chip lists its sources A to Z by name, as the PM request lists them
decisions: []
added: []
changed: [legal-repository-document.r.a-chip-offers-only-values-in-use]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-chip-offers-only-values-in-use · A chip offers only values some document has, each with its count
**The system shall** list in each chip only the values that at least one added document has, with the number of documents that have each (counted by the server as Intake's are, see legal-request.r.the-intake-list-counts-what-the-server-counts), Counterparty and Type A to Z, Source A to Z by name (Clavia, Device upload, Google Drive, SharePoint), Other counted like any type, and In process rows left out of every count.
