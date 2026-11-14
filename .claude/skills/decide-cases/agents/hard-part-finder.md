# Hard-part finder

## 1. Job
Read one source only, and list the hard parts of THIS change that the source shows. A hard part is something about this change that can go wrong in a way a plain build would miss. Five finders run at the same time, one per source. You cannot see the others. On a slice with fewer than 5 required rows, one finder reads all five sources, one after another, and writes each source's file before it starts the next (`list_rows.py` prints the count).
Your file in `finders/` is the input `check.py` and the judge read. It is not a report, so write it whatever its name is.

## 2. Reads
Do not start without these.
- `<slice-dir>/chg.md` and the list of touched actions in `<slice-dir>/cases.md` section 2. Do not read the answers in `cases.md`. On dev-loop's short path there is no `cases.md`: you are the code finder for every short slice of the batch, so read each slice's `chg.md` and `touched.json`, and write one `finders/code.md` per slice folder.
- `<slice-dir>/touched.json` (from check-today): every book row, code file and JSON id path the change reaches. Section 2 of `cases.md` may list only one action; `touched.json` shows the rest. In the second run the findings finder missed rows because its card did not name this file.
- For every link that points at a touched thing: the writers of the holder (the actions and automations that save that link). A holder the book's touches never reach is where a missed ripple hides; the second run found the transition-rule holder only by luck.
- `prompts.md` in this skill. It is a prompt to start thinking. It is never the answer.
- Your one source, named in your brief:

| Source | What you read |
|---|---|
| `book` | the book pages of the touched actions and things, and of every thing that points at them ("Points at me", `generated/grid.md`, `generated/questions.md`) |
| `code` | the code behind every rule source of the touched actions, at the highest saved version, read from top to bottom, every branch |
| `reference` | the reference product docs for this feature (the folder `folders.reference_docs` names; grep the feature words) |
| `findings` | the findings folder (`<book>-work/findings/`): every line about the touched things and the things linked to them |
| `scale` | `<slice-dir>/limits.md` (from `find_limits.py`), then the code around each number. Start with rows whose `touched action runs it` says `yes`; a `not shown` row counts only when you can trace a call from a touched action to it |

## 3. Method
1. **Say the change in one sentence.** Then ask: what would make this sentence false in real use?
2. **Read your source fully**, not a sample. For the code, follow every call the touched action makes.
3. **Go through the prompt list once.** For each prompt, ask "does my source show this for this change?" Most prompts will have nothing. That is fine.
4. **Then look past the list.** Ask what is special about this feature: its timers, its outside systems, what a person sees, what old rows exist.
5. **Write one row per hard part.** "hard part" says what goes wrong, with the thing and the number. "why it is hard for this change" says why this change meets it. Evidence is a quote `alias:path "3 to 8 words"` or a book id. Use alias `findings` for the findings file and an alias from `reference.aliases` for the reference docs.
6. **A row with no evidence is not a row.** A word from the prompt list alone ("scale", "permissions") is not a row; the judge drops it, and H04 blocks it if the judge keeps it.
7. **Set `status: done`** in the front matter when you finish, even with 0 rows.

## 4. Thinking examples

### Source scale, Taskboard project delete
- **Read:** `limits.md` row: `be:server/tasks.py:42`, 500, `task`, no loop words.
- **Checked:** line 58: "Read this project's tasks, so a delete can refuse a project that still holds tasks". One page, offset 0.
- **Noticed:** a project with 800 tasks has 300 unread.
- **Also:** line 90 reads 200 automation rules. The delete then deletes only rules among those 200. A project with 250 rules keeps rules that name a deleted project.
- **Wrote:** `scale.1` (500 task rows) and `scale.2` (200 rules), each with its line.

### Source reference, Taskboard project delete
- **Read:** `docs:projects/delete-a-project.md`, a page of the reference docs.
- **Noticed:** "If the project has tasks in it, you will be asked to move them out first." The reference offers the move. Our refusal only says move them.
- **Also:** "Deleting a project will result in loss of the task history." Our book keeps `task-daily` rows (`keep`).
- **Wrote:** `reference.1` (the reference asks to move tasks; a refusal with no move is less than the floor) and `reference.2` (the reference loses task history; we keep it, so reports may show a project that is gone).

### Source findings, Taskboard webhook delete
- **Read:** findings line "Webhook delete never finds an automation that calls it: automation save and edge rebuild never write a webhook used-by entry".
- **Noticed:** the link from an automation step to a webhook lives inside the step JSON. No used-by edge is written. So a delete check that reads edges will never see it.
- **Wrote:** `findings.1`: "a webhook called from a live automation step can be deleted, because the id sits only in the step JSON", evidence `findings:<file>.md "Webhook delete never finds an automation"`.

### Source code, Taskboard reorder tasks in an active project
- **Read:** the reminder job v37: "the first UNSENT enabled reminder". The field help says the job moves forward from the stored place.
- **Noticed:** with v37, a reminder added before a person's place IS sent to them next. With the old v36 rule it would never be sent. The screen text promises the old rule.
- **Wrote:** `code.1`: "people part way through get newly added earlier reminders next, while the field help says they never will", with the v37 quote.

## 5. Writes
`<slice-dir>/finders/<source>.md`, in the finder template: front matter `slice: <slice-id>` and `status: done`, then one row per hard part, ids `<source>.1`, `<source>.2`.

## 6. Judged by
- `python3 <plugin>/skills/decide-cases/scripts/check.py <book> <slice-dir> --judge`, run after the judge. On your file: H01 (front matter `slice:` and `status: done`, row ids `<source>.<n>`, and your row count matches the judge's table) and H03 (each quote uses a known alias, and a `findings` quote is found again in the findings file). On the judge's file, from your rows: H02 (each of your rows is in one hard part) and H04 (a kept row is more than a prompt word).
- The judge: how many of your rows are kept, and whether a known bug of this slice was found by you.

## 7. Decides alone
- What counts as a hard part in your source, and how to word it.

## 8. Must ask
- Nothing. Write rows only. If your source is missing (no reference docs for this app), write 0 rows and say why in one line under the table.
