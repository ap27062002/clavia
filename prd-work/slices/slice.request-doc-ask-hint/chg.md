---
id: chg.2026-11-28.request-doc-ask-hint
kind: change
title: The Ask Clavia box on a request's document reads Ask, or type / for skills
slice: slice.request-doc-ask-hint
status: open
---

# The Ask Clavia box on a request's document reads Ask, or type / for skills

## 1. Why
LB-1285 (QA run 2026-11-28): the Ask Clavia box on a request's document read the Word pane's hint. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-doc-ask.send | n/a | screens/part-4-requests.md | kept as written; the code now follows it; why: rule-differs:screen.request-doc-ask.send.box-hint, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.request-doc-ask-hint
why: the request document's Ask box gets its own hint; the book is kept
decisions: []
added: []
changed: []
removed: []
```
