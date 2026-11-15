---
id: chg.2026-11-15.repository-group-rows-3
kind: change
title: The group header rows and the rows under them follow the design
slice: slice.repository-list-group-rows-3
status: open
---

# The group header rows and the rows under them follow the design

## 1. Why
QA sent LB-853 back a third time (after #654 and #664): "Still not similar to design, please check and try to implement it in the same way (the indentation, the group header icons, the bolding, the dividers)". The book is right: a group header shows a chevron, a picture for the kind of group and a semibold name (pm:answers.md "a building before each counterparty group and layers before each type group"), and the documents are indented under it. The code did not draw them as the design does (t.01 to t.04, d.01 to d.04). Both rules keep their text; the code follows it. Only the look changes. The fix touches app/src and the prototype only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-group-header-says-its-name-and-count | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.design-header-3, t.01, t.02, d.01, d.02 |
| legal-repository-document.r.one-level-of-grouping | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.one-level-of-grouping.design-indent-and-dividers-3, t.03, t.04, d.03, d.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-group-rows-3
why: QA re-opened LB-853 a third time; the book is right and the code is made to draw the group header rows and the rows under them as the design does
bug: bug.repository-group-rows-not-as-designed
decisions: []
added: []
changed: [legal-repository-document.r.a-group-header-says-its-name-and-count, legal-repository-document.r.one-level-of-grouping]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.one-level-of-grouping · The list groups by one field at most
**Where** a Legal user groups the list by Counterparty or Type, **the system shall** show one level of groups A to Z, each header followed by its documents indented under it, hide the grouped column, order rows inside a group by the current sort, hide groups with no matching document, put documents with no counterparty in a group of their own, "No counterparty" (Type is never blank, so Other is an ordinary group), and keep filters, search and sort working.

```rule
id: legal-repository-document.r.one-level-of-grouping
ears: optional
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.grouped-by-type]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One level of grouping only. Default: no grouping."
  - pm:request-2026-11-12-repository.md "each followed by its documents, indented under it."
  - pm:request-2026-11-12-repository.md "The column being grouped by is hidden"
  - pm:request-2026-11-12-repository.md "Groups are ordered A–Z. Inside a group, rows follow the current sort."
  - pm:request-2026-11-12-repository.md "Groups with no matching documents are not shown."

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, a picture for the kind of group (a building when grouped by Counterparty, layers when grouped by Type), the group's name in a heavier (semibold) weight, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words.

```rule
id: legal-repository-document.r.a-group-header-says-its-name-and-count
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-group-header-look]
examples: [legal-repository-document.x.a-screen-reader-on-a-group, legal-repository-document.x.a-counterparty-group-shows-a-building]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Shows a chevron, the group name, the number of documents in it, and a ⋯ button on the right."
  - pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example"
  - pm:answers.md "a building before each counterparty group and layers before each type group"
  - pm:answers.md "the group name in a heavier (semibold) weight"
```
