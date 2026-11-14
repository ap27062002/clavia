---
slice: slice.legal-repository-details-viewer
kind: today-check
checker: today-checker-LB-758
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can read every page of the signed file on its details

Sample: t.01, t.03 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `n_path` is a single node producing one `fileUrl`; no per-page array node exists in the Get automation |
| t.03 | yes | yes | yes | `RepositoryDocumentPage.tsx` read in full: no `FileViewer` import, no document pane |
