---
description: Run the Legal Brain QA cases (prd-work/qa/cases) against a local dev server or a deployed tenant, in parallel Opus workers that each drive their own headless browser through qa_browser.mjs, and write one report (report.md) where every failure carries its steps, the expected result with the book or prototype words that demand it, what was seen, a screenshot and the console. Nothing is filed unless --file. Use for "run the QA cases", "test the whole app", "QA report for playbooks", "re-run what failed", or /lb-validate-test-loop [all | part | feat.x | --failed-in <run>].
argument-hint: "[all | part-N-name | feat.<id>,... | --ids a,b | --failed-in <run dir>] [--category ui|flow|access] [--tenant local|qa|orbit] [--workers N] [--max-per-feature N] [--file]"
---

# lb-validate-test-loop: run the cases, prove every verdict, report once

Read `.claude/lb-loops/references/legal-brain.md` and `.claude/lb-loops/references/qa.md` first. Never ask
permission between stages. Stop only for a sign-in no stored credential can give.

On AI Factory the same work runs as `legal-brain-validate-test-loop` (`e_6b0c14743ef01156dc50783f`), step files in `.claude/lb-loops/steps/validate-test/`. There the test users sign in from AI Factory secrets (`qa-users.json`), `qa_browser.mjs` and `qa_api.mjs` reuse the saved sessions (`--state`), one worker runs the browser lane, and nothing is filed (`--file` is local only).

Request: $ARGUMENTS

## Input

- What to run: `all` (default), a part, features, `--ids`, `--category`, `--state`, or `--failed-in <run dir>`
  (the cases that did not pass in that run). `--max-per-feature N` caps each feature (a smoke run).
- `--tenant local` (default): a dev server from a worktree of `origin/main`, pointed at the QA tenant's
  backend (`wt.sh ... --qa` style `.env.local`). `qa` or `orbit`: the deployed app address in `legal-brain.md`;
  then the build under test is that app's last publish, and the report says so.
- `--workers N`: parallel Opus workers (default 4, never more than 6). `--file`: file the `class: code`,
  `review: bug` failures as Atlas tickets after the report (see `qa.md` "Filing"). Default: report only.

## Stage 0: the app under test

