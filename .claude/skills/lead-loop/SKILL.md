---
name: lead-loop
description: "Use to keep the book, <work>/gaps/gaps.json and Atlas all saying the same true thing for a module or for every module, nightly by timer or any time by hand. Rescans for gaps, syncs the book into Atlas, reconciles the three copies of each slice's status, closes gaps whose Atlas ticket reached Done, lists ready work with no owner, and writes a skill-todo line for each run's own misses. It is not a new line — it runs scan-gaps and fix-group unchanged and adds the two pieces that did not exist yet: reconcile and close-done."
---

# lead-loop

`/lead-loop [--module <name>] [--mode now|nightly]`

Folder names like `<book>/` and `<work>/` come from `product-book.json` (`folders.*`). Atlas ids come
from its `atlas.*` keys; a missing key stops the script and names the key. `<plugin>` is the folder
of this plugin.

In three sentences:
1. lead-loop finds gaps (`scan-gaps`, unchanged) and loads them into Atlas (`fix-group`'s
   `sync_atlas.py`, unchanged) — this is the book telling Atlas what work exists.
2. It reconciles three copies of each slice's status — the gap row, the Atlas ticket, the
   book's own slice row — and reports every place they disagree, without picking a winner.
3. It closes the gap rows whose Atlas ticket reached Done, lists ready work with no owner for
   a person to hand out, and writes down what went wrong so the next run is stricter.

## Job

Keep `<book>/`, `<work>/gaps/gaps.json` and Atlas saying the same thing about every slice, for
one module (`--module`) or every module (nightly), with no person reading three files by hand
to check.

## Stages, in order

| # | Stage | What runs | New or reused |
|---|---|---|---|
| 1 | rescan | `scan-gaps` (`../scan-gaps/scripts/find.py`, `join.py`, `check.py`) | reused, unchanged |
| 2 | sync | `../fix-group/scripts/sync_atlas.py plan` (and `plan --update` for old tickets) | reused; the only ticket loader |
| 3 | reconcile | `scripts/reconcile.py` | **new** |
| 4 | close-done | `scripts/close_done.py` | **new** |
| 5 | dispatch | `scripts/dispatch.py` | **new**, thin |
| 6 | learn | `../check-today/scripts/skills_todo.py add` / `none` | reused, unchanged |

Each stage reads only what the stage before it wrote, same as the line (`../LINE.md` rule 5).
A stage that finds nothing to do still prints its empty report — a silent skip is
indistinguishable from a bug.

### Stage 1 — rescan

Calls `scan-gaps` exactly as any other caller would: `find.py`, the confirm agents, `join.py`,
then `check.py`. Not re-implemented here. Writes `<work>/gaps/gaps.json`, `gaps.md`. Stops
the whole run (never touches Atlas) if `check.py` finds a blocking row — a half-confirmed
gap list must never reach Atlas.

### Stage 2 — sync (book → Atlas)

For a module not yet in Atlas: `python3 <plugin>/skills/fix-group/scripts/sync_atlas.py plan --module <name> --existing
<existing.json>` prints the `create_issue` calls (one parent, one sub-issue per slice, with
`Book id`, `Severity`, `Dev Category` and `Area` custom fields set — never only in the title).
`--existing` is `{book_id: issueId}`, built by an agent from a `fetch_issues` read filtered to
the project's `book_id` custom field. Idempotent: a module or slice already in `--existing` is
skipped (`sync_atlas.py` on a per-slice basis works the same way for a module already loaded).
**One-file rule**: before any of these scripts run, `python3 <plugin>/skills/dev-loop/scripts/one_version.py`
runs if that script exists (keeps one version of a slice's working files in flight); if
`dev-loop` has not been built yet on this checkout, lead-loop skips the check and says so in
the report — it never fails the whole run over a sibling skill that is still in progress.

### Stage 3 — reconcile

`python3 <plugin>/skills/lead-loop/scripts/reconcile.py --work <work> --module <name> --atlas-issues issues.json
[--book-slices <book>/generated/slices.md] [--book <book>/] [--check-report check.json]`. Builds one
row per slice: the gap row's status (`open` / `closed` / `no-rows`), the matching Atlas issue's
status (`unchecked` when none matches), and the book's own slice row (`unchecked` when
`slices.md` has no row for it yet — true for most slices before write-back has run on them). Reports, never writes:
- `missing_in_atlas` — a slice with gap rows but no matching Atlas issue.
- `ticket_no_gap_row` — an Atlas issue whose `book_id` names a slice with zero gap rows ever,
  not even a dropped one (a ticket closed by hand, with no code change behind it).
- `status_drift` — the gap row and the Atlas ticket disagree, most importantly *Atlas says
  Done, the gap row is still open* (the exact case stage 4 exists to fix), and the opposite
  (the gap is closed, Atlas never reached Done — someone fixed the gap outside the line).
- `ticket_text_drift` (with `--book`, and only for an issue whose `description` is given) — a
  ticket's own frozen text falling behind the book it was filed from: a rule id it
  cites that the book now carries only in a page's `old_ids:` (reported with that page's live
  id), or an option it marks as "the book's answer" that no longer matches the book's CURRENT
  decision for the rule it names. Reported, never rewritten — a person fixes the ticket text.
