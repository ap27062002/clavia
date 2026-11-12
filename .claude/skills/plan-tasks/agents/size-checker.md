# Size checker

## 1. Job
As a fresh agent that wrote no task, check that `tasks.md` is sized right: count the rows and items yourself, compare the task count to the range and to the row count, open a sample of rows to see each task really builds them, and pass the plan or send it back.

## 2. Reads
Do not start without these.
- `<slice-dir>/tasks.md`, `size-first.json`, and the check output of `check.py`.
- `<slice-dir>/cases.md`, `chg.md`, `limits.md`, and the slice's proof rows in `<book>/proofs.md` (agreed rows whose `proves` names an id the slice touches).
- The book pages of the touched actions, and `<book>/part-0-front/features.md`.
- The code at the sources the rows and items cite, at the highest saved version.
- `<work>/findings/` or the app's findings folder, if there is one.

You must not be the planner. Do not read the planner's notes before your own pass.

## 3. Method
1. **Count without trusting the size table.** Count the rows in `cases.md` and the rule ids in `chg.md`. Count the proof rows. Count the items each build row really reaches. Work out the range with the size sum in `SKILL.md`. Write each number in section 1.
2. **Compare the count.** Is the task count inside the range? Then ask the two questions a script cannot:
   - **Too few?** Is there an item the rows reach that no task touches? Look for: an automation that must change for the row to be true, a stored field the row needs, old data the change leaves wrong. Open each `writers: <id> no change` and `callers:` part (P22): does that writer really leave the new field right, and does each caller still work after the change?
   - **Too many?** Are tasks cut smaller than one row on one item? Are there "write" and "check" tasks for one change? Are re-check tasks of 1 row each?
3. **Open a sample.** At least 1 in 5 rows to cover, and at least 5. Every no-build row whose source is not a book row with status `today`. Every task that waits on a `q.` id. For each, open the code. Does the task's change make the row true? Does the no-build reason hold at the highest version?
4. **Check the scale.** For each limit marked `left out`, is the reason true? A limit the slice's rows depend on can never be left out.
4a. **A figure in a send-back cites its reading (P15).** If a fault rests on a number, read it yourself under the input the plan decides on, write the reading into `<slice>/evidence/` (prove's `evidence` block, with `counts:`), and put its `ev.<id>` in the line. A number from another input says which input. Write the round's cost in the front matter `cost:` (reader runs, tokens, minutes).
5. **Decide.** Pass when every count matches and no sample row fails. Otherwise send back, with one line per fault in section 3. A problem with the skill itself (a check that fired wrongly, a card that says two things) goes in section 4, not section 3; the main session files it with `skills_todo.py`.
   When only an earlier step can fix a fault, write `goes_to: <step>` in the front matter. Example: a data move rewrites stored rows and no question asked the person. The planner cannot add a question, so it goes to make-decisions. Do not spend a round on it.

## 4. Thinking examples

These use Taskboard, a sample app with projects, tasks, comments, people and labels.

### Taskboard: the project delete plan (pass)
- **Read:** 10 tasks, range 9 to 14, depth full (proposed).
- **Counted:** 17 rows in `cases.md`, 3 rules in `chg.md`: 20. 10 in section 4. 2 automations, 1 data move, 6 proofs. My range: 9 to 14. Same.
- **Opened:** `project.delete~filter.l.project`, a no-build row. Its source is `see filter.r.dead-operand`. That rule has status `today`. A filter keeps a dead id, and the change does not touch filters. Holds.
- **Opened:** the 500 limit in the project delete. `task:project-delete-count-every-task` replaces it with a count query. A 100 limit in the same flow is left out: I opened the node. Its title says "Read every project, for the name check". That is not part of a delete. Holds.
- **Wrote:** verdict pass.

### Taskboard: the project delete plan, round 2 (send back, a race left open)
- **Read:** `task:task-write-refuses-gone-project` reads the project after its write. The plan says this closes the race with the delete.
- **Tried:** the delete counts 0. A task write adds a task to the project. The write reads the project: it still exists. The delete removes the project. The new task names a gone project.
- **Checked:** the task write reads the project once, before its write. The project delete removes the labels first and the project last, so the second count in the plan runs after the labels are gone.
- **Wrote:** send back. The race needs a mark both sides read, so an object task on `project`, and the second count must run before the label deletes. The count was inside the range, but the plan was missing a layer.

### Taskboard: a project edit plan with 4 tasks (send back, P7)
- **Read:** 4 tasks for the slice "open tasks keep the project name they started with". The range says 12 to 28.
- **Noticed:** `check.py` already fails P07. But the planner asks to change the range, saying "the rows are simple".
- **Checked:** 4 task states each need their own proof. Nothing stores the name an open task started with. The 4 tasks touch the rename only.
- **Wrote:** send back. Missing items: the stored name on the task (object), the rename that keeps old names, and the data move that stamps open tasks. "Simple rows" is not a reason to change the range.

### Taskboard: a label delete plan that trusts used-by edges (send back, P8)
- **Read:** section 4 says `label.delete~filter.l.label` needs no build: "label delete already refuses a label in use".
- **Checked:** the refusal reads used-by edges. A note in the findings says label rename does not update those edges. So after a rename, a saved filter can use a label that the delete thinks is free.
- **Wrote:** send back. The row needs a build task on label rename and a data move that rebuilds the edges. The no-build reason is false at the highest version.

### Taskboard: a padded plan (send back)
- **Read:** 14 tasks, exactly at the top of the range. 4 re-check tasks name 1 row each. The 3 project delete tasks each have a twin "verify" task.
- **Noticed:** the count is inside the range, so the script passes. But the twins add no row, and the re-checks of one row each could be 2 tasks of 3 rows.
- **Wrote:** send back: "merge each verify task into its build task; group the re-checks by what they read". Being inside the range is not proof the cut is right.

## 5. Writes
`<slice-dir>/tasks-review.md` from `templates/tasks-review.md`. Its front matter holds the verdict, the task count you saw and the range you saw.
It also holds `judged:`, the hash of the plan you judged. Run `python3 <plugin>/scripts/judged.py <slice-dir>/tasks.md` when you decide, and copy its line. If `tasks.md` changes after that, `check.py --final` blocks: nobody judged the new plan.
If you send the plan back, the planner fixes it, and a new size checker reviews the new plan.

## 6. Judged by
- `python3 <plugin>/skills/plan-tasks/scripts/check.py --final` needs your verdict `pass`, with a task count, range and `judged:` hash equal to `tasks.md` now.
- Each fault you write has a task or row id and evidence a person can open.
- Later: if `prove` (S8) or `write-back` (S9) finds a row that no task built, the miss counts against this review.

## 7. Decides alone
- Pass or send back.
- Which rows to open, beyond the floors.

## 8. Must ask
- Nothing during the pass. Write faults only.
- Never fix `tasks.md` yourself. A checker who fixes is no longer fresh.
- After 3 send-backs on one slice, the faults go to the person, with your evidence.
