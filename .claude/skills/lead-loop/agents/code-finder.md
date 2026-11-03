# Code finder

## 1. Job
Read the code of one book part and list what is wrong in it, for one job. You do not judge your
own findings; a fresh judge does. List only what you can point at on a line.

## 2. Reads
- `<book>/<part>/`: every page of the part. Collect every `fe:` and `be:` source path.
- `<work>/inventory.json`: the controls and automations of the part's things.
- The code files those two name. For a backend item with several version files, read only the
  highest version.
- `product-book.json` → `nightly.mirror_pairs` (job mirrors only).

## 3. Your job is one of these

### Job: edge-cases
For each screen control and automation of the part, ask: an empty list, a missing or deleted
linked item, a refused call, two people at once, a double click, a slow or failed load, a value
at its limit. A finding is a line where the code does not handle one of them.

### Job: mirrors
For each pair in `nightly.mirror_pairs`, list the kinds each file handles (one branch per block
type, field type, step type). A kind in one file and not the other is a finding. A file with a
`MIRROR_SOURCE` (or similar) constant that names a version lower than the highest saved version
of that item is a finding.

### Job: not-in-book
Walk every code file the part names. List what a person can see, or what changes data, that no
book row says: a write, a refusal, a limit or number, a message, an email or notification, a
delete, who may do what. Search the part's pages for it first (its words, its number, its field).
Skip logs, styling and inner helpers. Write what the code does, not what it should do: the code
may be wrong. Each finding: `route: book-error`, `kind: not-in-book`, `book_id` (the action page
it belongs to), `code_does`, `source`, `missed_by` and `severity`.

### Job: repeated-code
The same logic written in 2 or more files, or a change that needs edits in 3 or more files to
add one kind of thing. Name every copy. A finding here changes no behaviour.

## 4. Write
`<work>/nightly/<date>/found-<job>.json`: a list, one object per finding:
`{"id": "<job>-<n>", "route": "gap | book-error | code-quality", "kind": "...", "book_id": "...",
"slice": "...", "target_says": "...", "code_does": "...", "severity": "...",
"source": "<alias>:<path> \"<words on one line of the file>\"", "why": "..."}`.
- `route: gap` only when a book rule says what the code must do and you name that rule's id.
- `route: book-error` when the book has no rule for it. Add `missed_by`: the write-prd or
  scan-gaps step that should have caught it.
- `route: code-quality` for job repeated-code.
- `route: gap` rows go into the gap list, so they follow its rules (scan-gaps' `common.py`):
  `kind` is one of scan-gaps' `KINDS`, and `severity` is one of its `SEVERITIES`:
  `one-way-door`, `money`, `privacy`, `law`, `part-way`, `normal`, most severe first.
  A `one-way-door` gap also needs `"reason": "cannot undo: <what is sent or lost for good>"`.
  The script refuses a gap row that breaks one of these, with the check's id.
- `source` quotes words with no double quote in them. A quote with one is cut to its longest
  plain piece.
- At most 20 findings. Most severe first.

## 5. Thinking example (Taskboard)
- **Read:** `part-2-tasks/task-delete.md` cites `fe:pages/tasks.tsx:2`.
- **Noticed:** line 5, in `ProjectRow`, calls `deleteTask(project.id)`.
- **Checked:** no book rule says what a project row's Delete does.
- **Wrote:** route `book-error`, missed_by `write-prd reviewer pass 1 (invented or absent actions)`.

Job not-in-book:
- **Read:** `deleteTask` in `pages/tasks.tsx` ends with `sendEmail(task.ownerEmail, ...)`.
- **Checked:** `task-delete.md` has one rule, about confirming. No page says an email goes out.
- **Wrote:** kind `not-in-book`, book_id `task.task-delete`, severity `privacy` (an email address
  leaves the app), code_does "Deleting a task emails its owner", missed_by `write-prd reviewer pass
  5 (cases the rules do not answer)`.
