---
name: improve-loop
description: Use at the end of every loop run (pm-loop, dev-loop, lead-loop's own "learn" stage, or by hand) to turn real misses into GitHub issues that fix the ROOT CAUSE, not the symptom. Gathers open skills-todo.md lines, saved prompts that hold a skill's steps, and "what went wrong" pilot sections, groups them by one shared cause, checks each cause is written in general words with real evidence, skips a cause that already has a GitHub issue (comments instead), and files one issue per cause labelled self-improve. A line with no evidence is refused, never turned into an issue.
---

# improve-loop

`/improve-loop [--from <files or dirs>] [--mode merged-prs]`

Folders in this file (`<book>/`, `<work>/`) come from `product-book.json`, as `<plugin>/SETTINGS.md`
says. Run commands from the app repo root. `<plugin>` is this plugin's folder.

The step every loop (pm-loop, dev-loop, lead-loop) ends on, and the one
lead-loop's own "learn" stage already runs nightly over everything (`lead-loop/SKILL.md`
stage 6). It is not a new learning mechanism — `check-today/scripts/skills_todo.py` already
writes "what went wrong" once per run (`skills/LINE.md` rule 8). improve-loop is the next
step that was missing: turning the open lines that pile up there into a GitHub issue a
developer can actually pick up, grouped by cause so ten symptoms of one miss become one
ticket, not ten.

In three sentences:
1. Gather every open skills-todo.md line and every "what went wrong" / "problems found"
   section of a pilot report — real evidence only, a claim with no file or date behind it is
   refused.
2. Group by root cause, not by symptom — two lines that come from the same miss fold into one
   issue; each cause is checked for general words (no app name, no ticket id) and a real place
   the fix lives.
3. Before filing, search existing issues for this cause's hidden fingerprint; found means a
   comment with the new evidence, not a second issue. Filed issues are labelled `self-improve`
   plus one `area:<where>`, and each source line is written back with the issue it became.

## Job

Make sure a real miss, once found, becomes exactly one piece of durable work — a GitHub issue
a developer can start from cold — and never gets re-filed as a duplicate or lost as an open
line nobody returns to.

## Reads

| input | from |
|---|---|
| open skill follow-ups | `<work>/notes/skills-todo.md`, `## From line runs` table, rows with `status: open` (a `fixed: ...` or `not fixing: ...` row is closed and never refiled) |
| what went wrong in a real run | every `<work>/pilots/*.md` file's "What went wrong" / "Problems found" / "What the pilot found" section |
| a slice's own evidence | `<work>/slices/<slice-id>/evidence.md` (CLAUDE.md: the one slice file that survives — real proof a step failed or was blocked) |
| human corrections | `<work>/findings/`'s doubts, and any PR review call-out named in `CLAUDE.md`'s own "Reviews judge how we work" examples |
| merged pull requests (with `--mode merged-prs`) | `gh pr list --state merged --json number,title,body,url,author,files,additions,deletions,headRefName`, one night's window. Each PR that says the book missed its work is one row; see "From merged PRs, nightly" below |
| saved prompts (scheduled tasks) | the files, folders or globs in `improve.prompts` in `product-book.json` (a scheduled task is a folder holding `SKILL.md`). Read only, never changed |
| existing GitHub issues | `gh issue list --search "improve-loop" --state all --json number,title,body,state` — never guessed, always searched fresh before filing |

## Method

### 1. Gather

**Saved prompts first.** A saved prompt should be setup plus one command. One that lists a
skill's steps hides them where no skill test reads them, so it is a miss:

```
python3 <plugin>/skills/improve-loop/scripts/prompts.py --work <work>
```

It flags a prompt that names a skill and one of that skill's step ids (such as `lead-loop` and
`N2`), changes a skill's steps or rules ("change these steps", "skip the rule"), or is over
150 words. Each flagged prompt becomes one line through `skills_todo.py add --skill
prompt:<name>`, so `collect.py` gathers it below; a second run adds no second line. The script
only counts. You read the flagged text and judge what it should become. The smallest fix is
nearly always the same: move the step into the skill (a flag or a stage), and shrink the prompt
to setup plus one command. A path in `improve.prompts` that matches nothing exits 1.

Then gather every open line:

```
python3 <plugin>/skills/improve-loop/scripts/collect.py --work <work> --pilots <work>/pilots [--slice <slice dir>] > evidence.json
```

**One row shape, and a refusal for any other.** A follow-up row has the one shape in
`<plugin>/skills/LINE.md` rule 8. `collect.py` reads that shape from `check-today/scripts/skills_todo.py`,
the script that writes it. A table in `skills-todo.md` with any other header is listed in
`refused_tables`, and `collect.py` exits 1: its rows are never read, so they are never dropped in
silence. Rewrite the table in the one shape (`skills_todo.py add`), then gather again.

