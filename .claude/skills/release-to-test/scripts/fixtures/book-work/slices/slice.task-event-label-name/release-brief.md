---
id: release-brief.task-event-label-name
kind: release-brief
slice: slice.task-event-label-name
status: draft
---

# Release briefs: slice.task-event-label-name

One ## heading per Nebula agent call, in run order. Send one, read its report, then send the next.

## rb.1 · Count the old events and dry-run the move

```release-brief
id: rb.1
agent: nebula:fde-agent
tenant: test.tasks.example
runs: [r1, r2]
writes: no
```

### What to do
Count task_event rows of type remove with an empty label_name (r1). Then dry-run one filter edit per label with dryRun: true and add up matched (r2).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.2 · Deploy Remove label

```release-brief
id: rb.2
agent: nebula:automation-agent
tenant: test.tasks.example
runs: [r3]
writes: yes
```

### What to do
Deploy Remove label. Before the deploy, open_workflow must show version 8, the version the build tested.

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.3 · Copy the names onto the old events

```release-brief
id: rb.3
agent: nebula:fde-agent
tenant: test.tasks.example
runs: [r4, r5]
writes: yes
```

### What to do
Run each filter edit again with expectedCount set to its dry run's matched (r4). Save the ids it changed to release/move.1-ids.txt. Count again (r5).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.4 · Write one live row, then put Remove label back

```release-brief
id: rb.4
agent: nebula:automation-agent
tenant: test.tasks.example
runs: [r6, r7]
writes: yes
```

### What to do
Take test label Urgent t-0120 off test task T9 with the deployed version (r6). Then save version 7's code as a new version and deploy it (r7).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.5 · Undo the move and count

```release-brief
id: rb.5
agent: nebula:fde-agent
tenant: test.tasks.example
runs: [r8, r9, r10]
writes: yes
```

### What to do
Clear label_name on the ids in release/move.1-ids.txt (r8). Count the rows written while live (r9). Count the empty names again (r10).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.6 · Run the old proof on the old version

```release-brief
id: rb.6
agent: nebula:automation-agent
tenant: test.tasks.example
runs: [r11]
writes: yes
```

### What to do
Run proof.event-keeps-label-id as its setup and action say (r11).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.7 · Deploy Remove label again

```release-brief
id: rb.7
agent: nebula:automation-agent
tenant: test.tasks.example
runs: [r12]
writes: yes
```

### What to do
Save version 8's code as a new version and deploy it (r12).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.

## rb.8 · Count and copy the names again

```release-brief
id: rb.8
agent: nebula:fde-agent
tenant: test.tasks.example
runs: [r13, r14, r15]
writes: yes
```

### What to do
Count (r13), run the same filter edits with expectedCount (r14), count again (r15).

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Rows outside the filter: no edit.

### Read-back to return
Each run's count, read with get_records limit 1, or the deploy state from search_workflows.
