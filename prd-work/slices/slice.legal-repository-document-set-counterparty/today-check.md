---
slice: slice.legal-repository-document-set-counterparty
kind: today-check
checker: today-checker-LB-749
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can change a Repository document's counterparty

Sample: t.01, t.04 (2 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `n_docW` (`storage_by_unifyapps_update_records`) applies the `ups` list `n_plan` built, which includes `properties.counterpartyName` and, at the end, `properties.lastUpdated`, in one call |
| t.04 | yes | yes | yes | `RepositoryDocumentPage.tsx` read in full: only a back link, a title and a placeholder paragraph; no field rows |
