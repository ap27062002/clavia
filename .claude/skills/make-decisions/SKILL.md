---
name: make-decisions
description: Use when a slice of a change has open questions in its cases.md and hard-parts.md (from decide-cases) and each must be decided or put to the person. Step S3 of the line. Decides two-way doors as book decision pages, and writes one-way doors as questions for the person.
user-invocable: false
---

# make-decisions

Step S3 of the line (`<plugin>/skills/LINE.md`). It takes the open questions of one slice and answers each one.
In three sentences:
1. A script lists every open question of the slice, and the reference pages to open for each.
2. One agent thinks each question through in 10 fixed steps, then answers 7 door tests: all "no" means it decides (a decision page in the book), any "yes" means it asks the person (questions.md).
3. `check.py` fails until every question has one outcome, every outcome quotes the reference product or proves it is silent, and no one-way door was decided without the person; then a fresh agent tries to break each outcome.

Paths like `scripts/` and `agents/` are inside this skill folder. Commands run from the app repo root.
Folders written as `<book>/`, `<work>/`, `<reference-docs>/` come from `product-book.json` (`folders.*`, see SETTINGS.md in the plugin). `<plugin>` is the plugin folder.

## What it reuses
- **write-prd's book reader** (`parse.py`, `ids.py`, `md.py`), through `scripts/common.py`. Nothing here reads a book page by itself.
- **The book's decision page and question block.** A decision page is write-prd's `book/templates/decision.md` with 5 more keys and the 10 steps under "3. Why". A question is the book's `question` block with more keys. The book's own check reads both.
- **decide-cases' files**: `cases.md` (rows with `id | row kind | other end | book says | answer | reason | question | door | source`, questions in section 8) and `hard-parts.md` (section 2, `becomes` and `status`).
- **The question ids S2 made.** S3 answers them. It makes a new id only for a question S2 did not ask.

New things, and why: the **10 steps** and the **7 door tests**. The book's decision page holds a choice and a reason. It does not force the thinking, and it does not say how the door was judged, so a script could not catch a one-way door decided by an agent.
Also new: the decision key **`rule_text`**, the new sentence of each rule the decision `changes`. `changes:` only lists ids, so before it the rule's text in `chg.md` was rewritten by hand and could keep the old sentence.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/list_open.py` | step 1: lists the open questions, their rows and hard parts, the reference pages to open first, and each question a person's book decision already answers |
| `scripts/check.py` | checks the outcomes (D1 to D27 block, R1 to R11 report) |
| `scripts/blind_doors.py` | step 5: writes `<slice>/blind-doors/<id>.md`, each two-way decision page with its door hidden, so the reviewer answers the 7 door tests blind first. First it closes a review that passed: it moves `decisions-review.md` and its rounds into `<slice>/agreed/`, so the new review starts at round 1 |
| `scripts/name_decisions.py` | last step: puts the slice's decision ids on the `decisions:` line of `chg.md`, and writes each decision back into `cases.md` (row answer, question answered) and `chg.md` (the rows it changes, and the new sentence of each rule it changes, in section 3). It also rewrites an old row answer, and the `decided:` part of a `what` cell, when a fix round changed the pick. In the book it writes the rest of the decision, so the book check passes before write-back (S9): each changed rule's `decision:` and `status: decided` (when it was `unknown`), each answered book question's answer, and an example that "waits on" it |
| `scripts/open_finding.py` | after the last review round: hands a blocking finding still open to the person, as a row under `## Open findings` in `decisions-review.md` |
| `scripts/test_check.py` | plants 63 faults in a small fixture and 22 changes that must pass; fails unless `check.py` catches each fault |
| `scripts/fixtures/` | a projects-and-tasks sample book, 3 reference pages, and one slice with its outcomes |
| `agents/decision-maker.md` | card for the agent that does the 10 steps and writes the outcomes |
| `agents/decision-reviewer.md` | card for the fresh agent that tries to break them |
| `templates/` | `decision.md`, `questions.md`, `decisions-review.md` |
| `scripts/fixtures/slice.project-archive-reminders/` | a worked Taskboard slice: inputs, 2 decisions, 1 question, a review round |

## Inputs

| Input | Where | Needed |
|---|---|---|
| cases.md, hard-parts.md | `<book>-work/slices/<slice-id>/` (from decide-cases) | yes |
| chg.md | the same folder (from check-today) | yes, to name the decisions |
| the book | `<book>/` | yes |
| reference docs | the book's alias from `reference.aliases`, else `<reference-docs>/` | yes, when the app copies a product |
| the PM's answers | the book's alias `pm` (`pm:answers.md "<words>"`); run with `--ref-alias pm --reference <folder of answers.md>` | yes, for a new app with no reference product |
| standing answers | `<work>/notes/defaults-used.md` | no |
| findings folder | `<work>/findings/` | no |

