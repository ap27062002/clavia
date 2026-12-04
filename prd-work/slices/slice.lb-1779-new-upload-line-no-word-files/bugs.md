---
slice: slice.lb-1779-new-upload-line-no-word-files
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.new-upload-line-says-word-files | S1 | The New Template menu's second row told a person "Upload one or more of your existing templates as Word files.", where the Upload dialog takes PDF, DOC and DOCX, so the line wrongly refused PDFs (Atlas LB-1779, QA case qa.ui.template-upload.list-new-template-upload-item-words) | fe:clavia/templates/list/NewTemplateMenu.tsx "Upload one or more of your existing templates as Word files." | code | book is right: screen.templates-list.new-upload | n/a | n/a |
