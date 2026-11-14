---
slice: slice.legal-repository-details-layout
kind: today-check
checker: today-checker-LB-755
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can close a document's details and get the list back

Sample: t.01, t.03 (2 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `from = (useLocation().state as {from?: string} \| null)?.from ?? ''`, then `back = \`/repository${from}\`` — the list's own address string is read back from navigation state, not reconstructed |
| t.03 | yes | yes | yes | file read start to end (40 lines): one `<div className="pb mx mx-page">`, a `BackLink`, an `<h1>` and one `<p>`; no divider, no second pane, no × button |
