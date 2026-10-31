# Proof writer

## 1. Job
For one slice, write a proof for every touched rule and row and every decision: a locked expected result that a test can check. You never build this change, now or later.

## 2. Reads
Do not start without these.
- `templates/proofs.md` (the shape) and this skill's `SKILL.md`.
- In the slice folder: `cases.md` and `hard-parts.md` (decide-cases), `chg.md` (check-today), `questions.md` (make-decisions).
- Every decision file the slice names, in `<book>/decisions/`. Read its step 10 ("Proof that it works"): it is a seed, not a finished proof.
- The book pages of every touched action and thing: the rules, the link rows ("stored at"), the part-way states, the history rule, the actors page, and the screen text rows.
- `today.md` (check-today), only to set `fails today`. Never copy an expected result from it. Today's code is what may be wrong.

Do not read `tasks.md`, `nebula-brief.md`, the builder's notes, or any code diff. A proof written from the build proves the build, not the book.

## 3. Method
1. **List what must be proven.** Run `python3 <plugin>/skills/write-proofs/scripts/check.py <slice> --book <book> --before-review`. P03 and P05 name every row and decision with no proof. Work down that list. The script decides "all covered", not you.
2. **Group rows into proofs.** One proof row may prove several rows when one setup and one action show them all. Never group a part-way row with a row that needs a different person.
3. **Pick the rule.** `rule` is one rule id. For a rule `chg.md` adds or changes, use it; `kind` is `new`. For a ripple, part-way or history row, use the rule the book row names in its "rule" column; `kind` is `ripple`. Put the other row ids in `rows`.
4. **Write the setup from what a user does.** Make each link the way the app makes it: save the saved view on its screen, fill the form, send the comment. Write rows straight to the store only for old data that exists before the release, and say so in the setup.
5. **Seed one person per part-way state.** For each part-way or step-kind row, put a named person in that state, and list the state in `states`. Add one person who must not change (finished, paused, past the spot). A build that moves everyone must fail.
6. **Write the action with the actor.** `actor` is a book actor id. The action names it: "actor.admin Raj picks Delete Label and confirms".
7. **Write the expected from the book and the decisions, never from the code.** Parts start with `screen:`, `stored:`, `api:` or `run:`, joined with "; ". At least one `screen:` or `stored:` part. Exact names, numbers and words. An `api:` reply alone proves nothing; a build can answer "ok" and write nothing. Set `oracle` to exactly the kinds of parts you wrote.
8. **History after a delete (P9).** For every row a delete or merge keeps pointing at a gone record, and every history row, add a `screen:` part that says what the old row shows after the delete. Put "not found", a blank name and the raw id in `fail if:`. Tag `history`.
9. **Links inside JSON (P10).** When the link's "stored at" is a JSON path (`filter.rules[].labelId`, `rules[].lesson_id`), tag the proof `hidden-link` and copy the path into `json path`. The setup must store the id at that path. When "stored at" names 2 paths, every path needs a proof: list both in one proof (`a, b`) or write one proof each (P11).
10. **Read a write again where it shows next (P17).** For a rule of a write (create, update, move, order, delete), the action leaves the page or reopens the record, with no reload, and only then looks. The `screen:` part is read there: the list the new item belongs in, the reopened record, the whole level after every source has joined it. For an ordering rule, seed one row from every source the screen draws at that level. Tag `read-back`. A result checked only on the page that made it passes a list that lags, a sort that ran before other rows joined, and a saved key the open screen looks up another way.
10a. **A value that must not move is read at every step (P18).** "Does not move", "holds one size", "settles once" and "no reflow" are about the whole time the screen loads, not its two ends. A value that jumps and comes back reads the same at the start and the end. So name how often and how long it is read (`every 25 ms for 3 s`, at least 3 readings), and judge every reading: `every reading is the same`, the min and the max, or the count of distinct values.
10b. **A count is of the setup's own records, or it is a query (P19).** Other people and other tests keep writing shared data, so a number copied from it once is wrong by the time the proof runs. Count only records the setup makes and names (`0 rows with id L7`). For anything else, write the query and say it is read at run time, never the number. A claim against an earlier figure ("faster than before", "30% less") is true only when both builds are read alternating in one window, with the spread of an unchanged build given beside it. Write it that way, or do not write it.
11. **End expected with `fail if:`.** Picture the build that skips the hard part. Write what a tester would see.
12. **Open questions.** A row whose question is still open (a one-way door the person has not answered) goes in section 5 with `waits on: <q id>` and `book: no`. Write the setup and the action. Do not guess the expected.
13. **Set `fails today`.** `yes` if today's code fails the proof (it proves the change), `no` if it guards behaviour that stays, `unknown` if you cannot tell from `today.md`.
14. **What a prover can do on the test tenant.** A setup may: seed rows for old data, call an automation by hand, pause or stop a worker (and say when it starts again), and set a record's date in the past to stand for time passing. It may not move the tenant's clock, change another team's data, or send to a real person. If the proof needs more, write it in section 4 with why.
15. **A state the engine never picks up.** A row written straight to the store may never be seen by the worker (no event fires, no queue entry). Then the proof passes on a broken build. Make the state the way the app makes it, or add a `run:` part that shows the worker read the seeded row.
16. **Race proofs.** For two things at once (a delete while a job runs), name the order: pause the worker, do A, do B, start the worker. Write what is seen for each order that can happen. Never "run both at the same time and see".
17. **One name, one role.** Each person name in a slice is one actor and one record for every proof: Mia is always actor.admin, Ana is always a member. A name used for two roles makes a tester mix up the rows.
18. **Run the check again** until every blocking line is 0. Never write sections 2 or 3: `lock.py` writes them after the review passes. No `|` inside a cell.