**This run's own lines must be read.** Pass `--slice <slice dir>` when the run had a slice. Every
todo id in that slice's `went-wrong.md` must be read from the table. Any that is not is listed in
`missing_own_lines`, and `collect.py` exits 1. A gather that finds none of the run's own lines
never files nothing in silence.

**Slow or costly counts as a fault too .** Besides what went wrong,
add a row for every step of this run that was slow or costly, with its number: a tool reply over
20k characters, a step over 5 minutes, the same file or record read more than twice, work done one
after another that could have run at the same time, a person waited on mid-run. These are causes
like any other.

**Measure the run, every run.** `python3 <plugin>/skills/improve-loop/scripts/measure_run.py --main <session.jsonl> --since <batch start>
--agent "<name>=<agent transcript>" ... --out measure.json` reads the run's own transcripts and
writes a table (turns, tokens re-read, weighted tokens, minutes, share per part) plus an evidence
row for every limit passed: a part over 200k context per turn, a part over 15 minutes, a tool
reply over 20k characters, the same thing read 3 or more times, a main thread over 30% of the
run. Add its `evidence` rows to `evidence.json`. A slow or costly run is never accepted as
normal.

Every row becomes `{id, source, where, what, fix_hint}`. A row with an empty `where` or `what`
(or a placeholder like "none"/"tbd") is in `evidence["skipped"]`, never a usable row — the
same "scripts count, agents judge" split every line skill uses: the script decides what counts
as a real row, a person or agent still has to decide which rows share a cause.

**An id used twice, or a row outside its table.** `collect.py` lists them in `duplicate_ids`
and `orphan_rows` and fixes neither. `check-today/scripts/skills_todo.py add` makes each new id
from the line's own words, so two branches that add different lines no longer pick the same id.
An old duplicate or a row written by hand can still be there. A non-empty list is itself a
finding: add it to this run's own evidence before filing.

**The table match is by column shape, not by which heading it sits under** — a run writing its
table to a second, differently-worded heading is read the same as one under "## From line
runs". A run can also write a finding as a plain prose bullet instead of a table row at all;
`collect.py` does not try to parse one into a structured `{what, fix_hint}` row (the prose shapes
vary too much across runs to guess reliably), but it does report each one, by line, in
`unstructured_open_lines` — a bullet marking itself already closed ("DONE", "fixed: ...") is
left out, same as a closed table row.

### 2. Triage by root cause

Read the evidence rows and group every one that shares the same underlying miss — the example
in `CLAUDE.md`, "scan-gaps never compares screen text with the book," explains several
separate-looking misses at once. For each group, decide where the fix belongs: a loop skill
(name which), the book structure (`write-prd`'s `STRUCTURE.md`/`CONTRACT.md`/a check), the
gap-finding step (`scan-gaps`), a line skill, `CLAUDE.md` itself, a repo script or CI, or ticket
setup. Write the cause in **general words**, no app names — the same rule `CLAUDE.md`'s "Every
PR asks: did the book catch this?" already states for a skill fix.

**Which repo.** A cause whose `area` is one of this plugin's skills (`scan-gaps`, `write-prd`,
`LINE`, ...) goes to the plugin's own repo, read from `<plugin>/.claude-plugin/plugin.json`.
The skills are shared by every app, so their fixes live there, not in one app. `triage.py` sets
this `repo` for you; pass it to `gh` as `--repo`.
Any other cause goes to the app repo itself. Run `gh` inside the app repo and its git remote
picks the repo; leave `--repo` out. Set `improve.repo` in `product-book.json` to name it instead. When the fix lives in a tool we use but do not own, the cause names the tool as `tool`
(a word such as `export-tool`). The issue goes to that tool's own tracker: the key of
`improve.tool_repos` in `product-book.json` whose list holds that word. Each key is `owner/repo`,
each value lists the tool words a cause filed there may use. A tool with no tracker there is
`unroutable`: `triage.py` refuses it and says which setting is missing. It is never filed in our
repo, where nobody who can fix it would read it. Add the tracker, or tell the tool's owner by hand.
No `tool` and no `repo` means the app repo. `triage.py` refuses any other repo. In a tool's repo the cause
may name that tool, never our app. Tool repos do not have our labels; use the labels that repo
has. Example: a draft test run that does not return the automation's answer belongs to the
automation tool's repo. Nothing checking our shared files before a merge belongs to ours.