## What is open

- A cases.md row is open when its `question` cell names a `q.` id.
- A kept hard part is open when its `becomes` names a `q.` id, or a cases.md row that is open.
- A kept hard part that becomes `proof: ...` or `out of slice: ...` goes to another step. It is listed, not answered here.
- One outcome per open question id. The outcome's `cases` names every row and hard part of that question.
- **A person's book decision can be the outcome.** A book decision with no `slice:` key, `status: agreed` and the question in `answers:` already settles that question when a person's PM answer row backs it: the page quotes a PM answer (`pm:answers.md "<words>"`, whose words are in the `answer` of a `<book>/data/answers.json` row), that row answers the question, and its `by` is in the page's `decided_by` (`common.pm_answered`). Only `save_answer.py` writes those rows, from the person's card, so the row proves a person answered; nothing an agent writes on the page can. Write nothing new for it. The ten steps and the door tests are not asked of it. `list_open.py` prints it; `name_decisions.py` names it in `chg.md`, writes it into the question's rows, and sets the question `status: answered` in `questions.md` when the slice asked it there. If the rows still say `unknown`, add `row_answer:` to the page, the one key S3 adds there. A page with no slice key and no such row is checked as this slice's own page, so D4 and D8 still block it on a one-way door.

## Outputs

| File | What it holds |
|---|---|
| `<book>/decisions/dec.<date>.<slug>.md` | one per two-way door, and one per one-way door after the person answered |
| `<slice>/questions.md` | always written. One-way doors only, as book `question` blocks with `status: open` or `answered`, in batches of at most 5. With none, the line `None: no one-way doors` (review-pack needs the file). Blocks with `asked_by: release-to-test` belong to S7 and are skipped |
| `<slice>/chg.md` | its `decisions:` line; the `what` cell of each row a decision `changes` (plus a `changed` row for a book id it did not list); in section 3, the new sentence of each rule it changes, from the decision's `rule_text` (by script). A changed table row in section 3 is still rewritten by the maker |
| `<slice>/cases.md` | each decided row gets the decision's `row_answer` word (also over an older answer) and names the decision in its reason; each answered question gets `status: answered` |
| `<slice>/questions.md` | a question a person's book decision answers gets `status: answered`, `answer: <chosen> (<dec id>)` (`name_decisions.py`) |
| `<slice>/decisions-review.md` | the newest review round: the fresh reviewer's counts, findings and pre-mortems. After the last round, `## Open findings` (`finding \| what \| why left open`) holds the findings handed to the person (by `open_finding.py`) |
| `<slice>/decisions-review-round-<n>.md` | an earlier round, kept as it was. The next round's reviewer renames it before it writes |

Every slice file has front matter `slice: <slice-id>` (LINE.md, shapes). `review.md` is review-pack's file (S10); this skill never writes it.
Decision pages may name the slice id, `hp.` ids and the `q.` ids of `cases.md`; the book check accepts these in `decisions/` pages.

## Steps

1. **List the open work.**
   `python3 <plugin>/skills/make-decisions/scripts/list_open.py <slice> --book <book>`
   It stops if cases.md still has `todo` rows. S2 is not finished then. Send it back.
2. **Decide and ask.** Start one decision maker per 8 open questions, all in one message. Give each its card and its question ids:
   ```
   Read <skill>/agents/decision-maker.md and follow it exactly.
   Book: <book>. Slice folder: <slice>. Reference docs: <ref>. Standing answers: <file>.
   Your questions: <q ids from list_open.py>. Write decision pages to <book>/decisions/, and your
   questions to <slice>/questions-<your name>.md in the questions.md shape.
   Return: decisions written, questions written, and any question you think S2 missed.
   ```
   When they finish, join their files into one `questions.md` (one front matter, one batch table, sections in batch order).
