---
id: chg.2026-11-28.lb-1368-submit-stays-off-until-closed
kind: change
title: Submit Request stays Submitting… until the form has closed
slice: slice.lb-1368-submit-stays-off-until-closed
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Submit Request stays Submitting… until the form has closed

## 1. Why
LB-1368 (automated QA run, 2026-11-28). After a submit that landed, the button turned back on for a moment before the form closed (t.02). The book is right. This is a code error: the book text
is kept, and the code follows it (t.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-form.submit | changed | screens/part-4-requests.md | the book text is kept; the code follows it; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1368-submit-stays-off-until-closed
why: the button turned back on for a moment after a submit that landed, before the form closed; the book text is kept, and the code follows it
decisions: []
added: []
changed: [screen.request-form.submit]
removed: []
```
