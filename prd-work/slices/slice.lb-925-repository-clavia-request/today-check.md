---
slice: slice.lb-925-repository-clavia-request
kind: today-check
checker: today-checker-lb925
made_at: 2026-11-19T11:09:12Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: the Repository details page shows a Clavia document's request

Sample from `check.py --sample`: t.01, t.03, t.07 (3 of 7 claims). t.08 and t.09 were re-opened in the first sample and held; the reader later moved them out of the slice (the saved Import and object exports belong to slice.lb-925-repository-clavia-landing), so their rows are gone.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RepositoryDocumentPage.tsx line 822: `{d.source === 'clavia' && (` wraps Row "Request" (RequestLink) and sits directly above Row "Source"; no other Request row on the page |
| t.03 | yes | yes | yes | line 216: a button (not an anchor) with title=number, onClick toasts `You don't have access to ${number}.` and navigates nothing; shown when canOpen is false; label is the same as the link's |
| t.07 | yes | yes | yes | Get v8 is the only version on disk; its view map ends `sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat)`; grep requestNumber/requestExists/requestCanOpen = 0 hits. The map ends at sourceLabel and fileFormat (the claim's "file" is the file format) |
