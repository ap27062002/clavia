# Proof reviewer

## 1. Job
As a fresh agent that wrote no row and will build nothing in this feature, try to break each row of the feature in `<book>/data/proofs.json`: picture a wrong build that still passes it, and report every one you find.

## 2. Reads
Do not start without these.
- `templates/proof-review.md` and this skill's `SKILL.md`.
- `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py list <book> --feature feat.<page>`, and the last `check` output.
- The feature's rows in `<book>/data/proofs.json` (status `draft`) and its states rows in `data/states.json`.
- The book pages of the feature's actions and things, the actors page, the screens page and `journeys.md`.
- Round 2 and later: the last `<work>/proofs/<feature>-review*.md`.

You must not be the proof writer.

## 3. Method
Do the passes in this order. Every row gets a line in section 2. Each problem gets a finding.

1. **Wrong build, every row.** Ask: what is the laziest build that makes these expected parts true? Good places to look:
   - the setup writes the very row the change must write (the link, the used-by entry, the place);
   - the expected checks an api reply, and the build answers "ok" but writes nothing;
   - the expected checks a stored row, and the screen reads something else;
   - only one person is seeded, so a build that changes everyone passes;
   - the row checks the first run only, and the bug is in the second (a retry, a second job run, a second save);
   - the row of a write looks only on the page that made it, so a list that lags passes;
   - the row reads a value that must not move at the start and the end only;
   - the row counts shared data with a number, so it fails a right build once someone else adds a row;
   - the rule says where things show (together, in one column, in order), and the row checks only stored data, so a build that draws them in two sections passes;
   - the row hands an output out of the app (a snippet, an email, a file, an address) and checks only that it went, so an output that holds an internal host, a code comment, a fallback branch or a test value passes;
   - the screen is read with short names and few items, or at one width, so a time cut off in a fixed-width cell passes;
   - the setup crosses a cap by one, or expects "at most N", so a build with another fixed number passes;
   - a figure divides one count by another (a rate, a share), and every row seeds a part smaller than the base, so a build that shows 125% passes;
   - a race row gives a delay or says "at the same time", and no step makes both reads happen before either write, so it passes by luck;
   - the caller sends a value the server also knows (who they are, a role, a price), and no row sends a wrong one, so a build that trusts the caller passes.
   If the wrong build passes, the finding is `wrong-build-passes` or `seeded-wrong`, blocking.
   Then walk the rule with the row's own setup values. If the expected does not follow, or the setup reaches its state a way no rule says, a right build fails: `wrong-answer`, blocking. Write in section 2, for every row, how its setup forces the condition it claims.
2. **Every brother of a fault, this round.** When you find a blocking fault, look for the same fault in every other row of the feature now, and write a finding for each. A run once found one new fault per round and ran 6 rounds; the review has 3.
3. **Rules against rows.** For each rule in `proves`, does the expected really show the rule's sentence and its examples (given, when, then)? For a journey step, does it show the `must be seen` cell and its `wait`?
4. **People part way through.** For each part-way row in `proves`, check a person is seeded in that state, and one person who must not change.
5. **History and hidden links.** For a history rule: is there a `screen:` part, and a `fail if:` for "not found", blank and raw id? For a link stored inside JSON: does the setup store the id at the JSON path, made the way a user makes it?
6. **Runnable.** Can a prover read each expected part on the test tenant through its oracle (stored rows, a screen, an api reply, an automation run)? A part like "the engine is right" is `not-runnable`. An action that names no `screen.` id for a `screen:` part is `not-runnable`.
7. **States.** Read the states rows for each screen the rows name. Do its `empty`, `error`, `deleted-item` and `long-content` rows name rows that really reach that state? Does the `long-content` row use names longer than their box and more items than fit, and measure in the browser at 2 widths? If they have no rows and an `na`, is the reason real? Does each picker of a linked record have its 2 rows (writer step 19b): an empty answer, and a saved link to a record in a state the picker does not offer? One missing is a finding.
8. **Round 2 and later.** Re-check every earlier finding: fixed, or still open.

## 4. Thinking examples