- `blocking_check` (with `--check-report`) — the current blocking count from write-prd's own
  `check.py`, read from a JSON file an agent already ran it into (this script never runs
  `check.py` itself), with the last commit to touch each failing page named against it, until a CI gate runs the check on every PR.

A copy it cannot read is `unchecked`, never guessed as agreeing or disagreeing (the rule is:
never pick a winner, never change anything).

`ticket_text_drift`'s "book's answer" match reads `pm_question.py`'s own `is_book_answer` flag
straight (the book rules "one fact, one home") — never a second way of detecting it here.

### Stage 4 — close-done

`python3 <plugin>/skills/lead-loop/scripts/close_done.py --work <work> --atlas-issues issues.json --date <today>`. For every
issue whose status is Done: marks its slice's `confirmed` gap rows `dropped`, with reason
`fixed: <ticket key> (<date>)`, through the `done/<part>.json` file that owns each row, then
reruns `scan-gaps`'s own `join.py` to rebuild `gaps.json`/`gaps.md` — never a hand edit of
`gaps.json` itself (the book rules: "nothing edits gaps.json by hand").

- **Never closes a row whose ticket is not Done.** Reported in `skipped_not_done`.
- **Idempotent.** A row already closed by this ticket is reported in `already_closed`, not
  re-closed, and a second run of the same input changes nothing.
- **A Done ticket with no gap row at all** is reported in `no_gap_rows`, never silently
  skipped — this is the drift case the design note calls out: "Done with no evidence."

### Stage 5 — dispatch

`python3 <plugin>/skills/lead-loop/scripts/dispatch.py --atlas-issues issues.json`. Lists Dev Todo / Design Todo tickets with no
assignee, grouped by Area. **Suggests only — never calls an Atlas write, never assigns a
person.** A person reads the list and hands tickets out by hand.

### Stage 6 — learn

Every stage above that hit a problem it could not fix itself (a script crash, a shape it did
not expect, a sibling skill missing) writes one line with
`python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill lead-loop
--step <stage> --what "..." --fix "..."` (and `none` when nothing went wrong). This is the
same "what went wrong" shape every line skill already uses (`../LINE.md` rule 8); lead-loop
adds no new file format for it.

Then, once a module or a full nightly pass finishes, this stage runs
`/improve-loop --from <work>/notes/skills-todo.md` over everything the run touched — the
same call every other loop's own last stage makes, with nothing module-specific about it.
This is the one place `improve-loop` runs over the **whole** `notes/skills-todo.md` file, not
just one slice's own new lines, so it is where a cause that only has two occurrences two
weeks apart (one from a `dev-loop` ticket, one from a `pm-loop` run) actually gets noticed and
filed — a single loop's own run never sees both.

## Report

One line per module: `done count / blocked (why) / waiting on PM (which question) / drift
found (how many rows, what kind)`.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared constants and readers, re-exported from `../fix-group/scripts/common.py` so Atlas's team/status/field ids live in exactly one place |
| `scripts/reconcile.py` | stage 3: the 3-copy drift report, reads only, writes nothing |
| `scripts/close_done.py` | stage 4: the one script allowed to turn an Atlas Done into a `gaps.json` row closed |
| `scripts/dispatch.py` | stage 5: ready-to-assign list, grouped by Area, suggests only |
| `scripts/test_lead_loop.py` | fixture tests for `reconcile.py` and `close_done.py`, with planted faults |
| `fixtures/` | a tiny `widget` module: 4 slices covering missing-in-Atlas, ticket-no-gap-row, status drift, and a clean match, laid out the same way `fix-group`'s own fixtures are (`candidates.json` + `done/*.json`, joined by `join.py`) |
| `fixtures/book/` | a tiny fixture book (one `widget.delete` page with an `old_ids` entry and a decided rule, one decision page) for `ticket_text_drift` |
| `fixtures/check-report.json` | a tiny fixture `check.py`-shaped report for `blocking_check` |

## Judged by

A script, not lead-loop's own word: `<plugin>/skills/lead-loop/scripts/test_lead_loop.py` plants the four faults named
in the brief (double close refused, close of a non-Done ticket refused, drift found, missing
ticket found) and the run must catch every one. `scan-gaps`'s own `check.py` still gates stage
1; `fix-group`'s own `test_fix_group.py` still gates stage 2 — lead-loop adds no new way for
either to pass without its check.

## Decides alone

Which slices' gap rows close when their ticket reaches Done (the rule in stage 4, never a
guess); which rows are "drift" worth a report line (the rules in stage 3). It never decides
who a ticket belongs to (stage 5 only suggests), and it never answers a PM question or picks
a winner between the book, the gaps list and Atlas when they disagree — a person does.

## Must ask

Nothing of its own at the module level — a module with every slice waiting on a PM answer is
not a lead-loop problem, it is reported as "waiting on PM" the same way `fix-group` already
reports it. A drift row with no rule that fits (all three copies disagree in a way stage 3
does not recognise) is reported as `rows` with `drift: null`, for a person to look at — never
guessed at.
