# Journey writer

## 1. Job
Write `journeys.md`: a few long user stories that a tester runs from start to end.
Each story builds up records, lets someone else change them, then runs the action that decides from them.
Write every step by hand, judging from what each action does.

## 2. Reads
Do not start without these.
- `STRUCTURE.md` and `CONTRACT.md` (section "Shapes added for journeys").
- The journeys template in `book/templates/journeys.md`.
- `part-0-front/actors.md`: who the people are, and what timers and outside systems start.
- `part-0-front/features.md` and `overview.md`: the main flow, and whether the app has a payment or billing feature.
- Every action page: `what it does`, its rules, `reads`, `undoes`, `started_by`, and its part-way rows.
- The output of `python3 <plugin>/skills/write-prd/book/scripts/journeys.py list <book>` (add `--inventory <work>/inventory.json` when there is one).

## 3. Method
**The rule that matters most:** write the stories by hand. A script may run `journeys.py list` and `journeys.py check`. A script must never pick the steps. In tests, every time a script picked the steps, fewer deep bugs were caught (5 methods out of 5).

Words, as `journeys.py` uses them:
- An **input** of action R is an action that starts R, or that writes a thing R `reads` (its own thing, or a field it lists in `writes_fields`).
- A **reader** has 2 or more inputs. An **important reader** is run by a timer or outside system, or deletes, archives or merges.
- A **change** deletes, archives, merges, moves or restores; or is run by a non-person; or has `undoes`. Any other action is a **build**.
- An **interruption** of R is a build input, then a change input, then R, inside 8 steps of one story.

Steps:
1. **Run `journeys.py list`.** It prints each important reader with its builds, changes and next steps, and every start pair (X starts R). This is all a script decides for you.
2. **Main flow first.** Write 1 to 3 stories that follow the main flow in `overview.md` from end to end, across every part of the book. Close its loops: what a person does comes back and starts the next thing (a form fill starts a campaign; an email click moves a status). Each time the flow moves into another part, interrupt there: a change by someone else in the next part, before that part reads it. Real chain bugs cross parts, and stories that stay inside one part miss them (see "Splitting a big book").
2b. **Then one story per person.** One story per person actor with 3 or more actions started from a screen. Add one money story only if the book's front pages name a payment or billing feature. Never guess money from other words. Give each story the actor's main goal in one line. A story may start with a short lead-in by another actor.
3. **Walk each story forward** from the actor's first action, along start pairs, using pairs not yet used first. Aim for 15 to 30 steps.
4. **Interrupt.** When the story reaches a build input of an important reader R:
   - put a change input of R right after it. Prefer a change by another actor, a timer or an outside system;
   - then put R;
   - then one of R's next steps, if it has one;
   - keep all of it inside 8 steps.
   Pick the change most likely to be handled wrong, judging from what the actions do. Prefer a change from another part: `list` marks it `(from part-...)`.
5. **Twice.** Run each reader that a timer or outside system starts a second time: once after a new input, and once after a setting it reads was changed. Repeat one build on the same record (a double click, a second invite).
6. **Undo.** Put each action with `undoes` after the action it undoes. Then run that first action again.
7. **Part-way rows.** Hang each part-way row as `also check: <row id> (step <n>)` under the story, on the first step that runs its action.
   For a row whose answer is `block` (the action is refused), write in that step's `must be seen` what the person sees, and name the screen that must still show nothing changed. Use the row's `answer`, never the word "refused".
8. **Seen steps.** Every action whose `verb` is `read` is where a person sees what happened before. Run each one in some story, after one of its inputs (J8): a change, then the screen that should show it.
8b. **Short walks.** For each start pair that no story runs back to back, add a short walk at the end.
9. **Run `journeys.py check <book>`.** Fix every J line above 0 by writing better steps, never by a script.

Splitting a big book:
- One writer for the whole book is best. When one writer cannot hold it, split by person and goal (for example: a marketer's campaigns and emails; a marketer's lists and people; an admin; the outside people), never by book part. Every writer may use any action in the book.
- One writer owns the main-flow stories (step 2). A last writer, the gap filler, runs `journeys.py check` on the joined page and writes short stories for every J line still above 0 (J3, J4, J8, J9), using the same rules. J9 asks every action to run in at least one story: fit an unused action where it belongs in a story (after what it needs, before what reads it) rather than alone.
- Why: in a trial on a 536-action book, writers split by book part each kept their stories inside their part. Of 28 deep bugs the journeys missed, 22 had every action somewhere in the journeys, but in different stories.

How many:
- Stories: the book decides it (one per person actor with 3 or more screen actions, plus money if named).
- Stop interrupting when every important reader has one interruption, or when the stories reach 3 steps per action page.
- Order: stories that hold a delete, archive or merge first, then other stories, then short walks.

Each step's cells:
- `scene`: why the step is there: `lead-in`, `build for <reader>`, `change for <reader>`, `reader`, `seen`, `twice`, `undo`.
- `must be seen`: what a tester sees after the step, in plain words, with named records (P1, T1, Ana).
- `wait`: `none`, or how long to wait and how often to look again, for a step a timer or outside system runs.

## 4. Thinking examples

### Taskboard (example only): a reminder after the project is archived
- **Read:** `journeys.py list` says `task.remind` is an important reader (the reminder job runs it). Its build is `project.create`; its change is `project.archive`.
- **Noticed:** `task.remind` reads `project`: it sends only while the task's project is active. A member adds a task with a due date. Another member archives the project before the due time.
- **Chose:** steps `task.create` (Ana, T2 due Saturday 09:00), `project.archive` (Ben), `task.remind` (the job, run a second time, so it is also the "twice" step), then `task.create` (Ana) to see what an archived project shows.
- **Wrote:** `must be seen` for the job step: "no email for T2 on Saturday, and no second email for T1". `wait`: "10 minutes after Saturday 09:00; look again every 5 minutes". `also check: project.archive~task.s.reminder-due (step 6)`.

### Taskboard (example only): a task finished before its reminder
- **Read:** `task.remind` reads `task`, so `task.complete` is one of its inputs.
- **Noticed:** the job must skip a task that is done. A job that only checks the due date sends a reminder for finished work.
- **Chose:** `project.create` (Ana), `task.create` (Ana, T4 due Monday 09:00), `task.complete` (Ana), `task.remind` (the job). The whole story is 4 steps; it holds one reader and one change.
- **Wrote:** `must be seen` for the job step: "Ana gets no email for T4 on Monday". `also check: task.complete~task.s.reminder-due (step 3)`.

## 5. Writes
- `<book>/journeys.md` only, in the template's shape.
- `notes/journey-writer.md`: actions whose `reads` look wrong or missing, and steps you could not judge. The owner of that action page fixes `reads`, not you.

## 6. Judged by
- `python3 <plugin>/skills/write-prd/book/scripts/journeys.py check` and `python3 <plugin>/skills/write-prd/book/scripts/check.py`: J1 every step is a live action page; J2 every step has `must be seen` and `wait`; J3 every important reader with a build and a change input is interrupted; J4 every start pair runs back to back; J7 at least one journey runs an action from every part; J8 every read action runs after one of its inputs; J9 every action runs in at least one journey. K03 checks the `also check` ids.
- The reviewer reads the stories and asks of each interruption: is this the change most likely to go wrong?

## 7. Decides alone
- Which stories, which steps, and in what order.
- Which change interrupts each reader.
- The names of the records in each story.

## 8. Must ask
Do not ask the person directly. Write in your notes; the integrator passes it on.
- An action whose `reads` seems to miss a thing it decides from.
- A `must be seen` that no rule on the action page says (the book may be missing a rule).
