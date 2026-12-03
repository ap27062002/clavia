# The line: day-to-day skills and the files they pass on

These skills fix bugs and add features on an app that has a product book (made by `write-prd`).
Each skill does one step. Each step reads the files the step before it wrote.

A person runs one command, `/next-step` (`<plugin>/skills/next-step/`). It reads where the app
stands, lists by script the steps open to the person's group, and runs the one they pick. The steps below run inside it; a person never
calls them by name. dev-loop's batch mode is the one way to run a slice, and pm-loop's session is
the one place a person answers a question.

Folders in this file (`<book>/`, `<work>/`, `<as-built>/`, `<backend>/`, `<frontend>/`, `<reference-docs>/`) come from
the app's `product-book.json`, as `<plugin>/SETTINGS.md` says. `<plugin>` is this plugin's folder.
Run commands from the app repo root.

## Words

- **Book**: the product book, `<book>/`. Its shapes are in `<plugin>/skills/write-prd/STRUCTURE.md` and `CONTRACT.md`.
- **Target book**: the book that says what the app must do (Way 4 of write-prd). It is `<book>/`.
- **As-built book**: what the code does today, `<as-built>/`. Never edited.
- **Work folder**: `<work>/`. Not part of the book.
- **Slice**: one trigger, by one actor, with one result you can see. Example: "a member completes a task, and the people who follow the task get a note".
  A slice becomes a ticket only when it reaches at most 10 book rules and waits on no open one-way question (`levels.py`), and `pick.py` refuses one that does not. /next-step's split step splits a too-big action (check R39) into one action per trigger.
- **Gap**: a place where the code does not do what the target book says. Listed by `scan-gaps`.
- **Question states**: a question is **open**, then **answered** (the PM's answer is saved in `<book>/data/answers.json`), then **verified** (pm-loop's `carry-in-loop` carried the answer into the book and `carry_in.py check` passed it; the page says `status: answered`). Answering is not enough: nothing reads an answer until it is verified. `/next-step`'s `verify` step counts the answered ones, and the dashboard and `generated/questions.md` show all three states.

## Before the line: a book that is done

The line needs a book. write-prd makes it, in one of these ways:
- an app someone built: from its code (as-built book), then a target book from a reference (the docs of the product it copies, in `<reference-docs>/`, with the aliases in `reference.aliases`);
- a new app from a text request, or from Figma frames (`<plugin>/skills/write-prd/readers/frames/read.py`): the PM team is the reference. Their answers are quoted as `pm:answers.md "<words>"`.

The book step ends only when `python3 <plugin>/skills/write-prd/book/scripts/check.py <book> --done` exits 0. No slice starts before that.
D1 in `--done` counts only the one-way doors at a level open for their feature (write-prd CONTRACT.md K79): a feature at depth `small` waits only on its `main` questions.
The book also holds `journeys.md`: long user stories that write-prd's journey writer writes by hand. write-proofs reads them to write proof rows; nobody runs a journey as a test.
The book also holds the proof rows, the one test store, in `<book>/data/proofs.json`: one row per expected result, with its Test Studio case id. Their runs are in `data/runs.json` and the states table in `data/states.json`; write-prd's `render.py` only shows them in `generated/proofs.md`, which nobody edits. Once a feature's main questions are all answered, `/next-step`'s `proofs` step runs write-proofs. It writes the feature's rows from the book alone (its rules, targets, examples and journeys), before any code; a fresh review agrees them. `feature_proofs.py check` counts the rules and targets with no row; an agent's word is never enough. A slice's proofs are the agreed rows whose `proves` names a row the slice touches. One function finds them, `slice_proofs` in `prove/scripts/common.py`. Every step from S5 on reads them there and nowhere else. A slice whose rules have a draft row, no row, or a row agreed before the slice's decision changed the rule goes to the `proofs` step first.
The floor decision (the slug in `reference.floor_decision`) names the reference with `reference: [<aliases>]`, using the aliases in `reference.aliases`. A new app uses `reference: [pm]`.

