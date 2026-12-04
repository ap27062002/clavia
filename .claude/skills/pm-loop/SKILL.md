---
name: pm-loop
description: "Use when /next-step needs the PM: answering the open book and slice questions as cards in one session, or saving the answers a PM picked on the book's dashboard, checking a ticket is ready for a dev to start, adding a new feature book-first, or accepting work that reached Done. The PM decides one-way doors and accepts finished work; every write it makes goes to Atlas and the book, never anywhere else."
---

# pm-loop

The PM never opens `<frontend>/` or `<backend>/`. Every `pm-loop` command reads Atlas and the book
(`<book>/`), in plain words, and writes back to the same two places.

Folder names like `<book>/`, `<work>/`, `<frontend>/` and `<backend>/` come from `product-book.json`
(`folders.*`). Atlas ids come from its `atlas.*` keys. `<plugin>` is the folder of this plugin.

A person does not call this skill by name. `/next-step` runs its stages when the PM is needed.

In three sentences:
1. `session` is the one queue of questions: the PM answers book questions and slice questions as
   cards, one at a time, and a background run carries the answers into the book and onto the
   tickets that asked them.
2. Intake (`/pm-loop`) lists the PM's PM Todo tickets, so a ticket whose questions are
   all answered moves on and a question no ticket carries is still asked. A build ticket moves
   to Dev Todo. A question ticket, which only asks the PM, moves to Done once the book holds the
   answer.
3. `is-ready`, `add-feature` and `review-done` are the PM's own gates before a dev
   starts, before a feature becomes a ticket, and before Done work is accepted: a
   script count decides each one, never a feeling.

The PM may also pick answers on the book's dashboard (`book_site.py`, its Questions tab). The page shows the
same cards in the same order (`next_questions.pick`, `question_card.options`), saves nothing, and copies one prompt
that lists each question id with its letter and option text, or the PM's own words. The PM pastes it, and
`paste` below runs it: save, one pull request, no question in chat. Every answer still has one path:
`save_answer.py`. The PM never types rows into `<book>/data/answers.json` by hand, and there is no per-ticket
`answer` command.
Never opens `skills/write-prd/eval/`.

## Job

Turn open PM questions into book decisions, check tickets are ready before a dev
starts, add new features book-first, and accept finished work as done -- all from Atlas and the
book, never from the repo.

## Reads

| Input | From |
|---|---|
| the PM's tickets | Atlas, the project in `atlas.project_id`, the team in `atlas.team_id`; `list_issues` on the project (with `teamId`) filtered to `status IN [<atlas.statuses.awaiting-pm>]`, with `fields: [customFields, createdAt]`, sorted by created, oldest first. A row holds the status name and custom fields by field name |
| each ticket's own text | `fetch_issue_details` -- the ticket's own description already carries its plain question, lettered options, and "(book's answer)" on the book's own pick (written there by `sync_atlas.py plan-feature`, see "Known gap this skill fixes" below) |
| the book's decisions | `<book>/decisions/dec.<date>.<slug>.md` -- whether a one-way door is already decided, and by whom |
| the gap list | `<book>/data/gaps.json` (`scan-gaps`'s rows; read through write-prd's `data.py`, never copied) |
| a slice's own work | `<work>/slices/<slice-id>/review.md`, and its `chg.md` and `cases.md` (they name the ids the slice touches). Its proofs are rows of `<book>/data/proofs.json`, found by prove's `slice_proofs` |
| the custom fields | The names in `atlas.fields.*` (book_id, dev_category), `atlas.options.dev_category` and `atlas.statuses.*` (awaiting-pm, dev-todo, done), as the board shows them. A missing key stops the script and names the key. Re-read with `fetch_custom_fields` / `fetch_statuses` before trusting these past this one list, the same rule dev-loop's `sync_atlas.py` follows |

## Method

### Stage 0: read a ticket from Atlas
Every subcommand below that reads one ticket's own text starts here, never with a hand-written
file. `fetch_issue_details` on the ticket, then `python3 <plugin>/skills/pm-loop/scripts/read_ticket.py --out
ticket.json` (the result on stdin, or `--in result.json`) turns that tool result into the small
ticket file the rest of this skill reads -- the same shape `answer.py`'s own `load_ticket` and
`skills/pm-loop/fixtures/ticket-*.json` use. The description Atlas hands back is TipTap
rich-text JSON; `read_ticket.py` turns it into plain text itself, so no step after this one ever
sees a TipTap dict, and nobody transcribes a ticket by hand before the first step can run.

