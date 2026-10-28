# Memory
## Decisions
- 2026-10-28 — session — Clavia automations are named 'LB | <area>.<action>' (LB | playbook.publish, LB | intake.route_request ...), matching the LB * object names and the build scope's keys, so app data sources map one-to-one to the scope doc.
- 2026-10-28 — session — Phase 3 activity seq rule: seq = highest seq on OBJ_lb_request_activity for (contract = key OR request = contract.request) + 1, key <contract_key>-act-<seq>, retry once on duplicate; Phase 3 rows set contract only. Phase 2 writers should count the same way.
## Corrections
- 2026-10-28 — session — In automation DSL, guard a pill that may be absent with and(exists(x), ne(x, '')) - ne(x, '') alone passes when the pill resolves to nothing (the filter ships with no property key), letting a keyless event reach a storage write and fail the run. Found in LB | playbook.on_clause_change v0.
- 2026-10-28 — session — In Atlas (team Legal Brain, LB-*), never move a ticket to Done. Finished work goes to 'In QA' (status id e_6ae09dc25415356ac6e46ebd); a human decides Done after QA. Vinay corrected this on 28 Oct 2026 after the LB-13..LB-18 tickets were marked Done.
## Errors
- 2026-10-28 — session — A record-trigger automation on an LB object needs logging.supportsWebhook = true on that object; the trigger's object picker filters on it and the save is refused with 'Webhooks are not enabled for object' only after the code reaches the backend. describe_storage_object does not report the flag. It was enabled on OBJ_lb_playbook_clause on 28 Oct 2026.
- 2026-10-28 — session — On orbit.uat, list_workflow_runs (runType workflow) and inspect_workflow_run cannot see DEPLOYED automation runs - they answer [] or 'no run exists' for an id trigger_workflow_run just returned. Deployed behaviour has to be verified by reading the rows it wrote.
## Notes
- 2026-10-28 — session — LB-38 demo rows (265, keys in the backend session's fde-agent-lb-demo-seed/demo-keys.json) must be deleted before real use; REQ-146 review pinned to dpa v3 (Sujal confirmed).
