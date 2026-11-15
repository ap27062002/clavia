---
finder: scale
slice: slice.legal-repository-document-download
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `limits.md`'s one candidate (`be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838`, the 5000-row `storage_by_unifyapps_fetch_records` limit, marked "touched action runs it: not shown") sits on node `n_gdocs`, reached only through the automation's `op == 'group'` branch (`n_opQ` → ... → `n_gdocs`). This slice's action, `legal-repository-document.download` (op `one`), takes the other branch of `n_opQ` straight to `n_doc`, a single `storage_by_unifyapps_get_record_by_id` read with no page limit at all. Tracing the call from the touched action (`n_start` → `n_lgAcc` → `n_roles` → `n_gate` → `n_opQ` → `n_doc` → `n_one`) never reaches `n_gdocs`, so the one row in `limits.md` does not decide anything for this change.
