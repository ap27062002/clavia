---
name: carry-in-loop
description: AI Factory loop for an app repo. Carries the PM answers a ticket lists into the book. The ticket says "Run this ticket with <app.slug>-carry-in-loop" and lists each question with its saved answer. The loop checks those answers are on main, carries them in with one agent turn, checks the book, and opens one pull request that lists what was carried in, what went back to the PM, and the new questions. Each question goes from answered to verified.
---

# carry-in-loop

Runs on AI Factory, in a fresh checkout of the app repo. Its definition is `loop.json` next to
this file. pm-loop's `paste` files the ticket in Dev Todo, beside the PM's answers pull request.
AI Factory's router picks it up by itself, about every 30 minutes. The ticket's text names this
loop and lists every question to carry in (`carry_in_loop.py ticket` writes it).

In three sentences:
1. `start`, a script, takes the questions the ticket lists. It fails while one of their answers is
   not on main yet, or a carry-in pull request is open, so the router runs the ticket again later.
2. `carry`, one agent turn, carries them in by pm-loop's card `agents/carry-in.md`, and writes each
   new question into the book, where the dashboard shows it after the merge.
3. `finish`, a script, checks every answer and the book, then the loop opens one pull request to
   main on branch `carry-in/<run id>` and comments on the ticket.

| step | what it does |
|---|---|
| `start` | checks out main's tip, then `carry_in_loop.py start --ticket`: the ticket's answers (15 at most) and their brief. It asks GitHub for open `carry-in/` pull requests and fails when it cannot ask |
| `carry` | the agent turn (`carry.md`), 60 minutes at most |
| `finish` | `carry_in_loop.py finish`: `carry_in.py check` on the batch `start` wrote, `build.py`, `check.py --changed-since origin/main`, and the pull request text. A crash fails the run |
| `pr_branch`, `create_pr` | one pull request; a draft when the book check blocks on the pages it changes, since the app's PR check would refuse it |

Only one run at a time (`overlapPolicy: SKIP`, `maxActiveRuns: 1`), 2 hours at most. A run that stops leaves the
answers saved on main, so the next run picks them up again. A draft pull request stays open until a
person fixes or closes it, and every run waits on it until then.

## Measured

On 4 December 2026, on a copy of one app, a small model carried in 3 book answers in 10.8
minutes (52 tool calls). All 3 passed `carry_in.py check`. The big model took 16.2 minutes for 5
answers. No run on AI Factory has happened yet.

## How to make it live, once per app

These need the owner's AI Factory login once. After that a ticket starts each run, with no login:
1. Make a loop named `carry-in-loop` on the app's repo on AI Factory.
2. Copy this folder, put the loop id in `loop.json` `id`, and fill every `<...>` value. Name it
   `<app.slug>-carry-in-loop`, the name the ticket says: the router matches names whole.
   Set `app.repo` in product-book.json: the sandbox's git remote is not github.com.
3. `UA_AT=<your _at cookie> python3 loops/scripts/factory.py push <that folder> --validate-only`,
   then without `--validate-only`.
4. The router owner sends "Carry in PM answers" tickets of the app's board to this loop.

## Open questions

- The router takes only Dev Category UI or UI+BE today, so `paste` sets UI+BE. A Dev Category for
  book work would say what it is. The router's owner decides.
- The router runs a failed ticket again in about 3 minutes, and marks it blocked after 3 failures
  in a row (AI Factory runs, 4 December 2026). So a ticket filed before its answers pull request
  merges is blocked in 10 to 20 minutes. Moving it back to Dev Todo after the merge runs it.
