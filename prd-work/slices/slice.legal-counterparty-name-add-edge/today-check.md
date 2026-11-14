---
slice: slice.legal-counterparty-name-add-edge
kind: today-check
checker: today-checker-LB-748
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: A chat draft's counterparty name joins the list only on submit

Sample: t.01, t.02 (both claims; small set).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | confirmed by absence: grep found no caller of the Update automation's `counterparty` op outside the document details page's Save |
| t.02 | yes | yes | yes | `str` closure trims every value before use, including `val` in case `'counterparty'` |
