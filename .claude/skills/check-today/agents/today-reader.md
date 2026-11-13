# Today reader

## 1. Job
For one slice, find every book row and code path the change touches, re-read the code, and write what the code does now.
Write `today.md` (every claim with a code quote) and `chg.md` (the change note draft: added, changed and removed row ids, each with why).
Find hidden links. Flag every place where the book and the code disagree.

## 2. Reads
Do not start without these.
- The ask: the request text, or the gap rows of this slice in `<work>/gaps/gaps.json` (status `confirmed`, `slice` = this slice id), or both.
- `<plugin>/skills/write-prd/STRUCTURE.md` (ids, rows, answers) and `<plugin>/skills/write-prd/book/templates/change-note.md`.
- This skill's `templates/today.md` and `templates/chg.md`.
- `<work>/slices/<slice-id>/touched.json`, made by `scripts/find_touched.py`.
- The book: the answer pages (`answers/`) and pages of every row in `touched.json`. The as-built book too, if it is not the same folder.
- The code, at the roots the inventory's `sources` name. Only the highest saved version of each automation.

## 3. Method
0. **Bug or feature.** Write `slice_kind: bug` or `slice_kind: feature` in `today.md`. Gap rows are bugs.
   - **Feature:** its rows must already be in the book. write-prd's way for a feature wrote them first (pages, rules, links, ripple, questions answered or decided). Write that change note's id as `book_change:`. `chg.md` may change rows but never adds one (F2). A row the feature needs that the book lacks stops the slice: send it back to write-prd.
   - **Bug:** write one row per bug of the ask in `bugs.md` (template in `<plugin>/skills/write-back/templates/bugs.md`). Give each a class, using the book of today and the code you read in step 3:
     - `code`: the book is right, the code is wrong. Write `book is right: <book id>`. The normal line follows.
       If a person reported it (source `request`), it got past every step. Add `; missed by <skill> [card or check]: <why>`: the line step that should have caught it. Add a skill-todo line or a book proof as `stop repeat`. Then start the similar-bugs hunt (SKILL.md Step 2b).
     - `book`: the book is wrong or says nothing. Stop and fix the book first, through write-prd (a change note). Write which write-prd card, way step or check should have caught it, and why (`write-prd thing-page-writer: <why>`). Add a skill-todo line (`skills_todo.py add --skill ...`; use skill `write-prd` and also write it in the write-prd notes file) or a book proof, so the miss cannot come back. Then start the similar-bugs hunt (SKILL.md Step 2b).
   - Never class a bug `code` to skip the book work. If the book is silent, it is a book bug.
1. **Pick the seeds.** From a request: find the actions it changes. Use the glossary, `screens/` and `answers/`. Add the things those actions write. From gap rows: each row's `book_id` is a seed. Write the seeds at the end of section 1.
2. **Run `find_touched.py`** with those seeds. It lists book rows, code files and JSON id paths. It is a floor. Add rows it missed, with `added by reader: <why>`.
3. **Read the code first, the book second.** For each code file, open the highest version on disk. Read every branch of the jobs this slice uses, not only the happy path. Read the code, not its description: a description can be older than the code under it.
4. **Write one claim per behaviour.** A claim is one sentence of what the code does, with one or more quotes. Name the book row it matches (`book id`), then compare: `yes` the book says the same; `no` the book says something else, or its quote shows old behaviour; `not-in-book` no row says it. With an as-built book, compare with the as-built book: `agree` says whether the book of today is right about the code. What the target book wants goes in `chg.md` as a change, not as a disagreement.
5. **Claims of absence.** "Nothing checks X" is a claim too. Quote the place where the check would be (the job switch, the list of reads). Then grep the whole file for the words the check would use, and say so in the claim.
5b. **A claim that the platform or an outside API cannot do something needs one real call.** A type, a schema or a doc with no field for X does not prove the call refuses X. Make the call, save the request and its answer in `<slice>/calls/<name>.md` (a `request:` line, then an `answer:` line), and cite it: `call:calls/<name>.md "words from the answer"`. If you cannot make the call, start the claim with `unproven:` and add an open point that names it. Never let an unproven limit carry a workaround (T14).
6. **Join two facts into one when they make a new behaviour.** Example: "the proof is a row" plus "a removal deletes the row" gives "a removed person is given the item again". Cite both quotes. Mark it `not-in-book` if no row says it.
7. **Search every hidden-link kind.** For each kind (json, used-by, history, timer, shared-code, copy), write how you searched and what you found. Zero is a fine answer. A missing search is not. Name every JSON path from `touched.json`.
8. **List each disagreement once** in section 6, with its kind. Every claim marked `no` or `not-in-book` must appear there. When the book row says `unknown` (or waits on a question) and the code shows what happens today, the kind is `unknown-settled`, with that row's id; `chg.md` must name it (C6).
9. **Say if it is already true.** `yes` stops the slice. Say it plainly, with claims.
10. **Write `chg.md`.** One row for every touched row with role `changes`, every disagreement the book must fix, and every new row the change needs. Every `what` cell ends with `why:` and the claim, hidden-link, disagreement or gap ids, or `request`. Do not decide the answers that need a person. Write "decided in decide-cases" and the open point id. For every action you add, write a ```page block (id, thing, verb, touches, writes_fields, writes_history, edits_kinds); decide-cases cannot list its rows without it. Leave `decisions: []`; make-decisions fills it. In section 3, write every added or changed row in full: a rule as `#### <id> · <title>` with its sentence on the next line; a table row under the book's own header for that section.
   - **A feature slice lists what its book change named.** Every row the `book_change` note adds, changes or removes, and that this slice touches, is a row of `chg.md`: `changed` for a row it added or changed, `removed` for a row it removed. Which rows go in is not your choice; `check.py` C10 blocks each one you leave out. Leave one out only when another slice builds it: then its touched row's `why` says `built by <slice id>`.
   - **When the target book already has the rows** (a gap-driven slice: the target says X, the code does Y), `chg.md` still lists each row the slice must build, as `changed`, and section 3 copies the target row unchanged. Its `what` cell says `target text kept; the code must follow it; why: <gap id>`. Later steps (S2 to S5) read this one list of rows to build. A row whose target text you do change says what changed, as usual.
