---
name: lead-loop
description: "Use to keep the book, its gap list (<book>/data/gaps.json) and Atlas all saying the same true thing for a feature or for every feature, nightly by timer or any time by hand. Rescans for gaps, syncs the book into Atlas, reconciles the three copies of each slice's status, closes gaps whose Atlas ticket reached Done, lists ready work with no owner, and writes a skill-todo line for each run's own misses. It is not a new line — it runs scan-gaps and dev-loop's `sync_atlas.py` unchanged and adds the two pieces that did not exist yet: reconcile and close-done."
---

# lead-loop

`/lead-loop [--mode now|nightly] [--feature <feature id>]`

Folder names like `<book>/` and `<work>/` come from `product-book.json` (`folders.*`). Atlas ids come
from its `atlas.*` keys; a missing key stops the script and names the key. `<plugin>` is the folder
of this plugin.

In three sentences:
1. lead-loop finds gaps (`scan-gaps`, unchanged) and loads them into Atlas (dev-loop's
   `sync_atlas.py`, unchanged) — this is the book telling Atlas what work exists.
2. It reconciles three copies of each slice's status — the gap row, the Atlas ticket, the
   book's own slice row — and reports every place they disagree, without picking a winner.
3. It closes the gap rows whose Atlas ticket reached Done, lists ready work with no owner for
   a person to hand out, and writes down what went wrong so the next run is stricter.

## Job

Keep `<book>/`, its gap list `<book>/data/gaps.json` and Atlas saying the same thing about every slice, for
one feature (`--feature`) or every feature (nightly), with no person reading
three files by hand to check.

## Stages, in order

| # | Stage | What runs | New or reused |
|---|---|---|---|
| 0 | after merge | `scripts/after_merge.py` (`--mode now` only) | **new** |
| 1 | rescan | `scan-gaps` (`../scan-gaps/scripts/find.py`, `join.py`, `check.py`) | reused, unchanged |
| 2 | sync | `../dev-loop/scripts/sync_atlas.py plan-feature` | reused; the only ticket loader |
| 3 | reconcile | `scripts/reconcile.py` | **new** |
| 4 | close-done | `scripts/close_done.py` | **new** |
| 5 | dispatch | `scripts/dispatch.py` | **new**, thin |
| 6 | learn | `../check-today/scripts/skills_todo.py add` / `none` | reused, unchanged |

Each stage reads only what the stage before it wrote, same as the line (`../LINE.md` rule 5).
A stage that finds nothing to do still prints its empty report — a silent skip is
indistinguishable from a bug.

### Stage 0 — after merge (`--mode now` only)

`python3 <plugin>/skills/lead-loop/scripts/after_merge.py`, from the repo root, before stage 1.
It runs each command in `nightly.after_merge` (SETTINGS.md), in order, and prints its output.
These are steps the night may not run, such as a command that writes to an outside system with
a person's sign-in. When `<backend>/.nebula/` exists, it first checks the solution, because a fresh
worktree has none open. It opens the one that folder's `sync.json` names. Opening also starts a
background sync that can change many files in `<backend>/`; do not commit them with this run. When
it cannot open, it prints the one step the person must run. Each command that exits non-zero is a `failure:` line, and that
line names the step; copy each one into this run's report. The run goes on. With no commands set,
it says so.

### Stage 1 — rescan

Calls `scan-gaps` exactly as any other caller would: `find.py`, the confirm agents, `join.py`,
then `check.py`. Not re-implemented here. Writes `<book>/data/gaps.json` and `<work>/gaps/gaps.md`. Stops
the whole run (never touches Atlas) if `check.py` finds a blocking row — a half-confirmed
gap list must never reach Atlas.

### Stage 2 — sync (book → Atlas)

One feature page at a time. This is the only way slice tickets are filed. With no `atlas.fields.feature`
set, the tickets are filed the same way, with no Feature field.
1. `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py titles --work <work> --book <book> --feature <feat.x>`
   lists the slices with no good title. 1 agent with `<plugin>/skills/dev-loop/agents/ticket-titler.md`
   writes them into `<work>/gaps/titles.json`, and the slices that must wait for others into
   `<work>/gaps/blocked-by.json`; commit both files. A waiting ticket gets a "Blocked by" list of
   keys and is filed in Dev Blocked. AI Factory moves it to Dev Todo once those tickets are done.