Write the groups as `causes.json`:

```json
{"causes": [{"slug": "no-frontend-render-pass",
             "cause": "a gap-finding step never checks what a screen shows for a deleted "
                       "link or a refusal reason it builds itself",
             "fix_lives_in": "the gap-finding step's own frontend pass",
             "area": "scan-gaps",
             "evidence_ids": ["todo.1", "todo.2"],
             "title": "...", "occurrences": [...], "fix_steps": [...],
             "planted_test": "...", "done_when": [...], "out_of_scope": [...], "links": [...]}]}
```

Then check it:

```
python3 <plugin>/skills/improve-loop/scripts/triage.py --evidence evidence.json --causes causes.json
```

Refuses (exit 1) a cause that names a row with no real evidence, a cause written with an
app-specific word or a ticket id (`common.APP_SPECIFIC_WORDS`/`TICKET_ID_RE`), or one missing
`fix_lives_in`/`area`. Two causes with the same `slug` fold into one group automatically — the
grouping is never "one issue per evidence row."

**The remainder.** `triage.py`'s output also carries `remainder_count` and `remainder_oldest`:
evidence rows no cause this run covers, and that `write_back.py` has never marked with an issue
link (no `-> #<n>` in their `fix_hint`). Before this, a row raised by a run that never reached
this step piled up in `notes/skills-todo.md` forever, grouped by no run and visible to no
person (33 such rows once sat there, none ever reported). Report `remainder_count` at the end
of every run; when it is not 0, name the rows in `remainder_oldest` so the backlog has a face,
not just a number. Grouping the whole remainder into causes of its own is the nightly sweep's
job (`lead-loop`'s stage 6), not every run's.

### 3. Dedupe against existing issues

```
gh issue list [--repo <tool repo>] --search "improve-loop" --state all \
    --json number,title,body,state > existing.json
python3 <plugin>/skills/improve-loop/scripts/dedupe.py --existing existing.json --slug <cause-slug>
```

Every issue this skill ever files carries `<!-- improve-loop:<slug> --> ` as the first line of
its body. `dedupe.py` searches **open and closed** issues for that exact fingerprint — a
closed issue is still the right place for new evidence of the same cause, via a comment, not a
new issue.

### 4. File one issue per cause

```
python3 <plugin>/skills/improve-loop/scripts/body.py --cause-json causes.json > body.md    # the file triage.py wrote, as is
gh issue create [--repo <tool repo>] --title "<title>" --body-file body.md \
    --label self-improve --label area:<area>          # on the app repo and the plugin repo; leave --repo out for the app repo
```

`body.py` takes `triage.py`'s own output file directly — the `{"causes": [...], "problems":
[...]}` shape printed above — with no reshaping into a one-cause file first (a bare cause is not required). With more than one cause in the file, pass `--slug <cause-slug>` to pick
one. An occurrence missing its `symptom` or `file_line` refuses to render rather than printing
a placeholder like `unknown date (n/a) n/a --` into "What happened" — fill it in, or
drop the occurrence and let the evidence rows stand in for it instead.

(create the label first if `gh label create area:<area> ...` has not run before — matching
`pm-loop`'s own rule of re-reading real ids rather than trusting a cached list). On a
`dedupe.py` "comment" result, post the new evidence as a comment on that issue number instead
(`gh issue comment <n> --body "..."`), never a new issue.

The issue body's fixed shape (built by `body.py`): fingerprint line, Summary, What happened
(each occurrence with date, ticket/slice, file:line, the exact symptom, and a cost as a
number), Root cause (general words), Where the fix lives (exact file paths, current behaviour
quoted), The fix (steps), Planted test to add, Done when (checks and commands), Out of scope,
Links, ending with the Claude Code attribution line.

### 5. Write back

```
python3 <plugin>/skills/improve-loop/scripts/write_back.py --work <work> --todo todo.1 --issue 123 [--comment]
```

Appends `-> #<n>` to the matching skills-todo.md row's "smallest fix" cell — never deletes a
line (`LINE.md` rule 9 still owns closing it with `fixed: <fault>` once the fix lands).

### 6. Wire-in (done once, not per run)

Each of `pm-loop` and `dev-loop` ends its last stage with a call to
`/improve-loop --from <this run's own files>` — the slice's `went-wrong.md`/`evidence.md`,
or the pilot report just written. `lead-loop`'s stage 6 ("learn") already runs this over
`notes/skills-todo.md` as a whole, nightly.

## From merged PRs, nightly

