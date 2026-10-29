---
name: pm-loop
description: "Use when the PM needs to work the app's book-gap tickets without opening the repo -- listing what is waiting on them in Atlas, answering a ticket's one-way-door question, checking a ticket is ready for a dev or designer to start, adding a new feature book-first, or accepting work that reached Done. It is the PM's own loop: the PM decides one-way doors and accepts finished work; every write it makes goes to Atlas and the book, never anywhere else."
---

# pm-loop

The PM never opens `<frontend>/` or `<backend>/`. Every `pm-loop` command reads Atlas and the book
(`<book>/`), in plain words, and writes back to the same two places.

Folder names like `<book>/`, `<work>/`, `<frontend>/` and `<backend>/` come from `product-book.json`
(`folders.*`). Atlas ids come from its `atlas.*` keys. `<plugin>` is the folder of this plugin.

In three sentences:
1. `/pm-loop` lists the PM's Awaiting Customer tickets in the book-gaps project (`atlas.project_name`),
   oldest first, grouped by whether the ticket already names its question.
2. `/pm-loop answer <TICKET>` shows that question and the book's suggested option every time, the
   PM picks one, and the pick is filed as a book decision (`sync_atlas.py decision`) with the
   PM's own name as `decided_by` -- never an agent's guess.
3. `/pm-loop is-ready`, `add-feature` and `review-done` are the PM's own gates before a dev or
   designer starts, before a feature becomes a ticket, and before Done work is accepted: a
   script count decides each one, never a feeling.

Card shape and the one-write-surface rule copy `skills/fix-group/SKILL.md`. Never opens `skills/write-prd/eval/`.

## Job

Turn open PM questions into book decisions, check tickets are ready before a dev or designer
starts, add new features book-first, and accept finished work as done -- all from Atlas and the
book, never from the repo.

## Reads

| Input | From |
|---|---|
| the PM's tickets | Atlas, the project in `atlas.project_id`, the team in `atlas.team_id`; `fetch_issues` filtered to `statusKey IN [awaiting_customer]`, sorted oldest first |
| each ticket's own text | `fetch_issue_details` -- the ticket's own description already carries its plain question, lettered options, and "(book's answer)" on the book's own pick (written there by `sync_atlas.py plan`, see "Known gap this skill fixes" below) |
| the book's decisions | `<book>/decisions/dec.<date>.<slug>.md` -- whether a one-way door is already decided, and by whom |
| the gap list | `<work>/gaps/gaps.json` (`scan-gaps`'s own file; read through `fix-group`'s own `common.py`, never copied) |
| a slice's own work | `<work>/slices/<slice-id>/proofs.md`, `proof-results.md`, `review.md` |
| the custom fields | The ids in `atlas.fields.*` (book_id, severity, area) and `atlas.statuses.*` (awaiting-pm, dev-todo, design-todo, done). A missing key stops the script and names the key. Re-read with `fetch_custom_fields` / `fetch_statuses` before trusting these past this one list, the same rule `fix-group`'s own ids follow |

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
1. `fetch_issues` on the project, `statusKey IN [awaiting_customer]`, sorted oldest first.
2. `fetch_issue_details` on each row (a `fetch_issues` row carries no description), then Stage 0
   (`read_ticket.py`) for each one.
3. `python3 <plugin>/skills/pm-loop/scripts/intake.py --issues issues.json --details ticket1.json ticket2.json ... --book <book>`
   groups every ticket into `has_question` (its own text already carries a "PM question"
   section with lettered options) or `no_question` (it does not).
   With `--book`, intake also reads the status of each book question the ticket names (through
   its rule ids). A rule keeps its question link after the question is answered, so the link
   alone never means the ticket waits. A ticket whose questions are all answered goes to
   `nothing_owed`: carry the answer in, do not ask the PM again. Every open question that no
   ticket carries is listed in `open_not_on_ticket`: put it on a ticket, or ask it.
4. A ticket with no Book id field at all is reported in `no_book_id`, never silently dropped.

### `answer <TICKET>`
1. `fetch_issue_details <TICKET>`, then Stage 0 (`read_ticket.py --out ticket.json`).
2. `python3 <plugin>/skills/pm-loop/scripts/answer.py show --ticket ticket.json` prints the question and every option,
   book's answer letter named. **Refuses** (exit non-zero) if the ticket names no question with
   lettered options. For a ticket filed by hand, with the question stated only as prose, run
   `python3 <plugin>/skills/pm-loop/scripts/ask.py --ticket ticket.json --book <book> --out ticket.json` first:
   it drafts the two options from the ticket's own book rule id and writes them onto the
   ticket's description, then update the Atlas description to match before running `show`
   again. `ask.py` itself refuses, naming exactly what is missing, when the ticket already has
   options (nothing to draft) or names no book rule id anywhere in its text (nothing to draft
   from -- a person adds the real id by hand).
   Pass `--book <book>` to `show`. A ticket holds one question per decision. `show` refuses a
   question whose rows need two book questions, and names each one with its `who:`.
