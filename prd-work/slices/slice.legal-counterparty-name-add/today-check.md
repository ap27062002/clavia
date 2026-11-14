---
slice: slice.legal-counterparty-name-add
kind: today-check
checker: today-checker-LB-747
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: A new counterparty name saved anywhere joins the company list

Sample: t.01, t.03 (2 of 3 claims; the automation's groovy and node titles were read in full, so a full sample was not needed to confirm them).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `6af6f0d8f3a78544d06d12fe_8.json` node `n_plan`, case `'counterparty'`: `exact` is found by `norm(it) == norm(val)`; `nm = exact ?: val...`; `if (!exact) names << nameRow(nm)` — matches the rule text exactly |
| t.03 | yes | yes | yes | node `n_nameW` (`storage_by_unifyapps_bulk_create_records`, title "A new counterparty name joins the list") runs after `n_plan` in the same workflow (`n_gateQ@_rr-1@n` group, index 12), writing the `names` list `n_plan` queued |
