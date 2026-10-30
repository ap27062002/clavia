# Evidence: <proof slug>, round <n>

<!-- TEMPLATE for <work>/slices/<slice-id>/evidence/r<round>-<proof slug>.md. The prover writes it.
     One ```evidence block per thing read back on the test tenant, in this round.
     id: ev.<proof slug>.<n>. proof: the proof id of the result row that points here.
     kind: stored, screen, api or run. tool: the exact UnifyApps Headless tool name that made the read.
       stored: get_records, get_objects, search. run: trigger_workflow_run, inspect_workflow_run,
       list_workflow_runs. screen: the Test Studio reads (get_test_suite_execution,
       fetch_test_case_last_execution, fetch_execution_failure_reasons, get_artifact_content, ...) or the
       browser wrapper's snapshot and find. api: any tool.
     call: the call with its inputs. seen: the exact rows, words or reply, one per "- " line. at: the time.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

<!-- EXAMPLE blocks below. -->

```evidence
id: ev.label-delete-refused.1
proof: proof.label-delete-refused
kind: api
tool: trigger_workflow_run
call: Label delete, runType workflow_test, input {"label_id": "lbl_t1_0118"}
seen:
  - status COMPLETED; STOP output {"status": "deleted"}
at: 2026-01-21T10:02:11Z
```

```evidence
id: ev.label-delete-refused.2
proof: proof.label-delete-refused
kind: stored
tool: get_records
call: get_records objectId app_label, recordIds [lbl_t1_0118]
seen:
  - total 0
at: 2026-01-21T10:02:30Z
```
