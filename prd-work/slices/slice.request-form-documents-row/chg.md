---
id: chg.2026-11-11.lb-566-manual-intake-form
kind: change
title: The New Request form's Documents row once a document is listed (LB-566, LB-567, LB-572)
slice: slice.request-form-documents-row
status: open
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

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-form.pick-templates | Our templates | the Documents row of the dialog, only while nothing is chosen; once a template or a file is listed, screen.request-form.add-more stands in its place (LB-572) | no action: opens the template picker, which opens under the control, above it when there is no room below, and stays where it opened while the list under it grows, so its Done is never off the screen (LB-566) | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "<b>Our templates</b>" · fe:clavia/intake/requestFormPicker.ts "Under its control when it fits, above when it does not" · proto:src/modules-work.js "innerHeight - r.bottom > pop.offsetHeight + 16" |
| screen.request-form.upload-their-paper | Their paper | the Documents row of the dialog, only while nothing is chosen, as screen.request-form.pick-templates is | no action: opens the browser's own file chooser. A file picked on a form that has since closed can be picked again on the next one: closing the form takes its files out of the uploader, and a file whose upload failed leaves it at once, so it can be tried again (LB-574) | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "<b>Their paper</b>" · fe:clavia/intake/RequestForm.tsx "uploads.current.files.forEach((f) => uploads.current.removeFile(f.id))" |
| screen.request-form.add-more | Add, with a plus | under the list of chosen documents, at its left, once a template or a file is listed. It replaces the two tiles, and the label above the list says only Documents, with no line beside it on whose paper it starts from (LB-567, LB-572) | no action: opens a small menu of screen.request-form.add-template and screen.request-form.add-their-paper | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "setAddMenu((a) => (a ? null : el))" · proto:src/modules-work.js "h('span', { class: 'mx-rqf-l' }, 'Documents'), stack" · proto:src/modules-work.js "[h('div', { class: 'mx-rqf-list' }, ...items), more] : [adds]" |
| screen.request-form.add-template | A template | the first item of the menu under screen.request-form.add-more | no action: opens the template picker, as screen.request-form.pick-templates does | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "label: 'A template'" · proto:src/modules-work.js "{ label: 'A template'" |
| screen.request-form.add-their-paper | Their paper | the second item of the menu under screen.request-form.add-more | no action: opens the browser's own file chooser, as screen.request-form.upload-their-paper does | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "label: 'Their paper'" · proto:src/modules-work.js "{ label: 'Their paper'" |
