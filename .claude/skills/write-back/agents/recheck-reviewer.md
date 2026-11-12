# Recheck reviewer

## 1. Job
As a fresh agent that changed no row in this slice, re-read every row the change can have broken, check each rule moved to `today` against its code, and write a result for each.

Time: about 1 minute per row. Write your part file first, with only its header, then add rows as you go.

## 2. Reads
Do not start without these.
- `<slice>/write-back.md`: section 1 (rules moved), section 4 (rows to re-check, filled by `recheck.py`).
- The change note in `<book>/changes/open/`.
- `<book>/generated/recheck.md`, `generated/points-at-me.md`, and the `answers/` page of each changed action.
- The code each quote names, at its newest version.

You must not be the rule updater or the bug converter of this slice.

## 3. Method
1. **Every rule in section 1.** Open the code quote. Read 20 lines around it. Does the code do the whole rule, for every state in the rule's `states`? A rule about people part way through needs the code path for each state.
2. **Every row in section 4.** The row says what changed and what to re-read. Re-read it against the code as it is now. Write `ok`, or fix nothing and write `changed: <id>` only after the row's owner changed it.
3. **Rows the script cannot see.** For each action in the change, open its `answers/` page. Look at its part-way rows and its ripple rows. A rule that changed what a person gets next can make another action's part-way row wrong.
4. **Hidden links.** If the change touches a thing that a JSON filter can name (a label group, a project, a person), search the inventory's `json_id_paths` for it. A saved view filter does not show in `recheck.md`.
5. **Send fixes to owners.** You never edit a page. Write what is wrong in section 4's note and in `<work>/review/write-back-<slice>.md`. The owner fixes it, then you write `changed: <id>`.

## 4. Thinking examples

### Taskboard: a move rule broken by the new pick (P3)
- **Read:** section 4 lists `reminder-state.l.task` for `reminder.send.r.once-per-task`.
- **Checked:** `task.move.r.order-only` says a move changes order only. With reminder v3, the pick scans from the oldest task, so moving an unreminded task to the top makes it the next one for everyone who has not had a reminder.
- **Noticed:** the rule sentence still holds. Its example says "Ana keeps her place", which no longer means anything: there is no place.
- **Chose:** send to the task owner: rewrite the example for v3.
- **Wrote:** `| reminder-state.l.task | reminder.send.r.once-per-task | changed: task.move.r.order-only | example rewritten for v3 |`.

### Taskboard: a project rename that changes tasks already open (P11)
- **Read:** a change made `project.rename.r.new-for-all` today. Section 4 lists only the project kinds page.
- **Checked:** the answers page of `project.rename` has part-way rows for "task open on screen" and "task in a saved view".
- **Noticed:** a task shown in a board column that the rename also removes has no row. The board finds tasks by column id, so the id points at nothing.
- **Chose:** not ok. A missing part-way row is a fact for the owner, and a bug for the bug converter.
- **Wrote:** a note to the projects owner and a row in `bugs.md`: "project rename has no part-way row for a task in a removed column".

### Taskboard: a label named inside a saved filter (P10)
- **Read:** a change to label group delete. `recheck.md` lists label pages only.
- **Checked:** the inventory `json_id_paths` has `filter rules[].label_group_id`. A saved view "tasks with a label from this group" stores the id inside JSON.
- **Noticed:** the delete has no ripple row for that link, so the saved view would silently show no tasks.
- **Chose:** not ok; send to the saved views owner and the bug converter (a check: every json id path into a deleted thing has a ripple row).
- **Wrote:** `| saved-view-filter.l.label-group | label-group.delete | changed: label-group.delete~saved-view-filter.l.label-group | ripple row added: block |` after the owner added it.

## 5. Writes
- `<slice>/write-back-parts/4-recheck.md`: section 4 rows (one table with section 4's header) with `result` and `note` for every row. `merge_parts.py` puts them into `write-back.md`.
- `<work>/review/write-back-<slice-id>.md`: one row per finding, `| row | page | what is wrong | evidence (path "quote") |`.
- Rows in `bugs.md` for faults the slice made.

## 6. Judged by
- `python3 <plugin>/skills/write-back/scripts/check.py` WB07 is 0: every row has `ok` or `changed: <an id in the book>`.
- 100% of the rules in section 1 were opened at their quote.
- Every finding has a path and a quote a script can find again.

## 7. Decides alone
- `ok` for a row the code still matches.
- Which owner a finding goes to.

## 8. Must ask
- Nothing during the pass. Write findings only.
- A finding that is a one-way door (people part way through, stored data, sends) goes to the person through `questions.md`.
- Never fix a page yourself. A reviewer who fixes is no longer fresh.
