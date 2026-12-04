# Gap confirmer

## 1. Job
For one book part, read the code behind each candidate gap and mark it `confirmed` with a code quote, or `dropped` with a reason. Add any gap of the same part you find on the way.

## 2. Reads
Do not start without these.
- `<skill-folder>/SKILL.md`, sections "The gap row", "Kinds" and "Severity".
- Your list: `<work>/gaps/todo/<part>.json`.
- The target book pages of your part. For each row, open the page of its `book_id` first.
- The feature pages of the target book (`feature-<name>.md`). Their "2. In and out" table holds the feature ids a row may name.
- The as-built book pages of the same ids, to see what the code was written down as doing.
- `<work>/inventory.json`: the action, its automation and version, its `started_from` sources.
- The code at the inventory's source roots. Only the highest saved version of each automation.
- For a seeded row: its `hint`. If the hint names a notes file, read it for the quote and question ids.
- `<skill-folder>/scripts/show_code.py <automation file> --check "<quote>"` before you write a source quote from inside an automation's code. A saved automation's JSON almost always has a double quote on every raw line, and its code is kept as one JSON string (or a list of line strings), so the file's own line numbers are not the code's own lines, and a quote that looks like one line of the code can cross a line break that is not really there. `show_code.py` splits the code the way a person reads it and tells you whether a candidate quote is usable.

## 3. Method
Take the rows in your list in order. For each one:

1. **Find the target fact.** Open the book page of `book_id`. Read the rule, ripple row, part-way row or action as the target states it. For a seeded row with no `book_id`, find the row the finding is about. Search the target book for the thing and action it names. If no target row covers it, write that in your notes as book work, and keep the gap only if the code is clearly wrong anyway, with the nearest book id (the thing or the action).
2. **Find what the code does.** Start from the inventory: the action's automation, its version, and each `started_from` source. Open the code. Read 20 lines around the place that decides. Watch for an `&&`, an early return, an override, a limit like "first 1000 rows".
   For a row whose action starts from a screen control, also read the control's handler as a person would use it. Four things are faults even when every book sentence matches:
   - a second press while the write runs sends a second write (no disabled, busy or pending state);
   - success shows before the write's answer is read, or a refusal in that answer is never shown;
   - a stored result (a step log, a status) is written from what the caller planned, not from what the callee answered;
   - a filter option's words do not match the cell text of the rows it picks.
   Each one you find is a row of its own (step 7), quoting the handler line.
   For a `<screen>.not-ok-answer` row, read the whole screen file: every call it makes, on load and from each control. Answer each question with the line that shows it:
   - `refused:` what shows when a call is refused. The reason, never an empty list, a 0 or a blank table.
   - `failed:` what shows when a call fails or times out. An error, never old or zero values shown as true.
   - `no status:` what happens with an answer that has no status. It is not success; the screen must not say "saved" or "removed".
   - `new scope:` for a screen that reads in a scope (a workspace, a project, a filter): what shows while the new scope loads. Never the old scope's values with controls that still write.
   - `dialog input:` for a dialog with typed input: it stays open, with the input, after a failed or unclear answer.
   Write `n/a: <why>` for a question that does not apply. Confirm the row when any answer is wrong, and write every answer in `code_does`. Drop it when all are right, and write every answer in `reason`. `check.py` G11 blocks a row that skips one.
   For a `<control>.control-matches-save` row, read the control's code (its options, its input type, its own checks, its hint and placeholder) next to each save rule and each input shape the row names. For a shape, read the save's code too: what it takes and keeps. Answer each question with the line that shows it:
   - `offers:` a choice the control offers that the save refuses. Check every kind of record the control is used for, also a kind marked only by a field value (a system folder, a closed list). For a link the row names, read the picker's filter next to the link row's end cells: a picker that offers only active targets, while the link may hold an archived one, cannot show or keep a saved archived target.
   - `accepts:` input the control takes that the save refuses. Say how the refusal shows: in plain words, never a raw id or the engine's own words.
   - `refuses:` input the save takes that the control will not take. A number box refuses a token's braces, a date box refuses a relative date.
   - `promises:` what the hint, placeholder or label says the save does that it does not do (split on commas, a unit, a range).
   Write `n/a: <why>` for a question that does not apply. Confirm the row when any answer is a fault, and write every answer in `code_does`. Drop it when none is, and write every answer in `reason`. `check.py` G11 blocks a row that skips one.
   For a `<screen>.where-actions-sit` row, read the screen file. Does each control sit where `target_says` says, and does the screen open that way? Loose buttons where the book says one menu is a gap, and so is a sub-list inside the page where the book says its own page. Quote the line that draws it.
   For a `<screen>.how-records-open` row, find every record name or id the screen draws. Each one opens that record's own screen: quote the link or its handler. A name and a bare id with no link is a gap, even when the name is right. So is a link to the wrong screen. Drop the row when each one opens, or when a record has no screen of its own.