3. **Check.** `python3 <plugin>/skills/make-decisions/scripts/check.py <slice> --book <book> --standing <file>`. Send each failing outcome back to its maker. Repeat until every block line is 0.
4. **Name the decisions and write them back.** `python3 <plugin>/skills/make-decisions/scripts/name_decisions.py <slice> --book <book>`. It also writes each changed rule's `rule_text` into `chg.md` section 3. Then rewrite by hand only the changed table rows (not rules) in section 3, and run step 3 again. Running it twice changes nothing.
5. **Fresh review, only when the slice needs it** (`common.review_reasons`, 2 December 2026): an outcome that is one-way, or a two-way one whose words hit a door test. A slice of plain two-way picks skips steps 5 to 7, and D16 passes with no `decisions-review.md`. Otherwise run `python3 <plugin>/skills/make-decisions/scripts/blind_doors.py <slice> --book <book>`. When the last review passed (no blocking finding open, or its last round handed them to the person), it moves that review and its rounds into `<slice>/agreed/` first, so this review is round 1. A review with a blocking finding open stays: the next round goes on from it. Then start one decision reviewer (`agents/decision-reviewer.md`). It must not be a maker of this slice. It answers the 7 door tests of each two-way decision on its blind copy first, in `## Blind door tests`, and then writes the rest of `decisions-review.md`. D16 blocks a two-way decision with no blind row, and a blind `yes` the maker wrote `no` with no `wrong-door` finding.
6. **Fix.** Send each blocking finding to the maker. Run step 3 and 4 again. Then a new reviewer for round 2. At most 2 rounds.
   The round 2 reviewer renames round 1's file to `decisions-review-round-1.md`, then writes a new `decisions-review.md` with `round: 2`.
   When a fix changes a pick, the maker changes `chosen` and `row_answer`; step 4 rewrites the old answer and the old `what` text.
7. **Hand what is left to the person.** After round 2, each blocking finding still open goes to the person. Run, once per reason:
   `python3 <plugin>/skills/make-decisions/scripts/open_finding.py <slice> --finding <id> [--finding <id>] --why "<why it is left open>"`.
   It refuses before round 2. It copies the finding's evidence as `what`. review-pack shows the rows in its section 1, and the slice is not ready.
8. **Final check.** `python3 <plugin>/skills/make-decisions/scripts/check.py <slice> --book <book> --standing <file> --final`. D16 passes a finding handed to the person; R8 lists it.
9. **Stamp the skill version.** `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice>/questions.md <slice>/decisions-review.md <book>/decisions/<each decision of this slice>.md`. A decision with a stamp must meet every check of the skill version that made it (D21 blocks it); one with no stamp is from before stamps (R10).

**Time.** A decision maker: about 10 minutes per open question. A reviewer: about 20 minutes per round; it writes `decisions-review.md` first, with only its front matter and `status: started`. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/make-decisions/scripts/<script>.py ...` (macOS has no `timeout`).

Keep `questions.md` for the person. When they answer, set the block's `status: answered` and `answer:`. Then run step 2 for that question only: the maker writes the decision page with `decided_by: person: <name>, <date>`.
pm-loop's `session` does this for many answers at once, a different way: it saves each answer once, as the person's PM answer row. Then one background run writes one person's book decision per question (no `slice:` key), and runs `name_decisions.py` and `check.py` once per slice that holds the question. Every slice with that question id reuses the page, a slice made later too.

## Done

Report each as a number.

| Measure | Must be |
|---|---|
| `check.py --final` exit code | 0 |
| open questions with no outcome (D2) | 0 |
| outcomes missing a step (D5) | 0 |
| outcomes with a reference quote not found again, or a silent claim with an unread page (D6) | 0 |
| one-way doors decided without the person (D8) | 0 |
| `test_check.py` | passes |
| reference quotes the reviewer opened (D16) | 100% |
| two-way doors the reviewer re-tested (D16) | 100% |
| blocking findings open and not handed to the person (D16) | 0 |
| blocking findings handed to the person (R8) | a number; each is in `## Open findings` |

Also give the person: the questions in `questions.md`, batch 1 first; every decision whose pick is not the reference's option (R1), with its reason; and every finding handed to them (R8), with its why.

## Who decides

