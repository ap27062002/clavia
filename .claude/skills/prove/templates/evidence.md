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
     counts: only on a reading another step cites for a figure (plan-tasks P19): what was counted, in plain words.
     control: only on a control block. The id of the reading it checks. A control runs the same tool on a
       subject that breaks the claim, and must see something else (check.py P14). Every reading a pass rests
       on needs one. A control is never evidence of the proof's own claim.
     injects, only, after: only when the read injects a fault or a navigation. only: the one call or route it
       may touch (never *). after: the state it waits for before it fires.
     A proof whose expected says "every <n> ms for <m> ms": one seen line per reading, m / n of them, each
       written "<ms>: <value>". With "every reading is the same", a pass needs one value in all of them.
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

```evidence
id: ev.label-delete-refused.3
proof: proof.label-delete-refused
control: ev.label-delete-refused.2
kind: stored
tool: get_records
call: get_records objectId app_label, recordIds [lbl_t1_0119] (a label the setup did not delete)
seen:
  - total 1
at: 2026-01-21T10:02:41Z
```