2. `sync_atlas.py plan-feature --work <work> --book <book> --feature <feat.x> --project-id <id>
   --existing <existing.json> --live-fields <live-fields.json>` prints the calls: the feature ticket,
   then one work ticket per slice right under it, titled `Feature | Scope | Screen › Control | What`
   (the scope and the screen are left out when they repeat the feature or no row reaches a screen).
   It refuses while a slice has no good title. It also refuses while a slice's rows name no
   feature, and names them: no feature run would file them. Pass `--no-feature-group "<name>"` to
   file them under one ticket by that name (their titles: `titles --feature no-feature`).
3. Read stderr before you send anything. It lists each ticket whose text changes, with the lines lost and added.
   Every new ticket ends with a line that says the version of the book's text, then a **Notes** part. While the
   book's text is that version, nothing is sent, so a line a person wrote anywhere stays. When the book's text
   changes, a ticket that still holds the version it names gets the new text and keeps its Notes part. Any other
   ticket may hold a person's words anywhere, so an update that would lose a line is not sent. Show those lines
   to a person; `--rewrite TB-7,TB-9` (or `all`) sends the ones they agree to. A text over 2000 characters
   comes back as a hash: read `--existing` again with `fullValues`, using the paths in the reply's `shortened`.
   A ticket given as rich text and a changed book are not sent either: read it with `list_issues`, which gives markdown.
4. Send the calls in order. Before each call, `sync_atlas.py fill --call <call.json> --results
   <earlier replies...>` swaps each `{{key:...}}` parent for the key Atlas gave it.

`plan-feature` reads the book `--book` names. So a too big slice is held
back, and each ticket's Book line names the page that defines each of its ids. `--existing` is the
project's tickets as `list_issues` returns them, with fields description, customFields and project.
`--live-fields` is the team's custom fields as `fetch_custom_fields` returns them (every page);
`plan-feature` refuses while a name in `product-book.json` is not live there. Idempotent: a ticket is
matched by its Book id, so a ticket already there is never created again, and an unchanged ticket
gets no update. Every lead-loop script reads a ticket row the same way, through dev-loop's
`ticket_status_key` and `ticket_book_id`.
An app that once filed by module (the removed `plan` command) runs `plan-feature` for each feature.
Its old slice tickets are matched by Book id: they get the new titles and text, and keep their old
module parent.