3. The PM picks a letter for each question. `python3 <plugin>/skills/pm-loop/scripts/answer.py record --ticket ticket.json --pick <A|B>
   [--about <book id>] --pm "<pm name>" --book <book> --slice <slice-id> --out-dir <work>/slices/<slice-id> --date
   <today>` writes the PM's own words to a small answer file and prints: the Atlas comment text,
   the exact `sync_atlas.py decision` command to run, and the status to move the ticket to.
   Run `record` once per question, with `--about` naming it. The ticket moves on only after the
   last one; until then `record` prints `move_to_status: null` and the questions still open.
   Three rules it will not bend:
   - **Design Todo only when there is something to design.** A "Screen" line may name a control
     and in the same breath say nothing visible changes ("not a new control"). Naming a screen
     and having something to design are two different facts; when they disagree the words win,
     so a pure implementation ticket goes to Dev Todo (`NOTHING_TO_DESIGN` in `answer.py`), and
     the Atlas comment names the exact phrase that decided it.
   - **The question must be one the book carries.** `record` refuses a `q.<id>` the book has no
     page for -- a decision answering an id that does not exist answers nothing -- and names the
     questions the ticket's own rule ids point at, so the PM picks the real one.
   - **A pick that only confirms is not a new decision.** When the chosen option is the one the
     ticket marks `(book's answer)`, that door is already decided; pass
     `--confirms <dec.<date>.<slug>>` and `record` writes the PM's words, the Atlas comment and
     the ledger row pointing at the existing decision, and **no second decision page** (one
     fact, one home).
   - **An off-menu answer is never forced onto a letter.** When the PM's real answer matches
     none of the ticket's lettered options, pass `--own-words "<their answer>"` instead of
     `--pick` (never both, never neither). `record` writes a new decision page whose options
     are the ticket's own plus this one, with `chosen:` the PM's words verbatim -- never the
     nearest letter with a reference the PM did not actually pick.
4. Run the printed `sync_atlas.py decision` command for real (a confirmation prints none) -- it
   writes `<book>/decisions/dec.<date>.<slug>.md` with `decided_by: <pm name>`. Then make the two
   Atlas calls in `record`'s printed `atlas_write_order`, in that order, never reversed:
   **move the Atlas status first**, in the same `update_issue` call as clearing the PM as
   assignee and setting the Dev Category custom field to `record`'s printed
   `dev_category_field_update` (the ticket was assigned to the PM and stamped "Product" while
   it sat in their own Awaiting Customer queue, and both are stale the moment it moves to Dev
   Todo or Design Todo); **post the comment last**. Posting the comment first bumps the
   ticket's version, so a status move made afterwards with the version `fetch_issue_details`
   read fails with a version conflict every time -- nothing follows the comment that
   needs that version, so posting it last is always safe.

### `is-ready <TICKET>`
1. `fetch_issue_details <TICKET>` for its Book id (a `slice.<id>`).
2. `python3 <plugin>/skills/pm-loop/scripts/is_ready.py --work <work> --book <book> --slice <slice-id> [--check-blocking
   <n>]` -- the 9 points from the book rules ("Nothing is built until the book is ready"). Three have
   a direct file test (point 3: every ripple row fixed; point 7: a one-way door decided by a
   named person, never `agent`; point 8: `proofs.md` exists). The rest live in the action page's
   prose or in a real `check.py` run; the script names them as "needs a person to check", never
   guesses yes.

### `add-feature "<request>"`
1. The PM's words go into write-prd's Way 3 ("updating a book",
   `skills/write-prd/SKILL.md`): a change note, `build.py`, `check.py`.
2. `python3 <plugin>/skills/pm-loop/scripts/add_feature.py check --book <book> --change-note chg.<date>.<slug>` refuses a
   ticket until the change note has no `unknown` row and `check.py` reports 0 blocking.
3. Only once it prints `ready:` does `fix-group`'s own `sync_atlas.py plan` get to file tickets
   for it.

