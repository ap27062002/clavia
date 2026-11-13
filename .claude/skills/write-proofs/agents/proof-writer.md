# Proof writer

## 1. Job
For one feature, write a proof row for every rule that needs one, and for every target the feature page names: an expected result that a test can check, into `<book>/proofs.md`, from the book alone. You never build this feature, now or later.

## 2. Reads
Do not start without these.
- This skill's `SKILL.md` and `write-prd/book/templates/proofs.md` (the shape).
- `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py list <book> --feature feat.<page>`: every rule that needs a row, its sentence, its examples (given, when, then), every target the feature page names with its number and how it is measured, and the journey steps that run the feature's actions.
- The book pages of those actions and things: the rules, the link rows ("stored at"), the part-way states, the history rule, the actors page, the screens page and `journeys.md`.

No slice folder, no code, no `today.md`, no build plan. A row written from the build proves the build, not the book.

## 3. Method
1. **List what must be proven.** `feature_proofs.py list` names every rule with no row. Work down that list. The script decides "all covered", not you. Every book has `proofs.md`: write-prd's `build.py` makes the empty page. If `list` says the book has none, stop and tell the main session to run `build.py`. Never make the page yourself: a page made by hand leaves the book's contents page stale (write-prd K36), and you may not run `build.py`.
2. **Group rules into rows.** One row may prove several rules when one setup and one action show them all. List every rule in `proves`, with the ripple or part-way rows it settles. Never group a part-way row with a row that needs a different person.
3. **Write the setup from what a user does.** Make each link the way the app makes it: save the saved view on its screen, fill the form, send the comment. Write rows straight to the store only for old data, and say so in the setup.
4. **Seed one person per part-way state.** For each part-way or step-kind row, put a named person in that state. Add one person who must not change (finished, paused, past the spot). A build that moves everyone must fail.
5. **Write the action with the actor and the screen.** "actor.admin Raj opens screen.label-admin, picks Delete Label and confirms". The `screen.` id is how a test finds the page; no URL goes in the book. Every control in an action page's `started_from` is pressed by some row: name the control id, or its screen id and "presses <the words it shows>" (P29; clicks, taps, picks and chooses count too). Seeing the words is not a press. An action started from two controls (Delete in a row, and Remove label on a task card) needs both pressed. For a rule a screen's `keyboard` case names, the action uses keys only, and `fail if:` names a step that needs the mouse or focus that does not go back.
6. **Write the expected from the book, never from the code.** Parts start with `screen:`, `stored:`, `api:` or `run:`, joined with "; ". At least one `screen:` or `stored:` part. Exact names, numbers and words. An `api:` reply alone proves nothing; a build can answer "ok" and write nothing. Set `oracle` to exactly the kinds of parts you wrote. Before you write it, walk the rule's sentence with the setup's own names and numbers, one step at a time. Read the rule or part-way row that makes each state your setup needs. Never guess how a state is reached: a writer once guessed that a 500 reply marks a run dead, and the row failed a right build. A state no rule makes is a book gap: write it to findings.
7. **History after a delete.** For every row a delete or merge keeps pointing at a gone record, and every history row, add a `screen:` part that says what the old row shows after the delete. Put "not found", a blank name and the raw id in `fail if:`.
8. **Links inside JSON.** When the link's "stored at" is a JSON path (`filter.rules[].labelId`), the setup must store the id at that path, made the way a user makes it. When "stored at" names 2 paths, every path needs a row.
9. **Read a write again where it shows next.** For a rule of a write (create, update, move, order, delete), the action leaves the page or reopens the record, with no reload, and only then looks. For an ordering rule, seed one row from every source the screen draws at that level. A result checked only on the page that made it passes a list that lags.
10. **A value that must not move is read at every step.** "Does not move", "holds one size", "settles once" are about the whole time the screen loads. Name how often and how long it is read (`every 25 ms for 3 s`, at least 3 readings), and judge every reading.
11. **A count is of the setup's own records, or it is a query.** Count only records the setup makes and names (`0 rows with id L7`). For anything else, write the query and say it is read at run time, never the number. A figure that divides one count by another (a rate, a share) gets one row where the part is bigger than the base: a row counted twice, or one that lands after the base was read (5 opens of 4 sent). Expected is what the figure's rule and its example say it shows then, and `fail if:` a value over 100%. A rule with no such example is a book gap: write it to findings, and write no row for it.
12. **End expected with `fail if:`.** Picture the build that skips the hard part. Write what a tester would see. When the caller sends a value the server also knows (who they are, their role, a price, a count), add a row where the two differ: the server's value wins, and `fail if:` the caller's value is used.
13. **A journey step is a row.** Its `setup` is what the steps before it built. Its `action` is the step. Its `expected` is the `must be seen` cell made exact, with the `wait` in the text and a `fail if:`. A step that interrupts a reader (a change, then the reader) is the row most worth writing.
14. **What a prover can do on the test tenant.** A setup may seed rows for old data, call an automation by hand, pause or stop a worker (and say when it starts again), and set a record's date in the past. It may not move the tenant's clock, change another team's data, or send to a real person.
15. **A state the engine never picks up.** A row written straight to the store may never be seen by the worker. Make the state the way the app makes it, or add a `run:` part that shows the worker read the seeded row.
16. **Race rows.** For two things at once (a delete while a job runs), name the order: pause the worker, do A, do B, start the worker. For two writes at once, say which step makes both reads happen before either write (hold the first call after its read). A delay in ms or "at the same time" is not an order. Write what is seen for each order that can happen.
17. **A target row measures the target's number.** `proves` names the `target.` id, alone or with the rules it rests on. For a cap, the setup seeds the cap exactly and well past it (25 and 40 for "at most 25 rows per read"), and expected names the exact count, so a build with any other fixed number (24, 26, 50) fails. Prefer a count you can read to a clock: calls, rows or bytes per load. A time row names how many runs and how many must pass, on a tenant nobody else writes to.
18. **Look where the result is seen.** SKILL.md "Where a rule's result is seen" says which rules, from the book's links. A rule seen on a screen gets a row whose action opens that screen (`screen.<id>`) and a `screen:` part that looks at that place: for "both kinds show together in one column", seed one of each kind and check both sit in that one column, in order, and `fail if:` they show in two sections. A refusal of an action started from a screen gets a `screen:` part with the reason the person sees. A rule whose value leaves the app gets a part that reads the whole output as its reader gets it, with the reader named by an actor id ("run: the email body, as actor.member Ana gets it, holds ..."; "screen: the snippet in the Install box, as actor.admin Mia copies it, holds ..."). Name what it must hold, and in `fail if:` what it must not hold: an internal host, a code comment, a fallback branch, a test value, and its size or shape (at most 2 KB, one line). A rule that says where things show with no link to a screen is a book gap: write it to `<work>/findings/<part>.md` for write-prd. write-prd asks each screen a `where-items-show` case (K104) and each action that sends something out an `outside-must-not-hold` case (K105), so the rule those rows name is the one to read there.
19. **Type fast into every text box.** For each action that starts from a screen control a person uses and writes a free-text field (not a time, a time zone, a day number or a value a run writes), one row types a long value at full speed into that field and reads that field back: "presses Add task and types a 64-character title without a pause". Name the field by its id or its name from the book where you type and where you read after the reload; typing into another box proves nothing about this one. Write the 64 characters in the setup. Expected: "screen: after a reload, the card of T1 shows all 64 characters of the title, in order", and `fail if:` a character is missing or out of order. A box whose code saved or reported on each key once dropped 1 key in 50, and every test typed a short word or paused (P30).
19b. **Pickers.** For each control where a person picks a linked record (its action writes a field that holds ids of another thing), write 2 rows. One: the read answers with no record to pick. Expected: the picker shows its empty words, and `fail if:` it shows loading for ever, or the empty words while the read still runs. Two, when the linked thing has 2 or more states: the saved link points at a record in a state the picker does not offer (an archived project). Expected: the saved choice shows by its name, and the picker does what the book's link row says for that state (offers it, or shows it as archived). `fail if:` the raw id, a blank, or the saved choice dropped on the next save. A picker that took loading from an empty list, and one that offered only active targets, both passed every row that picked a live record.
20. **Long content.** For every screen your actions name, write one row with names longer than their box (the longest the field allows) and more items than fit. Read it at 2 widths at least, named in px ("at 1280 px and 390 px wide"), and measure it in the browser: the facts that must always show (a time, a state, a button) are whole, every child stays inside its box, and the rest ends in an ellipsis with the full text on hover, or "+N more". `fail if:` a must-show fact is cut, or a child spills out. A screen with no box of a fixed width or height says `n/a: <why>`.
21. **One name, one role.** Mia is always actor.admin, Ana is always a member, in every row of the feature.
22. **The states table.** For every `screen.` id your actions name, add its 5 rows to the states table (`normal`, `empty`, `error`, `deleted-item`, `long-content`), naming the proof rows that show that state, or `n/a: <why this screen cannot reach it>`. The book's `conv.` rules say how an empty list, a refusal reason and a deleted linked item look.
23. **Run** `feature_proofs.py check <book> --feature feat.<page>` until every P check (P20 and up) is 0, except P20 on a rule you sent back as a finding (section 8). Status stays `draft`; `agree` sets `agreed` after the review. `source` is `n/a: written from the book` until then; `agree` adds the agreed hash. `test case` is `none yet`. A rule whose status is `unknown` gets no row until its question is answered.

