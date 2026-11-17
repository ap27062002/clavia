---
id: chg.2026-11-17.repository-group-header-pinned
kind: change
title: A group header stays pinned under the column titles and has no hover fill
slice: slice.repository-list-group-header-pinned
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A group header stays pinned under the column titles and has no hover fill

## 1. Why
QA (Atlas LB-909, under LB-843 Repository QA) found that, grouped by Type or Counterparty, a group
header scrolled away with its documents, so inside a long group the page no longer said which group
it was in, and it filled light grey under the pointer. The design pins it just under the column
titles until the next header replaces it, and gives it no hover fill; only document rows fill.
The book said what a group header shows, not how it behaves while its documents scroll or under the
pointer. Hitansh Chandra filed LB-909 against the design (pm:answers.md "group headers stay pinned
under the column titles while scrolling, and have no hover fill, as in the design"). The book is
fixed first (t.01, d.01). Only the look changes; nothing is read, stored or heard differently. The
fix touches app/src only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-group-header-says-its-name-and-count | changed | part-6-vault/legal-repository-document/00-about.md | a group header stays pinned under the column titles while its documents scroll, until the next header replaces it, and has no hover fill; why: rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.pinned-no-hover, t.01, d.01 |
| legal-repository-document.x.a-group-header-stays-pinned | added | part-6-vault/legal-repository-document/00-about.md | its example; why: t.01 |
| q.legal-repository-document-group-header-pinned | added | part-6-vault/legal-repository-document/00-about.md | the PM's answered question, LB-909; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.repository-group-header-pinned
why: a group header stays pinned under the column titles and has no hover fill, as Hitansh Chandra filed on LB-909 against the design
bug: bug.repository-group-header-pinned
decisions: []
added: [legal-repository-document.x.a-group-header-stays-pinned, q.legal-repository-document-group-header-pinned]
changed: [legal-repository-document.r.a-group-header-says-its-name-and-count]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, a picture for the kind of group (a building when grouped by Counterparty, layers when grouped by Type), the group's name in a heavier (semibold) weight, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words. While its documents scroll, a group header stays pinned just under the column titles until the next group's header replaces it, and it has no hover fill; only document rows fill on hover.
