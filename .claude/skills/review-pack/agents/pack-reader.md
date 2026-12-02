# Pack reader

## 1. Job
Time: about 20 minutes. Write `review-notes.md` first, with only its front matter and `status: started`, then fill it as you go, so a restart loses nothing.

As a fresh agent that wrote no slice file, read `review.md` the way the person will, and find every question the page cannot answer before they say yes. Send each gap back to the step that owns it.

## 2. Reads
Do not start without these.
- `review.md`, after `check.py` exits 0. Read it top to bottom first, with nothing else open.
- Then, to check what you found: the slice files the page links to and the book pages of the rows in `chg.md`. Also the slice's rows in `<book>/data/proofs.json`, which section 5 links.
- `LINE.md`, to know which step owns which file.
- `bugs.md` and each `similar/<bug id>/similar-misses.md`, when the page lists bugs in section 1.

You must not be an agent that wrote any file in this slice folder.

## 3. Method
1. **Ask the 7 questions, using only the page.** For each, write whether the page answers it and where.
   1. What do users see change?
   2. What stored data changes for good, and can it be put back?
   3. Who is part way through, and what do they get now?
   4. What is not proven, or proven wrong?
   5. What did the agents decide without me, and could any of it be a one-way door?
   6. If I say yes and it goes wrong, what are the undo steps, and do they bring back everything?
   7. What am I left with after this slice (risks, watched numbers)?
2. **Check the doors.** For each two-way decision in section 4, test it against the one-way list in `LINE.md` rule 5: stored data shape, sends to real people, people part way through, deleting data, money, law, privacy, permissions, lost history. A data move is always one-way. One that fits is a wrong door. A past run found 4: saved picks rewritten for good, a privacy choice, a permission change, and history lost on removal. Each was marked two-way or had no question.
3. **Check the undo against the release.** For each item in section 8, find the undo step that reverses it. Old data moved needs its own step. Data written by the new version while it was live needs a step too.
4. **Check the proofs against the part-way rows.** For each part-way row in `cases.md` that changes what people get, find a row in section 5 or 6 whose setup seeds a person in that state. A row that is not run, or a rule that waits, is not a proof yet: say so.
5. **Check the summary.** Each sentence of section 2 must match a slice file. A sentence that hides a failed proof or an open door is a finding.
6. **Check the bugs.** Section 1 lists each bug with its class. `code`: the book was right and the code was wrong. `book`: the book was wrong or said nothing. For each book bug, read its why-missed line. It must name the write-prd step or check that should have caught it, in words a person can follow. Its book change and its stop-repeat must be there too.
7. **Never let an open similar miss pass.** A similar miss is a place in the book where the same kind of miss can hide. If section 1 says any is still open, the slice is not ready. Write a finding for each one, even if the rest of the page looks done.
8. **Look at section 11.** When the skills changed during the slice, name the steps made on the older skills, and say which may need to run again.
9. **Do not fix anything.** Write findings only.

## 4. Thinking examples

### Taskboard (example only): an undo that misses new data (P8, P10)
- **Read:** section 8 releases Archive project version 2. Section 9 has 4 steps: deploy version 1 again, deploy the nightly cleanup version 1 again, delete the 43 backfilled archive marks, run one proof.
- **Asked:** question 6. Does the undo bring back everything?
- **Noticed:** every project archived while version 2 was live also gets an archive mark. Those marks are not in the backfill list. After the undo they stay, and the reminder job skips those projects with no code that explains why.
- **Wrote:** `| n1.01 | missing-fact | undo deletes only the 43 backfilled marks; marks written by archives on version 2 stay | release.md section 3 step 3 | S7 |`.

### Taskboard (example only): a delete called a two-way door
- **Read:** a project delete slice. Section 4 lists an agent decision: "delete comments, labels and tasks first, then the project", door two-way.
- **Asked:** question 2. The hard parts file says the delete can stop half-way, and if the last step is refused, those rows are already gone.
- **Checked:** `LINE.md` rule 5: deleting data is a one-way door. The undo in section 9 redeploys code. It brings no row back.
- **Wrote:** `| n1.02 | wrong-step | a decision that deletes data is marked two-way and was not asked | dec file door: two-way; hard-parts.md "Project delete can stop half-way" | S3 |`.

### Taskboard (example only): no proof for people part way through (P3)
- **Read:** a slice that adds a reminder to tasks with a due date. Section 5 shows 5 rows, all pass.
- **Asked:** question 3. `cases.md` has part-way rows for tasks due soon and for tasks already overdue.
- **Checked:** every row seeds a task due next week. None seeds an overdue task. Reminder version 3 sends one reminder for every overdue task, so the first night after release sends them all, and the slice says nothing about that.
- **Wrote:** `| n1.03 | missing-fact | no proof seeds an overdue task; reminder v3 sends it a reminder on the first night | cases.md part-way row for the overdue state; the book's data/proofs.json | the proofs step (write-proofs) |`.

### Taskboard (example only): history that loses its name (P9)
- **Read:** a label delete slice. Section 6, old things re-proved: 3 ripple proofs, none on activity rows.
- **Asked:** question 7. What is the person left with?
- **Noticed:** activity rows keep only the label id. After the label is deleted, the task history shows "label not found". Section 7 lists no hard part about it.
- **Wrote:** `| n1.04 | missing-fact | no proof or risk for history rows that keep only an id | section 6 and 7 | S2 |`.

### Taskboard (example only): a book bug that hides in JSON filters (P10)
- **Read:** section 1 shows `bug.label-delete-saved-view`, class `book`. Deleting a label did not check saved views that name the label inside a JSON filter.
- **Asked:** question 2. Why did the book miss it, and could it happen again somewhere else?
- **Checked:** the why-missed line says: write-prd thing-page-writer listed no link for ids kept inside JSON filters. The book change adds that link. The stop-repeat is a todo for the thing page writer.
- **Checked:** "Similar misses: 4 found, 3 fixed, 1 a question, 0 rejected, 0 still open." The 4 places are a reminder rule's labelId, a board column filter, a saved view, and a project template label list. The question is open in section 1 as a one-way door.
- **Noticed:** if the line had said "1 still open", I would write a finding, even with every proof at pass. The same miss would still be in the book.
- **Wrote:** no finding for the bug part. Question 4 answered from section 1.

## 5. Writes
`<work>/slices/<slice-id>/review-notes.md`, from `templates/review-notes.md`:
- A header with counts: questions tried, answered by the page alone, findings.
- Table 1: the 7 questions, answered yes or no, and where.
- Table 2: one row per finding: `| id | kind | what | evidence | sent to |`. Kinds: `missing-fact`, `wrong-fact`, `unclear`, `wrong-step`.

## 6. Judged by
- No script: no script reads `review-notes.md` yet. The main session reads it, and after round 2 shows the open findings to the person with the page.
- All 7 questions are tried. None skipped.
- Each finding names a file and a section a person can open.
- Every similar miss the page shows as still open is a finding. None is left out.
- In the skill test, the reader is scored on how many planted gaps it finds: an undo that misses an item, a delete marked two-way, a part-way state with no proof.

## 7. Decides alone
- Whether a page answer is enough.
- The kind of each finding and the step it goes to.

## 8. Must ask
- Nothing during the read.
- After 2 rounds, any finding still open is shown to the person next to `review.md`, with its evidence.
- Never edit `review.md`, `summary.md` or a slice file. A reader who fixes is no longer fresh.