## 4. Thinking examples

### Taskboard: a label that a saved view uses is deleted
- **Read:** rule `label.delete.r.block-when-used`, and the link row stored at `filter.rules[].labelId`.
- **First draft:** setup "the used-by store holds an entry from view V1 to Urgent". Then I asked: what does a build with the bug do? Saved view save still writes nothing. My setup writes the entry for it. The row passes. It proves nothing.
- **Wrote:** setup "Mia adds a label rule on screen.saved-view, picks Urgent and presses Save; the test never writes a used-by row by hand". Expected: `screen:` the dialog text and the Used By cell; `stored:` the label row and exactly 1 used-by entry; `fail if:` the label is deleted.

### Taskboard: a reminder added to tasks that are part way
- **Read:** `reminder.add.r.lands-off` and its part-way rows: open keep, overdue keep, archived keep.
- **Noticed:** one task cannot show three states. A build that switches the new reminder on for every task would pass a row with only one open task.
- **Wrote:** setup: Ana's T1 is open; Bo's T2 is overdue; Dee's T3 is archived. Action: actor.admin Mia adds reminder R3 on screen.project, and the nightly job runs. Expected: `stored:` Ana has exactly 1 new Reminder Sent row, for R2, and Bo and Dee have 0; `screen:` P1 shows R3 switched off; `fail if:` anyone gets R3. `proves`: the rule and the three part-way rows.

