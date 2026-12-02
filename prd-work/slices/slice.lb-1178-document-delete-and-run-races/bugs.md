---
slice: slice.lb-1178-document-delete-and-run-races
kind: bugs
---

# Bugs: slice.lb-1178-document-delete-and-run-races

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-document-delete-leaves-its-runs | S1 | a document's delete left its runs' OBJ_lb_contract and review clause rows, so the request could not be deleted (Atlas LB-1178, QA case qa.api.request-doc-playbook-ask.a-document-delete-takes-its-runs) | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178: then the runs' contracts" | code | book is right: legal-document.run-playbook.r.where-a-run-is-kept | n/a | n/a |
| bug.a-deleted-documents-copy-is-readable | S1 | a deleted document's version copy was still readable by its handle (Atlas LB-1322, QA case qa.api.every-version-editable.a-deleted-documents-v1-copy-cannot-be-opened) | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: this version's editable doc" | code | book is right: legal-document.delete.r.a-delete-erases-every-versions-editable-doc | n/a | n/a |
| bug.a-second-open-at-once-is-refused | S1 | the second of two opens at the same moment was refused (Atlas LB-1142, QA case qa.api.intake-documents.two-opens-at-once-share-one-file) | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: join the other open's file, if it kept one" | code | book is right: legal-document.open-in-editor.r.a-documents-file-is-made-once | n/a | n/a |
| bug.two-runs-at-once-make-two-contracts | S1 | two runs at the same moment made two contracts (Atlas LB-1180, QA case qa.api.request-doc-playbook-ask.two-runs-at-once-keep-one-contract) | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_54.json "LB-1180: a second run at the same moment lands on the same row" | code | book is right: legal-document.run-playbook.r.where-a-run-is-kept | n/a | n/a |
