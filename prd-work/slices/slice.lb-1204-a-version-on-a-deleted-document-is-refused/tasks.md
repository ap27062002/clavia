# Tasks: slice.lb-1204-a-version-on-a-deleted-document-is-refused

| task | side | entity | rows | proofs | done |
|---|---|---|---|---|---|
| t.01 clear Add's standard flag on QA (helper 6afb30065d7fcf776683ccb1, action clear) | BE | Legal Document \| Add 6add049cf14ba609d4f92000 | n/a | n/a | standard=false at v54 |
| t.02 refuse a documentId whose row is gone or removed with "that document was deleted" / document_deleted, before the which-request fall-through | BE | same | legal-document.add.r.refuses-a-deleted-document | proof.add-a-version-on-a-document-deleted-in-another-tab-is-refused | v55, deploy 41 |
| t.03 export, book rule, example, decision, draft proof | book | backend/entities, prd | all above | all above | this PR |