## One way in for bugs and features

Every bug and every feature enters the line here, in this order. There is no other way in.
The PR check's "slice path" job (`dev-loop/scripts/check_pr_slice.py`) holds every PR that changes code or test rows, or closes a gap row, to this: it names its slices, ticks the short or full path, and commits that path's files.
`/next-step` with the person's words starts both: a feature goes to write-prd first, and a bug becomes a ticket that S1 classes.

**A feature:**
1. write-prd's way for a feature changes the book first: pages, rules, links, ripple, and every question answered or decided. It writes one change note.
2. Then S1 to S10. S1 (check-today) refuses a feature whose rows are not in the book yet (F1, F2). `today.md` names the change note as `book_change`.
Why: the plan must rest on true facts. An agent that plans from a request alone plans on guesses.

**A bug** (a report, a gap row, or a proof that failed):
1. S1 classes it in `bugs.md`:
   - `code`: the book is right, the code is wrong. Name the right book row. The normal line follows.
     A code bug a person reported (source `request`) got past every step. Also name the step that let it through (`missed by <skill>: <why>`) and a stop-repeat, then hunt similar bugs (step 4 below).
   - `book`: the book is wrong or says nothing. Before any code fix:
     1. Fix the book through write-prd (a change note).
     2. Write why the book missed it: which write-prd card, way step or check should have caught it.
     3. Stop a repeat: a skill-todo line (fixed with a planted fault), or a book proof.
     4. Hunt similar bugs: name the kind of miss in one line; 3 or more fresh finders, each from its own angle (by thing, by link kind, by step kind, by code), list places; at least one walks the code, not the book; `bugs.py merge` joins the lists; a fresh judge confirms or rejects each place.
     5. Each confirmed place becomes a gap row and a proof or skill-todo line, and, where the book is wrong there, a book change (or a question).
   - A bug the line caught itself (a gap row, a failed proof, a step that saw a wrong build) starts no hunt. write-back (S9) turns it into a check, a proof or a rule.
2. A script blocks S2 until every bug has a class, every book bug and every reported code bug has its why-missed line and its stop-repeat, every book bug has its book change, and each hunt has a judged similar-misses list (check-today B1 to B8, M1 to M6; decide-cases C13).
3. Then S2 to S10. The slice is not done until every similar miss is fixed, a question, or rejected with a reason (M4: write-back and review-pack block).
Why: a fix that skips "why did we miss it" lets the same kind of miss come back. One miss usually has brothers elsewhere, in the book and in the code.

Example: deleting a label did not check saved filters that name the label inside a JSON rule tree.
The book had no link row for it, so it is a book bug. Why missed: the write-prd thing page writer lists links from foreign keys only.
Similar misses to hunt: every other id kept inside JSON (a saved view's project id, report filters, a comment's mentioned person id).

## One folder per slice

Every slice has `<work>/slices/<slice-id>/`. The slice id is `slice.<thing>-<slug>`, the same id the book uses in `slices.md`. When the book has no `slices.md` yet (a new target book), the id `scan-gaps` suggests is the slice id until write-back adds it to the book.

