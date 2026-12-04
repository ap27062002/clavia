---
description: Test a Legal Brain feature, ticket or slice end to end on a tenant, from the book's agreed proof rows. Picks the rows, checks each one by hand in a real browser (and the backend rows with run_tests.py), and only when all pass makes and runs the Test Studio cases that keep it that way, then writes each row's last run into the book in a PR. Failures go to lb-triage-loop and lb-build-loop (dev mode) or become Atlas tickets with nothing fixed (--qa-run). Use for "test this on QA", "live test owed", "run the proofs for <feature>", "write the E2E tests", or /lb-test-loop <LB-n | feat.x | ids>.
argument-hint: "<LB-n | feat.<page> | <id prefix>,... | proof.<id>,... | slice dir | owed> [--tenant qa|orbit] [--qa-run] [--no-cases]"
---

# lb-test-loop: prove it on the tenant, then keep it proved

Each agreed row of `prd/data/proofs.json` is one expected result, written before the build by an agent that did not
build it. Never invent a scenario. Run those rows where people use the app, by hand first. Only then turn the
screen rows into Test Studio cases, so the nightly run (`lead-loop`, `all_rows.py`) checks them every night.

Read `.claude/lb-loops/references/legal-brain.md` first (facts, people, rules, tenants).
Never ask permission between stages. Stop only for a sign-in the test cookie cannot give, or the create loop's one-time run contract.

## Input

| input | runs |
|---|---|
| `LB-<n>` | the rows of every slice whose files name the ticket |
| `feat.<page>` | the rows of that feature |
| `<id prefix>,...` | rows that prove an id starting with one (an action, a rule, a thing) |
| `proof.<id>,...` | exactly those rows |
| a slice folder | prove's own slice rule |
| `owed` | every **In QA** ticket of the runner whose comments or the loop's state say "live test owed"; each a run of its own, one after another |
| `--tenant qa` (default) / `orbit` | where to test; the deployed app address is in legal-brain.md |
| `--qa-run` | QA mode: failures become Atlas tickets; nothing is fixed. Default is dev mode: failures are fixed. |
| `--no-cases` | stop after the hand check and the record (no Test Studio cases) |

## Stage 0: preflight

