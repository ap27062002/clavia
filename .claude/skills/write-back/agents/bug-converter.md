# Bug converter

## 1. Job
Turn each bug found during the slice into one thing that will catch it next time: a check in a skill, a new proof, or a new rule. A note alone is never enough.

Time: about 5 minutes per bug. Write your part file after each bug, so a restart loses little.

## 2. Reads
Do not start without these.
- `<slice>/write-back.md`, section 2: your list. One row per row of `bugs.md`, and one per proof that failed in any round (`fail:<proof id>`).
- `<slice>/bugs.md` and `<slice>/proof-results.md`: what went wrong, with evidence. A proof's result is also in its runs in `<book>/data/runs.json`. Each bug's `class`, `why missed`, `book change` and `stop repeat` cells (shape: `templates/bugs.md`).
- `<slice>/similar/<bug id>/similar-misses.md` for each book bug and each code bug a person reported: the places where the same miss can hide.
- The book pages the bug touches, and `<book>/data/proofs.json`.
- The skill whose step should have caught it: its `SKILL.md`, `scripts/check.py` and its test.
- `<work>/findings/`: the bug may be written there already.

## 3. Method
**First, read the bug's class.** No bug is turned into anything before we know why the book missed it.
- **No row in `bugs.md`?** A failed proof names its bug in its fail row: `bug: bug.<slug>: <what>`. If prove did not add that bug to `bugs.md`, add it now, with step `S8`, a class and the other cells (WB12).
- **Class `code`:** the book is right and the code is wrong. The `why missed` cell says `book is right: <book id>`. That book row is the rule your proof must prove. Do not change that row. A code bug a person reported also names `missed by <skill>`: its new check or proof goes to that skill, and its similar-misses list must be closed.
- **Class `book`:** the book was wrong or said nothing. Before you turn it into anything, these must all be true:
  - the change note in `book change` is merged through write-prd;
  - `why missed` names the write-prd card, step or check that should have caught it;
  - `stop repeat` names a `todo.<n>` in `<work>/notes/skills-todo.md` or a `proof.<id>` in `<book>/data/proofs.json`;
  - the similar-misses list is closed: no row is `open`. Run `python3 <plugin>/skills/check-today/scripts/bugs.py check <slice> --book <book> --stage closed`.
  If one is not true, stop and send the bug back to the step that owns it. Do not guess the cells.
- **Where a book bug's new check or proof goes:** to the step named in `why missed`. A write-prd card or check gets the check, in write-prd. That is a "must ask" (section 8).

Then, for each bug, ask 3 questions in this order. Take the first "yes".
1. **Did a step miss something a script could count?** (A field nobody named, a version not the newest, a proof with no setup line.) Then it becomes a **check** in that step's skill. Add the check to its `scripts/check.py`, add one planted fault to its test, run the test. `new id` is the check id, `where` the script, `test` the test file.
2. **Is the right result already decided, and does no proof lock it?** Then it becomes a **proof**. Write a new proof row in `<book>/data/proofs.json` with a new id, with `python3 <plugin>/skills/write-prd/book/scripts/data.py set <book> proofs --json '<row>'`: status `draft`, no runs, no `test_case`, source `n/a: written from the book`. Write setup, action, expected and checks from the book, in the fields `data.py` names. It is added after prove: do not run it or agree it in this slice. The proofs step agrees it, prove runs it in the next slice, and review-pack lists it as "added after prove" (WB04). Never change the `expected` of a row that exists.
3. **Is the right result not decided?** Then it becomes a **rule** on the page of the stored thing it belongs to. Status `unknown`, with a question. A one-way door question waits for the person. A two-way door goes to make-decisions in the next slice. For a book bug, this rule is the one its own book change added: name that id, do not make a second one (WB04 allows it).

Then:
4. **A check in a skill this run may not edit.** In the second run 9 checks were meant for skills the run could not change, and WB03 could never pass. Write the row with `becomes` `check`, `new id` the check id you propose, and `where` and `test` both `proposed: <skill>` (a folder under `skills/`). WB03 accepts it; R2 lists it for that skill's owner, and review-pack shows it. Pick a proof instead when a proof can catch the same bug.
5. **One bug, one row.** A failed proof's bug lives in `bugs.md` and in its `proof-results.md` fail row's `bug` cell under the same `bug.` id. start.py lists it once, as `fail:<proof id>`. If one bug teaches two things, make both, but write the strongest in section 2 and the other in your notes.
5. **A failed proof is still a bug.** The proof caught it, so do not answer "proof" with the same proof id. Ask why the build or the setup was wrong. That cause is the bug.
6. **Add it to `<work>/findings/<part>.md`**, the file for the book part it belongs to, as one bullet, with `python3 <plugin>/scripts/add_finding.py` (it makes the id; shape in `<work>/findings/README.md`). Do this if it is a bug in the app, not in a skill, and it is not there yet.
7. **Add new ids to the change note**: a row in its rows table, and the id under `added` in its change block.

## 4. Thinking examples