**One-file rule**: before any of these scripts run, `python3 <plugin>/skills/dev-loop/scripts/one_version.py`
runs if that script exists (keeps one version of a slice's working files in flight); if
`dev-loop` has not been built yet on this checkout, lead-loop skips the check and says so in
the report — it never fails the whole run over a sibling skill that is still in progress.

### Stage 3 — reconcile

`python3 <plugin>/skills/lead-loop/scripts/reconcile.py --book <book> --feature <feat.x> --atlas-issues issues.json
[--book-slices <book>/generated/slices.md] [--check-report check.json]`, with the tickets under
that feature in `issues.json`. For the group `--no-feature-group` files, pass `--feature no-feature`. For old tickets
that an app filed by module before `plan` was removed, pass `--module <name>` and the tickets under its parent.
Use the shape stage 2 filed in: both ask filing's own code which slices belong to the run. Builds one
row per ticket (write-prd `levels.ticket_slices`, the same answer filing reads; a `<slice>-edge` ticket is matched to its slice's edge rows): the gap row's status (`open` / `closed` / `no-rows`), the matching Atlas issue's
status (`unchecked` when none matches), and the book's own slice row (`unchecked` when
`slices.md` has no row for it yet — true for most slices before write-back has run on them). Reports, never writes:
- `missing_in_atlas` — a ticket filing would make from the confirmed rows, with no matching Atlas issue. A slice whose rows are all dropped (fixed, or rejected by scan-gaps) is not listed. Without `--book` depth is not known, so every edge ticket counts as open, the same as filing without it.
- `not_filed_yet` (with `--book`) — a ticket with no Atlas issue that filing holds back on purpose: `later` (an edge ticket whose feature is still at depth small) or `too big` (split it in the book first).
- `needs_own_ticket` — an open row that opened on its slice after its ticket reached Done (the ticket's `doneAt`, stage 4), so that ticket did not fix it. It may be new, moved from another slice, confirmed late, or found again after a fix. Give the row a new slice id in the `done/<part>.json` that holds it, run `join.py`, and sync again. With no `doneAt`, or when git cannot show the row's history (`needs_row_history`, stage 4), the row stays `status_drift` and needs no new ticket yet.
- `ticket_no_gap_row` — an Atlas issue whose `book_id` names a slice with zero gap rows ever,
  not even a dropped one (a ticket closed by hand, with no code change behind it).
- `status_drift` — the gap row and the Atlas ticket disagree, most importantly *Atlas says
  Done, the gap row is still open* (the exact case stage 4 exists to fix), and the opposite
  (the gap is closed, Atlas never reached Done — someone fixed the gap outside the line).
  An open plain ticket with closed main rows, open edge rows and no edge ticket is not drift:
  older filing put edge rows on the plain ticket, and nothing here tells the two apart.
- `ticket_text_drift` (with `--book`, and only for an issue whose `description` is given) — a
  ticket's own frozen text falling behind the book it was filed from: a rule id it
  cites that the book now carries only in a page's `old_ids:` (reported with that page's live
  id), or an option it marks as "the book's answer" that no longer matches the book's CURRENT
  decision for the rule it names. A rule decided under the floor decision is checked against
  its own text in the book, because the floor decision's text is the same for every such rule. Reported, never rewritten — a person fixes the ticket text.
- `blocking_check` (with `--check-report`) — the current blocking count from write-prd's own
  `check.py`, read from a JSON file an agent already ran it into (this script never runs
  `check.py` itself), with the last commit to touch each failing page named against it, until a CI gate runs the check on every PR.

A copy it cannot read is `unchecked`, never guessed as agreeing or disagreeing (the rule is:
never pick a winner, never change anything).

`ticket_text_drift`'s "book's answer" match reads `pm_question.py`'s own `is_book_answer` flag
straight (the book rules "one fact, one home") — never a second way of detecting it here.

### Stage 4 — close-done

`python3 <plugin>/skills/lead-loop/scripts/close_done.py --book <book> --work <work> --atlas-issues issues.json --date <today>`. Run it
once, read `issue_history` for each ticket it lists in `needs_done_time`, add that ticket's last move to Done to
`issues.json` as `doneAt` (an ISO time), and run it again. For every
issue whose status is Done: marks the `confirmed` gap rows its ticket holds `dropped` (a slice's main
rows, or its edge rows for a `<slice>-edge` ticket, write-prd `levels.slice_rows`), with reason
`fixed: <ticket key> (<date>)`, through the `done/<part>.json` file that owns each row, then
reruns `scan-gaps`'s own `join.py` to rebuild `<book>/data/gaps.json` and `gaps.md` — never a hand edit of
`data/gaps.json` itself (the book rules: "nothing edits the gap list by hand"). It refuses when `<work>/gaps`
is not the full list's folder of `<book>`.

- **Never closes a row whose ticket is not Done.** Reported in `skipped_not_done`.
- **Never closes a row newer than the ticket's Done time.** A row closes only when each commit of `<book>/data/gaps.json` from `doneAt` on shows it open on this slice. A row that opened there later (new, moved from another slice, confirmed late, or found again after a fix) stays open and is reported in `newer_than_done`. The ticket cannot have fixed it. Git reads this on the current branch, then on the default branch, so a row on the default branch before `doneAt` still closes when this branch merged it later.
- **Never guesses a row's history.** When git cannot say, the row stays open and is reported in `needs_row_history`, with why. Git has no copy of the list from before `doneAt` when there is no repo, `data/` is ignored, the clone is shallow, or the folder moved after Done. A ticket Done before the book's lists moved to `data/` has no older copy of `data/gaps.json`, so its rows land here too. Fetch the full history or commit the list, and run again. If the history is gone for good, a person reads the row and the ticket, then closes the row or gives it a new slice id in its `done/<part>.json`. Never give it a new slice id only because it is listed here: the work may already be done.
- **Never guesses a Done time.** A Done ticket with open rows and no `doneAt` closes nothing and is reported in `needs_done_time`.
- **Idempotent.** A row already closed by this ticket is reported in `already_closed`, not
  re-closed, and a second run of the same input changes nothing.
- **A Done ticket with no gap row at all** is reported in `no_gap_rows`, never silently
  skipped — this is the drift case the design note calls out: "Done with no evidence."

### Stage 5 — dispatch

`python3 <plugin>/skills/lead-loop/scripts/dispatch.py --atlas-issues issues.json`. Lists Dev Todo tickets with no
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

## Nightly mode

`--mode nightly` is for a schedule with no person there. Each night reviews one feature of the
book deeply, against the book and the code, and keeps every real problem, big or small. It writes
files and opens one PR. It never asks a question: a step that fails is written in `report.json`
and the run goes on.

It runs in a fresh worktree of the default branch, on branch `nightly/<date>`, never in a
person's checkout: it never changes their files, branch or stash. N0 refuses any other branch,
refuses when `origin/nightly/<date>` exists (tonight already ran), and refuses a worktree with
changed or new files before tonight's review commit, so the night never commits another run's files.

It **never writes to Atlas**, never files GitHub issues, never changes the app's code, never edits
the plugin's skills (a skill problem is an N6 line), never decides a one-way door, and never
merges. It calls the test tenant only in N4's rows step: it makes Test Studio cases, runs them, and
runs the backend test rows. It never calls a live tenant. The stages that talk to other systems
(2 sync, 3 reconcile, 4 close-done, 5 dispatch, and improve-loop) run in the morning, with
`--mode now`, after a person merges the night's PR.

**With `nightly.merge: true`** (SETTINGS.md), the app's owner has agreed that the night closes the
whole cycle with no person: N8 merges the night's PR when it is green, and N9 runs those morning
stages except improve-loop, Atlas included, and merges their PR the same way. Everything above still holds before N8.
Three rules make this safe without a reader:
1. **Only a green night merges.** A failed step, a draft, a red or cancelled required check, or a
   conflict outside the book's built files leaves the PR open for a person, with the reason.
   `merge_pr.py` decides; an agent never merges by hand and never edits a hand file to settle a
   conflict.
2. **A person's words in Atlas are never overwritten.** N9 never passes `--rewrite`. An update
   that would lose a line is skipped and listed in the PR.
3. **N9 runs only after N8 merged.** With the night's PR still open, the morning stages would read
   an old book, so N9 is skipped and says so.

All scratch files go in `<work>/nightly/<date>/`, which is never committed. N0 refuses to start until the app's `.gitignore` has a `<work>/nightly/` line, and names the line to add. The agents the night starts at once (the gap confirmers and the code finders) keep their own helper files in a new folder each one makes with `mktemp -d`, as their cards say: 19 confirmers in one folder once ran each other's scripts.

`improve-loop --mode merged-prs` is a different night job, on its own schedule. It reads the
app's merged PRs and files `self-improve` issues and skill PRs at night. The rule above is for
lead-loop's own stages only.

**Which feature.** The features are the book's live feature pages. With no `--feature`, N0 picks
the one reviewed longest ago: a feature never reviewed first, then the oldest, then book order.
So N features take N nights, every night reviews one, and none is left out. A review is the
commit `Nightly review: <feature>, <date>` that N0 makes; N0 reads them on the default branch and
on every pushed `nightly/*` branch (so the setup runs `git fetch origin` first), and a PR not
merged yet still counts.

| # | Step | What runs |
|---|---|---|
| N0 | pick the feature | `python3 <plugin>/skills/lead-loop/scripts/pick_feature.py --book <book> --date <today> --report <work>/nightly/<date>/report.json` (add `--feature <feature id>` when `--feature` is given). It prints the feature, makes the night's review commit, and creates `report.json` with `date`, `feature`, `part` (the folder of the feature page), `pages` (the feature page, its action pages, their thing pages, and the screen pages whose controls call its actions), `borrowed`, `rules` (how many rules those pages hold; the PR prints it) and empty `counts`, `failures` and `not_written`. `borrowed` are the actions homed in another feature that this one runs on: its step and work rows name them, or a rule on their page names this feature in `feature:`. Their pages are in `pages`, and N1 scans them, so a feature built only from other features' actions is still read and scanned. An existing report keeps its keys. Every later step reads the feature and its pages from `report.json` |
| N1 | rescan | stage 1 above, narrowed to the feature, into a scratch folder. First run the code reader, so no step tonight reads an old inventory: `python3 <plugin>/skills/write-prd/readers/unifyapps/read.py --out <work> --previous <work>/inventory.json` (commit the new `inventory.json` with the night's PR). Then `python3 <plugin>/skills/lead-loop/scripts/new_candidates.py find --book <book> --report <work>/nightly/<date>/report.json -- --inventory <inventory.json> --as-built <as-built book> --out <work>/nightly/<date>/gaps --seed`: it runs scan-gaps' `find.py` on the book with one `--only` per id of the feature (the feature, its actions, its borrowed actions, their things), then keeps only the candidates whose home feature is tonight's. It refuses when the inventory names an older version than a file on disk (`old_inventory` in `find.py`'s `candidates.json`): run the code reader, then N1 again. Run it as written; never copy its flags into a shell variable. Then `new_candidates.py count --scratch <work>/nightly/<date>/gaps --book <book> --report <report.json>`: it sets `counts.new_candidates`, the candidates whose id is not in `<book>/data/gaps.json`. Then confirm them, with scan-gaps' own steps 2 to 4 on the scratch folder: `new_candidates.py todo --scratch <work>/nightly/<date>/gaps --book <book>` (the todo/ folder then holds only the new candidates), scan-gaps' `chunk.py` on the scratch folder, one agent per todo file with scan-gaps' `agents/gap-confirmer.md` (all in one message, writing to the scratch `done/`), `join.py` and `check.py --draft` on the scratch folder, then 1 fresh agent with scan-gaps' `agents/gap-reviewer.md` on `pick_sample.py <scratch> --round 1` (refuted rows go back once, then `join.py` again). Then `new_candidates.py keep --scratch <work>/nightly/<date>/gaps --book <book> --work <work> --report <report.json>`: it copies the new rows that were checked (confirmed or dropped) into `<work>/gaps/done/<feature>-nightly-<date>-confirmed.json` and sets `counts.confirmed_gaps`, `counts.dropped_candidates` and `counts.candidates_left`. Then scan-gaps' `join.py <work>/gaps`. A row still `candidate` is never copied; the PR names how many are left |
| N2 | code review | 5 agents with `agents/code-finder.md`, one per job (`edge-cases`, `mirrors`, `not-in-book`, `repeated-code`, `flow`), started in one message. Each reads the feature's pages and the code they name, and follows the code wherever it goes. `not-in-book` reads code to book: what the code does that no book row says. `flow` walks each step of the feature from the screen to the stored data and back. Every finding has `fix_size`, `touches` and `user_impact`. Then 1 fresh agent with `agents/code-judge.md`; it never drops a finding because the fix is big, and it runs `code_findings.py --work <work> --judged <judged.json> --report <report.json>`. There is no cap: every kept finding is written, and listed in the PR, biggest fix first. A re-run for the same night adds nothing ("already written"), and adds 0 to `counts.gap_rows`. One bad finding (even one with no `id`) is refused and listed with its line, severity and user impact; the rest are written. A kept `not-in-book` finding is also listed in `<work>/nightly/<date>/not-in-book.json`, for N3. Then scan-gaps' `join.py` |
| N3 | book review | 1 fresh agent with write-prd's `agents/reviewer.md`, passes 1-6 and 11, on the feature's `pages` only. It writes `<work>/nightly/<date>/review.md`, whose header has the line `today rows sampled: <read> of <total>`. When the feature has more than 150 `today` rows, start 2 fresh agents in one message instead: one for pass 4 alone, writing `review-facts.md` there, and one for the other passes, writing `review.md`. The reviewer only writes findings; the main session writes them into the book after it, never the reviewer. A finding that names a case writes a row of that `CASES.md` kind, or of the new kind it names. A fact it can quote becomes a rule; anything else becomes a `q.<slug>` question with the rule `unknown`. A one-way door is always a question. The night runs one review round, so that round is its last (write-prd step 8): no finding waits for a later round or a later night. A question made from a finding names the finding's rules in `blocks:`, and each of those rules names it in `questions:`, so dev-loop's `pick.py` reads it as it reads any question. Then write each entry of `not-in-book.json` into the book, on its `book_id` page: a `today` rule (or a ripple or part-way row) whose source is the entry's code quote, never `decided`, because the code may be wrong. It becomes a `q.<slug>` question, with its rule `unknown`, when it looks like a bug, its severity is `privacy`, `law` or `one-way-door`, or it cannot be undone. Each rule and question names `level: main` or `level: edge` (write-prd CONTRACT.md K79). Then `build.py <book>` |
| N4 | checks | `check.py <book>` with no flags (0 blocking, or the PR is a draft); `python3 <plugin>/skills/dev-loop/scripts/one_version.py --fix --repoint` when the app has a backend. Then the rows: every agreed row of `<book>/proofs.md` runs, every night (see "N4 rows" below). Last, after the rows: `python3 <plugin>/skills/write-prd/book/scripts/health.py . --save`. It saves tonight's row in `<book>/data/health.json`: the counts, and each rule's state with the open questions and gaps. Commit it with the night's PR. The book's dashboard (`book_site.py`) draws its history from these rows, so a night that skips this step leaves a hole in the charts |
| N5 | cleanup | See below. Each one is its own commit |
| N6 | learn | `python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill lead-loop --step <N-step> --what "..." --fix "..."` for each step that hit a problem; one line per book error from N2, naming its `missed_by` step |
| N7 | PR | First `python3 <plugin>/skills/lead-loop/scripts/merge_main.py --book <book> --report <work>/nightly/<date>/report.json`: it runs `git fetch origin <default branch>` and merges it, so the PR is not stale. When only built files conflict (`<book>/generated/`, `<book>/answers/`, `<book>/00-contents.md`), it takes main's version, reruns `build.py` and commits. When any other file conflicts, it aborts the merge and adds a failure naming the files; go on and open the PR as before. Then `python3 <plugin>/skills/lead-loop/scripts/pr_body.py --book <book> --report <work>/nightly/<date>/report.json`. It prints the title, `Nightly review: <feature>, <date>`, then `draft` or `ready`, then the body. Keep the title as it is: N0 reads it back after a squash merge. A report missing date, feature or counts is a draft. A missing review, or a sample line below the floor (at least 20%, and at least 30), is a failed N3 step and a draft. Kept items are "kept" lines, never a draft. Every count in `report.json` is printed by its own name under "Every count" (book errors, code-quality findings, notes moved, today rows read of the total, skills-todo rows the night added, and any count a step adds later), so no count is added by hand. The commands in `nightly.after_merge` are listed under "After merge, run". The body ends with a `**Found or missed:** found.` line, so the app's "found or missed" PR check passes. Then `git push` and `gh pr create` (add `--draft` when line 2 says draft), on branch `nightly/<date>` |
| N8 | merge | Only with `nightly.merge: true`. `python3 <plugin>/skills/lead-loop/scripts/merge_pr.py --pr <number> --book <book> --report <work>/nightly/<date>/report.json`. It waits for every required check to end (at most 60 polls, 30 seconds apart), then squash-merges only when the report has no failures, the PR is not a draft, every required check passed or was skipped, and there is no conflict. When main moved and the PR now conflicts, it runs `merge_main.py` once, pushes, and waits again. It names the head commit it checked, so a later push is never merged unread. Anything else leaves the PR open, adds an N8 failure, and exits 1. Without the setting it prints that a person merges, and exits 0 |
| N9 | morning | Only when N8 merged. `git fetch origin` and `git switch -c lead/<date> origin/<default branch>` in the same worktree. Then the `--mode now` stages for every live feature: stage 0; stage 1 is only scan-gaps' `check.py` (N1 rescanned tonight; a blocking row stops N9 before Atlas); stages 2 to 5, then stage 6's skills-todo lines only. N9 never runs improve-loop: an app runs it as its own job (`improve-loop --mode merged-prs`), which reads tonight's merged PRs on its next run. When the Atlas tools are not loaded in this session, add an N9 failure that says so and skip stages 2 to 5. Stage 2 never passes `--rewrite`: list each skipped update in the PR. Commit what the stages changed, push, open one PR titled `Lead loop after the nightly merge: <date>` (its body ends `**Found or missed:** found.`), then `merge_pr.py --pr <number> --book <book> --report <work>/nightly/<date>/report.json --step N9`. With nothing changed, open no PR |

N4 rows, in order. `<night>` is `<work>/nightly/<date>/`. Test Studio checks only the screen, so a
row's `screen:` part runs as a Test Studio case and its `stored:`, `api:` and `run:` parts run as
dev-loop's backend test rows. plan-tasks' `test_agents` decides which (LINE.md lesson 3).
1. `python3 <plugin>/skills/prove/scripts/all_rows.py plan --book <book> --out <night>/rows`. It prints
   the cases to make, the case ids to run, the rows with a backend part, and the draft rows (waiting).
2. When there are cases to make: run `/ua:app-test-create-loop` on the app with the case source
   `<night>/rows/cases-to-make.md`. Each scenario is an agreed row, word for word, so it is already
   approved. The loop's run contract (`tests/<app slug>/run-contract.md`) is filled once, by a person,
   on the first run; after that the loop asks nothing. With no contract, skip this step. Step 5
   reports it: when no screen row ran and some wait for a case, `record` adds one N4 failure with the
   cost, how many rows wait and for how many nights in a row. Then save `fetch_test_cases`
   (a `limit` above the case count) as `<night>/rows/cases.json`, run
   `all_rows.py cases --book <book> --cases <night>/rows/cases.json`, and run step 1 again, so the new
   cases run tonight too.
3. When `plan.json` lists case ids in `run`: one `run_test_cases` call with `url` (the contract's app
   platform link) and those `ids`, the way `app-test-signoff-loop`'s "Re-run" step does: poll as
   `app-test-triage-loop` says, at most 40 polls 20 seconds apart, then save `fetch_run_executions`
   (`url`, `runId`, `failedOnly: false`) word for word as `<night>/rows/executions.json`.
4. When `plan.json` lists rows in `backend`: `python3 <plugin>/skills/dev-loop/scripts/run_tests.py
   --mode deployed --deployed-via-nebula --out <night>/rows/backend`. The night runs the deployed
   automations through UnifyApps Headless, never through the app's endpoint: that endpoint needs a test
   sign-in cookie a person copies by hand, and it runs out (on 2026-11-29, 821 rows did not run). The
   screen rows (step 3) already test the app's own path. Exit 1 (a row failed) is a result. Exit 2 (nothing ran,
   or the run stopped: no sign-in, the solution not open, no scripts found) is a failure of this step;
   its one line says what to do. Each row's cleanup runs even when a later call fails, and a record a
   cleanup could not remove is in `results.json`'s `leaked`, with the ids the row saved.
