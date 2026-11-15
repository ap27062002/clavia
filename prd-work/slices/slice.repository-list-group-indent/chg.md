---
id: chg.2026-11-15.repository-group-rows-indented
kind: change
title: Grouped rows sit indented under their header
slice: slice.repository-list-group-indent
status: open
---

# Grouped rows sit indented under their header

## 1. Why
QA (Atlas LB-853, under LB-843 Repository QA) found that a grouped list drew each document row flush left, its document icon under the group header's chevron, not indented under the group. The PM request says otherwise
(pm:request-2026-11-12-repository.md "each followed by its documents, indented under it."), and the rule had dropped those words, so the book is
fixed first (t.01, d.01). The fix touches app/src only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.one-level-of-grouping | changed | part-6-vault/legal-repository-document/00-about.md | the grouped list's rows sit indented under their header, as the PM request says; why: rule-differs:legal-repository-document.r.one-level-of-grouping.indent, t.01, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-group-rows-indented
why: the grouped list's rows sit indented under their header, as the PM request says
decisions: []
added: []
changed: [legal-repository-document.r.one-level-of-grouping]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.one-level-of-grouping · The list groups by one field at most
**Where** a Legal user groups the list by Counterparty or Type, **the system shall** show one level of groups A to Z, each header followed by its documents indented under it, hide the grouped column, order rows inside a group by the current sort, hide groups with no matching document, put documents with no counterparty in a group of their own, "No counterparty" (Type is never blank, so Other is an ordinary group), and keep filters, search and sort working.
