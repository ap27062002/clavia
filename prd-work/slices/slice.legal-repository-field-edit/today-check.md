---
slice: slice.legal-repository-field-edit
kind: today-check
checker: today-checker-LB-745
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can correct a document's custom field values

Sample: t.01, t.02, t.05 (3 of 6 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `set('lastUpdated', now)` runs once, unconditionally, after the `switch (op)` block, for every op including `'field'`; `set()` always appends to the same `ups` list that `n_docW` applies in one call |
| t.02 | yes | yes | yes | the deleted/stale guards are the first two statements inside `n_plan`, before `switch (op)` is reached, so they apply to `'field'` the same as every other op |
| t.05 | yes | yes | yes | `if (nv == str(fl.value)) return out(ok: true, ...)` returns before `set('customFields', cfs)`, so no write happens on an unchanged value |
