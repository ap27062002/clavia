---
id: bugs.legal-document-comparison-editable
slice: slice.legal-document-comparison-editable
---

# Bugs found during slice.legal-document-comparison-editable

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.comparison-read-only-on-the-page | S1 | after the backend took comparisons as normal documents (#372), the request page still showed a comparison read only, hid Upload a New Version on one and left it out of Compare | fe:data/liveDoc.ts "A comparison is not edited. Edit one of the documents it compares." | code | book is right: legal-document.add.r.a-comparison-takes-new-versions | chg.2026-11-06.legal-document-comparison-editable | n/a |
