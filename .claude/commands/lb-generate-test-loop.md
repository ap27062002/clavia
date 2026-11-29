---
description: Write (or refresh) the Legal Brain QA case store from the book, the prototype and the code - ui cases per screen state, flow cases per feature step and case grid, access cases per actor, ripple and corner - one Opus worker per feature in parallel, a fresh reviewer per file, a script that refuses any case whose oracle quote is not in the book. Full or only what changed since a commit. Use for "generate test cases", "refresh the QA cases", "we merged a lot, redo the cases for playbooks", or /lb-generate-test-loop [all | <part> | feat.x | --since <commit>].
argument-hint: "[all | part-N-name | feat.<id>,... | --since <commit|last>] [--category ui|flow|access|api] [--workers N] [--no-review]"
---

# lb-generate-test-loop: write the test cases the book implies

Read `.claude/lb-loops/references/legal-brain.md` and `.claude/lb-loops/references/qa.md` first. The second
holds the categories, the grids, the case schema and the rules a case must keep. Never ask permission between
stages; the loop decides. It stops only when the book itself is missing for a feature (no feature page), and
then it says so and goes on with the rest.

On AI Factory the same work runs as `legal-brain-generate-test-loop` (`e_6b0c14743ef01156dc50783d`), step files in `.claude/lb-loops/steps/generate-test/`. There one coder writes the features in turn (no parallel workers) and a fresh tester agent reviews; `max` caps the features of a run.

Request: $ARGUMENTS

## Input

- `all` (default when the store is empty): every feature in the inventory.
- `part-N-name`: the features of one part. `feat.<id>,...`: those features.
- `--since <commit>` or `--since last`: only the features a change since that commit touches
  (`qa_cases.py diff`); `last` is `prd-work/qa/state.json` → `last_generation.commit`. Features the diff does
  not name keep their files untouched. Default when the store is not empty and nothing else is named.
- `--category`: write only that category (default: all four).
- `--workers N`: parallel Opus workers (default 5, never more than 6). `--no-review`: skip stage 3 (never
  for a full run; only for a quick refresh of one feature).

## Stage 0: a worktree and the inventory

1. Work in a worktree from `origin/main`: `wt-lb-qa-<date>` beside the repo (make it with
   `git worktree add -b lb-generate-test-<date> <path> origin/main`; `wt.sh` wants a ticket number, so not here).
   Never the main checkout.
2. `python3 .claude/lb-loops/scripts/qa_inventory.py` → `prd-work/qa/inventory.json`. Then `python3 .claude/lb-loops/scripts/qa_callmap.py` → `prd-work/qa/callmap.json` (every backend call the app makes). Read its counts. A
   feature with no steps table, and a screen no feature names, go into the report as holes in the book.
3. Decide the feature list from the input. For `--since`, run
   `python3 .claude/lb-loops/scripts/qa_cases.py diff --since <commit>` and take its `features` keys.
4. Make the run folder `prd-work/qa/gen/<date>/` for the workers' notes (kept out of git: it is in
   `.gitignore` under `prd-work/qa/gen/`).

## Stage 1: one Opus worker per feature, in parallel (`model: "opus"`, at most `--workers` at once)

Each worker gets one feature and writes `prd-work/qa/cases/<part>/<feature-short>.json`. Its prompt holds,
word for word, the schema and rules from `qa.md`, and these inputs (paths, so it reads them itself):

- the feature's entry in `inventory.json` (steps, screens, actions, proofs, fe files);
- the feature page; every action page it owns (`actions[].file`); the screens index page of its part, and for
  every screen it names, that screen's `controls` and `states`; `prd/proofs.md` rows that name the feature's
  actions (the worker reads them so it never duplicates one, and names them in `covers_proof`);
- `prd/conventions/*.md`; the prototype files its screens quote (`screens[].proto_files`, under
  `prototype/`); the code files quoted (`fe_files`, under `app/src/`) **only to learn which words the screen
  draws and which states it has (loading, empty, error branches)**, never to decide what is right;
- `prd-work/pm/answers.md` for the feature's part (grep the feature's words);
- the existing case file for the feature, when there is one: keep the ids of cases it still believes in, and
  drop or change the rest (a dropped case becomes `status: retired` with a `retired_reason`, so the run history
  stays joined).

What the worker must produce:

- **ui**: for every screen the feature names, one case per cell of the ui grid that applies, and a
  `not_applicable` row (`{"screen", "state", "reason"}`) for each cell that does not, with the reason from the
  book or the code. The `words` state checks every label the book's `.t.` rows or the prototype give, letter
  for letter. The `loading` case measures: the held read shows its loading state, and a read under 300 ms
  never flashes one. `narrow` is 1024 and 768 wide. `transition` names what must not jump.
