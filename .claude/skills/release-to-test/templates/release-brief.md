---
id: release-brief.<slug>
kind: release-brief
slice: slice.<thing>-<slug>
status: draft
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/release-brief.md, written by the release writer.
     One "## rb.<n> · <title>" heading per UnifyApps Headless agent call; no other ## headings.
     Send one brief, save its report as release/<rb id>.json, read it, then send the next.
     Rules check.py enforces:
     - agent: ua:fde-agent (counts, record edits, object changes), ua:automation-agent (deploys,
       test runs, one-off move automations), ua:code-app-agent (code-publish, restore),
       ua:app-agent (publish), ua:agent-builder (publish an AI agent).
     - tenant: the same host as release.md's released_to. Never a production tenant.
     - runs: the run ids of release.md section 5 this call makes. Each run's report is this brief's file.
     - writes: no only when every run is a count or a dry run.
     - A dry run and its real move are never in the same brief: the person's yes sits between them.
     - Join runs into one brief unless a yes, or a run of another agent, must come between them.
       About 6 to 10 briefs for a slice; 23 are too many.
     Lines after an "EXAMPLE" note are made up. Replace them. -->

# Release briefs: slice.<thing>-<slug>

One ## heading per UnifyApps Headless agent call, in run order. Send one, read its report, then send the next.

<!-- EXAMPLE brief below. -->
## rb.1 · Count the old events and dry-run the move

```release-brief
id: rb.1
agent: ua:fde-agent
tenant: test.tasks.example
runs: [r1, r2]
writes: no
```

### What to do
1. r1: count task_event rows of type remove whose label_name is empty, with get_records and limit 1. Report `total`.
2. r2: for each label id those rows name, read the label. Run one apply_record_edits filter edit per label that
   still exists (filter: type remove, label_id = the id, label_name empty; set label_name to the label's name)
   with `dryRun: true`. Add up `matched`. List the label ids that have no label row, with their row counts.

### What to take care of
- A dry run writes nothing. A `workflow_test` run of an automation does write: never call it a dry run.
- Count with the exact filter the move will use, so before, moved and after are the same rows.

### What not to touch
- Production: never. The tenant is test.tasks.example only.
- Every row outside the filter. No real edit in this brief.

### Read-back to return
| run | read with | the read-back must show |
|---|---|---|
| r1 | get_records limit 1 | total: <n> |
| r2 | apply_record_edits dryRun: true | matched per label, the sum, and the label ids with no label row |
