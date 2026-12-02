---
slice: slice.lb-1178-document-delete-and-run-races
kind: decisions-review
status: done
---

# Decisions review

| decision | door | decided by | holds? | note |
|---|---|---|---|---|
| dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run | two-way | engineering (Harshal Kotti, 2026-11-30, Atlas LB-1178) | yes | that the runs go is the PM's (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it); this places the steps |
| dec.2026-11-30.a-delete-erases-each-versions-doc-record | two-way | engineering (Harshal Kotti, 2026-11-30, Atlas LB-1322) | yes | that copies are erased is the PM's (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy); the failed-erase case is not decided here (o.01, F-2026-11-30-927783) |
| dec.2026-11-30.a-second-open-at-once-joins-the-first-file | two-way | engineering (Harshal Kotti, 2026-11-30, Atlas LB-1142) | yes | nothing new stored or sent |
| dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook | two-way | engineering (Harshal Kotti, 2026-11-30, Atlas LB-1180) | yes | stored shape unchanged |
