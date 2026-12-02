---
name: write-proofs
description: Use from /next-step's proofs step, once a feature's main questions are answered. Writes that feature's proof rows into the book's data/proofs.json, the one test store, from the book alone (rules, examples, journeys), before any code, by an agent that will not build it. A fresh reviewer tries to break each row; a script agrees the rows once the review is clean.
user-invocable: false
---

# write-proofs

The owner's goal: tests live in one store per feature, written from the book before any code. Every agreed row runs every night (lead-loop N4, `prove/scripts/all_rows.py`), with no person: a `screen:` part as a Test Studio case, the other parts as backend test rows. The store is `<book>/data/proofs.json`, with its runs in `data/runs.json`. This skill fills it one feature at a time.

In three sentences:
1. `/next-step`'s `proofs` step names each feature whose main questions are all answered and that has a rule or a target with no row. Nobody runs this skill by name.
2. A proof writer that will build nothing reads the feature's rules, targets, examples and journey steps, and writes one row per rule and one per target into `<book>/data/proofs.json`. A fresh reviewer tries to picture a wrong build that still passes each row.
3. `feature_proofs.py check` counts the rules and targets with no row and the faults in each row (P20 and up). `agree` marks the rows `agreed` only once the check is at 0 and a review file with no blocking finding exists; after the last round, a finding handed to the person does not block.

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>` and `<work>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What it reuses

- **write-prd's book reader** (`parse.py`, `ids.py`, `md.py`). `scripts/common.py` imports them. This skill never reads a book page itself.
- **The row's columns**: `PROOFS_COLS` in write-prd's `parse.py`. A row is written with write-prd's `data.py set <book> proofs --json '<row>'`; its fields are in `data.py`.
- **The book's ids.** Proof ids are `proof.<slug>`. Rule, row, actor and screen ids are the book's.
- **The 8-part agent card and the fresh-reviewer rule** from write-prd.

## What is in this folder

| Path | What it is |
|---|---|
| `agents/proof-writer.md` | card for the agent that writes the rows |
| `agents/proof-reviewer.md` | card for the fresh agent that tries to break them |
| `templates/proof-review.md` | the reviewer's file |
| `scripts/feature_proofs.py` | `list` what to write from, `check` P20 and up, `agree` the rows |
| `scripts/common.py` | reads the book's proofs page; the checks on one row's expected cell |
| `scripts/test_feature_proofs.py` | the Taskboard sample book, with planted faults; must pass |

## The row

`| id | proves | setup | action | expected | oracle | status | last run | test case | source |`

In `<book>/data/proofs.json` the row is stored by `data.py`: `oracle` and `expected` become `checks`, a list of `{where, what}`, one per part (`where` is run, api, stored or screen). The field check at `agree` reads each `what`, so a field goes there in backticks.

| Column | What goes in it |
|---|---|
| id | `proof.<slug>` |
| proves | the rule, and the ripple or part-way rows it settles; or a `target.` id the feature page names. Book ids only. A case row that decide-cases adds to a slice's `cases.md` (a same-time, bad-input or history row) is not a book id until write-back (S9): its `source` names the rule it settles (`see <rule id>`), and the row proves that rule. The feature and the level of a row follow from the rule (K78), or from the feature pages that name the target |
| setup | the records and people, by name, made the way a user makes them; parts joined with "; " |
| action | the actor id, a name, what they do, on which `screen.` id. No start URL in the book |
| expected | `screen:`, `stored:`, `api:` or `run:` parts, then one `fail if:` part; at least one `screen:` or `stored:` part. A journey's `wait` goes in the text ("within 10 minutes after 09:00") |
| oracle | exactly the kinds of parts in expected, joined with ", " |
| status | `draft` while the writer works; `agreed` after the review, set by `agree` |
| last run | `not run`, or `<pass or fail> <date> <evidence>` written by prove's `record_runs.py` or, each night, `all_rows.py record` |
| test case | the Test Studio case id, or `none yet`. The nightly run makes the case for an agreed row with a `screen:` part, from the row alone |
| source | `n/a: written from the book; agreed hash <hash>` once agreed (a row from a bug keeps its own words before the hash). The hash is prove's `agreed_hash`: the row's setup, action, expected and oracle, the sentences of the rules it proves, and the number and unit of the targets it proves, so P24 sees a row, a rule or a target that changed after the row was agreed |