5. `python3 <plugin>/skills/prove/scripts/all_rows.py record --book <book> --work <work> --date <date>
   --executions <night>/rows/executions.json --results <night>/rows/backend/results.json --report
   <night>/report.json`. Leave out a file step 3 or 4 did not write. It writes the night's report,
   `<work>/proof-runs/<date>.md`, each run row's `last run` with that report as evidence, and one `bug`
   line per failed row in `<work>/findings/<part>.md`. Commit these with the night's PR. It copies
   `leaked` into `report.json`, and the PR lists each record under "Left on the test tenant".
   `record` makes the plan again from the book, so it knows what should have run. When the plan has case
   ids or backend rows and their file is left out, the night was planned but did not run. The report says
   so at the top, `report.json` gets an N4 failure (so the PR is a draft), and `record` exits 1. Commit the
   report anyway. A run with nothing planned may be left out: the report says there was nothing to run.
   Each failed row keeps what was seen (the case's error, or the test row's why) on one line, in the report
   and in its `bug` line.

A failed row is not a failed step, and the PR stays ready. It is a bug, and it comes in the one way
(LINE.md): N1 seeds its `bug` line on the night that reviews its rule's feature, a confirmer checks the code, the gap row goes
to Atlas in the morning sync, and check-today (S1) classes it. A row not run (no case yet, no backend
test row for its rule, a run not settled) keeps its `last run`; the report says why. A step that
cannot run (no contract, no sign-in, `AUTH_EXPIRED`) adds a failure for N4, and the run goes on.