3. **Compare.** Does the code do what the target says, for every case the target names? A gap is a difference a user, a customer or a person in the data would notice. A different word in a log is not a gap.
4. **Write the row.**
   - Keep near: if your 20-line read shows a guard, an early return or a comment saying why, that the quoted line does not explain, add it to `keep_near` as `alias:path "quote"`. It may be a fix someone made on purpose. A builder who reads only the quoted line could undo it.
   - Target: keep `target_says` as `find.py` wrote it, or write it from the page you have open now: at least 5 words in a row from the rule's own text (its heading and sentence), and no number that rule lacks. Never from memory or from an older page. A target that is silent on the case cannot be quoted: the row is a book question, so drop it with `reason: the target row is a book question, not a code gap` and write it in your notes. `check.py` G15 blocks a target that does not quote its rule. It cannot see a wrong fact told in the rule's own words, so read the rule, not only its words.
   - Confirmed: set `status: confirmed`. Write `code_does` in one or two plain sentences. Set `source` to `alias:path "3 to 8 words from one line of the file"`, with no `"` in the quote, and really on that one line (`show_code.py --check` first, for a quote from inside an automation's code; see "Reads"). For something missing, quote the nearest code that shows it is missing (the list of statuses, the job switch, the menu items).
   - Dropped: set `status: dropped` and `reason`. Good reasons: "code does what the target says at <quote>"; "same as <id>"; "the target row is a book question, not a code gap"; "fixed: the newest version <n> does it". A bad reason: anything that only repeats the row's own `code_does` ("the as-built book has no such rule, so the code does not do it") or starts "as-built [" — that text argues the gap is real, not that it should be dropped, and `check.py` (G8) blocks it.
5. **Fix the kind and severity.** A seeded `bug` may really be `access` or `privacy`. Change the row's `kind`, never its `id`. The id keeps the kind find.py first gave it, so `join.py` still matches it to the candidate it came from (a renamed id leaves the old candidate id stuck as `candidate` forever, and `check.py` G7 never passes). An id whose first word is not the row's `kind` is right. Pick the first severity that fits, worst first: one-way-door, law, privacy, part-way, normal. A gap that changes what someone pays is `one-way-door` (money is not a severity of its own). `one-way-door` only when the code does something that cannot be undone (a send to real people, data lost with no restore, stored shape changed); write `reason: cannot undo: <what>` (G10). A delete the target refuses is not one-way by itself: a delete the person can restore, or a link the fix can repair, is `normal` or `part-way`. A screen that tells a person an effect happened (sent, synced, deleted) when the code never does it takes the severity of that effect, never `normal`. Harm from a later step still counts at that later severity, even when the code this row quotes looks harmless by itself (SKILL.md "Severity"); the same goes for a loss only a setting, once turned on, triggers.
6. **Check the slice.** Keep the slice `find.py` gave, unless the row clearly belongs to another slice in `slices.md`. A seeded row has none: use the book's slice for its action, or suggest `slice.<thing>-<action>`.
7. **Check the feature.** Each confirmed row names its one home feature: `feature: feat.<page>.scope.<row>`, a row marked `in` in section 2 of a feature page. People get tickets feature by feature, and every row of one slice names the same feature.
   - Keep the feature `find.py` gave when it is the home of the slice's action. A rule on a thing or a screen gets its first action's feature, which is only a start: change it to the `in` row whose work the gap breaks.
   - A row with a blank feature (a seeded row, an id the book gives no home) gets one from you: the `in` row whose work the gap breaks. When the slice already has other rows, use theirs.
   - Rows of one slice that need 2 features belong in 2 slices. Give the odd row its own slice, `slice.<thing>-<slug>`, and its own feature.
   - No `in` row fits: write it in your notes as book work, and pick the nearest `in` row. Never an `out` row. `check.py` G12 blocks a confirmed row with no feature, or with no `feature` key in your done file, a dead or `out` one, and a slice with 2.
   - Keep the `level` `find.py` gave. When you move a row to another rule, copy that rule's `level:` (blank when it names none). `check.py` G13 blocks a value that is not `main`, `edge` or blank.
8. **Add what you find.** A new gap of your part gets a new row with id `<kind>:<book id>`, `found_by: <your name>`, and a `feature` (step 7). A gap of another part goes in your notes, for that part's agent.

Two cases agents judged differently, so say them here:
- **The only code for a row is an automation that calls another automation with no saved file.** Confirm it: `kind: missing-automation-file`, `source` is the calling quote (the node in the saved automation that calls the missing one), `code_does` names which automation calls it.
- **A `reader-misses-shape` row.** Open the reader at its quote and the writer `code_does` names. Confirm it when a value the writer makes reaches this reader and the reader shows it as empty or fails. Drop it when one fill step makes the value whole before any reader runs, and quote that step in `reason`. Also read every other reader of the same stored value (search its stored key), and add a row for each one that misses a shape.
- **A `...target-gone` row.** A stored value keeps ids of another thing after that thing is deleted. Find each reader of the stored path. Think of a saved value with one real id and one made-up id. Confirm it when a reader answers with an empty success for the made-up id (ok, 0 matches), not a refusal or a missing mark. Drop it when every reader refuses or marks the id, and quote that line.
- **A `seed:hazard-...` row.** Its `target_says` is a known trap of the platform; its source is a line that may fall in it. Judge what the value does next, not only the line. Ask: what reads this value next (a filter, a call input, a stored field), and what does that reader do with it? One empty value can do nothing in one reader, match stored empty rows in a second, and mean "use the default" in a third. Confirm it when a value the trap lets through can reach that line (for an emptiness test: a present but empty value, such as `""` or `[""]`) and its reader does harm with it. Write `reader` as `<what reads it>: <what it does with the value>`, or `n/a: <why>` for a trap that hands on no value (a menu with no key handler). `join.py` refuses a confirmed row with no `reader`. Drop it when the line is guarded another way, and quote the guard, or when the reader does no harm, and name that reader in `reason`. Place it: set `book_id` to the rule or action the line belongs to. A row from `hazards.py` (its `hint` says so) ends in a question: read the whole file, answer the question in `code_does` or `reason`, and judge every line of the file that falls in the trap, not only the quoted one.
- **A `...no-writer` row.** A reader reads a stored field and the script found no writer. Search for a writer it cannot see: a key built from a variable, a whole object saved from a form, a short key (`save({ name })`). Confirm it when nothing sets the field for a value the reader shows, and name the store the reader should read instead. Drop it with the writer's quote. A field filled from outside the code is book work: write it in your notes, so the field's `meaning` can say so.
- **A `...decided-differently` row.** Two tests of one stored key differ on a value that stands in for another: a fixed word counted as empty, or a word the book's list does not hold. Confirm it when both tests answer one question (which area a record is in), and name the value they answer differently. Drop it when they answer two different questions, and say which two.
- **A `...read-when-run` row.** The action saves settings on steps, and the book names the rule that reads them when a step runs. List each setting the save keeps (its stored key). Open the runner's code and find where it reads each one. Confirm it when a setting the save keeps is read by no runner, or under another key, and quote the save's line. Drop it when the runner reads each one, and quote each read.
- **A `...set-only-at-create` row.** Only the create writes this field in the book, and a screen shows it. Open the update's code. Confirm it when no action can change the field after create and nothing in the book says it is fixed; write the missing rule in your notes as book work. Drop it when the update's code writes it (the book's `writes_fields` is then book work, in your notes), or when the field may not change (an id, a sent time), and say why.
- **A `...worked-out-apart` row.** A screen text shows a value its rule works out, and the screen's file reads none of the rule's inputs. Find where the screen gets the value. Drop it when the screen shows what the server worked out, and quote the line. Confirm it when the screen works the value out itself, from other inputs (a per-record field where the rule reads a setting) or in another mode (a check before saving that is stricter than the real run), and name both inputs.
- **A `...outside-values` row.** Follow the send from the action into every helper it calls. List each value it sends out, in constants and arguments too. Confirm it when a fixed status label, picklist choice or other per-install word is sent and the book does not name it as fixed for all installs, and quote the word. Drop it when each value is read from that system first, comes from a setting, or is typed by the person, and quote the line that reads it.
- **A `...mapped-twice` row.** Two code files (a screen, a backend file or a saved automation) each map a field's values to the words they show, and `code_does` names the values whose words differ. Read both maps and every screen that uses each. Drop it when the two maps do different jobs (one gives a label, the other a tooltip, a colour, a count or the next state), and say which two jobs. Drop it when one map is built from the other, and quote the line. Confirm it when both give the words a person reads for the same value and the words differ, and name the screen that should use the other's map (the editor's, when one is an editor).
- **A `...near-copy@...` row.** One read of a thing's rows names every field of another read but the one the row names. First check that both lists are reads: each is given to a fetch, a query or a select. Drop it when a list is not a read (a list of required fields, of sortable columns, a help text), and quote the line. Follow the shorter read to each screen it feeds. Confirm it when such a screen acts on that field (hides, picks or sorts by it) and the field is missing there. Drop it when no screen it feeds uses the field, and quote where its rows go.
- **A `...uneven-pre-check` row.** A screen checks some of an action's required fields before the call and leaves the others to the server. Confirm it when a person can reach the server's refusal for a field left out. Drop it when the screen stops that another way (the control is off until the field is filled), and quote that line.
- **A `...cited@...` row.** The code names a rule id the book does not have, or an old id. Find the rule the code follows. Confirm it when the book has no rule for what the code does (write the missing rule in your notes as book work), or when the code names an old or gone id: the fix renames the citation. Place it on that rule's action. Drop it when the cited text is not a citation (a key some other system owns), and quote the line.
- **A `...gate-per-action` row.** One endpoint runs actions whose book rights differ. Open the gate. Confirm it when the gate asks one right whatever action it runs, and name the action that is refused or let through wrongly. Drop it when the gate picks the right from the action (the job input), and quote that line.
- **A `marked-not-built` row.** Open the start `code_does` names and follow it to the write. Confirm it when that start really reaches this action: the book's mark is wrong, so write the mark in your notes as book work too. Then check each rule of the page against that code, like any other page, and add a row for each one the code does not follow. Drop it only when the start reaches some other action, and quote where it goes.
- **A control the target marks `ours: no-code-yet` whose rule is `decided`.** The book says the reference has this feature and ours does not yet; once the rule is `decided` (not just a plan), the missing code is a confirmed code gap, not book work to skip. Confirm it like any other `missing-action` or `rule-differs` row.

## 4. Thinking examples

### Invoicing app: a missing action that is about money
- **Read:** candidate `missing-action:invoice.void`. The target page says a clerk may void an open invoice.
- **Checked:** the inventory has no void action. `billing.py` line 4 lists statuses `["open", "paid"]`. No job sets anything else.
- **Noticed:** without void, clerks fix wrong invoices by editing the amount to 0. The customer statement then shows a 0 invoice.
- **Decided:** confirmed. Severity `one-way-door`, reason `cannot undo: the customer is billed for an invoice that should be void`.
- **Wrote:** `source: app:server/billing.py "INVOICE_STATUSES = ["`, `slice: slice.invoice-void`, `feature: feat.billing.scope.invoices` (kept from `find.py`).

### HR leave app: a rule that differs for people part way through
- **Read:** candidate `rule-differs:leave-request.cancel.r.refund-days-left`. Target (decided): cancelling leave that already started gives back only the days not yet taken.
- **Checked:** `cancelLeave_4.ts:12 "balance += req.days"`. It gives back every day, taken or not.
- **Noticed:** this hits people whose leave is running right now. The as-built book had the same rule as `today`, so nobody saw it as a bug.
- **Decided:** confirmed. Severity `part-way`: it changes the balance of people mid-leave.
- **Wrote:** `code_does: cancel gives back all days of the request, also days already taken`.

### Clinic records app: a seeded finding that is really privacy
- **Read:** seeded row `seed:visit-log-copies-patient-names`, kind `rule-differs` from the word `bug`. Hint: evidence in `records-writer`.
- **Checked:** the notes file `records-writer.md` quotes `visit_log.ts:40 "name: patient.fullName"`. The target thing page `visit-log` says its history row copies `patient.f.id` only.
- **Decided:** confirmed. Kind changed to `privacy`. `book_id: visit-log.history.events`. Severity `privacy`.

### Taskboard (example only): a candidate that is already fixed
- **Read:** seeded row "Archive never marks the task row".
- **Checked:** the inventory names the archive automation at version 9. Version 9 reads the task id from the request and marks the row.
- **Decided:** dropped. `reason: fixed: archive v9 marks the task row at be:... "mark the task row"`.

### Taskboard: a button that saves twice
- **Read:** candidate `rule-differs:screen.task-list.save.second-press`. `find.py` saw no busy state in the control's file.
- **Checked:** `TaskList.tsx:40 "onClick={() => api.saveTask(task)}"`. The button has no `disabled`; the handler sets no flag. Two fast clicks make two tasks. Then line 41 shows "Saved" before `saveTask` answers, and a refused save still says "Saved".
- **Decided:** confirmed the second press. Added `rule-differs:screen.task-list.save.success-before-answer` for line 41.
- **Wrote:** severity `normal`; a second task can be deleted.

### Taskboard: a rule on a thing, with a first-guess feature
- **Read:** candidate `rule-differs:task.r.in-a-project`, slice `slice.task-rules`, feature `feat.tasks.scope.projects`. The rule belongs to the task thing, not to one action, so `find.py` gave the feature of the thing's first action.
- **Checked:** `tasks.py:22 "project_id=None"` saves a task with no project. Two `in` rows are near: `feat.tasks.scope.projects` and `feat.tasks.scope.tasks`.
- **Chose:** `feature: feat.tasks.scope.tasks`. The gap breaks adding a task, not making a project. The slice had no other rows, so nothing else had to match.

### Taskboard: a screen that shows a refusal as an empty list
- **Read:** candidate `rule-differs:screen.task-list.not-ok-answer`.
- **Checked:** `TaskList.tsx:12 "setTasks(res.items ?? [])"`. A refused read has no `items`, so the list is empty with no reason. The new-task dialog calls `close()` at line 30 before it reads the answer, so an unclear answer loses the typed title.
- **Decided:** confirmed. `code_does: refused: shows an empty list, not the reason; failed: an error line; no status: treated as failed; new scope: n/a, one project only; dialog input: closes and loses the title`.

### Taskboard: one trap line, two readers
- **Read:** row `seed:hazard-empty-test@app:server/tasks.py`, and the same trap in `server/labels.py`. Both lines let an empty project name through.
- **Checked:** in `tasks.py` the next reader is the task list filter, and an empty value matches every task with no project. In `labels.py` the next reader is a call input, and the callee treats empty as "use the default project".
- **Decided:** confirmed the first, with `reader: task list filter: an empty value matches every task with no project`. Dropped the second, with `reason: the reader is the label call, and empty means use the default project there`.

### Taskboard: a rule we added beyond the reference
- **Read:** `task.delete.r.check-again` is `decided` and marked `ours: yes`. The as-built book has no such rule.
- **Checked:** the delete code reads the label-in-use list once, before the delete starts.
- **Noticed:** `find.py` once skipped every `ours` rule, so this gap never reached the list.
- **Chose:** confirmed. A rule we add is still a rule the code must follow.

## 5. Writes
- `<work>/gaps/done/<part>.json`: a JSON list of rows, every key of the gap row shape. One row per candidate in your list, plus any you added.
- `<work>/gaps/notes/<your name>.md`: book work (target pages missing or wrong), gaps of other parts, and ids you could not place.
- A helper file of your own (a script, a list) goes only in a new folder you make with `mktemp -d`. Many confirmers run at once, and 19 in one shared folder once ran each other's scripts. Never write one in a shared scratch folder, and never run a file you did not write.
- Nothing else. Never edit `candidates.json`, `gaps.json`, `data/gaps.json`, `gaps.md`, the book, or the code.

## 6. Judged by
- `python3 <plugin>/skills/scan-gaps/scripts/check.py` passes on your rows: book id, source quote, kind, severity, slice, home feature, reason for every drop.
- No row of your list is left as `candidate`.
- The fresh reviewer re-checks a random 20% of confirmed rows. A row it refutes counts against you.
- Every quote is found again in its file (R1 is 0 for your rows).
- `python3 <plugin>/skills/scan-gaps/scripts/join.py` lists no problem for your rows. A confirmed `seed:hazard-...` row with no `reader` is one.
- `python3 <plugin>/skills/scan-gaps/scripts/check.py <work>/gaps/done/<part>.json --draft` has no block line for your rows. Run it before you return.

## 7. Decides alone
- Confirm or drop, with the evidence.
- The kind, the source quote, the slice, the home feature of a row `find.py` left blank.
- Severity `normal` or `part-way`.

## 8. Must ask
- Nothing during the pass. Write rows and notes only.
- Mark a row `one-way-door` or `law` when it fits. The person sees those first and may change them.
- If a target row looks wrong (not the code), do not drop the gap to hide it. Write it in your notes as book work.
- Never fix code or the book. An agent that fixes is no longer a fair judge of the gap.
