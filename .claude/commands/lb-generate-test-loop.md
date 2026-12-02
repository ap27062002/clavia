---
description: Write (or refresh) the Legal Brain QA case store from the book, the prototype and the code - ui cases per screen state, flow cases per feature step and case grid, access cases per actor, ripple and corner - one Opus worker per feature in parallel, a fresh reviewer per file, a script that refuses any case whose oracle quote is not in the book. Full or only what changed since a commit. Use for "generate test cases", "refresh the QA cases", "we merged a lot, redo the cases for playbooks", or /lb-generate-test-loop [all | <part> | feat.x | --since <commit>].
argument-hint: "[all | part-N-name | feat.<id>,... | --since <commit|last>] [--category ui|flow|access|api] [--workers N] [--no-review]"
---

# lb-generate-test-loop: write the test cases the book implies

Read first: `.claude/lb-loops/references/legal-brain.md`, and `.claude/lb-loops/references/qa.md`
(the categories, the grids, the case schema and the rules a case must keep).
Never ask permission between stages; the loop decides. A feature with no feature page (the book is missing):
say so, skip it, go on with the rest. That is the only stop.

On AI Factory this runs as `legal-brain-generate-test-loop` (`e_6b0c14743ef01156dc50783d`), step files in
`.claude/lb-loops/steps/generate-test/`. There one coder writes the features in turn (no parallel workers),
a fresh tester agent reviews, and `max` caps the features of a run.

Request: $ARGUMENTS

## Input

| input | runs |
|---|---|
| `all` | every feature in the inventory. Default when the store is empty. |
| `part-N-name` / `feat.<id>,...` | the features of one part / those features |
| `--since <commit>` / `--since last` | only features a change since that commit touches (`qa_cases.py diff`). `last` = `prd-work/qa/state.json` → `last_generation.commit`. Other features keep their files untouched. Default when the store is not empty and nothing else is named. |
| `--category` | only that category (default: all four) |
| `--workers N` | parallel Opus workers: default 5, never more than 6 |
| `--no-review` | skip stage 3. Never for a full run; only a quick refresh of one feature. |

## Stage 0: a worktree and the inventory

1. Worktree `wt-lb-qa-<date>` beside the repo, never the main checkout:
   `git worktree add -b lb-generate-test-<date> <path> origin/main` (`wt.sh` wants a ticket number, so not here).
2. `python3 .claude/lb-loops/scripts/qa_inventory.py` → `prd-work/qa/inventory.json`.
3. `python3 .claude/lb-loops/scripts/qa_callmap.py` → `prd-work/qa/callmap.json` (every backend call the app makes).
4. Read the counts. A feature with no steps table, and a screen no feature names, go in the report as book holes.
5. Pick the features from the input. `--since`: take the `features` keys of
   `python3 .claude/lb-loops/scripts/qa_cases.py diff --since <commit>`.
6. Make the run folder `prd-work/qa/gen/<date>/` for the workers' notes (out of git: `.gitignore` has `prd-work/qa/gen/`).

## Stage 1: one Opus worker per feature, in parallel (`model: "opus"`, at most `--workers` at once)

Each worker writes `prd-work/qa/cases/<part>/<feature-short>.json`. Its prompt holds the schema and rules from
`qa.md` word for word, and these inputs as paths (it reads them itself):
- the feature's `inventory.json` entry (steps, screens, actions, proofs, fe files);
- the feature page; every action page it owns (`actions[].file`);
- its part's screens index page, and for each screen it names, that screen's `controls` and `states`;
- `prd/data/proofs.json` rows naming the feature's actions: never duplicate one; name them in `covers_proof`;
- `prd/conventions/*.md`; the prototype files its screens quote (`screens[].proto_files`, under `prototype/`);
- the quoted code files (`fe_files`, under `app/src/`), **only to learn which words the screen draws and which
  states it has (loading, empty, error branches)**, never to decide what is right;
- `prd/data/answers.json` for the feature's part (grep the feature's words);
- the existing case file, if any: keep the ids of cases it still believes in; drop or change the rest.
  A dropped case becomes `status: retired` with a `retired_reason`, so the run history stays joined.

What the worker writes:
- **ui**, per screen the feature names: one case per ui grid cell that applies. Each cell that does not gets a
  `not_applicable` row (`{"screen", "state", "reason"}`), the reason from the book or the code.
  - `words`: every label the book's `.t.` rows or the prototype give, letter for letter.
  - `loading`: the held read shows its loading state; a read under 300 ms never flashes one.
  - `narrow`: 1024 and 768 wide. `transition`: names what must not jump.