1. **Worktree** `wt-lb-qa-<date>` from `origin/main` (reuse the cases loop's if it exists today). Build the
   inventory if it is older than `origin/main` (`qa_inventory.py`), and `qa_cases.py check` must print
   `errors=0` before any run; a store that fails is fixed first (one worker, the cases loop's stage 1 rule).
2. **Server** (`--tenant local`): add a `launch.json` entry `lb-qa` for the worktree's `app/` on port 5333
   (`npx vite --port 5333 --strictPort`) and start it with `preview_start {name: "lb-qa"}`. Wait until
   `curl -s localhost:5333` answers. Record the commit (`git rev-parse --short HEAD` in the worktree).
3. **Actors**: `~/.lb-qa/actors.json` maps each actor id to `{"env_file", "user_key", "pass_key", "user"}` per
   tenant. Missing: the one known test user (`CLAVIA_TEST_USER` in
   `legal-brain-apryse/app/.env.local`, see the `qa-test-login` memory) plays `actor.lawyer`; every case of an
   actor with no entry is `not-run: actor missing`, and the report asks for that user once. Never type or
   print a password: the driver's `login` command reads the file itself.
4. **Sign-in check**: `node .claude/lb-loops/scripts/qa_browser.mjs --session lead login http://localhost:5333
   --env-file <path>` must end on a page that is not `/login`. Fails: stop with the reason.

## Stage 1: pick and shard

```
python3 .claude/lb-loops/scripts/qa_cases.py pick --out prd-work/qa/runs/<yyyy-mm-dd-hhmm> [filters] --shards <workers>
```
It prints the shards (whole features, balanced). Read `plan.json`. A shard's cases run in this order: `flow`
happy cases first (they make the data the others read), then the rest of `flow`, then `access`, then `ui`.

## Stage 1b: the `api` lane first (no browser, no model)

```
node .claude/lb-loops/scripts/qa_api.mjs --cases <run>/shard-api.json --out <run>/results --app http://localhost:5333 --concurrency 4
```
`pick` puts every `category: "api"` case in `shard-api.json` (`--lane api`); the browser shards hold the rest
(`--lane browser`). The runner signs each actor in once, sends each case's `api_steps`, checks `expect`,
always runs `cleanup`, and writes the same result files a browser worker writes, with each step's request
and answer as the evidence. It takes minutes, so it runs before the browser shards and its failures are in
the lead's hands while the browsers work. A failed `api` case whose browser twin passes points at the screen
sending a different call than the book's: the lead says so in the report.

## Stage 2: one Opus worker per shard, in parallel (`model: "opus"`)

Each worker gets: the shard file, the app address, the run folder, the actor map, the driver's header (the
command list at the top of `qa_browser.mjs`), and these rules:

- **One browser session per (shard, actor)**: `--session s<n>-<actor>`. `login` once per session; a session
  whose next read lands on `/login` logs in again and notes it. `close` every session at the end.
- **Run a case exactly as written.** Steps are the steps; the actor is the actor. Make named test data
  (`QA test only - <feature> - <n>`) the way a user makes it, list it in `data_made`, and never delete,
  rename or message anything that is not test data.
- **Read, never eyeball.** For each `expected` part, one read: `text`, `count`, `style`, `box`, `find`,
  `eval`, `network`, `console`; for `stored:` parts, the record read the case names (`get_records` through
  the platform tools, or the network reply). The reading goes in `seen` with the part it answers, and the raw
  values in `reads`. A `loading` case uses `throttle slow3g` + `open` and reads the state within the first
  second, then `throttle none`. A `narrow` case uses `viewport`. `words` compares letter for letter.
- **Evidence on every fail** and on every `pm` case: `screenshot <run>/evidence/<case-id>.png`, the
  `console --errors` lines, `network --failed`. On a pass, the reads are the evidence; a screenshot is
  optional. `clear-logs` before each case.
- **Verdict**: `pass` only when every part holds. `fail` names the first part that did not and the `class`:
  `code` when a `book`/`conv`/`proto` oracle holds the expected and the app differs; `book` when the app's
  behaviour is reasonable and the book is silent or contradicts itself (say what the book should decide);
  `judgement` for a `review: pm` case. `not-run` with the reason (setup impossible, actor missing, a
  one-way door the case would push through, a feature flag off on this tenant). `blocked` when the happy case
  that makes its data failed.
- **Never fix anything.** This loop reports. A worker that sees a cause writes it in `notes`, nothing more.
- **Time box**: 4 minutes per case; past it, `not-run: timed out at <step>` with a screenshot.
- Write `<run>/results/<case-id>.json` after every case (the schema is in `qa_report.py`'s header), so a
  worker that dies loses one case, not a shard. End with a note `<run>/worker-<n>.md`: cases done, sessions,
  data made, anything odd about the environment.

The lead waits for every worker. A worker that ends with results missing for its shard gets one more start
on the missing ids only.

## Stage 3: the lead re-reads every failure

For each `fail` with `class: code` and severity above Normal, and for a sample of 5 Normal ones, the lead
opens its own session and repeats the steps once. A failure that does not repeat becomes `fail` with
`notes: flaky: 1 of 2` and severity kept; the report lists it under failures with that note. The lead also
checks every `class: book` verdict against the book pages named, and corrects a worker that called `book`
what the book does decide.

## Stage 4: the report

```
python3 .claude/lb-loops/scripts/qa_report.py --run prd-work/qa/runs/<run> --app <address> --commit <sha> --tenant <t> --runner "<git user.name>"
```
It writes `results.json`, `summary.json`, `report.md`, and appends the `pm` failures to
`prd-work/qa/findings.md`. Add `--docx` only when a person asks for a Word file. Send `report.md` to the
person (`SendUserFile`), and publish it as an artifact when the run was asked for by someone who will share it.

The run folder stays out of git (`.gitignore`): its evidence goes onto the Atlas tickets in stage 5. Only
`prd-work/qa/runs/<run>/summary.json` is committed, as the run history, with the `findings.md` lines.

## Stage 5: filing (only with `--file`)

File every ticket of the run under one parent ticket, `QA run <date>: failed test cases`, with one group
ticket per kind under it. For each `fail`, in severity order: one ticket through `sync_atlas.py ticket`
(title from `ticket_title`, Book id from the oracle refs, the steps, expected with the quote, seen, the
address and the build commit), attach its screenshot to the ticket, then set its 5 fields and priority per
`CLAUDE.md`. Two failures with the same cause (same screen, same first failing part) share one ticket. A
ticket that already exists for the case (same allocation key) is updated or reopened, never filed twice.
The report's "Failures" section gets each ticket key.

**Status and Dev Category decide who picks the ticket up.** The AI Frontend Engineer router picks LB
tickets in Dev Todo with Dev Category UI or UI+BE and starts the build loop on them, so only a plain code
bug may land there:

| failure | status | Dev Category |
|---|---|---|
| plain code bug: words, layout, keyboard, loading, errors, a step that does not work | Dev Todo | UI, or UI+BE when the fix needs an automation or object |
| `review: pm`, or the runner classed it `book` or `judgement` ("Ask PM: ..." tickets) | Todo | Product |
| Privacy or roles: someone sees or changes what is not theirs, or a role may do what the book refuses | Todo | UI or UI+BE (a person reads it and moves it to Dev Todo) |
| the case never reached its rule: test data or the test site was not ready | not filed | listed in the report's "Not run" |

A `class: book` failure also goes to `prd-work/findings/` through `python3 .claude/scripts/add_finding.py`.

## Report (to the person)

| feature | planned | pass | fail (code) | fail (book) | pm findings | not-run |
|---|---|---|---|---|---|---|

Then: the worst 10 failures in one line each (severity, title, case id), the PM findings count, the actors
missing, the data made, the parent ticket, and report.md. A run with a miss (a wrong verdict the lead
had to correct, a worker that died, a case that could not be read by a tool) ends with `lb-improve-loop this`.
