---
id: chg.2026-11-11.lb-566-manual-intake-form
kind: change
title: The New Request form's Documents row once a document is listed (LB-566, LB-567, LB-572)
status: done
---

# The New Request form's Documents row once a document is listed (LB-566, LB-567, LB-572)

## 1. Why
Hitansh Chandra (QA) on LB-566, LB-567 and LB-572, saved in `prd-work/pm/request-2026-11-11-lb-566-manual-intake-form.md`. The book wrote the form's Documents row only as it is with nothing chosen. Tracing LB-574 found that a file left in the shared uploader cannot be listed on a later form. The fix touches app/src only; `paperOf`, the value Submit sends, is unchanged. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-form.pick-templates | changed | screens/part-4-requests.md | the tile shows only while nothing is chosen, and its picker stays on the screen; why: rule-differs:screen.request-form.pick-templates.stays-on-screen, d.03, t.03 |
| screen.request-form.upload-their-paper | changed | screens/part-4-requests.md | the tile shows only while nothing is chosen, and a file can be picked again on the next form; why: rule-differs:screen.request-form.upload-their-paper.picked-again, d.04, t.04 |
| screen.request-form.add-more | changed | screens/part-4-requests.md | a small Add in place of the tiles, and no line beside Documents; why: rule-differs:screen.request-form.add-more.once-a-document-is-listed, d.01, d.02 |
| screen.request-form.add-template | changed | screens/part-4-requests.md | the menu's first item; why: d.06, t.06 |
| screen.request-form.add-their-paper | changed | screens/part-4-requests.md | the menu's second item; why: d.05, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-566-manual-intake-form
why: QA asked that the Documents row follow the design once a document is listed
decisions: []
added: []
changed: [screen.request-form.pick-templates, screen.request-form.upload-their-paper, screen.request-form.add-more, screen.request-form.add-template, screen.request-form.add-their-paper]
removed: []
```

The rows are on their pages.
