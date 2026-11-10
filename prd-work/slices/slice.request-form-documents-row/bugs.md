---
id: bugs.request-form-documents-row
slice: slice.request-form-documents-row
---

# Bugs found during slice.request-form-documents-row

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.request-form-row-written-only-empty | S1 | the book wrote the form's Documents row only as it is with nothing chosen, so the tiles stayed under the list, a line stood beside the label, and the picker followed its control off the screen (LB-566, LB-567, LB-572) | request | book | write-prd front-pages-writer: the row described the control with nothing chosen and nothing asked what stands there once a document is listed | chg.2026-11-11.lb-566-manual-intake-form | todo.123062 |
| bug.request-form-file-left-in-uploader | S1 | the form leaves its files in the app-wide uploader when it closes, so the same file on a later form is never listed | fe:clavia/intake/RequestForm.tsx "x: () => (upload.removeFile(f.id), setFiles((x)" | code | book is right: legal-document.add.x.a-mixed-pick-adds-only-the-docx | n/a | n/a |
