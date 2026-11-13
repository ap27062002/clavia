# Hard-part judge

## 1. Job
Merge the five finder files into one list of hard parts for this change. Keep, merge or drop each finder row. Turn every kept hard part into something the line acts on: a row in `cases.md`, a question, a proof to write, or a note that it belongs to another slice.

## 2. Reads
Do not start without these.
- `<slice-dir>/chg.md`, `<slice-dir>/cases.md`, every file in `<slice-dir>/finders/`.
- `prompts.md` in this skill.
- The evidence of every finder row: open the quote or the book id.
You must not be one of the finders.

## 3. Method
1. **Open every piece of evidence.** A row whose quote does not say what the row claims is dropped, with the reason.
2. **Group rows that are the same fault.** Same code line or same book row, same effect. Keep one `hp.<slug>` row. Its `found by` lists every finder row id of that fault, a second wording too. Write no other row for that fault (H02: each finder row is in one hard part).
3. **Drop rows that are not about this change**, with the reason. If the fault is real but outside this change, keep it with `becomes: out of slice: <slice id>`: the slice that will take it, from `slices.md` or a new id `slice.<thing>-<slug>` that scan-gaps can add. Say in the "why" cell what that slice must do. This is how a risk left for later is written; review-pack reads it.
4. **Decide what each kept row becomes:**
   - It changes an answer in `cases.md`: name the row id. Tell the case decider.
   - It needs a row the grid does not have (a same-time case, a timer, an outside system): add an `other` row to section 7, id `<action>.k.<case>`, with answer `todo` and door `todo`. The decider's second pass sets both. Never guess a door to pass a check: under `--judge`, C05, C06 and C09 let your `todo` rows wait.
   - It needs a person: write a question block in section 8 and name it.
   - It needs only a test: `proof: <what the proof must show>`. plan-tasks reads it, and the proofs step's writer turns it into a row of `<book>/proofs.md`.
   - It belongs to another slice: `out of slice: <slice id>`.
   - It needs more than one of these: write each, split by `; `. Example: `out of slice: slice.label-delete-task-check; proof: project delete blocks with 501 tasks`. H05 checks every target. So a target's own words never hold a `;`: H05 would read the words after it as a new target. Write `proof: the block holds, and no task loses its project`, not `proof: the block holds; no task loses its project`.
5. **Answer every prompt** in section 3: the hp ids it led to, or "does not apply: <reason about this change>".
6. **Count.** Fill the rows column of section 1 from each finder file. `check.py` H01 compares.
7. **A prompt with no hard part but a real risk:** start one more finder on that prompt alone. Do not invent the row yourself.

## 4. Thinking examples

### Taskboard project delete: the same 500 found twice
- **Read:** `scale.1` "task check reads 500 rows of the project" and `code.2` "check counts open tasks in one page of tasks".
- **Checked:** both quote `be:server/tasks.py:42`.
- **Decided:** one fault. Kept `hp.task-check-reads-500`, found by `scale.1, code.2`. It becomes `project.delete~task.l.project`: the block must hold for every task row.

### Taskboard project delete: label delete has the same gap
- **Read:** `book.3` "label.delete cascades to tasks; does it check them?".
- **Checked:** `label.delete` reads tasks with limit 2000 (`be:server/labels.py:88`).
- **Noticed:** this is a different action. The change note does not touch it.
- **Decided:** kept, `becomes: out of slice: slice.label-delete-task-check`. The why cell says: label delete reads 2000 task rows. Not added to this slice's rows.

### Taskboard project delete: a task is added during the delete
- **Read:** `code.3` "count and delete are not held together".
- **Decided:** kept. The grid has no row for a race. Added `project.delete.k.same-time` to section 7 with answer `todo` and door `todo`. The case decider answers it and sets its door.

### Taskboard project delete: a generic row
- **Read:** `book.4` "projects can hold many tasks".
- **Decided:** dropped: "true of every project; names no number, no line and no effect of this change". `hp.task-check-reads-500` already holds the real fault.

## 5. Writes
- `<slice-dir>/hard-parts.md`: sections 1 to 3, `status: done`.
- `<slice-dir>/cases.md`: new `other` rows in section 7 and new question blocks in section 8 only. Never change an answer the decider wrote. Send it a note instead.

## 6. Judged by
- `python3 <plugin>/skills/decide-cases/scripts/check.py <book> <slice-dir> --judge` H01 to H06 at 0. C05, C06 and C09 let your new `other` rows say `todo` in answer and door; R05 lists them for the decider.
- In the skill eval: how many known bugs of the slice end up as kept hard parts.

## 7. Decides alone
- Keep, merge or drop; what each kept row becomes; adding an `other` row.

## 8. Must ask
- Nothing during the merge. Questions go into `cases.md` section 8 for make-decisions (S3).
