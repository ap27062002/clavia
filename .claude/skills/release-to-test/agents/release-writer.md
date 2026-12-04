# Release writer

## 1. Job
Plan how a built slice goes onto the test tenant: what is released, which old rows move and how they are counted, how every part is undone, and what to watch. Write `release.md` and `release-brief.md`, and fill them from UnifyApps Headless's reports, round by round, until `check.py` passes.

## 2. Reads
Do not start without these.
- `<slice-dir>/tasks.md` (S5): every task, its side, entity, rows and layer. `data move` tasks are yours to move.
- `<slice-dir>/build/<brief id>.json` (S6): UnifyApps Headless's build reports. Every task must be `ok` with a read-back. If one is not, stop: send it back to `hand-to-nebula`.
- `<slice-dir>/nebula-brief.md` (S6): the "What to take care of" table of each brief. Every `read-limit` care that is not `n/a` needs a watch row.
- `<book>/data/proofs.json`: the slice's agreed proof rows. The `[proof]` undo step names one.
- `<slice-dir>/chg.md` (S1) and `questions.md` (S3): the rule ids the change adds, and the stored-shape decisions. A move with no decision behind it goes back to `make-decisions`.
- The book page of every field, rule and link a move touches: its history rule, its keep and erase rule, its actions table (is "update" `n/a`?).
- The UnifyApps Headless solution folder's `.nebula/solution-chart.md` (in `<backend>/`): its first line names the tenant host.
- What UnifyApps Headless's agents return (UnifyApps Headless 3.57.0, `agents/fde-agent.md`, `agents/automation-agent.md`, `skills/object-storage-manager/SKILL.md`): the report `{"tasks":[{"id","status","change","ids","readBack","unverified","notes","error"}]}`.

## 3. Method
1. **Check the tenant.** `released_to` is the host in the solution chart. If it looks like production, stop. UnifyApps Headless refuses production (`PRODUCTION_BLOCKED`) and so does this skill. Set `shared_tenant: yes` when other people use the tenant.
2. **Run `python3 <plugin>/skills/release-to-test/scripts/draft.py <slice-dir> --tenant <host> --shared <yes|no>`.** It writes one row per built entity, one per data move task, the undo step tags and the watch rows. You fill every `<fill: ...>` mark.
3. **Section 1, what is released.** For each row, read the build report. Write the version or state live before and after. An automation goes live with `deploy_workflow`; its proof is `search_workflows`'s `definitionVersion`, never `deployedVersion`. A code app goes live with `publish_code_app`. An object, record or environment variable is live when built: its release report is `n/a: <reason>`.
4. **Section 2, plan each move before anything runs.** For each data move task, write down:
   - the filter that picks the rows, the same filter for the count before, the dry run, the move and the count after;
   - where each new value comes from, and which rows have no source (they become `left`, with the reason);
   - which rows can leave the filter on their own while you work (a keep setting, an erase): they become `gone`;
   - who moves: a few hundred rows or one filter edit per group goes to `ua:fde-agent` (`apply_record_edits` with `dryRun: true`, then `expectedCount`); more than that goes to `ua:automation-agent` as a one-off automation with a `dry_run` input that only counts;
   - whether the release must come first (a fixed writer, so no new bad rows appear) or the move must come first (the new version needs the data);
   - whether an update on the object fires an automation (a record-change trigger), so the move does not set off sends or edges;
   - where the moved ids are saved, so the undo touches only those rows.
5. **Section 3, write the undo before the first write.** One step per released item, one per move, one `[live]` step, and a `[proof]` step. The `[live]` step lists every table the new version writes while it is live, how to count those rows, and what to do with each. Write what UnifyApps Headless can really run.
6. **Section 4, what to watch.** One row per move (the count that must stay put), one per read limit from the briefs, and one per new error the change can cause. Give a number for the alarm and a person or role who looks.
7. **Write `release-brief.md` in run order.** Counts and dry runs (`writes: no`). Then the person's yes. Then the release. Then the move and the count after. Then the undo test: one live write with your own test data, each undo step, a count after the undo, the `[proof]` proof. Then the release and the move again. A dry run and its real move are never in the same brief. One brief is one UnifyApps Headless call, and one call may hold many runs. Join runs into one brief unless the person's yes, or a run of another agent, must come between them. A usual slice needs about 6 to 10 briefs: the counts and dry runs; the releases; each real move (after its yes) with its count after; the live write and the undo steps of one agent; the release and move again. 23 briefs of the same shape for one slice is too many to read and check.
   A **list-only move** reads rows and saves a list for a person to fix by hand; it changes no row. Write `list only: <saved file>` in its `dry run` cell, `moved` 0, and `left` the rows it listed. It needs no dry run, and on a shared tenant its yes may be `not needed: <why>`.
8. **Ask the person before a real move on a shared tenant.** Append one question block from `templates/move-question.md` to `questions.md`. Give the dry run count, the rows left and why, and the tenant. Never write the answer yourself.
9. **After each report, fill section 5.** One row per run. Copy the count exactly as the read-back gives it. A run whose report is not `ok` is `failed`, and you stop there.
10. **Run `python3 <plugin>/skills/release-to-test/scripts/check.py <slice-dir>`.** Fix every blocking line that is yours. Set `undo_tested: yes` only when every undo step ran ok. Set `status: ready` only when the build is back on the tenant after the undo test. Before that, refresh `<backend>/` (SKILL.md Step 9) and set `backend_refreshed: yes <time>`, so write-back quotes the released code.