### `review-done`
1. `fetch_issues` on the status Done, sorted by updated.
2. `python3 <plugin>/skills/pm-loop/scripts/review_done.py --tickets tickets.json --work <work>` reads each slice's
   `proof-results.md` (the highest round per proof is the one that counts) and `review.md`.
   `acceptable`: every proof's last round is `pass`. `needs_fix`: a `fail` somewhere. A ticket
   with no `review.md` at all goes to `no_evidence`, never shown as acceptable.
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
  Build it as the book decided... (book's answer)... B. Keep today's behaviour...". `answer
  show` must still print the whole question and both options, every time -- never collapse
  straight to "confirm A?" just because the book already picked a side (SKILL.md risk: a PM who
  never reads the question is rubber-stamping, not deciding). The PM reads it, picks A, and only
  then does a decision file get written with their own name.
- **A ticket that names no question at all.** A ticket can have this shape: nine gaps listed, no lettered option, no PM question heading. `answer`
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
  question text in `answer`.

## Writes

| File | Where |
|---|---|
| `<book>/decisions/dec.<date>.<slug>.md` | by `sync_atlas.py decision`, called from `answer record`'s printed command; `decided_by` is always the PM's real name; refused rather than written if it would be missing a key check.py's K05 treats as blocking |
| the PM's own words | `<work>/slices/<slice-id>/<TICKET>-answer.md`, by `answer record` |
| an Atlas comment, status move, cleared assignee and fixed Dev Category | by the agent, from `answer record`'s / `review_done`'s printed text -- this skill prints the call, it never calls Atlas itself (same rule as `sync_atlas.py`) |
| the ticket file every later step reads | `read_ticket.py`'s own `--out` path (Stage 0); never Atlas, never the book |
| `<work>/notes/skills-todo.md` | one line per run that stops (a missing question, a failed `is-ready` point, a ticket with no `review.md`), same shape every line skill uses (LINE.md rule 8) |

## Judged by

A script, not this skill's own word: `<plugin>/skills/pm-loop/scripts/test_pm_loop.py` plants faults in every
subcommand's refusal path (a ticket naming no question, a decision by `agent`, a ticket with
no evidence, a change note still `unknown`), plus round-trip tests that what `sync_atlas.py
plan` now writes, `pm_question.py` can read straight back, and that what `read_ticket.py`
writes from a rich-text Atlas result, the question reader can read back unchanged.
`fix-group`'s own `scripts/test_fix_group.py` still passes unchanged after this skill's edits,
and adds its own planted fault for a decision page missing a required key.

## Decides alone

Which bucket a ticket's own text sorts into (`has_question` / `no_question` / `no_book_id`);
which of the 9 ready points a file can answer today; whether a ticket's "Screen" line names a
real control (Design Todo) or none (Dev Todo); which proof round is the one that counts.

## Must ask

Every one-way door: the PM picks the option in `answer`, never this skill. A ticket that names
no question is refused, never answered with a guessed default. `add-feature` refuses a ticket
for any change note still carrying an `unknown` row -- that one-way door goes back to the PM
through write-prd, not through this skill's own words.

## Known gap this skill fixes

`sync_atlas.py plan`'s old `slice_description()` wrote only a gap list for a PM slice, with no
explicit question -- the shape that left a PM with nothing to pick (gaps listed, nothing to pick
from). This skill adds `pm_question_for()` to `skills/fix-group/scripts/sync_atlas.py`: every PM
slice's own Atlas description now carries one explicit "PM question" with lettered options,
option A always the book's answer first (marked `(book's answer)`), option B always "keep
today's behaviour", and option C ("do some but not others") when the slice has more than one
gap. `answer`'s refusal path and this round-trip are both proven by planted fixtures in
`<plugin>/skills/pm-loop/scripts/test_pm_loop.py` (never a live ticket, so the test stays true even after a
real ticket is fixed by hand).

## What is left

- `is-ready`'s points 1, 2, 4, 5 and 6 need a person reading the action page's prose, or a real
  `check.py` run (point 9) passed in with `--check-blocking`; this script never guesses yes for
  them.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared constants and readers; loads `fix-group`'s own `common.py` under a distinct module name so neither skill's plain `import common` ever resolves to the other's file |
| `scripts/read_ticket.py` | Stage 0 -- turns a `fetch_issue_details` result into the ticket file every step below reads |
| `scripts/pm_question.py` | reads every PM question a ticket's text carries, each with the book id it is about, or returns `[]` |
| `scripts/intake.py` | `/pm-loop` -- groups tickets into has/no question, flags a missing Book id; with `--book`, lists tickets owed nothing and open questions on no ticket |
| `scripts/ask.py` | `ask` -- drafts lettered options onto a hand-filed ticket that states its question only as prose |
| `scripts/answer.py` | `answer show` / `answer record` -- Stage 1 |
| `scripts/is_ready.py` | `is-ready` -- the 9 ready points, by script where one exists |
| `scripts/add_feature.py` | `add-feature` -- the book-first gate before a ticket is filed |
| `scripts/review_done.py` | `review-done` -- reads `proof-results.md`'s own column |
| `scripts/test_pm_loop.py` | fixture tests for every script above, with planted faults |
| `fixtures/` | a small "widget" sample, a Taskboard `product-book.json` with fake Atlas ids, (reused from `fix-group/fixtures/`, one gap row added) plus pm-loop's own ticket, decision and proof-result fixtures -- never a real app |