- **flow**: for every step in "How a user does it", the happy path, then every grid case the action page
  answers (its `.k.` rows, its rules), each as its own case with the rule quoted. A `.k.` row that says
  `n/a: <reason>` becomes no case. The history row the action writes and what the screen shows after are
  checks inside the happy case, not cases of their own, unless the book gives them a rule.
- **access**: one case per `who_may` actor that may, one per actor the feature's `actors` list holds who may
  not; one per ripple row (`~`); the "People part way through" rows; and the corners: reload on the deep
  address, back, a second tab, `slow3g` on the main read, offline on the main write, the longest input the
  field allows plus one.
- **api** (no browser; `qa.md` "The fourth category"): every rule, `who_may` actor (may and may not), `.k.` row,
  ripple row (`~`), history row and stored result that a backend call and a record read can prove, written as
  `api_steps` over the keys in `prd-work/qa/callmap.json` (run `qa_callmap.py` first in stage 0). **Write an
  `api` case first whenever the expected needs no screen read**, and move a `flow`/`access` case to `api` when
  its expected has only `stored:`/`api:` parts (retire the old id with `retired_reason: "moved to api"` and
  `merged_into_me` on the new one). A rule with screen words keeps its browser case for the words and gets an
  `api` twin for what is stored. Keep exactly one browser `flow` happy case per action, so the button is proved
  to send the call. A call the callmap lacks is a hole in the note, never a guessed id.
- Every case: measurable `expected`, a real oracle with a quote that stands on the page it names, `review`
  set by the rule in `qa.md`, `severity`, `actor`, named test data, a `description` that says who hits this
  and what breaks for them.
- Target size: a `full` depth feature lands at 25 to 60 cases; `medium` 15 to 35; `small` 8 to 20; a synthetic `feat.<part>-screens` feature (screens no feature names) gets ui and access cases only, 3 to 8 per screen. Fewer
  with a reason in the worker's note; never padding.

Then the worker runs `python3 .claude/lb-loops/scripts/qa_cases.py check --feature <feat>` and fixes every
line it prints, up to three rounds. It ends with a note in `prd-work/qa/gen/<date>/<feature>.md`: counts per
category, the cells it marked n/a and why, the book holes it met (a rule it needed and did not find, a control
with no action page, a screen with no prototype), and the proof rows it covers.

The lead runs workers in batches of `--workers`, waits for each batch, and never starts a worker on a feature
another worker holds.

## Stage 2: the script's check and the index

`python3 .claude/lb-loops/scripts/qa_cases.py check` over the whole store must print `errors=0`. A file that
still fails goes back to its worker once; still failing, the offending cases are removed and the loss is in
the report. Then `qa_cases.py index` writes `INDEX.md` and `coverage.md`.

## Stage 3: a fresh reviewer per file (Opus, one that did not write it; in parallel, same cap)

The reviewer reads the case file against the same book pages and does only these things, in the file:

1. **Cut** a case that re-runs an agreed proof row with nothing added, a case whose expected cannot be read
   by a tool, or a duplicate (same steps, same expected) — merging their ids into `merged_into`.
2. **Sharpen** an expected that names no value ("the list is right" → "the list holds exactly 3 rows, named
   A, B, C in that order").
3. **Fix the oracle**: a `book` oracle whose quote does not say what the expected says becomes `judgement`
   and the case `review: pm`; a `pm` case the book does decide gets the book oracle and `review: bug`.
4. **Fill a hole**: a grid cell with no case and no `not_applicable` row gets one or the other.

It must not add behaviour the book does not hold. It runs `qa_cases.py check --feature` again and ends
with a note (`<feature>.review.md`): what it cut, sharpened, re-oracled, filled.

## Stage 4: stamp, commit, PR

1. For every feature written: `python3 .claude/lb-loops/scripts/qa_cases.py stamp --feature <f> --commit
   $(git rev-parse --short origin/main) --model claude-opus-5-5 --cases <n>`.
2. `qa_cases.py stale` over the whole store (a case of an untouched feature whose quote went away since).
3. `qa_cases.py index` once more; `qa_cases.py stats` for the report.
4. Commit the store (`prd-work/qa/cases/`, `inventory.json`, `state.json`, `INDEX.md`, `coverage.md`) in
   the worktree, push, open a PR titled `lb-qa: cases for <scope> (<n> cases)`. It changes no app code and no
   book page, so the gates are 6 and 7 of `legal-brain.md`; the PR body lists the counts per feature and
   category, the book holes, and the stale cases. Merge it when CI is green.

## Report

| feature | part | ui | flow | access | total | n/a cells | covers proofs | book holes |
|---|---|---|---|---|---|---|---|---|

Then: features skipped (no page, no steps), screens no feature names, cases retired, cases stale, the PR.
Every book hole is one line the PM team can act on: `<feature>: <what the book does not say>`.
