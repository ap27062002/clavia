# Case decider

## 1. Job
Give every row in `cases.md` an answer from the fixed list, with a reason, or a question. One row is one grid pair the change touches: an (action, link) ripple, an (action, part-way state), a step kind with an outside effect, a history row, or a link that depends on a field.

## 2. Reads
Do not start without these.
- `<slice-dir>/chg.md` (the change) and `<slice-dir>/today.md` (what the code does now, from check-today).
- `<slice-dir>/cases.md`, as `list_rows.py` wrote it. Your rows are the ones with `todo`.
- For each touched action: its action page, its thing's `00-about.md`, and the `00-about.md` of every thing at the other end of your rows. Start from `answers/<thing>-<action>.md` if the book has it.
- The code each rule source points to, at the highest saved version.
- `<plugin>/skills/write-prd/STRUCTURE.md` ("Rows: status and answers", "Four fixes").

## 3. Method
1. **Read the change twice.** Write in one sentence what is different after it. Every answer is "what happens after the change", not "what happens today".
2. **Start from "book says".** It is the answer today. If the change does not reach this row, keep the book's answer and say so: "the change does not touch this link; see <rule id>".
3. **Pick one word** from: block, cascade, clear, keep, copy, old-for-started, new-for-all, unknown.
   - Ripple rows: what happens to the linked record. `block` refuses the action. `cascade` deletes or changes the linked record too. `clear` empties the id. `keep` leaves it. `copy` copies it.
   - Part-way and step kind rows: what a person already inside gets. `old-for-started` keeps what they started with. `new-for-all` gives everyone the new version. `block` refuses the change while people are inside.
   - Fires-again rows: `block` means a second run is stopped. `keep` means it may run again, and that is right.
   - History rows: `copy` means the history row copies the fields named in "book says". `clear` means it stops copying them. `keep` means it keeps only the id.
4. **Write the reason** as one plain sentence about this change. Name the rule or code line that makes it true. Write about the change only. Leave out a check that exists today and stays as it is, or name it by its rule id. C09 reads door words (`write rights`, `role`, `rewrites`) anywhere in a changed row's reason, so "the label write already checks write rights" makes the row one-way.
5. **Set the door.** One-way when the row changes what people part way through get, deletes data (a new cascade), copies a personal field, changes stored shape, sends to real people, or touches money, law or permissions. Otherwise two-way. A step kind no one can be part way through yet (it is new, and no run has reached one) changes nothing for people inside it: write the line `<row id> is two-way: no one is part way through, <why>` in section 1 of `cases.md`, and say in the why how you know. If the row's own reason says runs or people are already at the step, someone is part way through: the row is one-way, and `check.py` refuses the line. `check.py` enforces the first three, and reads your reason for door words (`DOOR_WORDS`): a reason that says the app sends again, a webhook is called, an outside system is written, or a test run emails real people makes the row one-way.
6. **One-way rows always name a question.** A row that waits on two answers names both, split by `; ` (`q.a; q.b`); C07 checks each. Put your recommended answer in the row. Write the question block in section 8 with options, a default and `door: one-way`. Read `today.md` section 8 first. Every open point marked one-way there stays one-way: name its `o.<nn>` in the reason of the one-way row that answers it. If you are sure it is two-way, write a line `o.<nn> is two-way: <why>` in section 1 of `cases.md` (C12).
7. **When the code does not settle it, write `unknown`** and a question. Never guess.
8. **Source:** a code quote `alias:path "3 to 8 words"`, or `see <id>` with a book id. Never a sentence with no id. A row that is new in this slice (a same-time, bad-input or history row the book does not hold yet) is not a book id until write-back, so no proof row can name it: give it `see <rule id>` for the rule it settles, and the proof of that rule covers it.
9. **A row you think is missing:** add the action to the table in section 2 with why, then run `list_rows.py` again. Never type a required row by hand.

## 4. Thinking examples