`/improve-loop --mode merged-prs` is for a cloud schedule on the app repo, with no person
there. Every PR must say if the book found or missed its work (`pr_answer.py` reads that
answer). A missed PR is a real miss with real evidence, so it is read like a skills-todo row.
It files issues and opens skill PRs at night; it never changes the app's code or its book.

Scratch files go in `<work>/nightly/<date>/improve/`, never committed. `<skills repo>` is
this plugin's own repo (`triage.py` sets it as a skill cause's `repo`).

| # | Step | What runs |
|---|---|---|
| M0 | list | `gh pr list --state merged --limit 200 --search "merged:<yesterday>T00:00:00Z..<today>T00:00:00Z" --json number,title,body,url,author,files,additions,deletions,headRefName > prs.json`. The window is one UTC day, so each PR is read on one night only |
| M1 | gather | `prompts.py --work <work>` (the saved prompts, as in stage 1), then `collect.py --work <work> --pilots <work>/pilots --prs prs.json > evidence.json`. A missed PR is row `pr.<n>`. A found PR, a bot's PR and a PR that changes only `.claude/` make no row. `prs.no_answer` and `prs.missed_no_fix` list the PRs that break the PR rule |
| M2 | which step missed it | 1 agent per 10 `pr.*` rows reads each PR's title, body and diff (`gh pr diff <n> --name-only`, then the parts it needs). For each row it names the skill and step that should have caught the miss, or says "not a skill miss" and why. It writes that into the row's `fix_hint` |
| M3 | group | Stage 2 above. First `gh issue list --repo <skills repo> --label self-improve --state all --json number,title,body` so the agent reuses a slug when the cause is the same as an old issue's. Then `triage.py` |
| M4 | only sure causes | 1 fresh agent re-reads each cause against its PRs. It keeps a cause only when it is sure the cause is true, and the fix would catch the same kind of miss again in any app. Each dropped cause goes in the report with its reason, never an issue |
| M5 | file | Stage 3 and 4 above. `gh issue list ... --json number,title,body,state,comments > existing.json`, then `dedupe.py --existing existing.json --slug <slug> --ids <the cause's evidence ids>`. `create`: a new issue. `comment <n> <ids>`: one comment with only the new ids. `nothing <n>`: no write; this night was already filed |
| M6 | fix PR | For each cause filed as new in M5, when its fix lives in one skill: 1 agent in a fresh clone of `<skills repo>` writes the fix in general words and a planted test with the skill's own sample app, then runs every test with `python3 scripts/run_tests.py`. All pass: a PR with `Fixes #<n>`, labelled `self-improve`. Any fail: no PR, and a comment on the issue with the failing test. At most 3 PRs a night |
| M7 | PR rule | The PRs in `prs.no_answer` and `prs.missed_no_fix` go on one issue in the app repo, slug `pr-answer-missing`, through the same `dedupe.py --ids` (ids `pr.<n>`). With the "found or missed" PR check on (`improve.pr_answer_check`), this list should stay empty |
| M8 | report | Print: PRs read, skipped, found, missed, no answer, missed with no fix, causes kept, causes dropped (why), issues filed, comments, PRs opened, `remainder_count` |

A crash in one step is written in the report and the next step still runs, except that M5
needs M4's output and M6 needs M5's.

## Thinking examples

