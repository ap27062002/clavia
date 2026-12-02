---
finder: book
slice: slice.lb-1779-new-upload-line-no-word-files
angle: by thing
kind_of_miss: a screen line copied the prototype over a decided book row
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The book row's line is decided and the prototype's copy of it is not, so no builder may "match the prototype" on this string. | The prototype draws the row's line as "Upload one or more of your existing templates as Word files." (prototype/src/modules.js), and the app copied it; the book row screen.templates-list.new-upload decides the shorter line. Reading the prototype as the look would keep the wrong words. | screen.templates-list.new-upload |
| book.2 | The line and the dialog it opens must agree: the dialog takes PDF, DOC and DOCX. | The row opens screen.upload-templates-dialog, whose feature row says PDF, DOC and DOCX only; a line that says "Word files" contradicts the screen it opens, so the shortening is the book's own consistency and not a taste call. | feat.template-upload.scope.dialog |