The book also holds states rows, in `<book>/data/states.json`: `{id: state.<screen>.<state>, screen, state, rows: [proof ids], na: <why>}`. Every `screen.` id a row's action names gets 5 rows there, unless it is another feature's screen (its controls start only live actions of other features, and one of them has a rule that needs a row now, so that feature's rows press it and hold its states): `normal`, `empty`, `error` (with its reason shown), `deleted-item` (a thing the screen names is gone) and `long-content` (names longer than their box, and more items than fit). Each names the proof rows that show that state, or has no rows and `na: <why this screen cannot reach it>`. A test of the happy path alone once left the empty and error screens of a change unchecked. Short test names once hid a time cut off in a fixed-width calendar cell, so a `long-content` row reads the screen at 2 widths at least, named in px ("at 1280 px and 390 px wide"), and measures it in the browser. P25 checks the first 4 states and P28 the `long-content` row, so a book written before `long-content` fails only the new check.

Which rules need a row. Take the rules of this feature: a rule whose block names `feature:` belongs to that feature (a feature may add a rule on an action page homed in another feature); any other rule belongs to its action page's home feature (K78); a rule on a thing page with no action (`project.r.who-may`) belongs to the home feature of that thing's actions. write-prd's `levels.feature_of_block` says which, for every step. Of these, the rules on pages that are not removed with status `today` or `decided` need a row, at a level open for the feature. prove's `needs_row` is that one test, so every rule the build gate asks a row for is listed here under its feature: a thing rule was once asked a row by the gate and never listed here. One rule has no feature to be listed under: a thing rule on a thing that no action names a feature for (no action at all, say). The gate's stop says so, and says to write `feature: feat.<page>.scope.<row>` in its rule block (write-prd's rule block key). Then that feature lists it. `levels.py` says which: `main` always, `edge` once the depth is not `small`. An `unknown` rule waits for its question, and the feature shows in the step again once it is answered. Edge opens when the main flow is decided, not when it is built, so edge rows are written before code too.

Where a rule's result is seen. Some rules say how a result looks to the one who gets it, and a row that checks only what the build does lets a wrong look pass. P27 reads where from links the book already has, never from the rule's words (`where_seen`):
- **on a screen**: a screen case row or a screen text row names the rule (or its example); its `uses` names a `screen.` id; or it refuses (`ears: unwanted`) and its action starts from a screen control, so the person who pressed it sees the refusal there. Its row's action opens that screen (`screen.<id>`), and its expected has a `screen:` part that looks at that place.
- **outside the app**: the action's `outside` or `outside-value` case row names the rule (or its example), or the rule's own `cases` hold one of them: a value handed to someone outside (an email, a snippet to paste, a file, an address to use). Its row has a part that reads the output as that reader gets it, with the reader named by an actor id ("run: the email body, as actor.member Ana gets it, holds ..."; "screen: the snippet in the Install box, as actor.admin Mia copies it, holds ..."), and a `fail if:` part with what it must not hold: an internal host, a code comment, a fallback branch, a test value, and its size or shape.

write-prd asks for these links. K104 asks every screen a `where-items-show` case: the rule that says where each kind of item sits ("both kinds together in one column"). K105 asks every action whose `outside` case is answered an `outside-must-not-hold` case: the rule that says what its output never holds. Each is a case row that names the rule, so P27 reads it like any other. A rule that says where things show with none of these links is still a gap in the book: write it as a finding row in `<book>/data/findings.json` (`data.py set <book> findings`) for write-prd. The proof reviewer still judges the row by the rule's words.

