---
id: chg.2026-11-16.lb-899-intake-search-words-apart
kind: change
title: Intake search finds a request by every word typed, in any order (LB-899)
status: done
---

# Intake search finds a request by every word typed, in any order (LB-899)

## 1. Why
LB-899, from QA: two words of a request's title that are not next to each other ("Master Acme" for
"Master Services Agreement Acme") found nothing, because the whole search box was looked for as
one run of letters. The row was silent on several words. Apoorva Ankit chose, on LB-899, every
word in any order, in the number or the title (pm:answers.md "Every word, any order, in the number
or the title"). The build is slice.lb-899-intake-search-words-apart.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.search | changed | part-4-requests/feature-intake-list.md | several words find a request when every word is found, in any order: a request number word in the number, any other word in the title; quotes and punctuation around a word ignored; at most 8 words; why: pm:answers.md "Every word, any order, in the number or the title" |
| feat.intake-list.step.search | changed | part-4-requests/feature-intake-list.md | type a number, or one or more words from the title in any order; why: pm:answers.md "Every word, any order, in the number or the title" |
| q.feat-intake-list-search-several-words | added | part-4-requests/feature-intake-list.md | the question, answered on the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-899-intake-search-words-apart
why: LB-899, Intake search finds a request by every word typed, in any order, in the number or the title
decisions: [dec.2026-11-16.intake-search-every-word-any-order]
added: [q.feat-intake-list-search-several-words]
changed: [feat.intake-list.scope.search, feat.intake-list.step.search]
removed: []
```

The rows read as they are now written on their page, part-4-requests/feature-intake-list.md: the
two rows in its In and out and How a user does it tables, and the question under Questions about
scope.