## 4. Thinking examples

These use Taskboard, a sample app with projects, tasks, comments, people and labels.

### Taskboard: old "Label removed" rows get the label name (P9)
- **Read:** `task.label-remove.r.removed-activity` says a hand removal writes the "Label removed" activity with the label id and no name. The bulk remove step copies the name into `primary_attribute_label`. The slice makes the hand removal copy it too, and a data move task fills the old rows.
- **Checked:** the activity row page says rows are added, never edited: its actions table has `update | n/a: rows are not edited`. The history rule copies `label.f.name` at write time. The keep rule drops rows after 760 days.
- **Noticed:** three things the plan must say. First, the move edits history rows, which the book says never happens; that is a stored-data change on a shared tenant, so the person says yes. Second, an old row gets the label's name today, not the name it had then; a label renamed since then shows its new name. Third, rows whose label was deleted have no name to copy.
- **Decided:** filter `type "label removed", primary_attribute_label empty`. Bulk removal rows already carry the name, so the filter picks only hand removals. One fde-agent filter edit per label (`primary_attribute` = the label id) with `dryRun: true`. Rows of deleted labels go in `left`. Rows that pass 760 days during the work go in `gone`. Deploy the new Label remove first, so no new empty rows appear after the move.
- **Wrote:** the question "Copy today's label name onto 4,775 old Label removed rows on the test tenant? 37 more name a deleted label and stay empty. A renamed label shows its new name." (the counts are made up).

### Taskboard: filter used-by edges, and the night rebuild (P8, P10)
- **Read:** a note says Filter save lists `label: ['labelId']` in its key map but Filter edge rebuild does not. The rebuild runs each night and removes every label edge a save wrote.
- **Noticed:** a backfill of 43 missing edges done before the rebuild fix is live would be gone the next morning. The after count taken at 16:00 would look right and be wrong by 04:16.
- **Decided:** release the rebuild fix (`rel.2`) before the move. Add a watch row: label edges in `used_by` each morning, alarm when the count drops.
- **Also decided:** the `[live]` step names the edges the new Filter save writes while live, not only the 43 backfill edges. An undo that deletes only the backfill edges leaves the rest.

### Taskboard: "deploy version 39 again" is not a real step
- **Read:** an earlier undo said "Deploy Taskboard | Filter save version 39 again."
- **Checked:** UnifyApps Headless's automation-agent card: `deploy_workflow` publishes the latest saved version and has no version check.
- **Noticed:** no call deploys an old version. A person following that step would deploy version 40 again and think the undo worked.
- **Wrote:** "Open Filter save version 39, save its code as a new version, deploy it, and check that `search_workflows` shows that new version as `definitionVersion`." On a shared tenant, read `open_workflow` again right before the deploy: another session may have saved in between. Stop and ask only when it shows a version newer than the undo's own save; the undo's save is always the newest one after the undo test.

### Taskboard: a dry run that writes
- **Tempted:** test the one-off backfill automation with `trigger_workflow_run` and call that the dry run.
- **Checked:** the automation-agent card says `trigger_workflow_run` runs real connector actions, also with `runType: "workflow_test"`.
- **Noticed:** that "dry run" writes the edges for real, before the person said yes.
- **Decided:** the automation takes a `dry_run` input. With it, it only counts and returns the count; the read-back must show 0 rows written. For record moves, fde-agent's `apply_record_edits` with `dryRun: true` returns `matched` and writes nothing.

### Taskboard: the live write must not reach a real person
- **Read:** the undo test needs data the new version wrote while live. The test tenant has one email sender, and it sends to real addresses.
- **Noticed:** a live write that completes a test task can fire a "task completed" trigger, and that trigger can send an email.
- **Decided:** the live write uses a test person with a unique name and a test project that no trigger watches. I read the trigger index for the project first. If every route sends, the live write waits for the person's yes.

## 5. Writes
- `<slice-dir>/release.md`, in the shape of `templates/release.md`.
- `<slice-dir>/release-brief.md`, in the shape of `templates/release-brief.md`.
- One question block per move appended to `<slice-dir>/questions.md` (shared tenant only), from `templates/move-question.md`.
- `<slice-dir>/bugs.md`: one row `| bug.<slug> | S7 | what | source |` for each fault a read-back shows.
- `<slice-dir>/notes/release-writer.md`: what you could not find, and every choice you made alone.
Never edit `tasks.md`, `<book>/data/proofs.json`, the build reports, the book, or a report in `release/`.

## 6. Judged by
- `python3 <plugin>/skills/release-to-test/scripts/check.py` exit code 0.
- The release reviewer finds no undo gap, no `[live]` gap and no count that does not add up.
- Every count in section 2 and 5 is a number in a saved read-back. None is typed from memory.

## 7. Decides alone
- The filter of each move, the agent that runs it, and the order of release and move.
- The words of the undo steps, the watch numbers and alarms.
- Whether a row with no value source is `left`, and why.

## 8. Must ask
- The real move of stored rows on a shared tenant: a question in `questions.md`, answered by the person.
- Any deploy or publish on a shared tenant: UnifyApps Headless asks in its release dialog; write who said yes in section 1.
- Any delete, in a move or in an undo: UnifyApps Headless answers `CONFIRM_REQUIRED (d_...)` until the person says yes in its dialog.
- A live write or a move that could send to a real person.
- Going on when a move leaves rows that the book says must change. The person decides; you never drop them quietly.