N5, in order:
1. `python3 <plugin>/skills/lead-loop/scripts/close_findings.py --book <book> --work <work> --date <date> --find --report <report.json>`.
   The script matches every open finding to the commits of the last 7 days itself, at most 50 closes.
   No agent does it, so the step is never skipped for cost. A commit is proof when its
   message says it fixes the id (`fixes <id>`, fixed, closes, resolves; only naming it is not enough,
   since the commit that writes a finding names it too), or when its diff removes the words the finding quotes from the file its source
   names (its alias read to a folder, as N2 reads it), and the words are gone from that file after the
   commit and now. A `;` added, or the call moved into a helper, is no fix. It exits 1 on any refusal.
   An open finding is a row of `<book>/data/findings.json` with status `open`; a close sets it `fixed`, with
   `becomes` saying the date and the proof. Only a row's own id names it: an id in another finding's words is a mention.
2. `python3 <plugin>/skills/lead-loop/scripts/root_notes.py list`, then
   `root_notes.py move <NOTE.md> --to <notes dir> --report <report.json>` for each.
   The agent writes the notes README row. It never edits a file under `nightly.do_not_edit`
   (default: the backend folder). A note pointed at only from those files stays at the root:
   that is expected. `move` prints `kept`, exits 0, and adds it to `counts.notes_kept` and the
   `kept` list with the files that point at it. `move` exits 1, and adds a failure, when any
   other pointer it cannot rewrite is left (it never rewrites `./NAME` or `../NAME` pointers).

