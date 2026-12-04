---
name: write-prd
description: Use when writing or updating the product book (PRD) for an app. Ways in - from the code of an app someone already built, from a product request or Figma frames for a new app (the PM team confirms the facts), or from a product the app copies (its docs, or screenshots and help pages when it has no docs). Also use when a feature is added to an app that already has a book.
---

# write-prd

This skill writes the product book for one app.
The book says what the app does, with one home for every fact.
Its shape is in `STRUCTURE.md`. The shapes shared between parts of this skill are in `CONTRACT.md`.
Read both before you start. Do not change either file.

Run every command from the app repo root. `<plugin>` is this plugin's folder. Paths like `agents/`, `book/` and `readers/` are inside this skill's folder, `<plugin>/skills/write-prd/`.
Folder names in angle brackets come from `product-book.json` at the app repo root: `<book>/` is `folders.book`, `<work>/` is `folders.work`, `<as-built>/` is `folders.as_built`, `<frontend>/` is `folders.frontend`, `<backend>/` is `folders.backend`, and `<reference-docs>/` is `folders.reference_docs`. `SETTINGS.md` at the plugin root has the defaults.

## What is in this folder

| Path | What it is | Who owns it |
|---|---|---|
| `STRUCTURE.md` | the agreed book structure | nobody edits |
| `CONTRACT.md` | shared shapes: commands, `inventory.json`, front matter | nobody edits |
| `CASES.md` | the one list of case kinds a page answers, read by `check.py` | book builder |
| `book/templates/` | one template per page kind | book builder |
| `book/scripts/build.py`, `check.py`, `test_checks.py` | build the joined pages, run the checks | book builder |
| `book/scripts/pm_questions.py` | read and count the open questions and the PM's saved answers | book builder |
| `book/scripts/drop_out_rows.py` | drop the open gap rows of a feature a decision takes out | book builder |
| `book/scripts/open_findings.py` | after the last review round, check each blocking finding left is an open one-way question that blocks its rules | book builder |
| `book/scripts/rename_ids.py` | give moved rows the id of their new page, in the book and the gap rows (Way 3 split) | book builder |
| `book/scripts/journeys.py` | list the readers journeys must test, and check `journeys.md` | book builder |
| `readers/<stack>/read.py` | read an app's code into `inventory.json` | reader builder |
| `readers/frames/read.py` | read Figma frames (or frames read by eye from images) into `inventory.json` | reader builder |
| `agents/*.md` | one card per agent role | this skill |
| `eval/` | blind tests of this skill | eval builder |

**Writing agents never open `eval/`.** It holds the test tasks for this skill. A book written with the tasks in view cannot be tested fairly. The answer keys live outside the repo.

## The agents

Each card has 8 parts: job, reads, method, thinking examples, writes, judged by, decides alone, must ask.
Give an agent its card path. Do not give it a title or a persona. The card is the whole brief.

| Card | Job in one line |
|---|---|
| `agents/planner.md` | turn the inventory (or the feature list) into parts, folders and owners |
| `agents/thing-page-writer.md` | write `00-about.md` for each thing in one part |
| `agents/action-page-writer.md` | write one page per action in one part, then that part's kinds and screens pages |
| `agents/front-pages-writer.md` | write the front pages and feature pages, with the person |
| `agents/journey-writer.md` | write `journeys.md` by hand: long user stories that interrupt each important reader |
| `agents/reviewer.md` | a fresh agent that tries to break the pages and checks facts against the code |
| `agents/integrator.md` | the only agent that runs build and check; sends each failure to its owner |

## Three lessons from the tests (read these first)

1. **Most misses were missing or wrong facts, not bad structure.** The book is only as good as the reading of the newest code.
2. **One test book had a page for an action that does not exist** (an Archive action on a label). Both of its readers believed it. So every action page must name where the action is started, from the inventory. Never write an action the inventory does not have.
3. **The code changed while the book was being written.** An automation went from version 36 to 37 mid-run and changed what people get. Always read the highest saved version. Re-run the reader at the end and compare.

## Files you make

- The book: `<book>/`, default `folders.book` in `product-book.json`. Ask the person if the repo has no clear place.
  It includes `journeys.md` at its root: long user stories that write-proofs reads to write proof rows (Way 1 step 5b). Nobody runs a journey as a test; the rows in `proofs.md` are the tests.