### `/pm-loop` (intake, read-only)
1. `list_issues` on the project, as in "Reads" above, into `issues.json`.
2. `fetch_issue_details` on each row, then Stage 0 (`read_ticket.py`) for each one.
3. `python3 <plugin>/skills/pm-loop/scripts/intake.py --issues issues.json --details ticket1.json ticket2.json ... --book <book>`
   groups every ticket into `has_question` (its own text already carries a "PM question" or
   "Question for the PM" section with lettered options) or `no_question` (it does not).
   With `--book`, intake also reads the status of each book question the ticket names (through
   its rule ids). A rule keeps its question link after the question is answered, so the link
   alone never means the ticket waits. A ticket whose questions are all answered goes to
   `nothing_owed`: carry the answer in, do not ask the PM again. Every open question that no
   ticket carries is listed in `open_not_on_ticket`: put it on a ticket, or ask it.
4. A ticket with no Book id field at all is reported in `no_book_id`, never silently dropped.

### `session` (answer many questions, never wait)
The PM answers one card at a time. A script saves each answer in about a second. A background
run carries saved answers into the book while the PM keeps going. In three sentences:
1. `next_questions.py` picks the next question from the book's open questions and the open one-way
   doors in each `<work>/slices/<slice-id>/questions.md` (make-decisions), and `question_card.py`
   shows it as a card with lettered options. The order: `main` questions before `edge` ones, one-way
   doors first, and features take turns. An `edge` question of a feature still at depth small waits
   in `later` (write-prd CONTRACT.md K79).
2. `save_answer.py` saves the answer and prints the next card: every answer is one row in
   `<book>/data/answers.json` (a book cites it as `pm:answers.md "<words>"`), a slice answer too. No agent runs
   between two questions.
3. `carry_in.py` hands each batch of saved answers to one background run, then checks the run
   carried each one in; an answer it could not carry in comes back to the PM with the reason.