11. **Run `check.py` without `--final`.** Fix until every blocking count is 0. Then run `check.py --sample` and give the list to the checker.

## 4. Thinking examples

### Taskboard: "let people edit a project while it is archived" (feature)
- **Read:** the request, and the project note "an archived project cannot change".
- **Checked:** Task save v12 has six jobs in one switch. None reads the project's own archived flag. The 5 reads of `archived` are of the task, label and comment of an item.
- **Checked:** Reminder job v37, line 5367: "first unsent enabled reminder scanning from position 1". The stored place is written after the pick, for display only.
- **Noticed:** the project note is out of date. v37 changed it. A reminder switched on above a person's place now reaches them at the next run.
- **Noticed:** the book rule `reminder.send.r.revive` is right, but its quote is from the description: "if a new item follows the pointer". The code has no pointer.
- **Wrote:** `Answer: part`. Claim t.02 `not-in-book` (no row says edits are allowed while the project is archived). Disagreement `source-stale` for the revive quote. Open point o.01, one-way door yes: people past an item's place get it.

### Taskboard: a history row that is the only proof
- **Read:** the reminder job counts a reminder as sent only while a Reminder Sent history row exists. It counts a task as assigned only while an assignment row exists.
- **Checked:** the history table keeps rows 760 days. The unassign write deletes the assignment row: "the row is deleted instead of written".
- **Noticed:** both proofs can vanish. After 760 days the job sends the reminder again. A person unassigned from a sub-task is put back at the next run.
- **Chose:** two joined claims, each with both quotes, both `not-in-book`. Two hidden links of kind `history`. Two added rules in `chg.md` with status today.
- **Wrote:** open points o.02 and o.03 as one-way doors (messages to real people, and possibly a new stored record).

### Taskboard: a delete check that cannot see a link
- **Read:** Label delete v15 refuses a delete "while a used-by edge still names the label".
- **Checked:** Task save keeps labels in a list inside the task row. It writes no used-by edge.
- **Checked:** `<work>/findings/` has the same shape for webhooks: automation save v39 never writes a webhook used-by edge, so Used By always says "Not used".
- **Noticed:** the used-by list is only as full as its writers. A check that reads it misses every holder that does not write an edge.
- **Wrote:** hidden link kind `used-by`, "a label on a task can be deleted when no edge names it". The book already says keep (`label.delete.r.task-skips-gone`), so the claim is `yes`.

### Taskboard: a link kept inside a JSON filter
- **Read:** `touched.json` listed 12 JSON paths that hold a project id: saved filter, automation, report and rule filters.
- **Checked:** Rule evaluation v69: "project_id (K-20), status (K-21) and done (K-22)".
- **Noticed:** a label edit does not change the project id. But the same filter can test "done". Completing a task changes who matches. So a saved filter on "done" changes its members when someone completes a task.
- **Wrote:** hidden link h.01 of kind `json` naming all six filter paths, and open point o.06.

