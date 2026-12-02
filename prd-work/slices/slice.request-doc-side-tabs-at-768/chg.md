---
id: chg.2026-11-28.request-doc-side-tabs-at-768
kind: change
title: On a narrow request page the Ask about bar steps aside for the document's side pane
slice: slice.request-doc-side-tabs-at-768
status: open
---

# On a narrow request page the Ask about bar steps aside for the document's side pane

## 1. Why
LB-1420 (QA run 2026-11-28): at 768 the request's Ask about bar lay over the side pane's tab strip, so Ask Clavia
could not be pressed and its skill library not reached. The fix is in app/src only, one CSS selector. No backend
change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | n/a | part-4-requests/legal-document/ask-in-pane.md | kept as written; the code now follows it; why: rule-differs:legal-document.ask-in-pane.r.slash-opens-the-skill-library.side-tabs-under-ask-bar-at-768, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.request-doc-side-tabs-at-768
why: on the narrow page the request's Ask about bar covered the side pane's tabs; it now steps aside while the pane is open
decisions: []
added: []
changed: []
removed: []
```
