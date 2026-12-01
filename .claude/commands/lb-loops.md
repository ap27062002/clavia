---
description: 'Entry point for the Legal Brain loops. Say what you need in plain words (a ticket link, a bug, "sweep my tickets", "test this on QA", "learn from LB-n") and it routes to the right lb loop: lb-ticket-loop, lb-sweep-loop, lb-triage-loop, lb-test-loop, lb-improve-loop, lb-research-loop or lb-build-loop. Lists the loops when called with nothing.'
argument-hint: "[what you need, an LB ticket or link, or nothing to list the loops]"
---

# /lb-loops

Request: $ARGUMENTS

The Legal Brain loops take a ticket from Atlas to a merged, browser-checked PR and an In QA ticket, with as few
person steps as the repo's rules allow. Every loop reads `.claude/lb-loops/references/legal-brain.md` first: the
fixed facts, the rules that never bend (from `CLAUDE.md`), the verdict table, the 7 merge gates and the close-out table.

## The loops

| loop | you type | what it does | stops for a person when |
|---|---|---|---|
| `lb-ticket-loop` | `/lb-ticket-loop <LB-n or link> [--qa] [--no-merge]` | one ticket: decide if it is solvable now, build it with lb-build-loop, comment and move it | a one-way door (PM question card), a sign-in the test cookie cannot give |
| `lb-sweep-loop` | `/lb-sweep-loop [mine \| board \| LB-a,LB-b] [--max N] [--no-merge]` | every open ticket, unattended: parallel Opus workers build draft PRs, the lead verifies and merges one at a time | never; it reports at the end |
| `lb-triage-loop` | `/lb-triage-loop <LB-n \| bug words> [--qa \| --orbit] [--report-only]` | finds the real cause of a bug layer by layer before anyone fixes it, hunts its brothers, routes the fix | a fact only a person has (which user saw it) |
| `lb-test-loop` | `/lb-test-loop <LB-n \| feat.x \| ids \| owed> [--tenant qa\|orbit] [--qa-run]` | runs the book's agreed proof rows on the tenant by hand in a browser, then makes and runs the Test Studio cases, writes each row's last run in a PR; failures are fixed (dev) or filed (`--qa-run`) | a sign-in, the create loop's one-time run contract |
| `lb-improve-loop` | `/lb-improve-loop <LB-n \| this \| --since N> [--dry-run]` | reads finished runs, finds each miss's root cause, fixes the rule in its one home, proves it, logs it | an upstream product-book change (drafted, filed on a yes) |
| `lb-build-loop` | `/lb-build-loop LB-n "<what to change>" [--worker \| --finish <PR>]` | the one build engine the others call: worktree, slice first, change, checks, browser, review, merge | a one-way door found while building |
| `lb-generate-test-loop` | `/lb-generate-test-loop [all \| part \| feat.x \| --since <commit>]` | writes the QA case store (`prd-work/qa/cases`) from the book, the prototype and the code: ui per screen state, flow per step and grid case, access per actor, ripple and corner; Opus workers per feature, a fresh reviewer, a script that refuses a case with no real oracle | never; book holes go in the report |
| `lb-validate-test-loop` | `/lb-validate-test-loop [all \| part \| feat.x \| --failed-in <run>] [--tenant local\|qa] [--file]` | runs the cases in parallel headless browsers (`qa_browser.mjs`), one session per worker and actor, and writes `report.md` where each failure carries steps, the book words, what was seen, a screenshot and the console; files tickets only with `--file` | a sign-in no stored credential can give |
| `lb-pr-verify-loop` | `/lb-pr-verify-loop <LB-n> [--pr <n>] [--dry-run]` | a ticket that already has a PR: reproduce on main, prove the PR fixes it, regression and review, then merge and In QA, or write what is left on the ticket |
| `lb-research-loop` | `/lb-research-loop <LB-n \| feature words> [--feature <slug>] [--competitors "Harvey, Legora"] [--no-pr]` | before the book decides a feature: our side first, then what Harvey and Legora show in public, our own way, the libraries with a pick, as one `prd-work/research` file and PM questions in a PR linked on the ticket | never; the PM answers its questions later |

