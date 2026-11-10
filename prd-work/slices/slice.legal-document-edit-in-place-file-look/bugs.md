---
id: bugs.legal-document-edit-in-place-file-look
slice: slice.legal-document-edit-in-place-file-look
---

# Bugs found during slice.legal-document-edit-in-place-file-look

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.page-drops-clause-numbers-and-file-look | S1 | the request page's editable document drew clauses with no numbers, Word "Heading N" clauses whole-bold at heading size, and edited paragraphs without the file's alignment | fe:data/liveDocMd.ts "if (num && runs.length && !lines[best].text.trimStart().startsWith(num))" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