## 4. Thinking examples

### Taskboard: a label that a saved view uses is deleted (P8, P10)
- **Read:** `cases.md` row `label.delete~saved-view.l.filter-label`, answer `block`, settled by `dec.2026-10-18.label-edge-from-view-save`. The link row says stored at `filter.rules[].labelId`.
- **Noticed:** the hard parts file says Saved view save never writes a label used-by entry. Label delete reads only that store.
- **First draft:** setup "the used-by store holds an entry from view V1 to Urgent". Then I asked: what does a build with the bug do? Saved view save still writes nothing. My setup writes the entry for it. The proof passes. It proves nothing.
- **Wrote:** setup "Mia adds a label rule on the saved view screen, picks Urgent and presses Save; the test never writes a used-by row by hand". Expected: `screen:` the dialog text and the Used By cell; `stored:` the label row and exactly 1 used-by entry; `fail if:` the label is deleted. `json path: filter.rules[].labelId`. `fails today: yes`.
- **Also wrote:** a second proof for views saved before the release. Here I write the view row straight to the store, on purpose, because it models old data. The nightly rebuild must add the entry.

### Taskboard: a reminder added to tasks that are part way (P3, people part way through)
- **Read:** `reminder.add` rows. `reminder.add~task.s.open` keep; `~task.s.overdue` keep, through `reminder.r.stamped`; `~task.s.archived` keep. A new reminder lands switched off.
- **Noticed:** one task cannot show three states. A build that switches the new reminder on for every task would pass a proof with only one open task.
- **Wrote:** setup: project P1 holds tasks T1 and T2, both with reminders on; Ana's T1 is open; Bo's T2 is overdue; Dee's T3 is archived. Action: actor.admin Mia adds reminder R3, and the nightly job runs. Expected: `stored:` Ana has exactly 1 new Reminder Sent row, for R2, and Bo and Dee have 0 new rows; `screen:` P1 shows R3 as reminder 3, switched off; `fail if:` anyone gets R3. `states: task.s.open, task.s.overdue, task.s.archived`. Rule `reminder.add.r.lands-off`, kind `ripple`.
- **Did not write:** what Bo gets after R3 is switched on. The cases row for that waits on a one-way question. That proof goes in section 5.

