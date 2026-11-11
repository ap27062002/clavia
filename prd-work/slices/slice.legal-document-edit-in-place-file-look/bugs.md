---
id: bugs.legal-document-edit-in-place-file-look
slice: slice.legal-document-edit-in-place-file-look
---

# Bugs found during slice.legal-document-edit-in-place-file-look

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.page-drops-clause-numbers-and-file-look | S1 | the request page's editable document drew clauses with no numbers, Word "Heading N" clauses whole-bold at heading size, and edited paragraphs without the file's alignment | fe:data/liveDocMd.ts "if (num && runs.length && !lines[best].text.trimStart().startsWith(num))" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
| bug.page-drops-file-spacing-tabs-and-table-look | S1 | LB-537: the request page's editable document drew every paragraph with the page's own line height and spacing, dropped right indents, squeezed repeated spaces, collapsed tab-aligned signature lines, drew tables with the page's borders, left alignment and bold header, and drew the file's white text black | fe:data/liveDocMd.ts "const css = [st, line.space && esc(line.space)].filter(Boolean).join(';')" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
| bug.page-drops-list-bullets-and-numbers | S1 | a user report (2026-11-11): the request page drew a Word list's items with no bullets and no numbers, and the Word file's preview drew a Symbol-font bullet as an empty box | fe:clavia/clavia.css ".rqp-live ul, .rqp-live ol { margin: 0 0 10px; padding-left: 22px; }" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
| bug.page-drops-list-levels-and-cell-fills | S1 | an audit of #475 (2026-11-11): the request page drew a numbered list inside a list as 1., 2. at every level and every table cell unshaded (the file's white header words drawn white on white), and the Word file's preview drew a "%1.%2." level under a lettered level as "1.1." | fe:clavia/clavia.css ".rqp-live ol { list-style-type: decimal; }" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