1. **Is it there to test?** For a ticket: its PR is merged, and the build on the tenant has it (lb-triage-loop
   layer 2: a marker string of the fix in the deployed bundle, the automation's deployed version).
   Not there: stop with `not deployed` and what is owed (publish, a QA move). Never test an old build and call it a fail.
2. Sign-in: `python3 .claude/skills/dev-loop/scripts/run_tests.py --check-sign-in`.
3. Test users per the book's actors (`actor.lawyer`, `actor.requester`, `actor.legal-admin`): which tenant user plays
   each comes from earlier runs (`~/.lb-test/actors.json`) or one ask, kept for next time. Never type a password.
4. `/ua:privacy-check` once, and `ua:ua-safety` before any tenant read.

## Stage 1: pick the rows

```
python3 .claude/lb-loops/scripts/pick_rows.py --ticket LB-<n> | --feature feat.<page> | --ids <prefixes> | --proof <ids> | --slice <dir>  [--out <dir>]
```
It prints the counts and `OUT=<dir>`, holding `rows.tsv`, `plan.json` and `cases-to-make.md` (the nightly run's own shapes).
1. **No row at all**: the feature has no proofs yet. That is the `proofs` step's work, not this loop's.
   Run `/next-step` → `proofs` for the feature (write-proofs, an agent that did not build it, then its fresh review).
   Rows still `draft` after that are `waiting`: report them and stop. Only agreed rows ever run.
2. Show the rows in plain words, one line each (who does what, what must be seen), so the runner can follow.

## Stage 2: by hand, in a real browser, every row

Per agreed row: in the browser pane, on the deployed app of `--tenant`, signed in as the row's actor.
1. Make the setup the way a user makes it, by name. Test data names start `QA test only - LB-<n>`
   (or `QA test only - <feature>`). As little as possible; list every record in the report.
2. Do the action exactly as written, on the named screen.
3. Check each part of `expected`, and the `fail if:` part too:
   - `screen:` by reading the page (text, counts, computed style). Measure, do not eyeball.
   - `stored:` with record reads (`get_records`).
   - `api:`/`run:` from the network call and the run history.
   - A reading that changes over time: read it the way the row says (`every n for m`).
4. Backend rows also run unattended, per rule they prove (`plan.json` → `backend`):
   `python3 .claude/skills/dev-loop/scripts/run_tests.py --mode deployed --rule <rule> --out OUT`. Its `results.json` lands in `OUT`.

Write `OUT/evidence.md`, one line per row: `proof | address | expected | seen | pass/fail | screenshot`.
A row that cannot run (setup impossible, actor missing) is `not-run` with the reason, never a pass.

## Stage 3: failures

**Dev mode** (default):
1. Each failure goes to `lb-triage-loop LB-<n> "<row, expected, seen, evidence>"`. It finds the layer.
   A row whose expected the book does not hold is a `book` class, not a code fix.
2. Its route builds the fix with lb-build-loop. Once the fix is merged and on the tenant, run this loop again on those rows only.
3. Merged but not yet on the tenant: report `re-run after the QA move`, not passed.

**`--qa-run`** (nothing is fixed):
1. Each failure becomes one Atlas ticket through `sync_atlas.py ticket`: title `<screen>: <what is wrong>`,
   the proof id and its rules as Book id, steps, expected, seen, screenshot path, tenant and build.
2. Then its fields (CLAUDE.md "Every ticket has its fields set").
3. A tested ticket that fails gets a comment with the failing rows and moves back to **In Dev**.

## Stage 4: Test Studio cases (only when every row passed by hand; skipped with `--no-cases`)

1. `cases-to-make.md` holds the agreed screen rows with no case, word for word. Run `/ua:app-test-create-loop`
   with it as the case source. The row is the approved scenario, so its run contract answers every question.
2. Fetch the app's cases (`fetch_test_cases`) into `OUT/cases.json`. Then
   `python3 .claude/skills/prove/scripts/all_rows.py cases --book prd --cases OUT/cases.json` writes each case id
   into its row (in the worktree of stage 5).
3. Run every case of the picked rows (`run_test_cases`). Save `fetch_run_executions` as `OUT/executions.json`.
4. A case red although its row passed by hand is a test defect, not a product bug: `/ua:app-test-heal-loop` on it,
   then run again. A row stays failed only when the hand check also failed.

## Stage 5: write the runs into the book (a PR)

1. Worktree from `origin/main` (`wt-lb-test-<date>`); never the main checkout.
2. Run:
   ```
   python3 .claude/skills/prove/scripts/all_rows.py record --book prd --work prd-work --date <yyyy-mm-dd> \
       --executions OUT/executions.json --results OUT/results.json
   ```
   It writes the run report under `prd-work/proof-runs/` and each row's `last run`. It never changes `expected`.
3. `build.py prd` and `check.py prd --changed-since origin/main`: 0 blocking.
4. Commit. Open a PR titled `lb-test: <target> proofs on <tenant> <date>`, with the counts and the evidence.
5. Merge it the lb-build-loop way (gates 2, 6 and 7; it changes no app code).

## Stage 6: close out

- A tested ticket that passed: one comment through `sync_atlas.py comment`:
  `Live test on <tenant>: <n> rows passed by hand, <m> Test Studio cases made and green. Evidence: <PR>.`
  Leave it In QA; the PM's `done` step accepts it.
- Failures: as stage 3 says. Test data left on the tenant: list it by name in the report.

## Report

| Row (proof id) | Actor | By hand | Test Studio case | Last run written | Ticket or fix |
|---|---|---|---|---|---|

Then: rows waiting (draft), rows not run and why, test data made, cases healed, what is owed (a QA move,
a proofs step, a PM question). A run with a miss (a retry, a wrong actor, a row run on an old build) ends with
`lb-improve-loop this`.
