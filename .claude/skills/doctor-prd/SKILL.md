---
name: doctor-prd
description: Use when /next-step needs health.json, or when someone who oversees an app's product book wants to know its health without reading files - features and their state, gaps and bugs, open questions, what is not yet scanned or still unknown, whether the book follows the standard, and whether the issue tracker and the main branch agree with the book. Read-only. Writes one health.json and publishes one page with the top 10 jobs.
---

# doctor-prd

## In three sentences
Scripts read the book, the work folder, `origin/main` and the live issue tracker, and write one
`health.json`. One agent reads it and picks the top 10 jobs, each naming the number behind it.
A script builds one page from both, checks it, and publishes it to the same link as last time.

`/next-step` runs steps 1 to 5 before each step it picks, and reads `health.json`: `sync.by_status`
(tickets per status key), `pm.ready_to_answer` (questions pm-loop's session can show now) and the
book and gap numbers. `progress` holds the three numbers each version of product-book is measured
by: `person_steps` (lines of `<work>/next-step/log.jsonl` where the person acted), `questions_asked`
(answers a person gave on a session card) and `proofs_first_time` out of `proofs_run` (round-1
results in each slice's `proof-results.md`).

## What it reuses
- write-prd `check.py` (the book standard) and `generated/coverage.md`, `questions.md`.
- lead-loop `reconcile.py` (tracker vs gaps), run on the working copy and on `origin/main`.
- check-today `skill_version.py` and `skills_todo.py`.
- `scripts/settings.py` for every folder name and tracker id.

## What is in this folder
- `scripts/count_book.py`, `count_work.py`, `count_unknown.py`, `count_sync.py`: the numbers.
- `scripts/make_health.py`: joins them into `health.json`, with the last run's numbers.
- `scripts/build_page.py` and `templates/page.html`: the page.
- `scripts/check.py`: checks D1 to D6.
- `agents/fetch-tracker.md`, `agents/pick-jobs.md`: the two agent cards.
- `scripts/test_doctor_prd.py` and `fixtures/`: Taskboard tests with planted faults.

## It only reads
It writes only `<run>/` and one skills-todo line through `skills_todo.py`. It never edits the
book, `gaps.json` or the tracker, and never commits. Add `<work>/doctor/` to the app's `.gitignore` if the team does not want runs in git.

## Steps
Run from the app repo root. `<date>` is today, `YYYY-MM-DD`. `<run>` is `<work>/doctor/<date>`.
`<plugin>` is the folder of this plugin. `<book>` and `<work>` come from `folders.*` in settings.

1. **Settings.** `python3 <plugin>/scripts/settings.py show`. Stop and name the key if
   `folders.book`, `folders.work` or any `atlas.*` id the cards need is missing.
2. **Fresh main.** `git fetch origin main`. Nothing else in git.
3. **Tracker.** `mkdir -p <run>`. Start one agent: "Read `<plugin>/skills/doctor-prd/agents/fetch-tracker.md`
   and follow it exactly. `<work>` is ..., `<date>` is .... Return the number of tickets written,
   or the failure line." For more than 600 tickets, start 2 or 3 agents in one message, each with
   a status list and its own `<run>/tracker-<n>.json`. Do not write `tracker.json` then:
   `make_health.py` joins the `tracker-*.json` files. One failed file makes the whole read "not checked".
4. **Book standard.** `python3 <plugin>/skills/write-prd/book/scripts/check.py <book> > <run>/check.txt`.
   Its exit code does not matter here; the lines go on the page. An empty or crashed `check.txt`
   shows as "not checked".
5. **Count.** `python3 <plugin>/skills/doctor-prd/scripts/make_health.py --date <date>`.
6. **Jobs.** Start one agent: "Read `<plugin>/skills/doctor-prd/agents/pick-jobs.md` and follow it
   exactly. The file is `<run>/health.json`. Return the number of jobs."
7. **Page.** `python3 <plugin>/skills/doctor-prd/scripts/build_page.py --date <date>`.
8. **Check.** `python3 <plugin>/skills/doctor-prd/scripts/check.py --date <date>`. Any `block`
   line stops here: fix the cause (usually `jobs.json`), then rebuild from step 7.
9. **Publish.** Find the newest `artifact.txt` in an earlier `<work>/doctor/*/` folder (or today's,
   when re-running). If there is a link, first read it with the Artifact tool (action read), then
   publish `page.html` with `url` set to that link. Write the link to `<run>/artifact.txt`. Give
   the person the link and the 6 tile numbers in plain words.
10. **What went wrong.** `python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill doctor-prd --step ... --what ... --fix ...`
    per problem, or `... none --work <work> --slice gaps --skill doctor-prd` when nothing went wrong.

All three scripts in steps 5, 7 and 8 take `--repo <folder>` when you do not run from the repo root.

## Checks
| ID | Kind | What it checks |
|---|---|---|
| D1 | block | Every number on the page equals `health.json`. |
| D2 | block | The page equals a fresh build. |
| D3 | block | Every job has a number and an owner; the number is in `health.json` with the same value; 10 jobs at most. |
| D4 | block | A failed tracker read shows "not checked" on every sync number. With no `gaps.json` on `origin/main`, the two main checks show "not checked". |
| D5 | report | No app, tool or ticket name in the skill's own files. |
| D6 | report | `health.json` carries a skill version. |

## Done
| Number | Must be |
|---|---|
| `health.json`, `jobs.json`, `page.html` in `<run>` | 3 files |
| `check.py` block lines with items | 0 |
| `artifact.txt` | 1 link |
| skills-todo row for this run | 1 (a problem or "none") |

## Who decides
The skill decides nothing. It reports. The person who reads the page sends people to the jobs.

## Time
Tracker fetch 10 minutes. Counting 2 minutes. The whole run 20 minutes at most.
