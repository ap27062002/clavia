---
name: carry-in-loop
description: AI Factory loop for an app repo. Carries the PM answers saved on main into the book. Takes every saved answer not carried in yet (10 at most per run), carries them in with one agent turn, checks the book, and opens one pull request that lists what was carried in, what went back to the PM, and the new questions. Ends in about a minute when nothing waits or another carry-in pull request is open. Started by a "Carry in PM answers" ticket, or by hand.
---

# carry-in-loop

Runs on AI Factory, in a fresh checkout of the app repo. Its definition is `loop.json` next to
this file. pm-loop's `paste` files the ticket that starts it, after the PM's answers pull request.

In three sentences:
1. `start`, a script, picks the saved answers on main that the book does not hold yet; it ends the
   run when none wait, or when another `carry-in/*` pull request is not merged yet.
2. `carry`, one agent turn, carries them in by pm-loop's card `agents/carry-in.md`, and writes each
   new question into the book, where the dashboard shows it after the merge.
3. `finish`, a script, checks every answer and the book, then the loop opens one pull request to
   main on branch `carry-in/<run id>` and comments on the ticket.

| step | what it does |
|---|---|
| `start` | checks out main's tip, then `carry_in_loop.py start`: up to 5 answers and their brief, or why the run ends. It asks GitHub for open `carry-in/` pull requests and fails when it cannot ask |
| `carry` | the agent turn (`carry.md`), 45 minutes at most |
| `finish` | `carry_in_loop.py finish`: `carry_in.py check` on the batch `start` wrote, `build.py`, `check.py --changed-since origin/main`, and the pull request text. A crash fails the run |
| `pr_branch`, `create_pr` | one pull request; a draft when the book check blocks on the pages it changes, since the app's PR check would refuse it |

Only one run at a time (`overlapPolicy: SKIP`, `maxActiveRuns: 1`). A run that stops leaves the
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
   `<app>-carry-in-loop`: AI Factory keys loops by name, so two apps may not share one.
3. `UA_AT=<your _at cookie> python3 loops/scripts/factory.py push <that folder> --validate-only`,
   then without `--validate-only`.
4. The router owner sends "Carry in PM answers" tickets of the app's board to this loop.

## Open questions

- Should the loop also run on a timer, such as every hour? Each idle run ends in about a minute
  with no agent turn, so a timer would remove the ticket step for the PM.