- **Two symptoms, one cause.** `todo.1` ("a deleted link shows a blank cell") and `todo.2`
  ("a rename screen's own refusal text drifted from the book's wording, caught only by a
  browser check") look like two different bugs in two different skills' output. Both trace to
  the same missing check: the gap-finding step never compares what a screen actually renders
  — for a deleted link, or for text the screen builds itself — against the book. One cause,
  one issue, two occurrences listed under "What happened."
- **A cause written in app words gets refused.** "Taskboard's label screen for ticket TB-12
  shows the wrong text" names the product, a feature by its Taskboard name, and a ticket id.
  `triage.py`'s app-word check flags the name and the id; the general version is "a screen
  that builds its own copy of a message, instead of passing the backend's text through
  unchanged, can drift from the book with nothing catching it" — true of any app, any screen.
- **An existing issue is the right place, not a new one.** A second pilot run turns up a third
  occurrence of the same missing frontend pass, three weeks later, in a different module.
  `dedupe.py` finds the fingerprint on the already-filed (and possibly already-closed-as-wont-
  fix-for-now) issue; the new evidence becomes a comment with the date and file, not a
  fourth-looking "new" bug report that makes the backlog look bigger than it is.
- **A line with nothing behind it is refused, not guessed at.** A skills-todo row whose `what`
  cell is empty (a placeholder a run left mid-write) never becomes a GitHub issue — `collect.py`
  drops it into `skipped`, and a person has to go back and either fill it in or close it,
  rather than the loop inventing a plausible-sounding cause for an empty claim.

## Writes

| file | made by |
|---|---|
| a GitHub issue, labelled `self-improve` + `area:<where>` | stage 4, by `gh issue create` |
| a comment on an existing issue | stage 4, when `dedupe.py` found a fingerprint match |
| `notes/skills-todo.md`'s matching row, `-> #<n>` appended | stage 5, `write_back.py` (never deletes a line) |
| a skill fix PR in this plugin's repo, `Fixes #<n>` | M6, only when `python3 scripts/run_tests.py` passes |
| `<work>/pilots/improve-loop.md` | the first real run, once: every issue filed, its number, title, root cause, area, and which skills-todo/pilot lines it covers |

## Judged by

A script, never this skill's own word: `scripts/test_improve_loop.py` plants the four faults
named in the brief — two lines with one cause folding into one issue; an existing fingerprint
producing a comment, never a duplicate; a line with no evidence being refused; a cause written
in app-specific words being flagged — plus the real passing shapes (a clean cause, a
fresh cause with no matching fingerprint) each check must not block. It also plants: two rows
sharing a hand-numbered id reported as a duplicate, not shadowed; a row outside its
table reported, not invisible; a row no cause covers and no issue links showing up in
the remainder, and a linked or covered row never double-counted in it; the renderer
accepting `triage.py`'s own wrapper file unreshaped, refusing to guess among several causes
with no `--slug`, and refusing an occurrence with no symptom or file reference instead of
rendering a placeholder. For merged PRs: a missed PR becomes one row and a found one does
not; a PR with no answer, and a missed PR that names no system fix, are reported and never
guessed; a bot's PR and a skills-copy PR are skipped; the answer is read the same way in each
of its written shapes; the issue body lists its evidence ids; and a second run of the same night
adds no comment. `scripts/test_prompts.py` plants a Taskboard prompt that lists lead-loop's steps
(one line, sourced `prompt:<name>`, and no second line on a second run), a short prompt that
must not be flagged, each flag rule alone, and a path that matches nothing.

## Decides alone

Which evidence rows share one root cause (an agent's judgment, per `CLAUDE.md`'s "scripts
count, agents judge" — `triage.py` only checks the shape of the agent's answer, never makes
the grouping call itself); the exact wording of a cause in general terms, so long as
`triage.py`'s app-word check passes; which existing issue, if any, a cause's fingerprint
matches.

## Must ask

Nothing of its own — a cause whose fix is a one-way door (CLAUDE.md's list: stored data shape,
a send to real people, a change for someone already enrolled, permissions, lost history, a
data move) still goes through the normal line's `book-error`/`make-decisions` path before any
code changes; improve-loop only ever files the issue that says so, it never makes that call.

## What is in this folder

| path | what it is |
|---|---|
| `scripts/common.py` | fingerprint shape, the app-specific-word list, the evidence-shape check — shared by every script below |
| `scripts/collect.py` | stage 1: reads `notes/skills-todo.md`'s open rows and every pilot's "what went wrong" section into one flat evidence list |
| `scripts/triage.py` | stage 2: checks an agent's cause groups against the shape rules (real evidence, general words, a named fix location); never does the grouping itself |
| `scripts/dedupe.py` | stage 3: fingerprint search over existing issues — comment vs. create |
| `scripts/body.py` | stage 4: builds the fixed-shape issue body from a checked cause |
| `scripts/write_back.py` | stage 5: appends the issue link to the matching skills-todo.md row, idempotently, never deleting it |
| `scripts/pr_answer.py` | reads a PR's "found or missed" answer and its system fix. Used by `collect.py --prs` and by the "found or missed" PR check in `templates/pr-check.yml` |
| `scripts/prompts.py` | stage 1: flags a saved prompt that holds a skill's steps, and adds one skills-todo line for it |
| `scripts/test_prompts.py`, `fixtures/prompts/` | its planted tests: a Taskboard prompt that lists steps, and a short one that must not be flagged |
| `scripts/test_improve_loop.py` | the four planted-fault tests plus the real passing shapes; it sets `PRODUCT_BOOK_SETTINGS` to `fixtures/taskboard.product-book.json` |
| `fixtures/merged-prs.json` | 7 sample Taskboard PRs: missed, found, no answer, missed with no fix, a skills copy, a bot, a skills-todo link |
| `fixtures/skills-todo.md`, `fixtures/pilots/widget-loop.md` | a tiny, app-agnostic sample (a "widget" loop, not a real app) with two rows sharing one cause, one row with no evidence, and one already-fixed row |