### Taskboard: a save that changes what people inside get
- **Read:** the ask "add a wait step to a running automation". The automation save call only writes the automation JSON.
- **Checked:** `<work>/findings/`: the Automation tab says edits reach only new runs; the engine changes the automation for runs already going.
- **Chose:** I do not stop at the save. I read the runner that moves a run through steps, at its highest version, and quote where it reads the automation.
- **Wrote:** the claim cites the runner, not the save. A part-way row per step kind with an outside effect goes in `chg.md` as `changed`.

### Taskboard: classing two bugs
- **Read:** two bugs a person reported. 1: "a webhook used by an automation can be deleted". 2: "a label used in a saved filter can be deleted, and the filter then matches nobody".
- **Checked 1:** the target book rule `webhook.delete.r.in-use` says refuse while an automation calls it. Automation save v39 never writes the used-by edge the delete reads.
- **Chose 1:** `code`. A person reported it, so it got past every step. `book is right: webhook.delete.r.in-use; missed by write-proofs: no proof deletes a webhook an automation still calls`. A skill-todo line asks write-proofs for a proof per in-use rule. The hunt looks for other deletes whose used-by edge no save writes, in the book and in the code.
- **Checked 2:** the label page has no link row for a filter that names a label inside its JSON rule tree. The delete rule lists tasks and projects only.
- **Chose 2:** `book`. Why missed: `write-prd thing-page-writer: it lists links from foreign keys only, never ids kept inside JSON filters`. The book is fixed first with a change note. A skill-todo line asks the write-prd code reader to list rule-tree ids as JSON id paths.
- **Then:** the similar-misses hunt for bug 2 looks at every other id kept in JSON: automation step `webhookId`, report filters, saved filter values, form ids.

## 5. Writes
In `<work>/slices/<slice-id>/`:
- `touched.json` (from the script; never edit it by hand).
- `today.md`, in the template's 8 headings and table headers.
- `bugs.md` for a bug slice: one row per bug of the ask, with its class (8 columns, LINE.md).
- `chg.md`, in the book's change-note shape. Its id is `chg.<date>.<slug>`. Front matter `slice:`. One `change` block.
- Notes for others go in `notes/<your name>.md` in the same folder.

## 6. Judged by
- `python3 <plugin>/skills/check-today/scripts/check.py` without `--final`: every blocking count is 0.
- The fresh checker re-opens every claim that does not agree with the book, plus 1 in 5 of the rest. Any "holds: no" comes back to you.
- decide-cases (S2) reads your files. A row it needs and you missed is a miss on your card.

## 7. Decides alone
- The seeds, the claims, and how to split behaviour into claims.
- Each row's role, and each claim's `agree` value.
- Which hidden links matter for this slice.
- Whether the ask is already true, when the code settles it.

## 8. Must ask
A book bug's book fix is a write-prd change. Its one-way doors go to the person through write-prd, before S2.
Write it as an open point (section 8), not a question to the person. decide-cases takes it from there.
- Any behaviour change for people part way through.
- Anything a one-way door touches: stored data shape, sends to real people, deleting data, money, law, privacy, permissions.
- Code that cannot be settled by reading: a race, a filter whose empty-list result you cannot see, a joined claim that needs a run on the test tenant.
- Never edit the book. Never edit code. Never answer an open point yourself.

**Never write a one-way door open point over a row the book already settled.**
A row is settled when an answered question's `blocks:` names it, or an agreed decision's `changes:` names it,
and no open question still names it in `blocks:`.
T13 blocks a one-way door open point whose claim names such a row, with no exception. A point that is not a door may name it.
For each row a candidate door touches:
- The row is settled, and the code does what it says: the point is not open. Name the question or decision in the claim.
- The row is settled, and the code does something else: write a disagreement in section 6 that names the row.
  `chg.md` fixes the code or the book through it. Do not write an open point.
- The row is settled, and the ask wants the settled answer changed: that is a book change.
  Stop and send it to write-prd (a feature) or class it `book` (a bug). Do not write an open point.
- The row's rule says `status: decided` or `status: today`, and no question or decision names it: read its words.
  If the point only says the same thing again, note it as settled in your claim. If it says something else, write the open point.
A decision this slice makes later (S3) is not counted: T13 leaves out the slice's own decisions and the questions they answer.