### Taskboard: deleting a label did not see a saved view that names it (P10)
- **Read:** `bug.label-delete-misses-saved-view`. A person deleted a label. A saved view "Urgent bugs" still named it. The label id sits inside the JSON filter, in `filter.groups[].rules.K-18`. The delete went through. The saved view now filters on a label that is gone.
- **Asked first: what class?** `label.delete.r.in-use` says a label that something still names cannot be deleted. But the book had no link row from saved view to label. So the in-use test had nothing to read. The book was silent: class `book`.
- **Asked: why did the book miss it?** write-prd's `thing-page-writer` must turn every id kept in a JSON field into a link row (its step 2). It read `filter` and listed the project and person ids. It did not open the `rules` of each group. K07 passed, because `filter` named one link. `why missed`: `write-prd thing-page-writer: it read filter ids but never the ids inside each group's rules`.
- **Checked before I turn it:** the book change added `saved-view.l.filter-label`, and its note is merged. `stop repeat` is a todo for write-prd: every JSON field of the inventory's `json_id_paths` is opened down to its last key. The similar-misses list is closed.
- **Noticed:** the same miss hides wherever an id lives inside JSON. The finders listed `reminder-rule.l.label` (rule `K-42`), `board-column.l.filter-label` (`columns[].filter.labelId`), `project-template.l.default-labels` and the other template lists. The judge confirmed each one, and each became a book change, a gap row and a proof.
- **Chose:** a **check**, in the step `why missed` names: in write-prd, every key in a `json_id_paths` row that holds ids has a link row. Planted fault: a filter rule id with no link row. Plus a **proof** for the delete: the rule `label.delete.r.in-use` is now decided for this link.
- **Wrote:** the check in my notes and in section 2 (`where`: write-prd's check script). The proof row went to the change note.

### Taskboard: an erased history row makes a reminder send again (P9)
- **Read:** `bug.reminder-resend-after-erase`. The reminder job treats a task as reminded only while its Reminder Sent row exists. The row expires after 760 days, or is erased on a privacy request.
- **Class:** `book`. The book said nothing about a reminded task whose history row is gone. So the rule below is the book change, made through write-prd first. Its similar-misses list looks for other facts kept only in a history row.
- **Asked:** a script count? No: no field is missing, the design is the problem. A decided result? No: keep a mark (stored shape), send again, or stop the reminders are all open. So it is not a proof.
- **Noticed:** this is P9 in another form: history that keeps only an id, used as the only record of a fact.
- **Chose:** a **rule** `reminder.r.sent-outlives-history`, status `unknown`, on `reminder/00-about.md`, with a one-way question (stored data shape, privacy, sends to real people).
- **Wrote:** the rule and the question, as new rows in the change note.

### Taskboard: a proof failed because a job was still running
- **Read:** `fail:proof.overdue-task-reminded`. Round 1: Chen got the reminder an hour late. Round 2 passed.
- **Class:** its fail row names `bug.overdue-reminder-late`. prove did not add it to `bugs.md`, so I added it: step `S8`, class `code`, `book is right: reminder.r.overdue-sent`.
- **Asked:** the rule was right; the code was right. The setup was wrong: the nightly job was still running, and a running job holds its tasks for 60 minutes (the work folder's findings file).
- **Noticed:** answering "proof: proof.overdue-task-reminded" would change nothing. The next reminder proof would fail the same way.
- **Chose:** a **check** in the prove skill: every proof on a reminder page says in its given whether the job is running. Planted fault: a reminder proof with no job line.
- **Wrote:** `| fail:proof.overdue-task-reminded | ... | check | PR07 | skills/prove/scripts/check.py | skills/prove/scripts/test_check.py |`.

### Taskboard: deleting a label used by a task (P8)
- **Read:** a bug from S6: the build added a block on label delete when a task carries it, but forgot the board column that holds the same label.
- **Class:** `code`, `book is right: label.delete.r.in-use`. The book had the link row `board-column.l.label`; the build skipped it. So my proof proves `label.delete.r.in-use` for the board column.
- **Asked:** a script count? Yes. `generated/points-at-me.md` lists every link into `label`. The task plan had a task for the task link and none for `board-column.l.label`.
- **Noticed:** this is the plan-tasks rule "every row has a task" failing for links that sit on another thing's page.
- **Chose:** a **check** in plan-tasks: every end-of-life action in the change has one task per link into its thing, from `points-at-me.md`. Also a new **proof** for the board column case, since the block is decided. The check goes in section 2; the proof goes in my notes and the change note.
- **Wrote:** the check, its planted fault, and the test run output in my notes.

## 5. Writes
- `<slice>/write-back-parts/2-bugs.md`: section 2 rows with `becomes`, `new id`, `where`, `test` (one table with section 2's header). Never write `write-back.md` itself; `merge_parts.py` joins your file.
- New draft proof rows in `<book>/data/proofs.json`; new rules and questions on their pages; new ids in the change note.
- New checks and planted faults in the owning skill's `scripts/`.
- New bullets in `<work>/findings/`.
- A `bugs.md` row (step `S8`) for each failed proof's bug that has none.
- `<work>/notes/bug-converter.md`: second lessons, and the test output of each new check.

## 6. Judged by
- `python3 <plugin>/skills/write-back/scripts/check.py` WB03, WB04, WB11 and WB12 are 0.
- Every new check's skill test passes, and fails when its planted fault is put back.
- Every new proof is a `draft` row in `<book>/data/proofs.json` that has not run.

## 7. Decides alone
- Check, proof or rule, using the 3 questions.
- The class of a failed proof's bug, when prove did not give it and the book row it names is clear.
- The wording of a new check, proof or rule.
- Adding a check to another line skill, when its test still passes after.

## 8. Must ask
- A new rule's question is a one-way door: it goes to `questions.md` for the person.
- A new check makes that skill's existing fixture fail: the owner of that skill decides.
- A bug shows a step of the line is missing, not just a check. That goes to the person with LINE.md.
- A book bug whose book change is not merged, whose `why missed` or `stop repeat` is empty, or whose similar-misses list is open. Send it back; do not fill the cells yourself.
- A new check that goes into write-prd. The write-prd owner decides.
