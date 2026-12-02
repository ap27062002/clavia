---
description: Run the Legal Brain QA cases (prd-work/qa/cases) against a local dev server or a deployed tenant, in parallel Opus workers that each drive their own headless browser through qa_browser.mjs, and write one report (report.md) where every failure carries its steps, the expected result with the book or prototype words that demand it, what was seen, a screenshot and the console. Nothing is filed unless --file. Use for "run the QA cases", "test the whole app", "QA report for playbooks", "re-run what failed", or /lb-validate-test-loop [all | part | feat.x | --failed-in <run>].
argument-hint: "[all | part-N-name | feat.<id>,... | --ids a,b | --failed-in <run dir>] [--category ui|flow|access] [--tenant local|qa|orbit] [--workers N] [--max-per-feature N] [--file]"
---

# lb-validate-test-loop: run the cases, prove every verdict, report once

Read `.claude/lb-loops/references/legal-brain.md` and `.claude/lb-loops/references/qa.md` first.
Never ask permission between stages. Stop only for a sign-in no stored credential can give.

On AI Factory this runs as `legal-brain-validate-test-loop` (`e_6b0c14743ef01156dc50783f`), step files in
`.claude/lb-loops/steps/validate-test/`. There the test users sign in from AI Factory secrets (`qa-users.json`),
`qa_browser.mjs` and `qa_api.mjs` reuse the saved sessions (`--state`), one worker runs the browser lane,
and nothing is filed (`--file` is local only).

Request: $ARGUMENTS

## Input

| input | meaning |
|---|---|
| what to run | `all` (default), a part, features, `--ids`, `--category`, `--state`, or `--failed-in <run dir>` (cases that did not pass in that run) |
| `--max-per-feature N` | caps each feature (a smoke run) |
| `--tenant local` (default) | a dev server from a worktree of `origin/main`, on the QA tenant's backend (`wt.sh ... --qa` style `.env.local`) |
| `--tenant qa` / `orbit` | the deployed app address in `legal-brain.md`. The build under test is that app's last publish; the report says so. |
| `--workers N` | parallel Opus workers: default 4, never more than 6 |
| `--file` | after the report, file the `class: code`, `review: bug` failures as Atlas tickets (`qa.md` "Filing"). Default: report only. |

## Stage 0: the app under test