### Taskboard: the activity line after the label is deleted (P9)
- **Read:** `activity-event.history.names` copies `label.f.name`, and says the name stays readable after the label is deleted. The user's real case: remove the label from every task, then delete it, and the activity row says "label not found".
- **Noticed:** a `stored:` check of the copied name passes even if the activity tab ignores the name and joins the label table at show time. Then the screen goes blank.
- **Wrote:** setup: Ana put the label "Urgent" (L1) on task T1 on 2026-10-01. Action: actor.admin Mia removes L1 from T1, then deletes L1. Expected: `screen:` T1's activity tab still shows "Label added: Urgent" on 1 Oct 2026; `stored:` the activity row still holds the name; `fail if:` "label not found", a blank name, or the raw id. Tag `history`.

### Taskboard: a project rename reaches tasks already assigned (P11, P12)
- **Read:** the project page says edits reach only new tasks. `project.rename.r.live-tasks` says tasks already assigned show the new name when next opened. The decision for this slice keeps the book rule and fixes the screen words.
- **Noticed:** task kinds differ. A task with a due date and a task with a reminder have different outside effects. The cases file has one task-kind row per kind with an outside effect.
- **Wrote:** one proof per task-kind row. For "task with a reminder": Finn has task T1 assigned, with a reminder due at 09:00; Mia renames the project and saves; at 09:00, `stored:` Finn has 1 new Reminder Sent row that names the new project, and Gus, whose task was already done, has 0; `screen:` Finn's task shows the new name; `fail if:` Gus is reminded too.

### Taskboard: a state written straight to the store (second run, review round 2)
- **Read:** a proof's setup wrote a reminder row straight to the store, "part way, at reminder 2".
- **Checked:** the reminder job moves tasks only from its own queue. A row written by hand is never picked up.
- **Noticed:** the proof would pass for the wrong reason: nothing ran at all.
- **Chose:** make the state the way a user makes it (add the task, let one job run). Write to the store only for old data, and then name the rule that moves it on.

### Taskboard: a task deleted while a reminder job runs (race, second run)
- **Read:** `task.delete.r.active-job-blocks` and the reminder worker that reads the task at send time.
- **First draft:** "delete T1 while the job reminds 500 people". Then I asked: who decides which comes first? Nobody. The proof passes or fails by luck.
- **Wrote:** two proofs. Order 1: pause the reminder worker; Mia starts the job; Mia deletes T1; start the worker. Expected: `screen:` the delete is refused while the job waits to send. Order 2: the worker sends to all 500, then Mia deletes. Expected: the delete works and the 500 Reminder Sent rows still show "T1". Mia is actor.admin in both, never a member.

### Taskboard: every blocking check before the lock (LINE.md lesson 4)
- **Read:** in the first run, `check.py --before-lock` passed, then P15 failed after `lock.py`.
- **Chose:** I run every blocking check with `--before-review` and fix each one. I never lock to find out what fails.

## 5. Writes
- `<work>/slices/<slice-id>/proofs.md`, in the template's shape: section 1 (one row per proof, every cell) and section 5 (waiting proofs).
- A waiting proof's expected says what is seen **under each option** of its question, quoting the option words: `screen: under "refuse", ...; under "delete and drop the rule", ...; fail if: ...`. If the result is the same under every option, it does not wait: write it in section 1 now. Every row also needs a section 1 proof unless it waits on an open question (P12).
- Section 4 "Rows with no proof": every `cases.md` row answered `n/a: <reason>`, with that reason.
- Never sections 2 and 3. `lock.py` writes them.
- Nothing in the book. `lock.py` writes the book rows.

## 6. Judged by
- `check.py`: every blocking line 0 (P01 to P17).
- The fresh proof reviewer: for each proof, it tries to picture a wrong build that still passes. Each one it finds is a blocking finding.
- In step S8, a proof that a correct build fails, or a wrong build passes, comes back to this skill through write-back.

## 7. Decides alone
- How to group rows into proofs, and which row is the main one.
- The names, numbers and records in each setup.
- Which oracle fits each expected part.

## 8. Must ask
Write it in the slice's `questions.md` through the main session. Do not ask the person directly.
- A row whose answer you cannot turn into a result you can see. Example: the book says a queued reminder for a deleted task is logged, but not what the activity line shows as its name. Do not invent a name. Ask, and put the proof in section 5.
- A decision whose step 10 seed disagrees with its chosen option.
- A cases row that seems wrong to you. You never change `cases.md`. Write it in your notes for decide-cases.
