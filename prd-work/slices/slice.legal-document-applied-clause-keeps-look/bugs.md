---
id: bugs.legal-document-applied-clause-keeps-look
slice: slice.legal-document-applied-clause-keeps-look
---

# Bugs found during slice.legal-document-applied-clause-keeps-look

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.applied-clause-loses-look | S1 | after Apply, the clause lost its number, bold title, heading and size, on the page and after a reload | fe:data/liveDocMd.ts "likeness(w, plain)" | code | book is right: legal-document.edit-in-place.r.the-page-follows-the-files-layout | n/a | n/a |