- A work folder beside it: `<work>/`. It is not part of the book. It holds:
  - `inventory.json` (from the reader) and `inventory-start.json` (a copy made before writing starts)
  - `plan.md` (from the planner)
  - `notes/<agent-name>.md` (one per agent: questions, ids it needs from others, things it could not do)
  - `check/round-<n>.txt` (the check output of each round)
  - `review/round-<n>.md` (the reviewer's findings)
  - `pm/` for a book the PM team confirms: `request-<date>.md` (the request, word for word, with `who:` and `date:` front matter), `answers.md` (one row per answer, written by pm-loop's session)
  - `frames.md` (from the frames reader), `shots/` (notes of screenshots, walk-throughs and videos), `web/` (saved help pages), when the start uses them

## Pick your start

| Start | Way | What says a fact is true | Done also needs |
|---|---|---|---|
| a. New app from a text request | Way 2 | the PM team (`pm:` rows) | `check.py --done` exit 0 |
| b. New app from wireframes or Figma frames | Way 2, with the frames reader | frames for screens (`fig:`); the PM team for behaviour | `--done`, and `--inventory` from the frames reader |
| b2. New app from a clickable prototype (screens built by the team, sample data, no real backend) | Way 2, with the prototype as a screens source | the prototype for screens (`proto:`); the PM team for behaviour | `--done`; K67: no `decided` rule rests on `proto` alone |
| c. Clone of a product with public docs | Way 4 | the docs, under the floor decision | K46: every floor rule quotes the docs |
| d. Clone with no docs (screenshots, trial account, help pages, videos) | Way 4, no-docs part | `shot:` and `web:` notes, under the floor decision; the PM team for one-way doors | `--done` |
| e. Inherited app | Way 1 (then Way 4 or Way 2 for a target book) | the code (`today`) | the Way 1 numbers |
| f. New feature on an app with a book | Way 3 | the same truth source as the app's book | `--done` on the changed rows |

## Where facts come from

A source is `<alias>:<path> "<quote>"`. The alias name says what kind of source it is.

| Alias | What it is | It may make a rule | Rank when two disagree |
|---|---|---|---|
| `pm` | a PM answer row in `pm/answers.md`, or a line of the request file | `decided` | 1 |
| `shot` | notes of what was seen in the real product: one line per thing seen, with the image name or video time | `decided`, under the floor decision | 2 |
| a docs alias from `reference.aliases` (like `mk`), and `web` | the copied product's docs; saved help pages with the URL on line 1 | `decided`, under the floor decision | 3 |
| `fig` | `frames.md` from the frames reader | screens, controls, `started_from`, screen text. Never a behaviour rule alone | 4 |
| `proto` | a clickable prototype the team built: its code, its README and its build notes. It is not the real app | screens, controls, `started_from`, screen text. Never a behaviour rule alone (K67) | 4 |
| any other alias (`be`, `fe`, `app`) | the app's code | `today` | not ranked: it says what runs now |

- **A rule is `unknown` until something outside the agent confirms it.** The agent's guess goes in the question: it is the recommended option, and the default for a two-way door. A one-way door waits.
- **A PM answer confirms it.** The rule becomes `decided`, names `dec.<date>.pm-is-the-reference`, and quotes the answer row: `pm:answers.md "keep only the owner's id"`. The question gets `status: answered`. A one-way door also gets its own decision page.
- **Two sources disagree:** the rule is `conflict`, with a question to the PM. The higher-ranked source is the recommended option.
- **A floor decision names its alias.** `dec.<date>.reference-is-the-floor` has `reference: [<docs alias>]` (or `[shot, web]`); `dec.<date>.pm-is-the-reference` has `reference: [pm]`. K46 then blocks a rule under it that quotes none of them.
- **`today` needs code.** K48 blocks a `today` row whose sources are all `pm`, `fig`, `proto`, `shot` or `web`.
- **Screens never decide behaviour.** K67 blocks a `decided` rule whose sources are all `fig` or `proto`. What a prototype does is a question for the PM, with the prototype's way as the recommended option.

## Way 1: from code (an app that already exists)

Use this when the app has code and nobody wrote its book, or the book is out of date.
The person sees only conflicts and the front-page questions. Agents decide every fact from the code.

### Step 1. Run the reader

1. Find the app's code folders: frontend, backend, automations. Ask the person if you cannot find them.
2. Run `ls <plugin>/skills/write-prd/readers/` and pick the reader for the app's stack.
3. Run `python3 <plugin>/skills/write-prd/readers/<stack>/read.py <source-root> --out <work>/`.
4. Copy `inventory.json` to `inventory-start.json`.
5. Open `inventory.json`. Check `made_at` is from today. Check every `sources` root is a folder you expected.

If no reader fits the stack, stop. Tell the person. Do not write `inventory.json` by hand unless the person says yes. If they do, the reviewer checks every row of it, not a sample.

### Step 2. Plan the parts

Start one planner agent with `agents/planner.md`.
It writes `<work>/plan.md`: the parts, the folder of each thing, the owner agent of each folder, the shared id lists, and the waves.
Read the plan before step 3. Check three numbers:
- every inventory thing has one folder, or one `not-written` reason;
- every inventory action sits under the folder of its thing;
- no folder has two owners.

### Step 3. Write thing pages (wave 1)

Start one thing-page writer per part, all in one message, so they run at the same time.
Each writes `<part>/<thing>/00-about.md` for every thing it owns.
Wait for all of them. Action pages need the link, state and reach ids these pages define.

### Step 4. Write action pages (wave 2)

Start one action-page writer per part, all in one message.
Each writes `<part>/<thing>/<action>.md` for every inventory action it owns.
Every action page names `started_from` with the refs from the inventory row of that action.
An action that only another action starts (one automation calling another) also names that action in `started_by`.
An agent that thinks an action is missing from the inventory writes it in its notes file. It does not write a page.

### Step 5. Write kinds, screens and front pages (wave 3)

In one message, start:
- each part's action-page writer again (same card) for its `kinds-<list>.md` and `screens/<menu area>.md`, with a `Screen cases` row for each thing a screen works out for itself (K72), and for how the records it names open (K87);
- one front-pages writer for `part-0-front/`, `README.md`, and every `feature-<name>.md`.

The front-pages writer asks the person the depth and in-or-out of each feature (see its card).
The person's answers go in `features.md`. Until they answer, depth stays `unknown` with a question id.

### Step 5b. Write journeys

Do this after the action pages and `actors.md` exist. It is "5b" so the other step numbers stay the same.
1. Run `python3 <plugin>/skills/write-prd/book/scripts/journeys.py list <book> --inventory <work>/inventory.json`.
   It prints each important reader with its build inputs, change inputs and next steps, and every start pair.
2. Start one journey writer with `agents/journey-writer.md`. Give it the list output. It writes `<book>/journeys.md` by hand.
   No script picks the steps: in tests, every time a script picked them, fewer deep bugs were caught.
   A book too big for one writer is split by person and goal, never by book part, with one writer for the main flow
   (the card's "Splitting a big book"). Then one gap filler writes short stories for what `check` still flags.
3. Run `python3 <plugin>/skills/write-prd/book/scripts/journeys.py check <book>`. Send each J line above 0 back to the journey writer.
   A `reads` that looks wrong goes to the owner of that action page.
4. The journeys are the proof writer's input: write-proofs turns each step into a row of `proofs.md` (its feature mode).
   No journey is run as a test on its own.

### Step 6. Build and check

Start one integrator with `agents/integrator.md`. It runs, in order:
1. `python3 <plugin>/skills/write-prd/book/scripts/build.py <book>`;
2. `python3 <plugin>/skills/write-prd/book/scripts/check.py <book> --inventory <work>/inventory.json`.

The checks' own tests run in the product-book repo before every copy, so the app never runs them.

It saves the output to `check/round-<n>.txt` and sends each failing id to the agent that owns it.
Owners fix. While fixing one page, an owner may run `check.py <book> --changed <path>` for a fast,
narrowed look at just that page; the integrator still builds and checks the whole book for each round.
Up to 5 rounds.

### Step 7. Fresh review

Start one reviewer with `agents/reviewer.md`. It must be a new agent that wrote no page.
It tries to break the pages and checks facts against the source quotes.
It hunts for invented actions and for pages that cite an old version.
It writes `review/round-<n>.md`. Each finding has an id, a page, a kind, the evidence, and `blocking: yes` or `no`.
Its header has the line `today rows sampled: <read> of <total>`.
When a part has more than 150 `today` rows, start one more fresh reviewer for pass 4 of that part alone, in the same message. One agent for every pass read 10% of a 310-row part, half its floor.
A review below the floor (at least 20%, and at least 30) is not done. Start a new reviewer for the rows left.

### Step 8. Fix

Send each blocking finding to the owner of its page. Then run step 6 again.
Then start a new reviewer (not the same one) for round 2. It re-checks every round-1 finding and takes a fresh sample.
At most 3 review rounds. After that, any blocking finding left goes to the person, with the evidence, as a question on the page.
Its `blocks:` names the rule ids the finding is about, and each of those rules goes back to `unknown` with that question id.
It is always `door: one-way`, never two-way with a default: the owner chose that such a finding waits (#276). So it holds back each ticket on those rules, because dev-loop's `pick.py` refuses a rule an open one-way question blocks.
Then add a row under `## Open findings` in the round 3 file: `| <finding> | <q. id>: <what> | <why left open> |`.
`python3 <plugin>/skills/write-prd/book/scripts/open_findings.py <book> --review <work>/review` checks the hand-off: each blocking finding of the last round has that row, its question is in the book, open and `door: one-way`, and each rule it blocks is `unknown` and names it in `questions:`. The rounds rule (a hand-off only in the last round) is `scripts/review_rounds.py`'s, as for write-proofs and make-decisions; write-prd's book review keeps 3 rounds.

### Step 9. Last read of the code

The integrator runs the reader again into a fresh folder and compares it with `inventory-start.json`.
Any change (a new action, a removed control, a higher automation version) sends those pages back to step 4 for their owners.
Then step 6 runs once more.

### Step 10. Done

Done means every line below is true. Report each as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| every `block` line in the last check output | count 0 |
| `test_checks.py` | passes |
| action pages whose id is not an inventory action | 0 |
| action pages with no `started_from` from the inventory | 0 |
| inventory things and actions with no page and no `not-written` reason, leaving out `only_reads` rows | 0 |
| report line "source quotes not found again" | 0 |
| `open_findings.py <book> --review <work>/review` exit code (blocking findings in the last review round that are not an open question on the page) | 0 |
| `today` rows the reviewers checked against the source | at least 20%, and at least 30 rows |
| action pages whose `started_from` a reviewer opened | 100% |
| cited automations checked to be the highest saved version | 100% |
| differences between the last reader run and the inventory the pages cite | 0 |

Also give the person:
- every `not-written` reason, in one list;
- every read-only item that others call, with no page and no `not-written` reason (report line R40), by name. It does not stop done. A page for it or a reason takes it off the line. A read-only item with no known caller is not named;
- every open question that is a one-way door, first;
- every finding `open_findings.py` names as handed to the person, with its question;
- every history row that copies a personal field (report line R14), with its question;
- the count of pages by kind, and of rules by status (`today`, `decided`, `unknown`, `conflict`, `removed`).

## Way 2: from a request or from frames (a new app)

Use this when there is no code yet. There are no reference docs either.
The agents write the book and every question. **The PM team is the reference:** they confirm or correct each fact.

### Step 0. Save the inputs where a source can point

1. Save the request word for word as `<work>/pm/request-<date>.md`, with `who:` and `date:` in its front matter. Its lines are now `pm:` sources.
   The PM writes it from `request-template.md`: each screen and pop-up in words, each control and what it does. A request with no screens goes back to the PM once, with that file, before any page is written.
2. Write `decisions/dec.<date>.pm-is-the-reference.md`: the PM team confirms the book; its block has `reference: [pm]`.
3. Add the alias rows to the README table: `pm` for `<work>/pm`, `fig` for `<work>` when there are frames, and `proto` for the prototype folder when there is one.
4. **Frames (start b).** Run `python3 <plugin>/skills/write-prd/readers/frames/read.py <frames-dir> --out <work> [--config <file>]`.
   - With a working Figma connection, save each file as JSON (the REST `GET /v1/files/<key>` shape) into `<frames-dir>`.
   - When the connection is down, export the frames as PNG. An agent looks at each image and writes the by-eye shape (`readers/README.md`). The reviewer checks every eye-read control against its image.
   - Read the gaps it prints. Each guessed thing and each control with `calls: unknown` becomes a question for the PM.
   - From here on, the waves run with `--inventory <work>/inventory.json`, as in Way 1. Every action page starts from a frame control (INV1).

4b. **Screens in words (start a, no frames).** Write the request's screens as the by-eye shape (`readers/README.md`): one frame per screen and per pop-up, named as the request names it, one node per control with its words, and `goes_to` when the request says it opens another screen. There is no image, so leave `image` out. Then run the reader as in item 4, and use its inventory the same way. Each control the request names now needs an action page (INV1), so a missing add, delete or reorder shows up as a gap, not as a surprise in the build.

5. **A clickable prototype (start b2).** Read it like a set of frames, by hand. There is no reader script for it.
   - The menu gives the parts. Each screen gives its controls and screen text, quoted as `proto:<path> "<words>"`.
   - Every behaviour the prototype shows (what a button does, what is saved, who can see it) becomes an `unknown` rule with a question. The prototype's way is the recommended option. Sample data is never a rule.
   - Its README and build notes often say why a screen works the way it does. Quote them as `proto:` too, and still ask the PM.
   - The prototype keeps changing. Quote the line as it is today. When it moves, K24 shows the quote is gone, and the page is updated.

### Step 1. Front pages first, with the person

Start one front-pages writer. It works with the person, through you. It writes, in this order:
1. `overview.md`: what the app is, the main flow, one line per feature.
2. `features.md`: every feature with depth (small, medium, full) and in or out. **The person picks depth and in or out.** The agent proposes; it never decides these.
3. `actors.md`: people by role, timers, outside systems, attackers.
4. `goals-duties-cost.md`: targets with numbers, laws and rules the app must follow, the cost ceiling.
5. `glossary.md`: one meaning per word.

Ask in batches, not one at a time. At most 5 questions per batch. Each has options, a recommended one, and what happens if the person says nothing.
Do not go to step 2 until every feature marked `in` has a depth from the person.

### Step 2. Plan the parts

Start the planner. With no inventory, it plans from `features.md`: one part per main menu area, in main-flow order.
It lists the things from the nouns in the request and the feature pages, and splits them with the rules in `STRUCTURE.md`.
It lists the actions from each feature's journey steps and from timers in `actors.md`.
The person reads the thing and action lists once and says yes, or names what is missing.

### Step 3. Things, then actions

Same waves as Way 1, steps 3 to 5.
Differences:
- Rules have status `decided`, `unknown` or `conflict`. Never `today`: nothing runs yet (K48).
- A rule the request states plainly is `decided` under the PM decision, quoting the request line.
- Every other rule starts `unknown`, with a question. The agent's best guess is the recommended option.
- A frame shows what a screen offers, not what happens. "Delete" on a frame says nothing about linked things. Those rules are `unknown`.
- `started_from` names a frame control from the inventory, or a screen control, timer actor or kind the book defines. Check K44 blocks a `started_from` that looks like a book id and is defined nowhere.
- Then write journeys, as in Way 1 step 5b (with `--inventory` only for frames).

### Step 4. Ask the PM team, carry the answers in

The PM answers every question as a card in pm-loop's `session`. That is the one way in. Nobody
sends a file of questions, and nobody types rows into `answers.md` by hand.

1. Run `/pm-loop session` (`/next-step` does it for you when questions are open). The PM answers
   one card at a time. `save_answer.py` writes each answer as one row in `<work>/pm/answers.md`:
   `| q.<id> | <who> | <yyyy-mm-dd> | <answer> |`.
2. For each batch of answer rows, a background run carries them in (`pm-loop/agents/carry-in.md`):
   - the rule says the answer, gets `status: decided`, names the PM decision, and quotes the row (`pm:answers.md "<words from the answer cell>"`);
   - the question gets `status: answered`, and its `answer` quotes the same row;
   - every other row the question blocked is checked again (K50 lists rows still waiting);
   - a one-way door also gets a decision page, `decided_by: <the PM's name>`, with the row quoted in its reason. The same owner writes it. One file per decision, so two owners never share a file.
   - so every confirmed rule names the PM who confirmed it: in the `who` cell of its quoted row (K47 checks it), or in `decided_by`. A rule no PM confirmed stays a question for the PM. Never write `decided_by: agent` on a new app's rule.
   - an answer a writing agent sees outside a card (a ticket comment, a message another agent passes on) is not
     saved yet. The agent writes it on the question as `seen: <where> "<the words>"`, makes it the recommended
     option, and leaves the rule `unknown` and the question `open`. Report R45 lists each such question, so the
     next pm-loop session asks the PM to save it as a card. Nothing else carries it in.
3. `python3 <plugin>/skills/write-prd/book/scripts/pm_questions.py <book> --pm <work>/pm` counts what is left: open questions, and answers not yet carried in. Repeat until the PM has no more answers to give.

### Step 5. Build, check, review

Run the integrator as in Way 1 step 6 (with `--inventory` for frames, without for a request).
Then one fresh reviewer. With no code, it checks pages against the request, the PM's answer rows, the frames and `features.md`.
It looks hardest for actions no journey step, frame control or timer starts, for features marked `in` with no actions, and for rules that say more than their PM quote.

Done means, by script:
- `check.py <book> --done` exit code 0. With `--done`, three more lines block: D1 every one-way door answered by a person (a decision by a person, or a `pm:` answer row); D2 every decision changes at least one row; D3 every PM answer row is carried into the book (a slice question's row: a book decision answers it, written by pm-loop's carry-in).
- 0 blocking review findings, and every `in` feature has at least one action page.
- Report R20 (rules not yet confirmed) to the person as a number, with the two-way doors that run on their default.

## Way 3: updating a book

Use this when a book exists and the app changed, or a feature is being added.
A request is first a scope row of the feature whose area it is in. A new row in `features.md` is only for a new area of the app, named as the front-pages writer says (K112).
1. Run the reader into a fresh folder, always with `--previous <the inventory the book was written from>`, so no control id moves to another control. Compare the two inventories.
2. Write a change note in `<book>/changes/open/chg.<date>.<slug>.md`: added, changed and removed rows by id.
   A note applied in planned parts lists the rows of the later parts under `later: [ids]`. K65 lets them wait while the
   note is open, and judges them once it is done. A screen control the code took out keeps its row and id, with
   `no action: gone: <what took it out>` (templates/screens.md).
3. Run `build.py`. Read `generated/recheck.md`: it lists every row to re-check.
4. Run the planner on the changed things only. Then waves 1 to 3 for those folders only.
   When actions were added or removed, or their `reads`, `undoes` or `started_by` changed, run Way 1 step 5b: the journey writer updates the stories that run them.
5. Run steps 6 to 10 of Way 1. The reviewer also reads every row in `recheck.md`.
   - With no code yet, new rules follow the book's own truth source: `unknown` with questions, then the PM's answers (Way 2, step 4). Run `check.py --done` before the change is done.
6. Move the change note to `changes/done/`. Add one line to `CHANGES.md`.

Check K65 blocks a half-applied note: once any of its `added`/`removed` rows have moved (one
added row now defined, or one removed row now gone), every row named must move too, or the note
is reported, naming which rows lag. A note nothing has started yet is not flagged -- that is the
normal state of everything in `changes/open/` before anyone picks it up.

**One feature, one change note.** This way ends with exactly one change note per feature, in `changes/open/` or `changes/done/`.
The line names it by its id: the slice's `today.md` says `book_change: chg.<date>.<slug>` (check-today F1).
Every row the feature needs must be in the book before the line starts: pages, rules, links, ripple rows, and questions answered or decided. check-today F2 refuses a slice whose own change note still adds rows.
A rule the feature adds on an action page homed in another feature names the feature in its rule block (`feature: feat.<page>.scope.<row>`). Its proof rows, its level and its questions then count for the feature that added it, not for the page's home. Check R47 lists a rule a deeper feature's slice holds on a shallower feature's page with no such key.

**A too-big action is split here,** with one change note per action. Check R39 lists it, and /next-step's split step starts this way for it.
The old action gets `status: removed`. Each trigger gets its own action page with the rules it needs, and the note names every row it moves. The fresh reviewer (step 5) checks that no rule was lost.
A row that moves gets the new action's id, because an id names the page it lives on. Move each rule, example, ripple, part-way and case row to its new page under its old id first. Then run `python3 <plugin>/skills/write-prd/book/scripts/rename_ids.py <book> --to <new action> <old id> ...` once per new action. It writes the new id on every page, adds `<old> -> <new>` to the new page's `old_ids`, and repoints the gap rows of `<work>/gaps` (K74). Never rename rows by hand.
The removed page keeps its start, its writes and its history for the record. It owes no verb row, no case rows and no part-way rows, and its old start is no shared control: K12, K15, K18, K26, F1, F3 and F4 read only live pages.

**A book bug from the line is fixed here first,** with one change note. Its change block carries `bug: bug.<slug>`, the id of the bug row, so the line can link both ways. check-today B6 waits for that note before S2.

A removed action keeps its page with `status: removed`. Its id is never reused. Check K13 does not ask what starts a removed page. Its rules get `status: removed` too, or move to the page that now holds them, with that page's ids (`rename_ids.py`, above).

## Way 4: the target book, from a reference product

Use this when the app copies a known product (an app that rebuilds a product that has public docs) and the code still has gaps and bugs.
The book from code (Way 1) says what the app does today. The target book says what it must do. The gap between them is the work list.

1. **Keep the as-built book.** Copy `<book>/` to `<as-built>/`. Never edit the copy. It is what gap scans compare against.
2. **Name the reference.** Write `decisions/dec.<date>.reference-is-the-floor.md`: which product, where its docs are, and the rule "build at least everything the reference supports, the way it does it". Its block has `reference: [<docs alias>]`, so K46 counts every rule under it that quotes nothing from the docs.
3. **Add the alias.** Add the docs folder to the README alias table, for example `mk` for `<reference-docs>/`, and list it in `reference.aliases`.
4. **Rewrite every page as if for the first time,** in the same waves as Way 1. One agent per part, same owners, same ids. The agent reads the reference docs for each thing and action first, then the as-built page.
   - A rule the reference states: status `decided`, `decision:` the reference decision id, and a source quote from the reference docs.
   - The reference does not state it, and it is only ours (a data check, our own detail): keep it, add `ours: yes`, and keep its code source. Status stays `today`.
   - The reference does not state it, and it says what the product has, counts or where it puts things ("type B has no filter", "this figure counts Y"): `unknown`, with a question and our code's way as the recommended option. A backend refusal is not a fact about the product. A label alone is not a definition.
   - The reference and our code disagree: the target rule follows the reference. Do not copy the code's behaviour. The as-built copy keeps the old behaviour, so the gap scan finds it.
   - An action the reference has and our code lacks: write its page. `started_from` names a screen control the book defines on the screens page, with `ours: no-code-yet`.
   - **Every place that starts it.** The reference may start one action from several places: a toolbar, a row menu and a detail page. Write one control row on the screens page per place, and name each in `started_from`. A place our code lacks still gets its row. The page keeps the start the code has, so INV1 passes, and scan-gaps makes the other rows into missing-control work (#278).
   - **Look at the reference's screens, not only its docs.** Docs skip figures and buttons that the screen shows. For each screen, open the reference's own screenshot (in its docs, or one the person gives). Write a `shot` line (below) for each figure or control it shows that the docs do not name, and give each its row. Add `shot` to the alias table and to the floor's `reference:` list (#278).
   - Never invent what the reference does. No quote, no `decided`.
   - **Copy, or judge first.** `decided` under the floor says the copy is right, not only that the reference does it. When you have not judged it sound (the reference's own pages call it a bug or a limit, it breaks another rule of the book, or you cannot tell), keep it `unknown` with a question: "the reference does X; copy it, or not?". The reference's way is the recommended option. R20 counts it with the rules not yet confirmed. No new key (#285).
   - K89 blocks a rule that is none of these. Words cannot tell a claim about the product from a data check, so the mark says which it is. A frame does not count: it shows screens, not behaviour. A rule's numbers are in its quotes, or it says `ours: yes`.
   - **Copy the screen too.** Each screen and control row's `where` cell says what the reference shows: one actions menu or loose buttons, and a sub-list in place or on its own page. Its source quotes it, the cell starts `ours: ` when only our app has it, or the cell names an open question (K89). Once that question is answered, write the place in the cell (K90).
   - After the action pages, write journeys for the target book, as in Way 1 step 5b.
5. **Build and check without `--inventory`.** The target book has actions the code does not have yet.
6. **Review against the reference.** The reviewer opens every reference quote. It looks hardest for reference features with no page, and for target rules that silently copy the code's behaviour.

Done means the Way 2 numbers, plus: every rule with status `decided` has a reference quote that is found again, and every reference feature in scope has at least one action page.

### When the copied product has no docs

Then the truth comes from what people can see. Collect it first, into the work folder:
- **`shots/`**: one notes file per screenshot set, trial-account walk-through or video. One line per thing seen: `<image name or video time> · <screen> · <what was done> · <what happened>`. Example: `trial-03.png · Campaign list · clicked Delete on an active campaign · a warning, then it was deleted`.
- **`web/`**: each help-centre page saved as text, with its URL on line 1.

Then:
1. Add `shot` and `web` to the README alias table. The floor decision has `reference: [shot, web]`.
2. A rule seen working (`shot:`) or stated by a help page (`web:`) is `decided` under the floor decision, with that quote.
3. Seen once only, or seen on screen with no result shown: `unknown`, with a question to the PM.
4. A help page and a walk-through disagree: `conflict`. The walk-through is the recommended option: it shows what the product does today.
5. Every one-way door still needs the PM (`--done` D1). A screenshot shows what happened once; it does not show the rule behind it.

### Lessons from a target book review

Each lesson is now a check or a report line. Read these before you write a rule from a reference.
| What went wrong | How often | Now |
|---|---|---|
| A one-way door with no recommended option; the agent's later pick became the choice | 30 of 69 doors; about 6 picks wrong | K49 blocks |
| A decision chosen, but a row still waits on the answered question | 24 of 74 decisions read | K50 blocks |
| A row `decided` while its one-way door was still open | 7 | K51 blocks |
| "The reference is silent" when a page said it | about 1 in 20 of those read | K52: list what you searched |
| A link row and a ripple row give two answers for one link | 15 or more | K53 blocks |
| A link row and the target's delete or archive page disagree, or the page has no row (round 3) | 185 confirmed | K54, K55 block; R24, R25 list |
| A renamed or rewritten rule keeps old text in its rows, id or title (round 3) | 209 confirmed | K56 blocks; R26, R29 list |
| A decision reaches some rows, not all (round 3) | 670 confirmed | K57 to K60 block; R27 lists |
| Personal values in history or audit rows, or kept with no erase path (round 3) | 29 confirmed | K61 to K64 block; R28 lists |
| A lock rule's example refuses an action that a state table lists as a way in from that state, or one label stands for two states | 1, found after merge | K69, K70, K71 block |
| A read never says which scope it reads in, or reads the first value of a many-valued scope field | 2, found after merge | K26 asks `scope` of every read |
| A read started from a paged or filtered list never says which filters it follows, or if it reads one page or the whole result | 1, found after merge | K26 asks the scope answer of such a read to name either |
| A screen works out a state from what it reads (a count, the layout before the first answer, what is open when data comes in pieces), and no rule says it | 3, found after merge | K72 asks each screen's cases |
| A rule says what the reference has or counts ("type X has no filter", "this figure counts Y"), from a backend refusal or a label, with a guessed value | 2, found after merge | K89 asks each rule for a quote from outside the code that holds its numbers, `ours: yes`, or `unknown` |
| A record page's actions are booked, and not where they sit: loose buttons in the code, one menu in the reference. A sub-list opens in the wrong place | 1, found after merge | K89 asks each `where` cell where it comes from; scan-gaps compares it; K90 blocks a cell that says only an answered question |
| A screen prints a record's name and id, right, with no way to open it | 1, found after merge | K87 asks `how-records-open`; scan-gaps asks it of each screen |
| A choice field decides another field's shape, and the book gives the shape for some values only | 1, found after merge | K73 asks every value |
| A rule id moved to `old_ids`, and gap rows still cite it; scan-gaps blocks later, far from the rename | 5 rows looked up by hand | K74 blocks; old_ids names the live id |
| A write is checked only where it was made, never where it is shown again | 3, found after merge | K76 asks each write rule's example for a `read back:` line |
| A case answered in one form only: same-time n/a on an action that sends, one half-way rule on an action of 2 writes | 7 in one part, 1 one-way door | K26 refuses same-time n/a when outside is answered; asks `call-fails` beside `part-done` |
| No action page says what happens on empty input, or when a linked item is already gone | 133 pages in one part, 2 cases each | K77 asks `empty-input` and `deleted-link` of every live action |
| A list read silently stops at a fixed row count; permission is checked only by hiding a button | 7 of 23 slice bugs in one app were permission checked only in the browser | K82 asks `read-cap` of a read and `server-check` of an action whose who-may is answered |
| An action names no feature, or 2 or 3, so its tickets have no one place to go | 81 of 536 actions with none, 24 with 2 or 3 | K78 asks each live action for one `feature:` scope row |
| A rule says "only when X changes" and never says what remembers the old X, or for how long; it acts again on every reload | 1, found after merge | K80 asks `remembers: ..., until ...` |
| A status label proved on one install of an outside system was sent as a fixed word | 1 PR, would have failed on the first other install | K91 asks `outside-value` of an action whose `outside` case is answered |
| Screen rows say only the mouse way, so no proof asks about focus, arrows, Tab or Escape | 2 PRs, each found after a person or a browser check saw it | K92 asks `keyboard` of every screen |
| A rule said two kinds show in one column, with no link to its screen, so it had no screen proof and the build showed two sections | 1, found after merge | K104 asks `where-items-show` of every screen |
| A snippet handed to an outside reader held an internal host, a comment and a fallback branch, while every test of what it does passed | 2 PRs, each found after a person read it | K105 asks `outside-must-not-hold` of an action whose `outside` case is answered |
| A create checked once, at once, after a 504 said "nothing was made" while the write still ran, so the retry made a copy | 1 PR, duplicates on each retry | K106 asks `lost-answer` of a create started from a screen |
| A thing in one of 2 areas had a rule per area and none for which area, so 4 readers each decided it their own way | 1 PR, 4 readers merged into 1 | K108 asks one rule that uses every link of one stored id |
| One figure on 2 screens, each with its own read; a rate showed over 100% | 2 PRs, each found after a person saw it | the `figures` case asks one rule per figure and the part-bigger-than-base example; reviewer pass 7c asks it, as no book key says two screens show one figure |
| A rule sets a choice field to a default the field does not list, so every write with it is refused | 1 PR, found after a person hit it | K93 asks each fixed value against the field's `choice: a, b, c` list |
| A feature reaches design and nobody asked how many people use it at once, how many times a day it runs, or what one call may cost | 22 of 22 features in one app book | K86 asks `load:` and `cost:` of each feature: targets, a main question, or n/a |
| A click step or a picker tip written as a refusal ("Navigate to your inactive campaign" became "refuse delete") | 5 | R21 lists them |
| A quote that decorates: the rule's number or detail is in none of its quotes | about 25 | R22 lists numbers; the reviewer reads the rest |
| A decision with an empty `changes` list | 246 of 618 | R16 lists; `--done` D2 blocks |
| Two reference pages give two limits, and the book made two decided rules | 5 | write a `conflict` and a question |
| A read cap in the code ("first 500") kept as the target rule | about 20 | a read cap is a bug candidate, not a product rule |

## How to split work across parallel agents

### One owner per folder
- One agent per part. A part is one main menu area of the app.
- If a part has more than 20 actions, split it by thing folder. Each agent still owns whole folders.
- An agent writes only in the folders `plan.md` gives it, and in `notes/<its name>.md`.
- It never edits another agent's file. If it needs a change there, it writes the request in its notes file. The integrator passes it on.
- The front pages, `README.md` and the feature pages belong to the front-pages writer.
- `generated/`, `answers/`, `00-contents.md` and every block between the build marks belong to `build.py`. No agent edits them.

### Shared id rules (so agents that cannot see each other make the same ids)
Use the id shapes in `STRUCTURE.md`. On top of them:
1. **Thing ids** are the inventory `things[].id`. In Way 2, the planner fixes them in `plan.md` from the planned table names.
2. **Action ids** are the inventory `actions[].id`. Never make a new one.
3. **Screen control ids** are the inventory `screen_controls[].id`. **Kind ids** are `kind.<list>.<value>` from inventory `kinds`.
4. **Link ids** are `<holder>.l.<target>`. When a holder has 2 or more links to the same target, add the field: `<holder>.l.<target>-<field>`.
5. **State ids** are `<thing>.s.<stored value>`, with `_` turned into `-`.
6. **Question ids** start with the thing id: `q.<thing>-<slug>`. Two agents then never make the same question id.
7. **Actor ids and feature ids** come from the lists in `plan.md`. The front-pages writer must keep those ids. It may add new ones.
8. If an agent needs an id that does not exist yet, it writes it in its notes file. It does not make up a guess.

### One integrator
- Only the integrator runs `build.py` and `check.py`. Two agents building at once overwrite each other.
- It routes each failing id to the owner, using the folder table in `plan.md`.
- It may fix shape only: front matter keys, heading order, a broken link to an id that exists. It never changes a fact.

### How to brief each agent

Use this text. Fill the angle brackets from `plan.md`.

```
Read <skill-folder>/agents/<card>.md and follow it exactly.
Also read <skill-folder>/STRUCTURE.md, <skill-folder>/CONTRACT.md and the template for your page kind in <skill-folder>/book/templates/.
Book: <book>. Work folder: <work>.
Inventory: <work>/inventory.json. Plan: <work>/plan.md.
Your name: <agent-name>. You own only: <folders>. Write notes to <work>/notes/<agent-name>.md.
Your list: <thing ids or action ids from plan.md>.
Return: the pages you wrote, rules by status, open questions, and every id you needed but did not find.
```

## Who decides

- **Agents decide alone:** every fact read from the code; wording; any two-way door where the answer matches today's code; shape fixes.
- **The person decides:** each feature's depth and in or out; anything that changes stored data shape; sends to real people outside the app; changes for people already part way through; deleting data; money, law, privacy and permissions; conflicts between two sources.
- A question to the person always has options, a recommended option, and a default if they say nothing. Two-way doors run on the default. One-way doors wait.
- **When the person hands decisions to an agent** ("decide these for me"), each decision says which step picked its option. Try the steps in this order and stop at the first that picks one:
  1. `recommended`: the option the question marked recommended.
  2. `reference` (or the reference product's name, in lower case): the option the reference docs support, with its quote.
  3. `bug fix`: the option that fixes a bug the code has today.
  4. `safest for people's data`: the option that keeps the least personal data, or sends nothing to real people.
  5. `owner rule: <the rule>`: a rule the person gave for a group of questions, like "history keeps ids, not personal values".
  Write it at the end of `decided_by`: `decided_by: project owner (delegated in chat 2026-10-18); step: bug fix`. Report R19 lists a delegated decision with no step. One line copied onto every decision hides which step really chose.
- **A delegated pick never settles a one-way door.** "Decide these for me" covers two-way doors only. A question whose answer is a one-way door (stored data shape, scope, personal data, permissions, limits, and the rest of the list above) stays open for a person, with its recommended option shown. Check K84 blocks a decision with `door: one-way` whose `decided_by` says `delegat...` or starts with `agent`, and D1 does not count it as a person's answer.
- **Two decisions on one row in one day can undo each other.** Before you write a decision, read the other decisions of that day. Report R38 lists a row that two or more decisions of one day change.
- **`chosen` is one whole option**, copied from `options`. Never cut it at a `;` inside an option. When an option holds a `;`, split the list with ` | ` instead. Report R18 lists a `chosen` that is not one whole option.

### Carrying a decision into the rows

A decision is done only when every row it changes says the new thing.
- `changes:` lists every row id the decision changes. An empty list means no row carries it. Report R16 lists those.
- Each row in `changes` names this decision (a rule's `decision:` key, or the decision id in the row). Report R17 lists a row that still names another decision: it may still say the old thing.
- **A newer decision that ends an older one says `replaces: [<old decision id>]`.** Its rows name the newer one, and R17 accepts that.
- **Then search the whole page, not only the rows.** After you carry a decision, search each page in `changes`, and its thing's `00-about.md`, for the old value and for the old decision's id. Look in the front matter, the prose and the conflict table too. List each hit and fix it. Check K85 blocks a live page that still cites a decision another decision `replaces`. Decision pages, change notes and built pages keep their history and are not checked.
- **A feature taken out drops its open work.** When a decision turns a feature's scope row to `out`, that row id goes in its `changes`. Then run `python3 <plugin>/skills/write-prd/book/scripts/drop_out_rows.py <book> <work>/gaps --decision <decision id>`. It sets each open gap row of that feature to `dropped`, with reason `out of scope: <decision id>`. A row of another feature stays open. scan-gaps G12 still blocks an open row whose feature is out, but by then the row was planned for nothing.
- **Move `blocks:` with the choice.** When an answered question's choice goes into a rule, the rule now holds the choice. Take the rows the question blocked and check each one. Any row that still waits on something gets a new open question. The rule names the decision, not the old question.
- **Rename an id that names the old bug.** When a rule's text changes to the fix, and its id names the old behaviour (`email.r.sends-twice`), give it a new id that names the fix (`email.r.sends-once`). Put the old id in the page's `old_ids:`, with the new id after an arrow (`old_ids: [email.r.sends-twice -> email.r.sends-once]`). Rows on other pages that still use the old id pass, and report R15 lists them with the new id. A gap row in `<work>/gaps/` that still cites the old id blocks (K74), so it is moved now, not found later by scan-gaps. An `old_ids` value may never be an id that is still defined (check K45).
- **A removed rule** keeps its block with `status: removed`, so its history stays readable. No live ripple or part-way row may name it (check K08). Move a rule that still holds to the page that now owns it, keeping its id.

## Rules for every agent

- Every fact has a source: a path and a short exact quote. No quote, no `today`. No code quote, no `today` (K48).
- A source is code, reference docs, or a PM answer, never a page of this book (`repo:<book>/...` fails K24). A quote in prose or a meaning cell is checked like one in a source cell.
- The quote must say the rule. A detail the quote does not hold is `ours: yes`, or a question.
- A click step, a picker hint or a warning is not a refusal. Find the line that says the action is refused.
- "The reference is silent" needs `searched: [<2 or more terms or pages>]` on the decision (K52).
- An open one-way door marks its recommended option, and its default is `wait` (K49).
- Personal values stay out of history (F2). F2 reads a history row's `copies fields`, its `record written` text, and the text of any ripple row that writes an audit, history, log or activity row. When the record is the thing's own row, say `itself` in `record written` ("the send row itself"). F2 then counts every personal field its writers list in `writes_fields`.
- Read the highest saved version of every automation. The inventory names it. Never cite an older version file.
- Never invent an action, a screen control or a kind. If the code does not have it, the book does not have it.
- Write each fact once. Anywhere else, write `see <id>`.
- No blank cells. Use `n/a: <reason>` or `unknown` with a question id.
- Plain English. Short sentences. One idea per sentence.
- Every inventory `json_id_paths` row becomes a link row on its holder's thing page, not only foreign keys. INV3 blocks a missing one. A link kept inside JSON (a filter that names an email) was the first real book bug the line found.
- An action the code does not have yet (Way 4) says `ours: no-code-yet` in its front matter. INV1 then skips it when the inventory has no start for it, and R23 lists it. It may hold no `today` row (K75): when the code lands, take the mark off. Never use it to hide a wrong `started_from` on an action the code has.

## Names the line relies on

Other skills quote these names in bug rows ("why the book missed it": `write-prd <name>: <why>`). Keep them stable. If one must change, say so in the change, so old rows still read right.
- Card names: the file names in `agents/` without `.md` (`planner`, `thing-page-writer`, `action-page-writer`, `front-pages-writer`, `journey-writer`, `reviewer`, `integrator`).
- Steps: `Way <n> step <m>`.
- Check ids: `K..`, `F..`, `INV..`, `D..`, `J..`, `R..`. A retired id is never given to a new check.
- The `proofs.md` header: `id | proves | setup | action | expected | oracle | status | last run | test case | source` (`PROOFS_COLS` in `book/scripts/parse.py`). `build.py` makes the empty page from `book/templates/proofs.md` when the book has none, so write-proofs only adds rows.
- Planted fault names in `book/scripts/test_checks.py` are plain strings: the check id for `FAULTS`, the quoted text for `EXTRA_FAULTS`, `REPORT_FAULTS` and `PASSES`. A fixed skill-todo line names one of them (`fixed: <fault name>`).

## Last step. What went wrong in this run

Do this before you hand on, every run. It is the same step every line skill ends with (`skills/LINE.md`, "Skills learn from each run").
For each problem with **this skill** (not with the app's facts), add one line:

```
python3 ../check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill write-prd \
    --step "<card name, Way <n> step <m>, or check id>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong: `python3 ../check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill write-prd`.
- `<slice-id>` is the slice the book change serves. For a whole-book run with no slice, pass `gaps`.
- **If `../check-today/scripts/skills_todo.py` does not exist** (an older checkout), do not stop. Add the row by hand to `<work>/notes/skills-todo.md`, under `## From line runs`, in the shape `| id | slice | skill | step | what | smallest fix | status |`, with status `open`.
- A skill problem is: a check that fired wrongly or missed a fault, a reader that missed or invented a row, a card that says two things, a step done by hand.
- improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