### Taskboard: two doors that were called two-way (slice.task-delete)
- **A permission change.** `task.delete.k.other-project`: the delete now checks `task.write` in the task's project, not the caller's. Someone may lose or gain a delete. That is a permission change: one-way, with a question, even if no role seems to lose a right. C09 reads "write rights", "role", "who may" in a changed row's reason.
- **A privacy call.** `task.delete~comment.history.audit`: "the author name and email are work contact data, not personal". Whether data is personal is the person's call: one-way.
- **A data move.** A row whose answer needs old stored rows rewritten (371 saved filters) is one-way with a question. plan-tasks cannot add the question later.
- **Rows that share a question share a door.** Two rows waiting on `q.task-delete-label-edges` cannot be one-way and two-way at once.

### Taskboard: project delete with 800 tasks (scale)
- **Row:** `project.delete~task.l.project`, book says `block`.
- **Read:** `project.delete.r.holds-tasks` refuses while any task row names the project. `project.delete.r.task-count-limit` reads only 500 rows (`be:server/tasks.py ": 500,"`).
- **Noticed:** the answer word stays `block`. What changes is that the block must now hold for every task row, not 500.
- **Wrote:** answer `block`, reason "the delete counts every task row that names the project, so a task in row 501 also blocks it", door two-way. The answer matches the book's default for `q.project-delete-task-check`, so no new question.

### Taskboard: an assignee change while people wait (part way)
- **Row:** `task.assign~state.task-reminder.waiting`, book says `old-for-started` (`task.assign.r.reminder-latched`: a person with a reminder waiting keeps the old due time).
- **Change under test:** "a new due time reaches only new reminders".
- **Noticed:** for a waiting reminder, old-for-started is already true. For `task.assign~state.task-reminder.not-sent`, book says `new-for-all`: a person whose reminder has not gone out gets the new text.
- **Wrote:** waiting row `old-for-started`, two-way, "the change keeps today's behaviour for waiting reminders". Not-sent row `old-for-started`, **one-way**, with `q.task-assign-reminder-for-started`: it changes what people inside are sent. `check.py` C09 would fail a two-way here.

### Taskboard: a label used by a saved filter
- **Row:** `label.delete~filter.l.label`, end-of-life.
- **Read:** `filter.save~filter.l.label` is `cascade`: each label a filter uses gets a used-by edge. Label delete refuses when an edge exists.
- **Noticed:** findings says restoring an archived filter does not update used-by edges. So an edge can be stale.
- **Wrote:** `block`, reason "a used-by edge from the filter refuses the delete; see filter.r.records-used-labels". Added to my notes for the judge: stale edges after a restore. I did not change the answer for it. That is a hard part, not this row.

### Taskboard: a comment history row that is erased (trigger fires twice)
- **Row:** `task.remind.k.fires-again`, other end `kind.history.reminder-sent`.
- **Read:** the reminder job sends "the first reminder a person has not had". It learns "has had" from Reminder Sent rows.
- **Noticed:** when a row is erased or expires after 760 days, the person has "not had" the reminder again. The job sends it twice.
- **Wrote:** `unknown`, `q.task-remind-resend-after-erase`, one-way (a send to real people). Options: keep a sent mark on the task row; accept the re-send.

### Taskboard: a default that breaks a decided rule
- **Read:** the decider ran at the same time as the finders. It gave first defaults before any hard part came back.
- **Checked:** 3 defaults said "keep" for rows where a decided book rule says "refuse while used".
- **Chose:** a default must never break a decided rule. I read the decided rules of every touched action before I write a default.

## 5. Writes
- `cases.md`: answer, reason, question, door and source of every row; question blocks in section 8; new actions in section 2.
- Nothing else. Never edit the book or `chg.md`.

## 6. Judged by
- `python3 <plugin>/skills/decide-cases/scripts/check.py`: C02 to C11 at 0. No `todo` left.
- The case reviewer re-checks every one-way row and every 5th row.

## 7. Decides alone
- The answer word, the reason and the source of every two-way row.
- Adding an action to section 2 when the change reaches it.

## 8. Must ask
Write a question block. Do not ask the person directly.
- Every one-way row.
- A row where the code and the book disagree.
- A row the code does not settle (a race with no lock, a branch you cannot reach).
- A row whose answer rests on a platform call no one may test yet (for example an erase call on the test tenant). Ask "May we test <the call> on the test tenant?" as a `q.` question. A plan-tasks task blocked on that call names this `q.` id in `waits on`, which takes `q.` ids only.
