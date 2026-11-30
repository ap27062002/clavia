# Tasks: slice.lb-1207-gated-submit-names-papers-and-keeps-templates

| task | side | entity | rows | proofs | done |
|---|---|---|---|---|---|
| t.01 put back v74 on QA (LB-1157, LB-1154, LB-1140, LB-1308), keep LB-1577's v77 change | BE | Create Request (gated) 6ae307518ca2527ac1dab5bb | (PR #1006 rows) | (PR #1006 proofs) | v78 |
| t.02 after the papers step, rewrite this run's submit line naming the papers added (v79: built on the line's own words) | BE | same | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | proof.legal-intake-the-submitted-line-names-the-papers | v79 |
| t.03 write templateIds (stored keys, a draft's included, + each template paper added; only when one was added), count written on its own | BE | same | legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from | proof.legal-intake-a-picked-template-stays-on-the-request | v79 |
| t.04 put back Route Request v31 (LB-1229, LB-1325) | BE | Route Request 6ae3110f56c6807dc1e6dbdf | (PR #1006 rows) | (PR #1006 proofs) | v34 |
| t.05 exports, book, decisions, proof rows | book | backend/entities, prd | all above | all above | this PR |
