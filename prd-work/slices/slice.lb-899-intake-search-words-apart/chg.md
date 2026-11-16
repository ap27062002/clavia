---
id: chg.2026-11-16.lb-899-intake-search-words-apart
kind: change
title: Intake search finds a request by its words in any order
slice: slice.lb-899-intake-search-words-apart
status: open
---

# Intake search finds a request by its words in any order

## 1. Why
LB-899: two words from a title that are not next to each other found nothing, because the box
went to the server as one text. `fe:data/intakeRecords.ts` `requestSearch` now sends one word as
before, and two or more words each as its own match on the title (or the number for an `RQ-`
word), all of them needed. No automation change. The PM answered on LB-899 (pm:answers.md "Every word, any order, in the
number or the title"); the book change is chg.2026-11-16.lb-899-intake-search-words-apart.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.search | changed | part-4-requests/feature-intake-list.md | several words match in any order, in the number or the title; why: sibling-differs:feat.intake-list.scope.search.words-apart, t.01 |
| feat.intake-list.step.search | changed | part-4-requests/feature-intake-list.md | one or more words from the title, in any order; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-899-intake-search-words-apart
why: Intake search missed a request by two words that are not next to each other; each word now matches on its own
decisions: [dec.2026-11-16.intake-search-every-word-any-order]
added: [q.feat-intake-list-search-several-words]
changed: [feat.intake-list.scope.search, feat.intake-list.step.search]
removed: []
```