- **The agent decides:** two-way doors (all 7 door tests "no", compared with what the book's rules say today). It picks the reference product's option unless it writes why not.
- **The person decides:** every one-way door: stored data shape, people part way through, deleting data, sends to real people, money, law, privacy, permissions. Also any question S2 marked one-way, and any two-way question a person asked to keep open for the PM: write it in `questions.md` as a one-way question with `asked_by: person: <name>, <date>` (it reuses the key S7's move questions carry). D7 then takes 7 door tests that all say no, and the slice waits on it like any open one-way question.
- **A standing answer** counts as the person's answer only when it settles that exact choice (for example, answer 5 names one-click unsubscribe). The decision page then says `decided_by: person: standing answer <n>` and `standing: [<n>]`.
- A question always has options, a recommended option, and a default. One-way doors wait for the person, and nothing runs on their default (review-pack tells the person so). So the default of an open question in `questions.md` is `wait`, as in write-prd ("One-way doors wait"). D27 blocks any other default: a maker once set a default that wrote a new stored list, and no one refused it.
- **The reference decides.** When the app copies a product with docs, the reference is those docs (`folders.reference_docs`), step `reference docs`. For a new app with no reference product, the PM team is the reference: the PM's answer row is the step (`decided_by: ...; step: pm answer`, reference a `pm:` quote). D23 refuses `reference docs` when the reference alias is `pm`, and `pm answer` with no `pm:` quote.
- **"The reference is silent" names what you searched**: `searched: [<2 or more terms or pages>]` (D22, the same as write-prd K52).
- **Door words decide too, not only the door tests.** D8 reads the question, the options, the pick, the reason, `rule_text`, and steps 6 and 7 for the door words in `DOOR_WORDS` (`scripts/common.py`, the one home; decide-cases imports it): stored data rewritten or saved in a new shape, a data move, personal or private data, a right, role or "who may", a new limit (a cap, quota, maximum, threshold, rate limit or approval step: it says how much people may do, so it is a permission), lost history, a send that leaves the app (an email or SMS, a reminder that goes again, a call to a webhook, a write to another system, a test run that emails real people). A two-way decision that uses one must name the same words in that door test and say why they do not make it one-way. Else it is a one-way door. The second run's pack reader found 4 such calls (stored report picks, sender data privacy, a permission change, lost history); the decision maker card has them as thinking examples. Sends were judged by the agent alone until e2e2.28: a webhook named as a thing is not a send, calling or writing to it is.
- **Book decisions the slice uses.** A decision made before this slice (named in `today.md`, `chg.md`, `cases.md` or `hard-parts.md`) whose text hits a door word but says two-way is listed in R9. Ask the person about it in `questions.md`: a blanket "apply the recommended option" is not a yes to that one choice.
- **A pick lands somewhere (D26).** `changes` names the rules, rows or fields the pick changes. A pick that keeps today has `changes: []` and `keeps_today: <why>`. The second run picked bulk delete with `changes: []`: no step would ever build it. A decision made before D26 (no `skill_version` stamp) is reported in R11, not blocked.
- **The book's own id check runs here.** D25 runs write-prd's K03 on this slice's decision pages, so a word like `asset.write` or `assets.md` read as an id is fixed in S3, not found later.
- **Options split on `;` only outside brackets**, so an option may hold `(a; b)`.
- **An answer changes every row that waited on it.** A cases.md row still `unknown` when every question it names is answered blocks (D24, write-prd K50). A row decided while its one-way door is open is D8.

## Rules for every agent

- The reference (`reference.name`, floor decision `reference.floor_decision`) is the floor. Quote it. Never guess what it does.
- "Silent" is a claim. Open every page `list_open.py` lists before you make it.
- Today comes from the book or the code, with an id or a quote.
- Plain English. Short sentences. Numbers instead of adjectives.

## When this skill changes during a slice

A skill fix says which finished steps must run again (LINE.md, lesson 8). For the changes so far:
- D21 (`rule_text`): add `rule_text` to each older decision that changes a rule. Then run step 4 and step 3. A decision with no `skill_version` stamp and no `rule_text` key (made before D21) is reported in R10, not blocked, so a finished S3 does not fail on a new check.
- D8 door words and D25: re-run step 3 on finished slices. A new D8 line means the door was wrong: turn the decision into a question for the person.
- D20 (old answer, old `what` text): run step 4 again. Nothing else.
- D16 (open findings to the person): nothing to re-run. A slice stuck after round 2 runs step 7, then step 8. D16 reads its rounds rule (cap, earlier rounds kept, hand-off in the last round) from `<plugin>/scripts/review_rounds.py`, like write-proofs' `agree`.
- A passed review is closed when the next review starts (#244): step 5's `blind_doors.py` moves it into `<slice>/agreed/`, and the new review is round 1. A slice that needs a fresh review after it passed (the D27 re-run, an answer pm-loop carried in) runs steps 5 and 8. A slice that wrote round 3 by hand for this, before the fix: move `decisions-review.md` and its rounds into `<slice>/agreed/`, then run steps 5 and 8.
- D27 (a one-way default is `wait`): it blocks, like D8 and D20; no copy turns it into a warning. When step 3 runs again on a slice with open questions, set each open question's `default_if_no_answer` to `wait` and run step 3. Then steps 5 and 8: `questions.md` changed, so D16 needs a fresh review. A slice whose questions are all answered has nothing to change. pm-loop's carry-in never sees D27: it keeps only lines that name an answered question.
- A person's book decision as the outcome (#235): run step 4 again, then step 3. Nothing else.
- The book half of a decision (#233): run step 4 again. The main session no longer fixes the rule, its question and its example by hand.
- A question a person keeps open for the PM (#215): nothing to re-run. A slice that decided it as two-way may write it in `questions.md` with `asked_by: person:` and run steps 3, 5 and 8.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <book>-work --slice <slice-id> --skill make-decisions \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <book>-work --slice <slice-id> --skill make-decisions`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
