---
id: chg.2026-12-02.lb-1779-new-upload-line-no-word-files
kind: change
title: The New Template menu's second line drops "as Word files"
slice: slice.lb-1779-new-upload-line-no-word-files
status: open
---

# The New Template menu's second line drops "as Word files"

## 1. Why
Atlas LB-1779, from the QA case qa.ui.template-upload.list-new-template-upload-item-words: the New
Template menu's second row told a person that Upload templates takes "Word files", where the book row
screen.templates-list.new-upload already reads "Upload templates, with the line Upload one or more of
your existing templates." (decided by the PM's answer pm:request-2026-11-26-templates.md "Upload one or
more of your existing templates."). The extra words came from the prototype (prototype/src/modules.js)
and are wrong for the dialog the row opens: that dialog takes PDF, DOC and DOCX (its file input is
`accept=".pdf,.doc,.docx"`), as feat.template-upload.scope.dialog says. The book is right and already
decided, so the code follows it and no book text changes. The fix is app/src only: one `desc` string in
`fe:clavia/templates/list/NewTemplateMenu.tsx`. No stored field, automation or object changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.templates-list.new-upload | changed | screens/part-3-templates.md | target text kept; the code must follow it: the menu's second line reads "Upload one or more of your existing templates." with no " as Word files"; why: d.01, t.01, rule-differs:screen.templates-list.new-upload.lb-1779 |
| feat.template-upload.scope.dialog | changed | part-3-templates/feature-template-upload.md | target text kept; the code must follow it: it is the row the shortened line is right for (the dialog takes PDF, DOC and DOCX), and its own words do not change; why: d.01, t.01, rule-differs:feat.template-upload.scope.dialog.lb-1779 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1779-new-upload-line-no-word-files
why: the New Template menu's second line copied the prototype's " as Word files", so people were wrongly told PDFs are refused; the book row screen.templates-list.new-upload is right and the code follows it
decisions: []
added: []
changed: [screen.templates-list.new-upload, feat.template-upload.scope.dialog]
removed: []
```

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.templates-list.new-upload | Upload templates, with the line Upload one or more of your existing templates. | ours: the New Template menu, second | no action: opens screen.upload-templates-dialog | actor.lawyer, actor.legal-admin: Legal roles only (legal-template.c.may-create) | pm:request-2026-11-26-templates.md "Upload one or more of your existing templates." |

### part-3-templates/feature-template-upload.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-upload.scope.dialog | in | New Template → Upload templates, or files dropped on the list, opens the Upload Templates dialog: a drop zone, Choose Files and Add From (Repository, SharePoint, OneDrive, Google Drive, iManage); PDF, DOC and DOCX only; Rename and Remove per file, where a rename names the template made from it; an optional Context note; Upload N Files. Only Legal roles start it | the request's way to add existing paper, one file or many | pm:request-2026-11-26-templates.md "**Renaming a file here sets the name of the template made from it** (when it makes one on its own)." · pm:request-2026-11-26-templates.md "Cancel or × keeps nothing." |
