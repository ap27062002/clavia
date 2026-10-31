# Evidence: task-labels-kept, round 1

```evidence
id: ev.task-labels-kept.1
proof: proof.task-labels-kept
kind: stored
tool: get_records
call: get_records objectId app_task, recordIds [tsk_p1_0120]
seen:
  - total 1; label_ids ["lbl_p1_0120"]
at: 2026-01-21T10:03:10Z
```

```evidence
id: ev.task-labels-kept.2
proof: proof.task-labels-kept
control: ev.task-labels-kept.1
kind: stored
tool: get_records
call: get_records objectId app_task, recordIds [tsk_p1_0129] (a task made with no label)
seen:
  - total 1; label_ids []
at: 2026-01-21T10:03:20Z
```
