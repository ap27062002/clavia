---
id: chg.2026-11-14.lb-819-word-search-any-case
kind: change
title: Clavia in Word finds a section whatever the case of its title
slice: slice.lb-819-word-search-any-case
status: open
---

# Clavia in Word finds a section whatever the case of its title

## 1. Why
LB-819: the hosted word.js search tool matches case exactly, so Clavia in Word said a section in
capitals was not in the contract. `fe:word/bridge/searchAnyCase.ts` wraps word.js's
`search_doc_text`: when a search finds nothing, it asks again in capitals, small letters, Title
Case and Sentence case, and answers with the first that finds something, in word.js's own shape.
No backend change and no book row changes; the Word pages are owed as their own write-prd run
(f.2026-11-13-word-ask-tab-has-no-book-page).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | n/a | part-4-requests/legal-document/ask-in-pane.md | kept as written; Clavia in Word now finds the section too; why: sibling-differs:legal-document.ask-in-pane.r.clavia-answers-from-the-document.word-search-misses-other-case, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-819-word-search-any-case
why: Clavia in Word missed section titles in another case; the pane now searches again in other cases, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
