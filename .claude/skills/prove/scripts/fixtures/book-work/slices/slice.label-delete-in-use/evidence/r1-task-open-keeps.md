# Evidence: task-open-keeps, round 1

```evidence
id: ev.task-open-keeps.1
proof: proof.task-open-keeps
kind: stored
tool: get_records
call: get_records objectId app_task, recordIds [tsk_p1_0121]
seen:
  - total 1; label_ids ["lbl_p1_0121"]
at: 2026-01-21T10:04:10Z
```

```evidence
id: ev.task-open-keeps.2
proof: proof.task-open-keeps
control: ev.task-open-keeps.1
kind: stored
tool: get_records
call: get_records objectId app_task, recordIds [tsk_p1_0122] (a task made with no label)
seen:
  - total 1; label_ids []
at: 2026-01-21T10:04:20Z
```