Fast typing. An action that starts from a screen control a person uses and writes a free-text field (a type cell with `text`, `string` or `markdown` in it, like `long text`) gets a row that types 60 characters or more without a pause into that field on that screen, and reads that field back after a reload (P30). The row names the field by its id or its name from the book, both where it types and where it reads after the reload. 64 characters typed into the search box prove nothing about the title box. A box whose code saved or reported on each key once dropped 1 key in 50 ("juliet" saved as "juiet"), and every test typed a short word or paused. P30 skips what nobody can type 60 characters into: a control whose words start `On load` or `Timer` (no person starts it), and a text field whose meaning cell gives a clock or date format (`HH:MM`), a time zone, a number range ("1 to 28") or says a run or job writes it, unless it also says a person writes it. It also skips an action that fills a field people type into elsewhere: when the meaning cell names that action's rule in a clause (split by `;`) that says no person writes or types it ("a person may type any name over it (task.rename.r.sets-the-name); and adding a task fills it from a number (task.create.r.project-active)"), nobody types into it there, and no honest row could be written. The book has no column for a field's format or who writes it, so write those facts in the meaning cell.

Which targets need a row. Each target the feature page names under "5. Targets", once the book's Targets table defines it. A target is a number a test can fail, so its row measures that number. Prefer a count to a clock: calls, rows or bytes per load, rows per read, emails per task. A shared test tenant once gave 473 ms and then 6,253 ms for the same run, so a time is only worth a row when the target is a time. Then name how many runs and which share must pass.

## Steps

1. `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py list <book> --feature feat.<page>`. A book with no proof rows yet has no `data/proofs.json`; rows never change the build (K36).
2. Start one proof writer with `agents/proof-writer.md`. Brief:
   ```
   Read <skill>/agents/proof-writer.md and <skill>/SKILL.md.
   Book: <book>. Feature: feat.<page>. Your name: <proof-writer-name>. You will never build this feature.
   Write the rows into <book>/data/proofs.json (data.py set) and run feature_proofs.py check until every P check (P20 and up) is 0.
   Return: the row count by oracle, and every rule you could not turn into a result you can see.
   ```
   A rule the writer could not turn into a result you can see is a gap in the book. It gets no row. Send it to write-prd: a change note sets the rule to `unknown` and adds its question. P20 blocks until then, and skips the rule after.
3. Start one fresh proof reviewer with `agents/proof-reviewer.md`. It writes `<work>/proofs/<feature>-review.md` in the shape of `templates/proof-review.md`. The writer fixes each blocking finding, then a fresh reviewer runs the next round. Rounds follow risk: a light slice (`--slice`, and decide-cases' `risk_of` finds no risk in its `chg.md`, its gap rows or its `cases.md` rows) gets 1 round; any other review gets at most 2. After the last round, each blocking finding still open goes to the person: write it as a finding row in `<book>/data/findings.json` (`data.py set <book> findings`) (LINE.md rule 12), and add a row under `## Open findings` in the last round's file: `| <finding> | <its F- id>: <what> | <why left open> |`. `agree` passes such a finding in the last round only, and names it. The rounds rule (cap, hand-off in the last round, start again after `agree`) lives in one place, `<plugin>/scripts/review_rounds.py`.
   The reviewer's section 2 has one row for every row of the feature, with the wrong build it tried and how the setup forces the condition the row claims: a cap crossed well past, the order of a race, the caller's wrong value, the rule walked with the setup's own values. `agree` refuses a review that leaves out a row, or leaves a cell blank (empty, `n/a`, `none`, or the template's `<...>`). "none found" fills the wrong build cell, after the reviewer tried; it never fills the other cell. `agree` checks only that each cell is filled. It cannot tell if the words are right: that is the reviewer's work, and S8 counts a wrong build that passed against the review. A review written before that column is written again by a fresh reviewer at the same round number, with the column. That is not a new round, so a review already at its last round still has a way out.
