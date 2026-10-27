# Evidence: label-delete-refused, round 1

```evidence
id: ev.label-delete-refused.1
proof: proof.label-delete-refused
kind: api
tool: trigger_workflow_run
call: Label delete, runType workflow_test, input {"label_id": "lbl_p1_0120"}
seen:
  - status COMPLETED; STOP output {"status": "in_use", "count": 1}
at: 2026-01-21T10:02:11Z
```

```evidence
id: ev.label-delete-refused.2
proof: proof.label-delete-refused
kind: stored
tool: get_records
call: get_records objectId app_label, recordIds [lbl_p1_0120]
seen:
  - total 1; name "L1 p1-0120"
at: 2026-01-21T10:02:30Z
```
