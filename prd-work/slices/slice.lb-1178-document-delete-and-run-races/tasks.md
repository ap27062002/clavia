---
id: tasks.lb-1178-document-delete-and-run-races
kind: tasks
slice: slice.lb-1178-document-delete-and-run-races
change: chg.2026-11-30.document-delete-and-run-races
planned_by: lb-build LB-1178
status: done
---

# Tasks: slice.lb-1178-document-delete-and-run-races

Built by engineering on QA on 2026-11-30, before this slice was written; the tasks record what was done.

| task | ticket | entity | layer | agent | rows | proofs | state |
|---|---|---|---|---|---|---|---|
| t1 | LB-1178 | Legal Document \| Change 6add049ef14ba609d4f9200e, v34 (deployment 24) | automation (backend) | ua:automation-agent | legal-document.run-playbook.r.where-a-run-is-kept | proof.a-delete-takes-the-runs | done on QA |
| t2 | LB-1322 | Legal Document \| Change 6add049ef14ba609d4f9200e, v34 (same deploy) | automation (backend) | ua:automation-agent | legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete~legal-document.l.artifact | proof.a-delete-erases-every-versions-doc | done on QA |
| t3 | LB-1142 | Legal Document \| SharePoint 6ae5fdc8bd879d1920878b09, v73 (deployment 40) | automation (backend) | ua:automation-agent | legal-document.open-in-editor.r.a-documents-file-is-made-once | proof.two-opens-at-once-share-one-file | done on QA |
| t4 | LB-1180 | LB \| review.analyse_document 6ae6c2536c50a7193c1c20dc, v54 (deployment 32) | automation (backend) | ua:automation-agent | legal-document.run-playbook.r.where-a-run-is-kept | proof.two-runs-at-once-keep-one-contract | done on QA |
| t5 | all | backend/entities/WORKFLOW_DEFINITION exports, the book, backend/docs | repo | lb-build | all of the above | n/a: records | this PR |

Owed outside this slice: the same versions on UAT (orbit) and on the config-sync source (F-2026-11-30-473840), and
QA test data clean-up, which needs a person's yes (listed in backend/docs/features/lb-1178-document-delete-and-run-races.md).
