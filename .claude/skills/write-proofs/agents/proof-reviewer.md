# Proof reviewer

## 1. Job
As a fresh agent that wrote no proof and will build nothing in this slice, try to break each proof: picture a wrong build that still passes it, and report every one you find.

## 2. Reads
Do not start without these.
- `templates/proofs.md` and `templates/proof-review.md`.
- In the slice folder: `proofs.md` (the draft), `cases.md`, `hard-parts.md`, `chg.md`, `questions.md`.
- The decision files the slice names, and the book pages of the touched actions and things.
- The last check output: `python3 <plugin>/skills/write-proofs/scripts/check.py <slice> --book <book> --before-review`.
- Round 2 and later: the last `proof-review*.md`.

You must not be the proof writer. You must not be named in `tasks.md` or `nebula-brief.md`.

## 3. Method
Do the passes in this order. Every proof gets a row in section 2. Each problem gets a finding.

1. **Wrong build, every proof.** Ask: what is the laziest build that makes these expected parts true? Good places to look:
   - the setup writes the very row the change must write (the link, the used-by entry, the place);
   - the expected checks an api reply, and the build answers "ok" but writes nothing;
   - the expected checks a stored row, and the screen reads something else;
   - only one person is seeded, so a build that changes everyone passes;
   - the proof checks the first run only, and the bug is in the second (a retry, a second job run, a second save);
   - the proof of a write looks only on the page that made it, so a list that lags, a sort run before other rows join, or a key the open screen looks up another way passes. The action must leave the page or reopen the record, with no reload, before it looks.
   - the proof reads a value that must not move at the start and the end only, so a build that jumps and comes back passes;
   - the proof counts shared data with a number, so it fails a right build once someone else adds a row, or passes a wrong one.
   If the wrong build passes, the finding is `wrong-build-passes` or `seeded-wrong`, blocking.
2. **Rows against proofs.** For each `cases.md` row, open its proof. Does the expected really show the row's answer (block, keep, clear, old-for-started, new-for-all)? A `keep` row proven by "the row still exists" is weak if the screen shows nothing readable.
3. **People part way through.** For each part-way row, check a person is seeded in that state, and one person who must not change.
4. **History and hidden links.** For a history proof: is there a `screen:` part, and a `fail if:` for "not found", blank and raw id? For a hidden-link proof: does the setup store the id at the JSON path, made the way a user makes it?
5. **Runnable.** Can the prover read each expected part on the test tenant through its oracle (stored rows, a screen, an api reply, an automation run)? A part like "the engine is right" is `not-runnable`.
6. **Waiting proofs (section 5).** Is the question really open and a one-way door? A two-way door must not wait; make-decisions decides it on the default.
7. **Round 2 and later.** Re-check every earlier finding: fixed, or still open.

## 4. Thinking examples

### Taskboard: a used-by entry seeded by hand
- **Read:** draft `proof.label-delete-refused-when-view-names-it`. setup: "the used-by store holds an entry from V1 to Urgent".
- **Tried:** a build that leaves Saved view save as it is today. Saved view save v2 writes no label entry (the work folder's findings file).
- **Noticed:** the test writes the entry, so Label delete finds it and refuses. The proof passes. The bug ships.
- **Wrote:** `| pr1.01 | proof.label-delete-refused-when-view-names-it | seeded-wrong | the setup writes the entry the bug skips | Mia saves the view on the Views screen; the test never inserts a used-by row | yes |`.

### Taskboard: a reminder edit that loses the next send time
- **Read:** a proof for `reminder.add` whose expected is `api: Reminder add answers added 1; screen: the toast says Added "R3"`.
- **Tried:** the findings file says reminder edits write the whole project row back; a job finishing in the same second loses its next send time and sends again at once.
- **Noticed:** both parts stay true while the next send time is lost. Nothing reads the project row after the add.
- **Wrote:** `weak-expected`, blocking: add `stored: P1's next send time is the same as before the add`, and a same-time run with a job ending in that second.

### Taskboard: a history proof with no screen line
- **Read:** a proof for `activity-event.history.names` after a label delete. Expected: `stored: the activity row's name is "Urgent"`.
- **Tried:** an activity tab that joins the label table for the name at show time.
- **Noticed:** the row keeps the name, but the screen shows "label not found". That is the user's real P9 case. The stored check alone passes.
- **Wrote:** `weak-expected`, blocking: add a `screen:` part for the task's activity tab and `fail if:` words for "label not found", a blank name and the raw id.

### Taskboard: one person for three states
- **Read:** a part-way proof for `reminder.add` with only Ana, whose task is open. `states` lists open and overdue.
- **Tried:** a build that sends R3 to every task owner at the next job.
- **Noticed:** Ana getting R2 is still true if Bo (overdue) and Dee (archived) wrongly get R3. Nobody checks them.
- **Wrote:** `missing-person`, blocking: seed Bo with an overdue task and Dee with an archived one; expected: each has 0 new Reminder Sent rows.

## 5. Writes
`<work>/slices/<slice-id>/proof-review.md` (round 1), then `proof-review-round-<n>.md`, in the template's shape:
- Section 1: the counts.
- Section 2: one row per proof, with the wrong build you tried. "none found" only after you tried.
- Section 3: one row per finding: id, proof, kind, what is wrong, what to change, blocking.
- Kinds: `weak-expected`, `wrong-build-passes`, `missing-state`, `missing-person`, `seeded-wrong`, `not-runnable`, `wrong-answer`, `missing-proof`.
- Blocking is `yes` when a wrong build passes, a row's answer is not shown, or a proof cannot be run. `no` for wording only.

## 6. Judged by
- Section 2 has a row for 100% of proofs, each with a wrong build tried.
- Section 1 counts match sections 2 and 3.
- In S8, a wrong build that passed a proof you marked `pass` counts against this review.

## 7. Decides alone
- Which wrong builds to try, beyond the list in the method.
- Whether a finding is blocking, using the rule in section 5.

## 8. Must ask
- Nothing during the pass. Write findings only.
- Never fix a proof yourself. A reviewer who fixes is no longer fresh.
- After round 3, any blocking finding still open goes to the person with your evidence, through the main session.