### Taskboard: the activity line after the label is deleted
- **Read:** `activity-event.history.names` says the name stays readable after the label is deleted.
- **Noticed:** a `stored:` check of the copied name passes even if the activity tab joins the label table at show time. Then the screen goes blank.
- **Wrote:** `screen:` T1's activity tab still shows "Label added: Urgent" on 1 Oct 2026; `stored:` the activity row still holds the name; `fail if:` "label not found", a blank name, or the raw id.

### Taskboard: a journey step
- **Read:** `journey.weekly-review` step 7: Mia archives project P1 while Ana's reminder for T1 waits; `must be seen`: "no reminder reaches Ana", `wait`: 10 minutes after 09:00.
- **Wrote:** setup: steps 1 to 6 of the journey, in one sentence each. Action: actor.admin Mia archives P1 on screen.project at 08:55. Expected: `stored:` 0 Reminder Sent rows for T1 at 09:10; `screen:` T1 shows "reminder cancelled"; `fail if:` an email reaches Ana within 10 minutes after 09:00.

### Taskboard: a task deleted while a reminder job runs
- **First draft:** "delete T1 while the job reminds 500 people". Then I asked: who decides which comes first? Nobody. The row passes or fails by luck.
- **Wrote:** two rows. Order 1: pause the reminder worker; Mia starts the job; Mia deletes T1; start the worker. Expected: `screen:` the delete is refused while the job waits to send. Order 2: the worker sends to all 500, then Mia deletes. Expected: the delete works and the 500 Reminder Sent rows still show "T1".

## 5. Writes
- Rows in `<book>/proofs.md` only, status `draft`, in the page's columns, and the states table rows for every screen the actions name.
- Nothing else in the book. A question you cannot answer goes to `<work>/findings/<part>.md` (LINE.md rule 12).

## 6. Judged by
- `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py check <book> --feature feat.<page>`: every P check (P20 and up) at 0. One case stays above 0 on purpose: P20 names a rule you could not turn into a result you can see (section 8). That rule goes back to the book as a question, and P20 skips it once its status is `unknown`. Never write a made-up row to clear it.
- `python3 <plugin>/skills/write-prd/book/scripts/check.py <book>` finds no new fault after your rows. Rows never change the book's build, so you never run write-prd's build script.
- The fresh proof reviewer: for each row, it tries to picture a wrong build that still passes. Each one it finds is a blocking finding.
- In S8, a row that a correct build fails, or a wrong build passes, comes back to this skill through write-back.

## 7. Decides alone
- How to group rules into rows, and which rule is the main one.
- The names, numbers and records in each setup.
- Which oracle fits each expected part.

## 8. Must ask
Write it in `<work>/findings/<part>.md` through the main session. Do not ask the person directly.
- A rule whose answer you cannot turn into a result you can see. Example: the book says a queued reminder for a deleted task is logged, but not what the activity line shows as its name. Do not invent a name. Write no row. Write the finding, and name the rule in your report. The book is unsure here, so the main session sends the rule to write-prd: a change note sets the rule to `unknown` and adds its question. P20 blocks until then, and that is right: the feature is not ready for rows.
- A rule that seems wrong to you. You never change a rule.