```mermaid
flowchart LR
  T[/lb-ticket-loop/] --> D{solvable?}
  S[/lb-sweep-loop/] -->|one worker per ticket| D
  D -- bug, cause not plain --> R[/lb-triage-loop/]
  R --> D
  D -- solvable --> B[/lb-build-loop/]
  D -- needs-pm, needs-backend, already-fixed --> C[close out on Atlas]
  B --> C
  C -- merged and on the tenant --> X[/lb-test-loop/]
  X -- a row fails --> R
  C -- a miss --> I[/lb-improve-loop/]
  I -->|fixes rules| B
```

## Route

With `$ARGUMENTS` empty, print the table above and stop. Otherwise pick one and run it with the Skill tool,
passing the request through:

| the request | loop |
|---|---|
| one LB ticket or Atlas link, "fix", "go through", "do the usual" | `lb-ticket-loop` |
| "sweep", "all my tickets", a board or parent link, a list of keys, "while I am away" | `lb-sweep-loop` |
| "debug", "why", "root cause", "QA rejected", "works on orbit not QA", a failing run | `lb-triage-loop` |
| "test on QA", "live test owed", "run the proofs", "E2E tests" | `lb-test-loop` |
| "learn from", "improve the loop", "why did this go wrong, fix it for next time" | `lb-improve-loop` |
| "research", "how do Harvey / Legora do it", "competitors", "which library" | `lb-research-loop` |
| a change already decided, with its ticket | `lb-build-loop` |
| "generate test cases", "refresh the QA cases", "we merged a lot, redo the cases" | `lb-generate-test-loop` |
| "validate the tests", "run the QA cases", "test the whole app", "QA report", "re-run what failed" | `lb-validate-test-loop` |

## Where things live

| path | what |
|---|---|
| `.claude/commands/lb-*-loop.md` | the loops |
| `.claude/lb-loops/references/legal-brain.md` | facts, rules, verdicts, gates, close-out — shared by every loop |
| `.claude/lb-loops/references/learned.md` | lb-improve-loop's ledger of every lesson |
| `.claude/lb-loops/scripts/wt.sh` | `wt.sh LB-n [--qa]`: a ready worktree, its own port and a `launch.json` entry |
| `.claude/lb-loops/scripts/sync_main.sh` | `sync_main.sh <worktree>`: merge `origin/main`, settle the book's generated files, check changed pages |
| `.claude/lb-loops/scripts/pick_rows.py` | `pick_rows.py --ticket LB-n \| --feature \| --ids \| --proof \| --slice`: the proof rows one test run checks, as the nightly plan's files |
| `.claude/lb-loops/scripts/find_runs.py` | `find_runs.py LB-n \| --session <id> \| --since <days>`: evidence digests of past runs |
| `.claude/lb-loops/references/qa.md` | the QA case store: categories, grids, schema, evidence and report rules |
| `.claude/lb-loops/scripts/qa_inventory.py` | the test surface from the book, the code and the prototype → `prd-work/qa/inventory.json` |
| `.claude/lb-loops/scripts/qa_cases.py` | `check \| index \| pick \| diff \| stamp \| stale \| stats` on the case store |
| `.claude/lb-loops/scripts/qa_browser.mjs` | `--session <name> <command>`: an isolated headless browser per worker, driven from Bash |
| `.claude/lb-loops/scripts/qa_report.py` | a run's results → `report.md` (`report.docx` with `--docx`), `findings.md` lines |
| `.claude/lb-loops/references/prototype.md` | the prototype is the design: how a screen is found, pictured, compared and fixed |
| `.claude/lb-loops/references/proto-map.json` | our routes → prototype hash and the prototype files to read; add a row for a new screen |
| `.claude/lb-loops/scripts/proto.mjs` | `find \| shot \| compare`: the prototype screen for our screen, its picture, and a measured table of every difference |
| `.claude/lb-loops/factory/` | the AI Factory copies of 7 loops: triage, build, sweep, research, pr-verify, generate-test, validate-test (`loop.json`, plus `SKILL.md` for the first five); `factory.mjs pull \| push` keeps them and AI Factory the same; `split_steps.py check \| inline` keeps step files and loop.json in step |

The loops are commands, not skills: `.claude/skills/` is the product-book copy and its push check refuses
anything added by hand. Per-person state stays out of the repo: `~/.lb-sweep/` (sweep state and reports) and
`~/.lb-improve/` (run digests), `~/.lb-test/` (test runs and which user plays each actor) and `~/.lb-qa/` (browser sessions, which user plays each actor).