1. **Worktree** `wt-lb-qa-<date>` from `origin/main` (reuse the cases loop's if it exists today).
   - Inventory older than `origin/main`: rebuild it (`qa_inventory.py`).
   - `qa_cases.py check` must print `errors=0` before any run. A failing store is fixed first (one worker, the cases loop's stage 1 rule).
2. **Server** (`--tenant local`): add a `launch.json` entry `lb-qa` for the worktree's `app/` on port 5333
   (`npx vite --port 5333 --strictPort`). Start it with `preview_start {name: "lb-qa"}`.
   Wait until `curl -s localhost:5333` answers. Record the commit (`git rev-parse --short HEAD` in the worktree).
3. **Actors**: `~/.lb-qa/actors.json` maps each actor id to `{"env_file", "user_key", "pass_key", "user"}` per tenant.
   - Missing: the one known test user (`CLAVIA_TEST_USER` in `legal-brain-apryse/app/.env.local`, see the
     `qa-test-login` memory) plays `actor.lawyer`.
   - Each case of an actor with no entry is `not-run: actor missing`. The report asks for that user once.
   - Never type or print a password. The driver's `login` command reads the file itself.
4. **Sign-in check**: `node .claude/lb-loops/scripts/qa_browser.mjs --session lead login http://localhost:5333 --env-file <path>`
   must end on a page that is not `/login`. Fails: stop with the reason.

## Stage 1: pick and shard

```
python3 .claude/lb-loops/scripts/qa_cases.py pick --out prd-work/qa/runs/<yyyy-mm-dd-hhmm> [filters] --shards <workers>
```
It prints the shards (whole features, balanced). Read `plan.json`.
A shard runs: `flow` happy cases first (they make the data the others read), then the rest of `flow`, then `access`, then `ui`.

## Stage 1b: the `api` lane first (no browser, no model)

```
node .claude/lb-loops/scripts/qa_api.mjs --cases <run>/shard-api.json --out <run>/results --app http://localhost:5333 --concurrency 4
```
- `pick` puts every `category: "api"` case in `shard-api.json` (`--lane api`); the browser shards hold the rest (`--lane browser`).
- The runner signs each actor in once, sends each case's `api_steps`, checks `expect`, always runs `cleanup`,
  and writes the same result files a browser worker writes, with each step's request and answer as evidence.
- It takes minutes, so run it before the browser shards; the lead has its failures while the browsers work.
- A failed `api` case whose browser twin passes means the screen sends a different call than the book's. Say so in the report.

## Stage 2: one Opus worker per shard, in parallel (`model: "opus"`)

Each worker gets: the shard file, the app address, the run folder, the actor map, the driver's header
(the command list at the top of `qa_browser.mjs`), and these rules:

1. **One browser session per (shard, actor)**: `--session s<n>-<actor>`. `login` once per session.
   A session whose next read lands on `/login` logs in again and notes it. `close` every session at the end.
2. **Run a case exactly as written.** Steps are the steps; the actor is the actor.
   Make named test data (`QA test only - <feature> - <n>`) the way a user makes it; list it in `data_made`.
   Never delete, rename or message anything that is not test data.
3. **Read, never eyeball.** One read per `expected` part: `text`, `count`, `style`, `box`, `find`, `eval`,
   `network`, `console`. A `stored:` part: the record read the case names (`get_records` through the platform
   tools, or the network reply). The reading goes in `seen` with the part it answers; raw values in `reads`.
   - `loading`: `throttle slow3g` + `open`, read the state within the first second, then `throttle none`.
   - `narrow`: use `viewport`. `words`: compare letter for letter.
4. **Evidence** on every fail and every `pm` case: `screenshot <run>/evidence/<case-id>.png`, the `console --errors`
   lines, `network --failed`. On a pass the reads are the evidence; a screenshot is optional. `clear-logs` before each case.
5. **Verdict**:
   - `pass` only when every part holds.
   - `fail` names the first part that did not, and the `class`:
     `code` when a `book`/`conv`/`proto` oracle holds the expected and the app differs;
     `book` when the app's behaviour is reasonable and the book is silent or contradicts itself (say what the book should decide);
     `judgement` for a `review: pm` case.
   - `not-run` with the reason: setup impossible, actor missing, a one-way door the case would push through,
     a feature flag off on this tenant.
   - `blocked` when the happy case that makes its data failed.
6. **Never fix anything.** This loop reports. A cause the worker sees goes in `notes`, nothing more.
7. **Time box**: 4 minutes per case. Past it: `not-run: timed out at <step>`, with a screenshot.
8. Write `<run>/results/<case-id>.json` after every case (schema in `qa_report.py`'s header), so a dying worker loses one case, not a shard.
9. End with `<run>/worker-<n>.md`: cases done, sessions, data made, anything odd about the environment.

The lead waits for every worker. A worker that ends with results missing gets one more start, on the missing ids only.

## Stage 3: the lead re-reads every failure

1. Repeat once, in the lead's own session: every `fail` with `class: code` and severity above Normal, plus a sample of 5 Normal ones.
2. Does not repeat: keep it `fail` with `notes: flaky: 1 of 2`, severity kept. The report lists it under failures with that note.
3. Check every `class: book` verdict against the book pages named. A worker called `book` what the book does decide: correct it.

## Stage 4: the report

```
python3 .claude/lb-loops/scripts/qa_report.py --run prd-work/qa/runs/<run> --app <address> --commit <sha> --tenant <t> --runner "<git user.name>"
```
1. It writes `results.json`, `summary.json`, `report.md`, and appends the `pm` failures to `prd-work/qa/findings.md`.
   Add `--docx` only when a person asks for a Word file.
2. Send `report.md` to the person (`SendUserFile`). Publish it as an artifact when whoever asked for the run will share it.
3. The run folder stays out of git (`.gitignore`); its evidence goes onto the Atlas tickets in stage 5.
   Commit only `prd-work/qa/runs/<run>/summary.json` (the run history), with the `findings.md` lines.

## Stage 5: filing (only with `--file`)

1. One parent ticket, `QA run <date>: failed test cases`, with one group ticket per kind under it. Every ticket of the run goes under it.
2. Per `fail`, in severity order:
   a. One ticket through `sync_atlas.py ticket`: title from `ticket_title`, Book id from the oracle refs, the steps,
      expected with the quote, seen, the address and the build commit.
   b. Attach its screenshot.
   c. Set its 5 fields and priority per `CLAUDE.md`.
3. Two failures with the same cause (same screen, same first failing part) share one ticket.
4. A ticket that already exists for the case (same allocation key) is updated or reopened, never filed twice.
5. The report's "Failures" section gets each ticket key.

**Status and Dev Category decide who picks the ticket up.** The AI Frontend Engineer router starts the build loop on
LB tickets in Dev Todo with Dev Category UI or UI+BE. So only a plain code bug may land there.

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

Then: the worst 10 failures, one line each (severity, title, case id); the PM findings count; the actors missing;
the data made; the parent ticket; report.md.
A run with a miss (a wrong verdict the lead had to correct, a worker that died, a case no tool could read)
ends with `lb-improve-loop this`.