| Step | Skill | Reads | Writes (in the slice folder unless said) |
|---|---|---|---|
| gap list | `scan-gaps` | target book, as-built book, inventory.json, `<work>/findings/` | `<work>/gaps/gaps.json`, `gaps.md` |
| S1 | `check-today` | the request or the gap rows, the book, the code | `touched.json` (rows, code files and JSON paths reached), `today.md` (what the code does now, with sources), `today-check.md` (the fresh checker's re-opened claims), `chg.md` (change note draft: added, changed, removed row ids), `bugs.md` (a bug slice: each bug's class), `similar/` (a book bug or a reported code bug: finder lists and the judged `similar-misses.md`) |
| S2 | `decide-cases` | `chg.md`, the book (links, part-way states, kinds), the code | `cases.md` (every grid row the change touches, with an answer or a question), `hard-parts.md` |
| S3 | `make-decisions` | `cases.md`, `hard-parts.md`, the reference docs | `<book>/decisions/dec.<date>.<slug>.md` per decision, `questions.md` (one-way doors only, for the person; always written, `None: no one-way doors` when there are none), `decisions-review.md` and `decisions-review-round-<n>.md`; fills `decisions:` in `chg.md`, and writes each chosen answer back into its `cases.md` row, its question and the `chg.md` rows it changes, and each changed rule's new sentence (`rule_text`) into `chg.md` section 3; in the book, sets each changed rule's `decision:` (and `status: decided` when it was `unknown`), each answered book question's answer, and each example that waited on it, so the book check passes before S9 |
| S5 | `plan-tasks` | `cases.md`, the slice's agreed rows in `<book>/data/proofs.json`, the book | `tasks.md` (every row has a task, every task names its rows and proofs; sized). `start.py` writes nothing while a rule of the slice has a draft row or none, and names the proofs step |
| S6 | `hand-to-nebula` | `tasks.md`, the slice's agreed rows in `<book>/data/proofs.json`, `cases.md`, the book pages | `nebula-brief.md` (one brief per UnifyApps Headless agent: objects, automations, app pages, tests). Build briefs (`side` backend or frontend) run now, before S7. Test briefs (`side` test) run after S7 has released the build, before S8; `check.py --results` checks build briefs, `--results --after-release` also test briefs |
| S7 | `release-to-test` | `tasks.md`, the build results (build briefs only) | `release-brief.md` (one brief per UnifyApps Headless call), `release/<rb id>.json` (saved reports), `release.md` (what was released, old data moved, how to undo, watch, run log); then exports every changed automation's new code into `<backend>/` so S9 reads the released version |
| S8 | `prove` | the slice's agreed rows in `<book>/data/proofs.json`, the test tenant | `proof-results.md` (each proof: pass or fail, with evidence); then `record_runs.py` writes each row's run in `<book>/data/runs.json` and its `test case` in `data/proofs.json` |
| S9 | `write-back` | `chg.md`, the slice's rows in `<book>/data/proofs.json` (their `last run`, from `data/runs.json`, set by prove's `record_runs.py`), `proof-results.md` (bug cells only), decisions, `<backend>/` (refreshed by S7) | book pages updated through the change note, including each new rule sentence from section 3 of the change note (`apply_rules.py`); each bug found becomes a check or a proof (a check in a skill the run may not edit is a `proposed: <skill>` row). A proof it adds after S8 is a new `draft` row in `<book>/data/proofs.json`; the proofs step agrees it, the next slice runs it. Not one of the slice's rows when write-back started, and not run yet, it is out of the slice's rows (`slice_proofs`), so done never waits on it; review-pack lists it as "added after prove" |
| S10 | `review-pack` | everything in the slice folder, and the slice's rows in `<book>/data/proofs.json` | `summary.md` (agent's title and paragraph), `review.md` (review-pack's own file, built by script: what changed, decisions, proofs, risks, undo, what to say yes to), `review-notes.md` |

## Who writes each slice file

One file, one maker. Another step may change a file only where this table says so.
`check-today/scripts/line_check.py` reads this table and the step table above (L1 to L3).

| file | made by | also changed by |
|---|---|---|
| `gaps.md` | gap list | none |
| `touched.json` | S1 | none |
| `today.md` | S1 | none |
| `today-check.md` | S1 | none |
| `chg.md` | S1 | S3 |
| `bugs.md` | S1 | any step |
| `went-wrong.md` | S1 | any step |
| `similar-misses.md` | S1 | any step |
| `cases.md` | S2 | S3 |
| `hard-parts.md` | S2 | none |
| `questions.md` | S3 | none |
| `decisions-review.md` | S3 | none |
| `tasks.md` | S5 | none |
| `nebula-brief.md` | S6 | none |
| `release-brief.md` | S7 | none |
| `release.md` | S7 | none |
| `proof-results.md` | S8 | none |
| `write-back.md` | S9 | none |
| `summary.md` | S10 | none |
| `review.md` | S10 | none |
| `review-notes.md` | S10 | none |

## Rules every line skill follows

1. **One card per agent**, with 8 parts: job, reads, method, thinking examples, writes, judged by, decides alone, must ask. No personas. "Judged by" names each script by its full path and the check ids it must pass (lesson 15).
2. **Thinking examples are real.** Use cases from the book and from `<work>/findings/`. Example: editing a recurring task while it runs, deleting a label used by a saved filter, history rows that keep only an id, links hidden inside JSON filters, a workflow save that changes what people already inside get, step kinds with different effects.
3. **Scripts count, agents judge.** A script decides "done" from file counts. An agent's word is never enough. So every Done measure names the check id or the script that counts it, and `<plugin>/scripts/check_cards.py` refuses one that names none. A measure no script counts (rows a reviewer checked, controls a proof presses, rows a change note leaves out) is a gap: add the check (decide-cases C14, write-proofs P29, check-today C10), or remove the measure and keep the rule in the card.
4. **Every skill has a test**: a small fixture, a script that checks the output shape, and at least one planted fault the check must catch.
5. **Who decides.** Agents decide two-way doors that match the target book. The person decides one-way doors: stored data shape, sends to real people, changes for people part way through, deleting data, money, law, privacy, permissions (who may act, and how much: a new cap, quota, threshold or approval step is a permission), lost history. A data move (a one-off that rewrites stored rows) is always a one-way door with a question. The door words live in one place, `DOOR_WORDS` in `make-decisions/scripts/common.py`; decide-cases imports it. A row whose change text uses a door word is one-way unless its `door_tests` say why not.
6. **Plain English.** Short sentences. Plain names for files and functions.
7. **Skills live in the plugin**, in `<plugin>/skills/<name>/`.
8. **Skills learn from each run.** Every line skill ends with "What went wrong in this run". Each problem becomes one line in `<work>/notes/skills-todo.md`, section `## From line runs`, in one shape: `| id | slice | skill | step | what | smallest fix | status |`, for example `| todo.512840 | slice.task-create | write-proofs | Step 2 | the create was checked only on the new task's page | read the project list again after leaving | open |`. Only `check-today/scripts/skills_todo.py add` writes it, and improve-loop's `collect.py` reads the shape from there. The id comes from the line's own words, so two branches that add different lines never pick the same id. The same skill, step and what again adds its slice to that open line. A saved prompt that caused a miss is named `prompt:<its name>` in the skill cell. Nothing wrong is said too (`skills_todo.py none`). Both leave a row in the slice's `went-wrong.md`.
9. **improve-loop closes or files each skill-todo line every night.** Closed: its status becomes `fixed: <planted fault name>`, and that fault is in the skill's test; or `not fixing: <why>`. Filed: improve-loop made it a GitHub issue and wrote `-> #<n>` after its smallest fix. The fix is then the skills repo's work, and the app cannot close the line itself, so a filed line does not block. A line never holds a slice: on 2 December 2026, 123 old lines held a one-word fix at its end. check-today (S1) blocks only when the lessons file cannot be read (W0). review-pack blocks while a skill that ran left no row in `went-wrong.md` (W5).
10. **Bugs and features come in one way** (see "One way in for bugs and features"). No code fix for a bug before its class is known. No feature slice before its rows are in the book.
11. **When the book is unsure, the reference decides.** For a copy of another product, the reference is that product's docs (`<reference-docs>/`, aliases in `reference.aliases`). For a new app with no reference, the PM team is the reference: the agents write the book and the questions, and the PM confirms what is true.
12. **Doubts go in the findings file.** Bugs, gaps, doubts and open choices found outside a slice go in `<work>/findings/<part>.md`, the file for the book part, written with `<plugin>/scripts/add_finding.py`, which makes the id. The person reviews them later. scan-gaps reads it.
13. **Time limits.** Every card says how long its step may take. macOS has no `timeout`; run a script that may hang as `perl -e 'alarm shift; exec @ARGV' <seconds> python3 <script> ...`. A reviewer writes its file first, with only its front matter and `status: started`, and fills it as it goes, so a session restart does not lose the work.
14. **Review files have one name shape.** A step's review file is `<thing>-review.md` (the newest round) and `<thing>-review-round-<n>.md` (older rounds), for example `decisions-review.md`, `proof-review.md`, `tasks-review.md`.
15. **Every loop ends with `improve-loop`.** `<plugin>/skills/improve-loop` groups this run's open `<work>/notes/skills-todo.md` lines and "what went wrong" sections by root cause and files one GitHub issue per cause, labelled `self-improve`. `lead-loop`'s own stage 6 ("learn") runs it over the whole file, nightly; `pm-loop` and `dev-loop` each call it as their own last stage. A skill-todo line is never left to pile up unfiled.

16. **Every ticket goes through one script.** A skill never types a ticket or a comment straight into the issue tracker. It writes the ticket as JSON and runs `dev-loop/scripts/sync_atlas.py ticket` (or `plan-feature` for slices, `comment` for a comment), then makes exactly the call it prints. The script puts the ticket in the app's team and project from `product-book.json`, and refuses a ticket someone who has not read the book could not follow: the top says why it matters, what changes and how to tell it is done, in plain words. Book ids go last. `sync_atlas.py audit` lists tickets that have drifted from the book or the project.

## Lessons from the runs

Each lesson came from a real run. Each is a rule now. Skill cards carry the examples.

1. **One maker per file.** make-decisions and review-pack both wrote `review.md`. Each step then broke the other's check. Rule: the table "Who writes each slice file". A step's review file is named after the step (`decisions-review.md`, `proof-review.md`).
2. **One name, one home.** write-proofs wrote the column `proves`; write-back looked for `proves (row ids)`. release-to-test wrote `## 5. Runs, in time order`; LINE.md said `## 5. Run log`. Rule: a column or heading name lives in one script constant. Other skills import it; they never copy it. Example: write-back imports `BUGS_HEADER` from `check-today/scripts/bugs.py`.
3. **The same rule in two copies breaks twice.** plan-tasks and hand-to-nebula each had their own `test_agent`. Both read the joined oracle cell `api, stored, screen` as one key, and both sent stored proofs to the screen test author. Rule: one function, imported by both.
4. **A writer sees every blocking check before it hands on.** write-proofs' P15 ran only after the lock, so the writer could not see it. plan-tasks once wrote a whole plan for a slice with no agreed proofs, and only P20 said so at the end. Rule: a check runs at the earliest step where its input exists. A step whose input is missing stops at its start and names the step that makes it.
5. **A step never waits on a later step.** hand-to-nebula asked for test results before release-to-test had released the build. Rule: a step reads only files made by an earlier step (`line_check.py` L3).
6. **A loop with a round limit has a way out.** write-proofs could once lock with an open finding named; make-decisions could not, so D16 blocked for ever. Rule: after the last round, an open finding goes to the person in the review pack, and the check passes with it named. write-proofs lost this way out when its review moved to features, and six rounds were run; now `agree` passes a finding handed to the person in the last round (1 for a light slice, else 2), and moves the review aside, so the next one starts at round 1. The rounds rule lives in one place, `scripts/review_rounds.py` (lesson 3), and write-proofs' `agree`, make-decisions' D16 and write-prd's `open_findings.py` read it. In write-prd, a finding handed to the person is a question on the page that blocks its rules, so dev-loop's `pick.py` reads it. A passed review is closed, so a fresh one starts at round 1: `agree` closes it once it agrees the rows, and make-decisions' step 5 closes it when the next review starts, since review-pack still reads its Open findings.
7. **A fault only an earlier step can fix goes back to that step.** plan-tasks used all 3 rounds on a data move that had no decision. Rule: the reviewer names the step; the slice goes back there; the round count starts again.
8. **A skill change in the middle of a slice says what to re-run.** make-decisions' new check D21 failed decisions made before it existed. Rule: a skill-todo fix says which finished steps must run again, or that none must.
9. **A check never calls the code it checks.** The joined-oracle bug passed H16, because H16 used the same wrong function. Rule: a check never calls the code it checks; it reads the files.

10. **Doors are judged with the stored data in mind.** A pack reader once found 4 one-way doors decided as two-way: stored report picks rewritten for good, a sender data privacy choice, a permission change, and history that is lost. Sends to real people had no door words, so the agent judged them alone; now an email, an SMS, a workflow that sends again, a webhook call or a write to another system in the text makes the door one-way. Rule: rule 5's door words; make-decisions D8 and decide-cases C09 read the change text, not only `door_tests`. The decision reviewer answers the door tests blind, on copies from `blind_doors.py` that hide the maker's door.
11. **Every step says which skills made it.** In one run the skills changed between S6 and S7, and no file said so. Rule: every step stamps the files it makes with `skill_version` (`check-today/scripts/skill_version.py stamp`); review-pack shows the versions and says when they differ.
12. **Waiting is not failing.** A rule that waits on an open one-way question has no row yet, and a row not run has no pass yet. review-pack shows the slice as "not ready, waiting on: <questions>", not as a failed check.
13. **Every rule in the code has a source.** An agent added an approval limit to a PR. No book rule asked for it, no person decided it, and the test data was too small to show it. The scope check passed, because it only looks at which files changed. Rule: a new limit (a cap, quota, maximum, threshold, rate limit or approval step) is a permission door word, so a person decides it. Every decision says who decided it (`decided_by`, make-decisions D4). dev-loop's fresh reviewer lists each rule the diff makes the app follow in `rules-in-code.md`, and `check_rule_sources.py` blocks any rule that names no book id and no decision.
14. **A stamp is not part of what a check judges.** make-decisions and plan-tasks stamped `skill_version` after the last review, and the stamp alone changed the `judged:` hash, so D16 and P15 said the shipped version was never reviewed. review-pack's stamp on `summary.md` after the build made P11 fail the same way. Rule: `<plugin>/scripts/judged.py` leaves the `skill_version` line out of the hash. A script that builds a page from a file stamps that file before it reads it.
15. **A card and its check say one thing.** Six cards told an agent to write something their own check refused, or named a check with no script. Each agent had to break its card to pass, or failed by following it. Rule: every card has a "judged by" part. It names each script by its full path, `python3 <plugin>/skills/<skill>/scripts/<script>.py` or `<plugin>/scripts/<script>.py`, and the check ids it must pass. When no script reads the agent's file, the part says so: `- No script: <who judges it, and why>`. `<plugin>/scripts/check_cards.py` fails a card with no such part, a bare script, or a check id that script does not define. When a card and its check disagree, change one of them, never neither.

## Shapes every slice file must have (review-pack reads them)

- **Every slice file:** front matter `slice: <slice-id>`, and `skill_version: git:<hash> files:<hash>` written by `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <file>` at the end of the step that makes it (and again by a step that changes it). review-pack shows it; a missing stamp is a note, not a block.
- **Decisions (S3):** written to `<book>/decisions/dec.<date>.<slug>.md`. The slice's `chg.md` names them under `decisions:`. Every decision S3 writes has `slice:` and `answers:` keys. A person's book decision (no `slice:` key, the question under `answers:`) that quotes that person's PM answer row for the question is the outcome of that question too: S3 writes nothing new for it, and `chg.md` names it. Every decision has `decided_by`: the person, or the agent for a two-way door, so anyone can see who chose each rule (make-decisions D4). A decision that answers a one-way door lists the question under `answers:` and has `decided_by` set to a person, never an agent. A decision that changes a rule's sentence (S3 writes it into `chg.md` section 3; the book gets it at S9) makes the slice's agreed rows of that rule stale: prove's `slice_proofs` lists them, and plan-tasks P20 sends the slice to the proofs step, which writes them again for the new sentence and agrees them with `feature_proofs.py agree --slice <slice>`.
- **S1 `chg.md`:** one book `change` block, with `decisions:` naming the slice's decision ids. A new rule is written as `#### <id> · <title>` with its sentence on the next line; changed table rows keep the book's table headers. An action the change adds also needs a ```page block with `id`, `thing`, `verb`, `touches`, `writes_fields`, `writes_history`, `edits_kinds` (decide-cases lists its rows from it).
- **S2 `cases.md`, `hard-parts.md`:** the headers decide-cases uses. A risk left for later is a kept hard part with `becomes: out of slice: <slice id>`. A `question` or `becomes` cell may hold several targets, split by `; `; every later step reads each one.
- **S3 `questions.md`:** always written. One-way doors only, as book `question` blocks with `status: open` or `answered`. With no one-way door it holds the line `None: no one-way doors`.
- **S3 `decisions-review.md`:** the fresh decision reviewer's file; earlier rounds are `decisions-review-round-<n>.md`. `review.md` belongs to review-pack (S10) only.
- **S3 decision pages in the book** may name the slice id, `hp.` ids from `hard-parts.md` and `q.` ids from `cases.md`; the book check accepts these in `decisions/` pages.
- **Row ids** a later step may name: book ids, ids `chg.md` adds, and the ids `cases.md` defines (`<action>.k.<case>` for other rows, `<action>~<history id>` for history rows).
- **S5 `tasks.md`:** a table with columns `id | task | side | entity | rows | proofs | needs`. `side` is `backend`, `frontend`, `test` or `move`, never two. A `move` task is a data move (a one-off that rewrites stored rows): it must name the one-way question it waits on in `waits on`; S6 builds the one-off but never runs it; only S7 runs it. `entity` is `<kind>: <name>`. Every task names at least one proof. `needs` lists task ids or `none`. A test task goes to the agent that can make its setup: `screen` proofs to `ua:test-author-agent`; `stored`, `api` and `run` proofs to `ua:automation-agent` as a test run.
- **S6 `nebula-brief.md`:** one `## brief.<n> · <title>` heading per UnifyApps Headless agent call; no other `##` headings. A brief's proofs table has the header `proof | expected`, quoting each agreed row's `expected`. UnifyApps Headless's reports are saved as `<slice>/build/<brief-id>.json`.
- **S7 `release.md`:** front matter `released_to`, `released_at`, `undo_tested` (yes or no), `status` (draft or ready), `shared_tenant` (yes or no). A fifth section `## 5. Run log` lists every UnifyApps Headless call in time order (this exact heading). Front matter `backend_refreshed: yes <time>` (or `n/a: <reason>` when no automation was released) says step 9 refreshed `<backend>/` with `solution refresh`. Front matter `made_up: yes` marks a test run with no real build; write-back then reports code it cannot quote instead of blocking. Sections `## 1. What was released`, `## 2. Old data moved`, `## 3. How to undo` (numbered steps, including data the new version wrote while live), `## 4. Watch after release`. Sections 1, 2 and 4 hold a table with a `what` column; 2 and 4 may say `None: <reason>`.
- **S8 `proof-results.md`:** prove's working page, a table `proof | round | result | evidence | kind | rule | bug`. `result` is pass, fail or not-run. The `bug` cell is `none`, `bug: bug.<slug>` or `not-run: <reason>`. For each proof, the row with the highest `round` is the one that counts. `evidence` is a path `evidence/r<round>-<proof>.md` inside the slice folder. Section 3 lists rules reached with no proof as `rule | reached by`. Every proof here is a row of `<book>/data/proofs.json`. `record_runs.py` copies each counted result into its book row's `last run`. Done and review-pack count the book rows' `last run`, not this page. There is no lock check. A row's expected is the agreed book row. write-proofs P24 flags a row or a rule that changed after the row was agreed, and `agree` sets such a row's `last run` back to `not run`.
- **Bugs found at any step:** append to the slice's `bugs.md` as `| id | step | what | source | class | why missed | book change | stop repeat |`, id `bug.<slug>` (`BUGS_HEADER` in `check-today/scripts/bugs.py`). `class` is `code` or `book`. A code bug's `why missed` is `book is right: <book id>`, and the last two cells are `n/a`. A code bug a person reported (source `request`) adds `; missed by <skill> [card or check]: <why>`, and its `stop repeat` is a `todo.<n>` or a book `proof.<id>`. A book bug's `why missed` is `write-prd <card, Way n step m, or check id>: <why>`; `book change` is a change note id in `<book>/changes/`; `stop repeat` is a `todo.<n>` or a book `proof.<id>`. A proof that failed in S8 needs a bugs.md row too, and its `proof-results.md` `bug` cell names the same `bug.` id; write-back counts each `bug.` id once. write-back (S9) turns each bug into a check, a proof or a rule.
- **Similar misses (a book bug):** `similar/<bug id>/finder-<x>.md`, one per finder, front matter `slice, bug, finder, angle, kind_of_miss`, table `place | why it may be the same miss`. `bugs.py merge` writes `similar/<bug id>/similar-misses.md`: front matter `judge`, table `id | place | found by | why | result | evidence | becomes | status`. `result` is `confirmed` or `rejected: <why>`. `status` is `open`, `fixed`, `question` or `rejected`. A fixed row's `becomes` names a change note, `gap: <gap id>` (or `gap: none: <why>`), and a proof or todo, split by `;`.
- **`went-wrong.md`:** `| skill | step | todo |`, one row per skill run; todo is `none` or a `todo.<n>`.
- **S9 `write-back.md`:** written by write-back; front matter `slice`, `change`, `book`, `gaps`, `as_built`, `status`; 5 fixed sections. review-pack reads it.
- **Book proof rows:** each row of `<book>/data/proofs.json` has the fields `data.SPECS["proofs"]` in write-prd's `book/scripts/data.py` names. Every skill reads and writes the rows and their runs through write-prd's `proofs_page.py` (lesson 2). A row's `last run` is worked out from its runs in `data/runs.json` (`proofs_page.last_run`). `generated/proofs.md` shows them as the columns `id | proves | setup | action | expected | oracle | status | last run | test case | source` (`PROOFS_COLS` in `parse.py`); it is made by `render.py`, never edited. The column is `proves` everywhere (no `proves (row ids)`). `status` is `draft` or `agreed`; `upgrade_book.py` turns the old slice statuses `locked` and `changed` into `draft`. `last run` is `not run` or `<pass or fail> <date> <evidence>`, where evidence is each file's path from the repo root, or a link, split by `, `. prove's `record_runs.py` writes it for a slice. Every night, `all_rows.py record` writes it for every agreed row (lead-loop N4). Its evidence is the night's report, `<work>/proof-runs/<date>.md`. The report is committed, so done holds on any machine. `test case` is the Test Studio case id, or `none yet`; the nightly run makes the case for an agreed row with a `screen:` part. Test Studio checks only the screen, so a row's `stored:`, `api:` and `run:` parts run as dev-loop's backend test rows. A row that fails at night becomes a `bug` line in `<work>/findings/<part>.md`, and comes in the one way. The states table `screen | state | rows` is `data/states.json` (write-proofs P25). Done, for a slice or a ticket, is one rule, `done` in `prove/scripts/common.py`. Every agreed row the slice proves has a pass in `last run`, with evidence that exists, dated on or after the slice's release (`release.md` `released_at`; a slice with no release counts from the date in its change id). An older slice's pass never makes a new slice done; a nightly pass after the release does.