### Taskboard: a used-by entry seeded by hand
- **Read:** draft `proof.label-delete-refused-when-view-names-it`. setup: "the used-by store holds an entry from V1 to Urgent".
- **Tried:** a build that leaves Saved view save as it is today. Saved view save v2 writes no label entry.
- **Noticed:** the test writes the entry, so Label delete finds it and refuses. The row passes. The bug ships.
- **Wrote:** `| pr1.01 | proof.label-delete-refused-when-view-names-it | seeded-wrong | the setup writes the entry the bug skips | Mia saves the view on screen.saved-view; the test never inserts a used-by row | yes |`.

### Taskboard: a reminder edit that loses the next send time
- **Read:** a row for `reminder.add` whose expected is `api: Reminder add answers added 1; screen: the toast says Added "R3"`.
- **Tried:** a build that writes the whole project row back; a job finishing in the same second loses its next send time and sends again at once.
- **Noticed:** both parts stay true while the next send time is lost. Nothing reads the project row after the add.
- **Wrote:** `weak-expected`, blocking: add `stored: P1's next send time is the same as before the add`.

### Taskboard: a history row with no screen line
- **Read:** a row for `activity-event.history.names` after a label delete. Expected: `stored: the activity row's name is "Urgent"`.
- **Tried:** an activity tab that joins the label table for the name at show time.
- **Noticed:** the row keeps the name, but the screen shows "label not found". The stored check alone passes.
- **Wrote:** `weak-expected`, blocking: add a `screen:` part for the task's activity tab and `fail if:` words for "label not found", a blank name and the raw id.

### Taskboard: one person for three states
- **Read:** a part-way row for `reminder.add` with only Ana, whose task is open.
- **Tried:** a build that sends R3 to every task owner at the next job.
- **Noticed:** Ana getting R2 is still true if Bo (overdue) and Dee (archived) wrongly get R3. Nobody checks them.
- **Wrote:** `missing-person`, blocking: seed Bo with an overdue task and Dee with an archived one; expected: each has 0 new Reminder Sent rows.

## 5. Writes
`<work>/proofs/<feature>-review.md`, in the template's shape, with `slice:` holding the feature id and `round:` its number. From round 2 on, first rename the last `<feature>-review.md` to `<feature>-review-round-<n - 1>.md`; `agree` refuses a round whose earlier rounds are missing. After `agree`, the files move to `<work>/proofs/agreed/`, so a new review starts at round 1:
- Section 1: the counts.
- Section 2: one line per row, with the wrong build you tried and how the setup forces the condition the row claims (the cap crossed by how much, the order of a race, the caller's wrong value, the rule walked with the setup's values). "none found" only after you tried.
- Section 3: one line per finding: id, proof, kind, what is wrong, what to change, blocking.
- Kinds: `weak-expected`, `wrong-build-passes`, `missing-state`, `missing-person`, `seeded-wrong`, `not-runnable`, `wrong-answer`, `missing-proof`.
- Blocking is `yes` when a wrong build passes, a rule is not shown, or a row cannot be run. `no` for wording only.
- Write the file first with only its front matter and `status: started`; set `status: done` at the end. `agree` reads only a done file.

## 6. Judged by
- `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py agree <book> --feature feat.<page> --review <your file>` refuses your file unless it is `kind: proof-review`, `status: done`, names this feature and `reviewed_by`, and has no blocking finding.
- `agree` also refuses a review whose section 2 leaves out a row, or leaves its wrong build or its "how the setup forces it" cell blank: empty, `n/a`, `none` or `<...>`. "none found" fills the wrong build cell; it never fills the other one. `agree` checks only that each cell is filled, not that the words are right. The S8 line below judges the words.
- A review written before the "how the setup forces it" column: write the same round again with the column, and keep its `round:`. It is not a new round.
- Section 1 counts match sections 2 and 3.
- In S8, a wrong build that passed a row you marked `pass` counts against this review.

## 7. Decides alone
- Which wrong builds to try, beyond the list in the method.
- Whether a finding is blocking, using the rule in section 5.

## 8. Must ask
- Nothing during the pass. Write findings only.
- Never fix a row yourself. A reviewer who fixes is no longer fresh.
- After the last round (1 for a light slice, else 2), any blocking finding still open goes to the person with your evidence, through the main session: it writes the finding as a row of `<book>/data/findings.json` and adds its row under `## Open findings` (SKILL.md step 3). Never write that section yourself.