One slice question has one answer, kept in one place, even when two slices hold its id
(`q.<thing>-<slug>`): its `data/answers.json` row. The background run writes one person's book decision for it:
a page with no `slice:` key, `status: agreed`, that quotes the row (make-decisions' "A person's book
decision can be the outcome"). Then it runs `name_decisions.py` and `check.py` once per slice that
holds the question; `name_decisions.py` writes the answer into each slice's `cases.md`, `chg.md` and
`questions.md`. That one page answers the question for every slice, a slice made later too, so the PM
is never asked it again. An answer `carry_in.py check` sends back is the question's only answer: the
PM's next row for it is the new one. A batch spans every slice with a saved answer: that is its job,
so never edit the batch by hand. `<work>` is the folder that holds `pm/`; slice questions are read
with make-decisions' own `read_questions` and `slice_decisions`.

1. **Start.** Ask the person once: carry in `as I go` (every 5 answers) or `after the session`
   (once, when they say done). Find their groups in `product-book.json` `people` (`groups.py`); a
   person in no group, or an app with no `people`, sees every group's questions. Then
   `python3 <plugin>/skills/pm-loop/scripts/next_questions.py --book <book> --pm <work>/pm --limit 1 --group <their groups>` and
   `python3 <plugin>/skills/pm-loop/scripts/question_card.py --book <book> --pm <work>/pm --id <first id>`.
   Show the card as it is. You may rewrite only the `Question` line in plainer words; never the
   options, the default or what it decides. Questions that come `returned` are asked first, with
   their reason.
2. **Each answer.** The PM replies with a letter, their own words, or "not now". Keep a list of the
   "not now" ids for this session. Run
   `python3 <plugin>/skills/pm-loop/scripts/save_answer.py --book <book> --pm <work>/pm --id <q id> (--pick <letter> | --own-words "<their words>") --who "<pm name>" --date <today> --skip <not-now ids> --show-next`
   and show the next card it prints. That is one tool call per answer.
3. **Background run.** In `as I go` mode, after each save run
   `python3 <plugin>/skills/pm-loop/scripts/carry_in.py start --book <book> --pm <work>/pm`. When it prints a
   brief (it waits for 5 saved answers and runs one batch at a time), start one background agent
   with that brief (`agents/carry-in.md`). Do not wait for it. Keep showing cards.
4. **When the run ends**, its last step is `carry_in.py check`. Tell the PM in one line: how many
   were carried in, how many came back, and how many new questions it found. New and returned
   questions appear in `next_questions.py` by themselves.
5. **Nothing ready.** `next_questions.py` lists `held` questions: they block a row a saved answer
   also blocks, so they wait for that answer to be carried in. If a run is going, say so and wait,
   or let the PM leave. If no run is going and answers are waiting, run `carry_in.py start --all`.
6. **Done.** When the PM says done: `carry_in.py start --all`, one last background run, then a
   short report: answers carried in, answers that came back, questions still open.

Never let an agent answer for the PM. `save_answer.py` refuses `--who agent`, and `carry_in.py check`
sends back a one-way door whose decision page is not decided by a person.

### `paste` (answers from the dashboard, one pull request)
The PM pastes the dashboard's prompt. Claude saves the answers in a pull request and files one
ticket that starts `carry-in-loop`. Claude never asks the PM anything, and never carries answers in
here: the loop does that after the merge (`loop/carry-in-loop.md`).
The question is then **answered**. It is **verified** once the loop's pull request merges
(skills/LINE.md, "Question states").

1. **Branch.** `git fetch origin main`, then a new git worktree on a new branch
   `pm-answers/<first name>-<date>-<hhmm>` from `origin/main`. Every step below runs in it, so the
   PM's own checkout is not touched and two PMs never share a branch.
2. **Save.** For each answer, check its pick's option text against `question_card.py` first, then
   run `save_answer.py` with `--who` and `--date` from the prompt. A pick whose text changed, or
   that `save_answer.py` refuses, is not saved: keep it for the pull request text. Never ask.
3. **One pull request.** Commit `<book>/data/answers.json` only, push, and open one pull request to
   main. Its text lists the answers saved, and each pick not saved with the reason.
4. **One ticket.** `python3 <plugin>/skills/pm-loop/scripts/carry_in_loop.py ticket --pr <link>` prints its
   title and text. The text says "Run this ticket with <app.slug>-carry-in-loop", so AI Factory's
   router picks that loop, and lists every question to carry in with its answer, who gave it and when. The loop
   carries exactly that list. `create_issue` on `atlas.team_id` and `atlas.project_id`, status
   `atlas.statuses.dev-todo`, Dev Category `atlas.options.dev_category.UI+BE` (the router takes only
   UI or UI+BE today), with that title and text (Atlas wants TipTap: a paragraph per line, a bullet
   list for the questions). Until the pull request merges, each run fails with "merge the answers
   pull request first", and the router tries again later.
5. **Tell the PM, in one line.** Merge the pull request now: AI Factory picks the ticket up by
   itself. A ticket that runs 3 times before the merge, about 10 to 20 minutes, goes to Dev Blocked;
   moving it back to Dev Todo after the merge runs it.

### `is-ready <TICKET>`
1. `fetch_issue_details <TICKET>` for its Book id (a `slice.<id>`).
2. `python3 <plugin>/skills/pm-loop/scripts/is_ready.py --work <work> --book <book> --slice <slice-id> [--check-blocking
   <n>]` -- the 9 points from the book rules ("Nothing is built until the book is ready"). Three have
   a direct file test (point 3: every ripple row fixed; point 7: a one-way door decided by a
   named person, never `agent`; point 8: every rule the slice touches has an agreed row in the book's `proofs.md`). The rest live in the action page's
   prose or in a real `check.py` run; the script names them as "needs a person to check", never
   guesses yes.

### `add-feature "<request>"`
1. Find the feature whose area the request is in, and add the request as its scope row. Add a feature
   only for a new area of the app (write-prd K112).
   The PM's words go into write-prd's Way 3 ("updating a book",
   `skills/write-prd/SKILL.md`): a change note, `build.py`, `check.py`.
2. `python3 <plugin>/skills/pm-loop/scripts/add_feature.py check --book <book> --change-note chg.<date>.<slug>` refuses a
   ticket until the change note has no `unknown` row and `check.py` reports 0 blocking.
3. Only once it prints `ready:` does dev-loop's `sync_atlas.py plan-feature` get to file tickets
   for it.

### `review-done`
1. `list_issues` on the project (with `teamId`), `status IN [<atlas.statuses.done>]`, with
   `fields: [customFields]`, sorted by updated, into `tickets.json`.
2. `python3 <plugin>/skills/pm-loop/scripts/review_done.py --tickets tickets.json --work <work> --book <book>` reads
   each slice's rows in the book's `proofs.md` (prove's `slice_proofs`) and decides with prove's `done` rule: the same one
   `record_runs.py` and review-pack use. `acceptable`: every row's `last run` is a `pass` with evidence that exists (a file
   from the repo root, or a link), and `review.md` is there. `needs_fix`: a row's last run is a `fail`; the rows are named.
   `no_evidence`: no `review.md`, no agreed row, a row still draft, a rule with no row, a row not run, or a pass whose
   evidence file is gone. It never shows such a ticket as acceptable.
3. Comment and move Atlas for each, by which bucket it landed in.

### `improve` (the loop's last stage, every run)
1. Run `/improve-loop --from <work>/notes/skills-todo.md <work>/pilots/pm-loop.md` once
   this run's own skills-todo lines (stage "Writes" above) are written.
2. `improve-loop` groups this run's open lines by root cause, checks each cause against an
   existing GitHub issue, and files or comments one `self-improve`-labelled issue per cause.
   `pm-loop` never files the issue itself; it only hands its own run's files to `improve-loop`.

## Thinking examples

- **A ticket whose text already answers itself.** A ticket for `slice.task-delete` blocks a
  one-way-door delete in six new ways. Its own description already has "PM question... A.
  Build it as the book decided... (book's answer)... B. Keep today's behaviour...". The session
  card must still show the whole question and both options, every time -- never collapse
  straight to "confirm A?" just because the book already picked a side (a PM who never reads the
  question is rubber-stamping, not deciding). The PM reads it, picks A, and only then does the
  carry-in run write a decision file with their own name.
- **A ticket that names no question at all.** A ticket can have this shape: nine gaps listed, no lettered option, no PM question heading. `answer.py record`
  must refuse outright rather than inventing one from the gap rows -- a question an agent wrote
  for the PM to "confirm" is not the PM deciding. The fix below, in `sync_atlas.py`, keeps
  new tickets from reaching this shape. The refusal path is still proven with a planted fixture.
- **A slice ready on paper but not for real.** A ticket's Book id slice has a `decided` row in
  the book, but its decision file was written with `decided_by: agent`. the book rules is explicit: a
  one-way door is decided by a person, never an agent. `is-ready` must say no here, even though
  every other point passes -- "decided" in the book and "decided by a person" are two different
  facts, and only the second one is a ready point.
- **Done with no proof trail.** A ticket reached Done with no `review.md` in its slice folder at
  all -- maybe someone moved the Atlas status by hand. `review-done` puts it in `no_evidence`,
  not `acceptable`: "a script count decides done" (the book rules) means no evidence is not evidence
  of success, and a PM accepting it anyway would be the same rubber-stamp risk as skipping the
  question text on a card.

## Writes

| File | Where |
|---|---|
| `<book>/decisions/dec.<date>.<slug>.md` | by `sync_atlas.py decision`, called from `answer.py record`'s printed command (the carry-in run); `decided_by` is always the PM's real name; refused rather than written if it would be missing a key check.py's K05 treats as blocking |
| the PM's own words | `<book>/data/answers.json`, by `save_answer.py`; then `<work>/slices/<slice-id>/<TICKET>-answer.md`, by `answer.py record` |
| an Atlas comment, status move, cleared assignee and fixed Dev Category | by the agent, from `answer.py record`'s / `review_done`'s printed text -- this skill prints the call, it never calls Atlas itself (same rule as `sync_atlas.py`). Once every question on a ticket has its pick, a build ticket moves to Dev Todo with no assignee and Dev Category UI+BE. A question ticket (a "Question for the PM" section and no change list, `pm_question.ticket_kind`) has nothing left for a dev: it moves to Done, keeps the PM as assignee and Dev Category Product, but only once the book holds the answer (`carry_in.problems`). Until then `record` prints `not_in_book_yet` and the ticket stays. A build ticket a dev holds (Dev Category not Product, often one the dev moved with dev-loop `ask-pm`) keeps its owner and Dev Category. It goes back to In Dev when `--history` shows it was In Dev before, else Dev Todo. Every move is in `skills/dev-loop/ticket-statuses.md` |
| the ticket file every later step reads | `read_ticket.py`'s own `--out` path (Stage 0); never Atlas, never the book |
| `<work>/notes/skills-todo.md` | one line per run that stops (a missing question, a failed `is-ready` point, a ticket with no `review.md`), same shape every line skill uses (LINE.md rule 8) |

## Judged by

A script, not this skill's own word: `<plugin>/skills/pm-loop/scripts/test_pm_loop.py` plants faults in every
subcommand's refusal path (a ticket naming no question, a decision by `agent`, a ticket with
no evidence, a change note still `unknown`), plus round-trip tests that what `sync_atlas.py
plan` now writes, `pm_question.py` can read straight back, and that what `read_ticket.py`
writes from a rich-text Atlas result, the question reader can read back unchanged.
`<plugin>/skills/pm-loop/scripts/test_answer_session.py` runs a book of 40 questions through the old flow (5
at a time, wait, 5 more) and through `session`. Both must end with the same book: the same
questions answered, the same new questions found, the same rules decided, the same decision
pages. It plants a forgotten answer, a one-way door decided by `agent`, a rule left unknown, and
every refusal. On make-decisions' fixture book and 2 copies of its slice, it mixes 2 slice questions
with 3 book questions in one batch, sends back a slice one-way door decided by `agent`, and checks
that answering the 5 one at a time ends with the same files as one batch. One question id in 2 slices
is asked once, counted once, carried in with one page, and not asked by a slice made later; sent back
and answered again, every slice reads the new answer only. dev-loop's `scripts/test_sync_atlas.py` still passes unchanged after this skill's edits,
and adds its own planted fault for a decision page missing a required key.

## Decides alone

Which bucket a ticket's own text sorts into (`has_question` / `no_question` / `no_book_id`);
which of the 9 ready points a file can answer today; which proof round is the one that counts.

## Must ask

Every one-way door: the PM picks the option on a session card, never this skill. A ticket that names
no question is refused, never answered with a guessed default. `add-feature` refuses a ticket
for any change note still carrying an `unknown` row -- that one-way door goes back to the PM
through write-prd, not through this skill's own words.

## Known gap this skill fixes

`sync_atlas.py`'s old `slice_description()` wrote only a gap list for a PM slice, with no
explicit question -- the shape that left a PM with nothing to pick (gaps listed, nothing to pick
from). This skill adds `pm_question_for()` to `skills/dev-loop/scripts/sync_atlas.py`: every PM
slice's own Atlas description now carries one explicit "PM question" with lettered options,
option A always the book's answer first (marked `(book's answer)`), option B always "keep
today's behaviour", and option C ("do some but not others") when the slice has more than one
gap. `answer.py record`'s refusal path and this round-trip are both proven by planted fixtures in
`<plugin>/skills/pm-loop/scripts/test_pm_loop.py` (never a live ticket, so the test stays true even after a
real ticket is fixed by hand).

## What is left

- `is-ready`'s points 1, 2, 4, 5 and 6 need a person reading the action page's prose, or a real
  `check.py` run (point 9) passed in with `--check-blocking`; this script never guesses yes for
  them.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared constants and readers; loads dev-loop's `atlas_common.py` under a distinct module name, so one fact is read one way |
| `scripts/read_ticket.py` | Stage 0 -- turns a `fetch_issue_details` result into the ticket file every step below reads |
| `scripts/pm_question.py` | reads every PM question a ticket's text carries, each with the book id it is about, or returns `[]` |
| `scripts/intake.py` | `/pm-loop` -- groups tickets into has/no question, flags a missing Book id; with `--book`, lists tickets owed nothing and open questions on no ticket |
| `scripts/answer.py` | `record` -- the carry-in run puts one session answer onto the ticket that asked it |
| `scripts/groups.py` | `session` -- the groups an app has, which group answers a question, and who may answer it |
| `scripts/next_questions.py` | `session` -- the questions the PM can answer now (book and slice `questions.md`): returned, ready, held, waiting |
| `scripts/question_card.py` | `session` -- one question as a card with lettered options |
| `scripts/save_answer.py` | `session` -- saves one answer as a `<book>/data/answers.json` row and prints the next card |
| `scripts/carry_in.py` | `session` -- starts one background batch, then checks each answer in it was carried in |
| `agents/carry-in.md` | card for the background run that carries a batch of answers into the book |
| `scripts/carry_in_loop.py` | carry-in-loop's two script steps: `start` picks up to 5 saved answers on main, `finish` checks them and writes the pull request text |
| `loop/carry-in-loop.md`, `loop/loop.json`, `loop/carry.md` | carry-in-loop on AI Factory: its page, its definition, and its one agent step |
| `scripts/test_answer_session.py` | 40 questions, old flow against the new one, with planted faults |
| `scripts/is_ready.py` | `is-ready` -- the 9 ready points, by script where one exists |
| `scripts/add_feature.py` | `add-feature` -- the book-first gate before a ticket is filed |
| `scripts/review_done.py` | `review-done` -- the slice's rows in the book's `proofs.md`, through prove's `done` rule |
| `scripts/test_pm_loop.py` | fixture tests for every script above, with planted faults |
| `fixtures/` | a small "widget" sample, a Taskboard `product-book.json` with fake Atlas ids, (reused from `dev-loop/fixtures/sync-atlas/`, one gap row added) plus pm-loop's own ticket, decision and proof-result fixtures -- never a real app |