- **flow**, per step in "How a user does it": the happy path, then each grid case the action page answers
  (its `.k.` rows, its rules), each its own case with the rule quoted.
  - A `.k.` row that says `n/a: <reason>` becomes no case.
  - The history row written and what the screen shows after are checks inside the happy case, not own cases,
    unless the book gives them a rule.
- **access**: one case per `who_may` actor that may; one per actor in the feature's `actors` list who may not;
  one per ripple row (`~`); the "People part way through" rows; the corners: reload on the deep address, back,
  a second tab, `slow3g` on the main read, offline on the main write, the longest input the field allows plus one.
- **api** (no browser; `qa.md` "The fourth category"): every rule, `who_may` actor (may and may not), `.k.` row,
  ripple row (`~`), history row and stored result a backend call and a record read can prove.
  - Write them as `api_steps` over the keys in `prd-work/qa/callmap.json` (made in stage 0).
  - **Expected needs no screen read: write an `api` case first.**
  - A `flow`/`access` case whose expected has only `stored:`/`api:` parts moves to `api`: retire the old id with
    `retired_reason: "moved to api"`, and set `merged_into_me` on the new one.
  - A rule with screen words keeps its browser case for the words and gets an `api` twin for what is stored.
  - Keep exactly one browser `flow` happy case per action, so the button is proved to send the call.
  - A call the callmap lacks is a hole in the note, never a guessed id.

Every case: a measurable `expected`; a real oracle whose quote stands on the page it names; `review` set by the
rule in `qa.md`; `severity`; `actor`; named test data; a `description` of who hits this and what breaks for them.

Target size. Fewer only with a reason in the worker's note; never padding.

| feature depth | cases |
|---|---|
| `full` | 25 to 60 |
| `medium` | 15 to 35 |
| `small` | 8 to 20 |
| synthetic `feat.<part>-screens` (screens no feature names) | ui and access only, 3 to 8 per screen |

Then the worker:
1. Runs `python3 .claude/lb-loops/scripts/qa_cases.py check --feature <feat>` and fixes every line it prints, up to three rounds.
2. Writes `prd-work/qa/gen/<date>/<feature>.md`: counts per category; the cells marked n/a and why; the book holes
   met (a rule it needed and did not find, a control with no action page, a screen with no prototype); the proof rows it covers.

The lead runs workers in batches of `--workers` and waits for each batch.
Never start a worker on a feature another worker holds.

## Stage 2: the script's check and the index

1. `python3 .claude/lb-loops/scripts/qa_cases.py check` over the whole store must print `errors=0`.
2. A file still failing goes back to its worker once. Still failing: remove the offending cases; report the loss.
3. `qa_cases.py index` writes `INDEX.md` and `coverage.md`.

## Stage 3: a fresh reviewer per file (Opus, one that did not write it; in parallel, same cap)

The reviewer reads the case file against the same book pages and does only these four things, in the file:
1. **Cut** a case that re-runs an agreed proof row with nothing added, has an expected no tool can read,
   or duplicates another (same steps, same expected). Merge their ids into `merged_into`.
2. **Sharpen** an expected that names no value.
   "the list is right" → "the list holds exactly 3 rows, named A, B, C in that order".
3. **Fix the oracle**: a `book` oracle whose quote does not say what the expected says becomes `judgement`,
   and the case `review: pm`. A `pm` case the book does decide gets the book oracle and `review: bug`.
4. **Fill a hole**: a grid cell with no case and no `not_applicable` row gets one or the other.

Never add behaviour the book does not hold. Run `qa_cases.py check --feature` again.
End with a note `<feature>.review.md`: what was cut, sharpened, re-oracled, filled.

## Stage 4: stamp, commit, PR

1. Per feature written: `python3 .claude/lb-loops/scripts/qa_cases.py stamp --feature <f> --commit $(git rev-parse --short origin/main) --model claude-opus-5-5 --cases <n>`.
2. `qa_cases.py stale` over the whole store (a case of an untouched feature whose quote went away since).
3. `qa_cases.py index` once more; `qa_cases.py stats` for the report.
4. In the worktree, commit `prd-work/qa/cases/`, `inventory.json`, `state.json`, `INDEX.md`, `coverage.md`.
5. Push. Open a PR titled `lb-qa: cases for <scope> (<n> cases)`. Body: counts per feature and category, book holes, stale cases.
   It changes no app code and no book page, so the gates are 6 and 7 of `legal-brain.md`.
6. Merge it when CI is green.

## Report

| feature | part | ui | flow | access | total | n/a cells | covers proofs | book holes |
|---|---|---|---|---|---|---|---|---|

Then: features skipped (no page, no steps), screens no feature names, cases retired, cases stale, the PR.
Each book hole is one line the PM team can act on: `<feature>: <what the book does not say>`.