4. `python3 <plugin>/skills/write-proofs/scripts/feature_proofs.py agree <book> --feature feat.<page> --review <work>/proofs/<feature>-review.md`, then commit `<book>/data/proofs.json` and `data/runs.json`. `agree` first runs the one field check (the ticket skill's `check_fields.py`, with `<work>/inventory.json`): a new or changed row whose run, api or stored check names no field is refused, and so is a field the automation does not pass out or the object does not store. Write each field in backticks, with its table for a stored check (`task.state`) and the automation id in the words for a run check. In LB-1028 the missing output field was found at minute 225, by chance; this finds it when the row is written. `agree` then moves the review and its rounds into `<work>/proofs/agreed/`, so the next review of the feature (a rule changed, a slice sent it back) starts again at round 1. When plan-tasks sent a slice here because its decision changed a rule's sentence (the row is stale for that slice), write the row for the new sentence in the slice's `chg.md` section 3, and add `--slice <slice dir>` so the hash uses that sentence.

**One slice in a big feature.** When a slice waits on its rows (plan-tasks' `start.py` stops and names the feature), run steps 1 to 4 with `--slice <slice dir>` on `list`, `check` and `agree`. Then every check asks only the rules of the feature that the slice touches (prove's `slice_ids`) and the rows that prove them, and P26 asks no target. A press in any row of the feature counts for P29, so `--slice` never asks more than the whole-feature check, and P29 asks only a control whose id or screen the slice's `chg.md` names: a backend fix presses no control. A rule the slice only reaches through a `cases.md` row, and that another slice builds (a confirmed gap row of `<book>/data/gaps.json` filed under that slice), is not the slice's: no row could pass until that slice builds it. It refuses a folder with no `chg.md`, and a slice that touches no rule of the feature, so it never passes on nothing. A feature with 200 rules and no rows once stopped every slice of 2 rules. The rest of the feature stays in the proofs step for its own run.

`agree` refuses while a check fires, while the review file is missing, not `status: done`, not for this feature, past its last round, missing an earlier round, or has a blocking finding not handed to the person in the last round. It writes the agreed hash into each row's `source`. A row whose hash is new (a new row, a row from the old slice lock, or one whose test or rules changed) gets `last run` = `not run`, because its old run tested something else; its `test case` stays.

## What to run again after a change to this skill

LINE.md lesson 8: a skill change says which finished steps run again.
- **A thing rule needs a row (P20, #282).** A rule on a thing page (`project.r.who-may`) with status `today` or `decided`, at an open level, now needs a row in its feature: the home feature of its thing's actions, or the feature its rule block names. In a book made before this, features with such rules come back in `/next-step`'s proofs step. Run steps 1 to 4 for each feature it lists. No other step runs again. A slice part way through that touches such a rule stops at plan-tasks' or prove's start and names the feature: run the proofs step with `--slice <slice dir>`, then start that step again. A slice already past prove (S8) that touches such a rule is not done again until the new row has a pass: the nightly run gives it one (lead-loop N4).
- **A thing rule with no home feature.** The build gate's stop names it. Write `feature: feat.<page>.scope.<row>` in its rule block, then run that feature's proofs step.
- **Fast typing (P30, #326).** A feature with an action that writes a text field from a screen fails P30 at its next proofs step, or at `check --slice` when a slice reaches it. The writer adds one row per such action (card step 19), a fresh reviewer reviews it, and `agree` runs. Rows already agreed keep their hash. P30 is not in `features_to_write`, so no finished feature comes back in `/next-step` for it alone. A slice part way through runs nothing again until its proofs step runs.
- **New book cases (write-prd K104, K105).** A screen's `where-items-show` row or an action's `outside-must-not-hold` row that names a rule links that rule for P27. The feature comes back in `/next-step`'s proofs step when that rule's rows do not look there. Run steps 1 to 4 for it.
- **A rate's part bigger than its base (#154).** The proof writer's step 11 and the reviewer's pass 1 ask one row per rate where the part is bigger than the base. No book key marks a figure as a rate, so no P check asks it, and no finished feature comes back in `/next-step` for it. The next proofs step of a feature writes the row, and its reviewer asks it.
- **The review's new column (#280).** A review not agreed yet, written before the column: a fresh reviewer writes the same round again with it. Rows already agreed run nothing again: `agree` is not asked again, and their agreed hash does not change.

## Checks

| Id | Blocks | What |
|---|---|---|
| P20 | yes | every rule of the feature that needs a row has one, a thing page's rule too. A row covers a rule by its id in `proves`, or by a ripple or part-way row there that names it |
| P21 | yes | every row has a `screen:` or `stored:` part and a `fail if:` part. No word nobody can check ("correctly", "works", "handled", "should") |
| P22 | yes | the oracle cell names exactly the kinds of parts in expected |
| P23 | yes | every `proves` id is in the book, one of them is a rule or a target, and the status is `draft` or `agreed` |
| P24 | yes | an agreed row's `source` holds the agreed hash, and it matches the row and its rule sentences now. A row or a rule that changed after the row was agreed makes the row stale: the writer re-reads it, and `agree` runs again after a review |
| P25 | yes | every `screen.` id a row's action names has a states row for `normal`, `empty`, `error` and `deleted-item`, each naming proof rows of the page or `n/a: <why>`. A screen of another feature is left out: its controls start live actions only, none is this feature's, and one has a rule that needs a row now. The row only passes through it, and that feature's rows hold its states. A screen whose controls start only removed actions, or actions whose rules all wait on a question, is asked here |
| P26 | yes | every target the feature page names under "5. Targets" has a row: its id in a row's `proves` |
| P27 | yes | a rule the book's links say is seen on a screen has a row whose action opens that screen, with a `screen:` part; a rule whose value leaves the app has a row with a part that names its reader by an actor id, and a `fail if:` part (see "Where a rule's result is seen") |
| P28 | yes | every `screen.` id a row's action names has a `long-content` states row, naming proof rows of the page or `n/a: <why>`; those rows read the screen at 2 widths in px |
| P29 | yes | every screen control that starts an action of the feature (a control id in the action page's `started_from`) is pressed by a row: the row's action names the control id as a whole id (not part of a longer one), or its screen id and a press verb (presses, clicks, taps, picks, chooses) right before the control's words. A row that only sees a deleted label presses nothing. Only an action with a rule that needs a row now is asked. A Delete button nobody pressed once passed P20 |
| P30 | yes | every action of the feature that starts from a screen control a person uses (not `On load` or `Timer`) and writes a free-text field (`text`, `long text`, `string`, `markdown` and the like, whose meaning gives no fixed format, time zone or number range and does not say a run writes it), unless every clause of the field's meaning that names one of the action's rules says no person writes it, has a row whose action names that screen, says it types without a pause or delay, and has one typing clause with 60 characters or more and the field's id or name ("types the 64-character title without a pause"; "types 64 characters into the title box", not "into the search box"). Its expected has a part, not `fail if:`, that reloads or refreshes (not "does not reload") and names the field again, so it reads the saved value. Only an action with a rule that needs a row now is asked. With `--slice`, only the slice's actions; a row anywhere in the feature counts |

## Done

| Measure | Must be |
|---|---|
| `feature_proofs.py check` exit code | 0 (every P check, P20 and up, at 0) |
| blocking findings in the last review round, not handed to the person (`feature_proofs.py agree`) | 0 |
| `test_feature_proofs.py` | passes |

## Who decides

- **Agents decide alone:** how to group rules into rows; the names and numbers in each setup; the oracle; whether a review finding blocks.
- **The person decides:** nothing new here. A rule with an open one-way question gets no row until the question is answered.

## Rules

- The proof writer never reads a build plan, a brief to UnifyApps Headless, or any code.
- An expected result comes from the book, never from what today's code does.
- A number in expected is read from what the setup made, or from a query at run time. Never copy a number from data others write.
- Make links in a setup the way a user makes them. Write rows straight to the store only for old data, and say so.
- A test run signs in as one test user. So a setup's person is that user, named by actor id only (`actor.lawyer`), with no first name. A row that needs a second person, or a second role, says `needs a second test user` in its setup: dev-loop's `test` leaves it blocked for the nightly run, and no one tries it on a shared tenant.
- A setup makes every record it names, with a name the run makes unique. It never counts on records already on the tenant, and it never writes for good to data other people share (a shared list, a settings row) without writing it back at the end. In legal-brain PR #624, 17 of 24 blocked rows waited on people and records that were not on the test tenant.
- Plain English. Short sentences. Exact names, numbers and words. No `|` inside a cell (write `\|` if one is needed).

## Time and the skill version

`feature_proofs.py` takes under a minute. The proof writer: about 5 minutes per row. The reviewer: about 20 minutes per round; it writes its file first, with only its front matter and `status: started` (round 2 renames round 1's file to `<feature>-review-round-1.md`). If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/write-proofs/scripts/<script>.py ...` (macOS has no `timeout`).

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill**, add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8. Use the feature id as the slice.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <feature-id> --skill write-proofs \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <feature-id> --skill write-proofs`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand.
A wrong row you fixed is feature work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