The night never removes a file in `<work>/slices/`. A slice folder is the slice's committed record:
dev-loop's PR check needs the files of its path, review-pack writes `review.md` there, and done reads
`release.md`.

A kept item is never a failure. Only `failures` make the PR a draft.
Each step adds its counts and failures to `report.json`. A failed step is written there, and
the run goes on. A crash before N7 opens no PR. A failure in N8 or N9 never undoes a merge: it leaves the PR open and is in the last message.

## Report

One line per module: `done count / blocked (why) / waiting on PM (which question) / drift
found (how many rows, what kind)`.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared constants and readers, re-exported from `../dev-loop/scripts/atlas_common.py` so Atlas's team/status/field ids live in exactly one place |
| `scripts/reconcile.py` | stage 3: the 3-copy drift report, reads only, writes nothing |
| `scripts/close_done.py` | stage 4: the one script allowed to turn an Atlas Done into a `data/gaps.json` row closed |
| `scripts/dispatch.py` | stage 5: ready-to-assign list, grouped by Area, suggests only |
| `scripts/after_merge.py` | stage 0 of `--mode now`: runs the `nightly.after_merge` commands |
| `scripts/merge_main.py` | N7: merges the default branch before push; built-file conflicts are rebuilt, any other conflict aborts |
| `scripts/merge_pr.py` | N8 and N9: merges a PR the run opened, only when the run and every required check are green, and only with `nightly.merge: true` |
| `scripts/report_json.py` | adds counts, kept items and failures to the night's `report.json` |
| `scripts/pick_feature.py` | N0: the feature reviewed longest ago, its pages, and the night's review commit |
| `scripts/test_lead_loop.py` | fixture tests for `reconcile.py` and `close_done.py`, with planted faults |
| `fixtures/` | a tiny `widget` module: 4 slices covering missing-in-Atlas, ticket-no-gap-row, status drift, and a clean match, laid out the same way dev-loop's `fixtures/sync-atlas/` are (`candidates.json` + `done/*.json`, joined by `join.py`) |
| `fixtures/book/` | a tiny fixture book (one `widget.delete` page with an `old_ids` entry and a decided rule, one decision page) for `ticket_text_drift` |
| `fixtures/check-report.json` | a tiny fixture `check.py`-shaped report for `blocking_check` |

## Judged by

A script, not lead-loop's own word: `<plugin>/skills/lead-loop/scripts/test_lead_loop.py` plants the four faults named
in the brief (double close refused, close of a non-Done ticket refused, drift found, missing
ticket found) and the run must catch every one. `scan-gaps`'s own `check.py` still gates stage
1; dev-loop's `test_sync_atlas.py` still gates stage 2 — lead-loop adds no new way for
either to pass without its check.

## Decides alone

Which slices' gap rows close when their ticket reaches Done (the rule in stage 4, never a
guess); which rows are "drift" worth a report line (the rules in stage 3). It never decides
who a ticket belongs to (stage 5 only suggests), and it never answers a PM question or picks
a winner between the book, the gaps list and Atlas when they disagree — a person does.

## Must ask

Nothing of its own at the module level — a module with every slice waiting on a PM answer is
not a lead-loop problem, it is reported as "waiting on PM" the same way dev-loop already
reports it. A drift row with no rule that fits (all three copies disagree in a way stage 3
does not recognise) is reported as `rows` with `drift: null`, for a person to look at — never
guessed at.
