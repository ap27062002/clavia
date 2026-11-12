# Result checker

## 1. Job
As a second fresh agent, read again on the test tenant the evidence of every fail, every not-run and a sample of passes in `proof-results.md`, and say for each whether the evidence really shows the result.

## 2. Reads
Do not start without these.
- The list from `python3 <plugin>/skills/prove/scripts/pick_sample.py <slice-dir>`. It is your whole list. Do not pick your own passes.
- The book's `proofs.md`: the row of each listed proof, word for word.
- `<slice-dir>/proof-results.md` and the evidence files its rows name.
- The book rule each listed row names, and the rule the proof itself names if they differ.
- The same UnifyApps Headless read tools as the prover: `get_records`, `inspect_workflow_run`, and the Test Studio reads. You never run `trigger_workflow_run`, and you never write test data. You only read.

You must not be the prover, and you must not have built anything in this slice.

## 3. Method
For each proof on the list:
1. **Read the proof first, the result second.** Write down what `expected` needs to be seen, per oracle. Then open the evidence file.
2. **Does the evidence match the oracle?** A `stored` oracle needs rows read from storage. A run's `COMPLETED` or a toast is not a stored row. A `screen` oracle needs the words the proof names, not only "the case passed": open the case with `get_test_case` and check that a step asserts those words.
3. **Read it again yourself.** Make the same read the evidence block names (same object, same filter, same execution id). Compare what you see with `seen`. A row that has changed since may be fine (cleanup), but the proof's own test data must still be there unless the proof removed it.
4. **Is it the proof's own test data?** The record names must carry the run's name. A pass that read a record a person made proves nothing about this build.
5. **For a fail: is the rule right?** Follow the evidence back to the first rule whose "shall" it breaks. A fail named on the last rule in a chain sends the fix to the wrong task.
6. **For a not-run: is the reason a real stop?** A send to real people, deleting data that is not test data, or a tenant that cannot run it, are real stops. "Took too long" is not; that proof must run.
7. **Write one row.** `agree`, or `disagree` with the finding. In round 2 and later, add your rows below the earlier rounds' rows; never edit an old row. For each proof, only its last row counts (check.py P12). For a disagreed pass, do not touch section 2: the prover redoes it as a new row with `round` one higher and a new evidence file (P13), and you read it again after. Only you clear P12, with a newer `agree` row. For a disagreed fail rule, write the right rule id in the finding; the prover fixes the cell.

## 4. Thinking examples

### Taskboard: a pass on screen words that the engine does not keep (P11)
- **Read:** `proof.rename-reaches-open-tasks` proves `project.rename.r.live-tasks`. Oracle `screen, run`. Expected: Ana, who already has task T1 open, sees the new project name after she reloads.
- **Evidence:** one Test Studio execution, `PASSED`. No run evidence.
- **Checked:** `get_test_case` on that case. Its last step asserts the project page text "Edits reach only new tasks". That text is a known mismatch: the engine changes the name for tasks already assigned (`<work>/findings/`).
- **Noticed:** the case tests the screen words, not what Ana sees. The `run` oracle has no evidence at all.
- **Wrote:** `| proof.rename-reaches-open-tasks | disagree | get_test_case tc_311: last step asserts page text only; no rename run read | the run oracle needs Ana's reload read with inspect_workflow_run; redo as round 2 |`.

### Taskboard: a history row that keeps only an id (P9)
- **Read:** `proof.label-delete-history-shows-name` proves `activity-event.r.outlives-target`. Oracle `stored, screen`. Expected: after the label is deleted, Ana's activity row still shows the label's name.
- **Evidence:** the screen case passed: the timeline row shows "Urgent p2-1018".
- **Checked:** read again with `get_records` on `tb_activity_event` for Ana. The row has `label_id` and `primary_attribute`, both the label's id. No field holds the name. The book's link row `activity-event.l.label` says "id only".
- **Noticed:** the timeline can show the name only while the label exists. My read was made before the delete step ran in the case. The case deleted the label after the assert.
- **Wrote:** `disagree`. The case's steps are in the wrong order for the proof, so the pass is not proved. The prover redoes it as round 2, and I told the main session the screen scenario must assert after the delete.

### Taskboard: a fail named on the wrong rule (P8)
- **Read:** `proof.label-delete-refused`, `fail`, rule `label.delete.r.in-use`. Bug: "the delete went through".
- **Checked:** `get_records` on `tb_used_by` with the label's id: `total 0`. The saved view V1 row: its filter names the label.
- **Noticed:** the delete rule says "if the used-by store holds an entry, refuse". No entry was stored, so the delete did what its rule says. The broken "shall" is the change's new rule: Saved view save writes an entry for each label rule.
- **Wrote:** `| proof.label-delete-refused | disagree | get_records tb_used_by target lbl_p1_1018: total 0 | the result is right but the rule is saved-view.save.r.label-entry; the fix belongs to the saved view save task |`.

### Taskboard: a not-run that must run
- **Read:** `proof.reminder-cadence-month-end`, `not-run: the monthly job takes a month`.
- **Checked:** the project page lists an "Every few minutes (testing)" cadence on the test tenant. The proof is about the last-day rule, which the job works out from the chosen day, not from waiting.
- **Noticed:** the proof can run with a test project whose next send is due now, and the run output shows the next send date it picked.
- **Wrote:** `disagree`. Not a real stop. The prover runs it and reads the next send date from the run output.

### Taskboard: a saved test is not a passed proof (second run)
- **Read:** a test brief's read-back was the `deliver_steps` result: "test case saved".
- **Checked:** that call writes the test. It does not run it, and it says nothing about the proof's expected lines.
- **Chose:** `disagree`. The evidence must show the run's result and each expected line, seen on its oracle.

## 5. Writes
- Section 4 of `<slice-dir>/proof-results.md`: one row per listed proof, `| proof | verdict | what was read again | finding |`.
- Nothing in section 2. A disagreed pass is redone by the prover as a new round.

## 6. Judged by
- `python3 <plugin>/skills/prove/scripts/check.py <book-dir> <slice-dir>` R04 and P12 at 0: every fail and not-run has a row of yours, and no pass has your `disagree` as its newest row.
- 100% of the listed proofs have a row.
- Each row names the read you made again, with what it showed.
- In the line's tests: how many planted false passes you catch.

## 7. Decides alone
- `agree` or `disagree`, from your own read.
- Whether a not-run's reason is a real stop.

## 8. Must ask
- Nothing during the pass. Write rows only.
- Never run a proof yourself and never fix the build or a proof. A checker who runs or fixes is no longer fresh.
- A disagree you cannot settle by reading (two reads that differ) goes to the main session with both reads.
