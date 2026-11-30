---
slice: slice.lb-1178-document-delete-and-run-races
kind: cases
status: draft
---

# Cases: a document's delete and two races

Every case is settled by the book rule named, the engineering decision of 2026-11-30, and the QA run that showed it.

| id | action | case | answer | rule or decision | evidence (QA run) |
|---|---|---|---|---|---|
| c.01 | legal-document.delete | happy path, the document has runs | its contracts and their clause rows go, clause rows first, before the row | legal-document.run-playbook.r.where-a-run-is-kept; dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run | 6b0c92bda101da58109db6cf |
| c.02 | legal-document.delete | not allowed (not legal) | refused, contract and clause rows stay | legal-document.delete.r.only-legal-may-delete | 6b0c92a2a101da58109d82ca |
| c.03 | legal-document.delete | out for signature | refused, contract, clause rows and copies stay | legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first | 6b0c92bca101da58109db6c1, 6b0c92dda101da58109dc164 |
| c.04 | legal-document.delete | every version's copy | each e_artifact_doc erased before the row; reads after answer 404 | legal-document.delete.r.a-delete-erases-every-versions-editable-doc; dec.2026-11-30.a-delete-erases-each-versions-doc-record | 6b0c92d791f33f70ab7e2695 and three more |
| c.05 | legal-document.delete | a step fails half way | every step stops the run; running it again finishes the rest (each step deletes what is still there) | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | by the order of the steps |
| c.06 | legal-document.delete | a copy cannot be erased | the run stops before the row; the book says it goes ahead: open, F-2026-11-30-927783 | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | not run |
| c.07 | legal-document.delete | deleted before the fix | copies stay readable; a one-off erase waits on a person, F-2026-11-30-861134 | n/a | RQ-2477 |
| c.08 | legal-document.open-in-editor | two opens at the same moment | both answer ok with the same file; the second is added to the people on it | legal-document.open-in-editor.r.a-documents-file-is-made-once; dec.2026-11-30.a-second-open-at-once-joins-the-first-file | 6b0c94dba101da58109e4f63, 6b0c94db91f33f70ab7e96ce |
| c.09 | legal-document.open-in-editor | upload failed, another open made the file | joins that file | same | 6b0c9539a101da58109e5dbf |
| c.10 | legal-document.open-in-editor | upload failed, no other open | refused as before | same | 6b0c9523a101da58109e5a83 |
| c.11 | legal-document.run-playbook | two runs at the same moment | one contract, both runs answer its key | legal-document.run-playbook.r.where-a-run-is-kept; dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook | 6b0c91d891f33f70ab7de42d, 6b0c91d891f33f70ab7de42e |
| c.12 | legal-document.run-playbook | a contract made before the fix | found by its lookup and reused | same | 6b0c923a91f33f70ab7e00cb |
| c.13 | legal-document.run-playbook | unknown playbook | stops before any contract write | same | 6b0c9251a101da58109cfe35 |

## Ripple
| link | answer |
|---|---|
| legal-document.delete~OBJ_lb_contract (legal_document_id) | cascade (c.01) |
| legal-document.delete~legal-document.l.artifact | cascade (c.04) |
| OBJ_lb_contract~OBJ_lb_contract_review_clause (contract) | cascade (c.01) |

## People part way through
A Word session open on a deleted document's file is unchanged by this slice (legal-document.delete.r.each-versions-word-file-on-delete).
A run going while its document is deleted is not changed by this slice.

## History and privacy
The delete's one activity line is unchanged. The erase removes the copies' words (privacy: c.04); the title-only
e_artifact_detail row stays (F-2026-11-30-861134).
