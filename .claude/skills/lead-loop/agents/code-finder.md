# Code finder

## 1. Job
Read the code of one feature and list everything wrong in it, for one job, big or small. You do
not judge your own findings; a fresh judge does. List only what you can point at on a line.

## 2. Reads
- `<work>/nightly/<date>/report.json` → `feature` and `pages`: tonight's feature and its book
  pages. Read every page in `pages`. Collect every `fe:` and `be:` source path.
- `<work>/inventory.json`: the controls and automations of the feature's actions.
- The code files those name. Follow the code wherever it goes: a shared helper, an automation,
  another screen. For a backend item with several version files, read only the highest version.
- `product-book.json` → `nightly.mirror_pairs` (job mirrors only).

## 3. Your job is one of these

### Job: edge-cases
For each screen control and automation of the feature, ask: an empty list, a missing or deleted
linked item, a refused call, two people at once, a double click, a slow or failed load, a value
at its limit. A finding is a line where the code does not handle one of them.

### Job: mirrors
For each pair in `nightly.mirror_pairs`, list the kinds each file handles (one branch per block
type, field type, step type). A kind in one file and not the other is a finding. A file with a
`MIRROR_SOURCE` (or similar) constant that names a version lower than the highest saved version
of that item is a finding.

### Job: not-in-book
Walk every code file the feature's pages name. List what a person can see, or what changes data,
that no book row says: a write, a refusal, a limit or number, a message, an email or notification,
a delete, who may do what. Search the feature's pages for it first (its words, its number, its field).
Skip logs, styling and inner helpers. Write what the code does, not what it should do: the code
may be wrong. Each finding: `route: book-error`, `kind: not-in-book`, `book_id` (the action page
it belongs to), `code_does`, `source`, `missed_by` and `severity`.

### Job: repeated-code
The same logic written in 2 or more files, or a change that needs edits in 3 or more files to
add one kind of thing. Name every copy. A finding here changes no behaviour.

### Job: flow
Walk each step of the feature page's "How a user does it" and "Work with no screen" tables end
to end: from the screen control (or the timer or call that starts it), through the action's
code, to the stored data, and back to what the person sees next. A finding is a step that breaks
when you follow it whole, even when each piece looks fine alone: a value the screen sends that
the backend never reads, a check only the screen does, state kept in two places that can
disagree, a run that cannot recover when it stops half way.

## 4. Write
`<work>/nightly/<date>/found-<job>.json`: a list, one object per finding:
`{"id": "<job>-<n>", "route": "gap | book-error | code-quality", "kind": "...", "book_id": "...",
"slice": "...", "target_says": "...", "code_does": "...", "severity": "...",
"source": "<alias>:<path> \"<words on one line of the file>\"", "why": "...",
"fix_size": "small | medium | large", "touches": ["<file or feature>", ...], "user_impact": "..."}`.
- `source` names no line number: `fe:pages/tasks.tsx "deleteTask(task.id)"`, never
  `fe:pages/tasks.tsx:40 "..."`. Lines move; the words are what the check finds again.
- `route: gap` only when a book rule says what the code must do and you name that rule's id.
- `route: book-error` when the book has no rule for it. Add `missed_by`: the write-prd or
  scan-gaps step that should have caught it.
- `route: code-quality` for job repeated-code.
- `route: gap` rows go into the gap list, so they follow its rules (scan-gaps' `common.py`):
  `kind` is one of scan-gaps' `KINDS`, and `severity` is one of its `SEVERITIES`:
  `one-way-door`, `law`, `privacy`, `part-way`, `normal`, most severe first (a money gap is `one-way-door`).
  A `one-way-door` gap also needs `"reason": "cannot undo: <what is sent or lost for good>"`.
  The script refuses a gap row that breaks one of these, with the check's id.
- `source` quotes words with no double quote in them. A quote with one is cut to its longest
  plain piece.
- Every finding also has these 3 keys, so a person can plan the fix:
  - `fix_size`: `small` (1 file, under 30 lines), `medium` (2 to 5 files), or `large` (more
    than 5 files, a change to the data shape, or a change to other features).
  - `touches`: a list of the files and the other features the fix would change.
  - `user_impact`: one plain sentence on what goes wrong for a person, and how often
    ("every time a list has 0 items").
- List every finding, most severe first. There is no cap: a big fix is a finding like any other.
  Never split one problem into many small findings, and never leave one out because it is hard.
- A helper file of your own (a script, a list) goes only in a new folder you make with `mktemp -d`.
  The 5 finders run at once. Never write one in a shared scratch folder, and never run a file you
  did not write.

## 5. Judged by
- The code judge (`agents/code-judge.md`) keeps a finding only when the code proves it.
- `python3 <plugin>/skills/lead-loop/scripts/code_findings.py --work <work> --judged <file> --report <report>`: it refuses a kept finding with a missing or bad key (a gap row also passes scan-gaps' row checks).

## 6. Thinking example (Taskboard)
- **Read:** `report.json` names `feat.tasks`; its page `part-2-tasks/task/task-delete.md` cites `fe:pages/tasks.tsx:2`.
- **Noticed:** line 5, in `ProjectRow`, calls `deleteTask(project.id)`.
- **Checked:** no book rule says what a project row's Delete does.
- **Wrote:** route `book-error`, missed_by `write-prd reviewer pass 1 (invented or absent actions)`,
  fix_size `small`, touches `["app/pages/tasks.tsx"]`, user_impact "every Delete on a project row
  deletes the wrong task".

Job not-in-book:
- **Read:** `deleteTask` in `pages/tasks.tsx` ends with `sendEmail(task.ownerEmail, ...)`.
- **Checked:** `task-delete.md` has one rule, about confirming. No page says an email goes out.
- **Wrote:** kind `not-in-book`, book_id `task.task-delete`, severity `privacy` (an email address
  leaves the app), code_does "Deleting a task emails its owner", missed_by `write-prd reviewer pass
  5 (cases the rules do not answer)`, fix_size `small`, touches `["app/pages/tasks.tsx"]`, user_impact
  "every delete sends the owner an email the book never promised".

Job flow:
- **Read:** the step `feat.tasks.step.delete` goes `screen.tasks.delete` → `task.task-delete`.
- **Followed:** `deleteTask` reads the task, deletes it, then emails the owner. A failed email
  throws after the delete, so the screen shows an error for a task that is already gone.
- **Wrote:** route `book-error`, kind `flow`, fix_size `medium`, touches `["app/pages/tasks.tsx",
  "the email helper"]`, user_impact "each time the email fails, the person sees an error but the
  task is deleted".
