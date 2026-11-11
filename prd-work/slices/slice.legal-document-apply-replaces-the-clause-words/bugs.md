---
id: bugs.legal-document-apply-replaces-the-clause-words
slice: slice.legal-document-apply-replaces-the-clause-words
---

# Bugs found during slice.legal-document-apply-replaces-the-clause-words

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.apply-duplicates-next-sentence | S1 | after Apply, the sentence after the clause appeared twice: the suggestion's copy and the document's own | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "one sentence or one paragraph" | code | book is right: legal-document.apply-suggestion.r.apply-writes-into-the-live-document | n/a | n/a |
