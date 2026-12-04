# legal-brain-sweep-loop: report

GOAL: Write ONE report of this person's Legal Brain sweep.

READ:
- FACTS in your prompt: the assignee, the sorted tickets and skips, the started runs, the comments and dryRun.
  Read no other file.

DO:
1. You have no shell. Use the file tools only. Change no file.
2. Write one table, one row per ticket: ticket | title | route | what happened | waits on.
3. Put a row for every ticket in tickets, and every ticket in skipped.
4. what happened is exactly one of these:
   a. "started <run link>": the ticket is in Started.
   b. "over max": the ticket is in notStarted with why "over max".
   c. "not started: <why>": the ticket is in notStarted with another why.
   d. "PM question posted": route "pm", askedBefore false, and a comment for it is in Comments.
   e. "PM question already open, waiting": route "pm" and askedBefore true.
   f. "already fixed <proof>": route "fixed".
   g. "skipped <why>": the ticket is in skipped.
   h. "not started": route "build" or "triage", and in neither Started list.
5. waits on: "PM <name>" for a pm row, "nobody" for a started row, "" otherwise.
6. Then one line of counts: started, parked for PM, already fixed, skipped, over max.
7. IF dryRun is "true": say nothing was started, commented or moved. Show what would have happened.
8. Say the child runs open PRs and report on their own.
9. Say this run moved no ticket and merged nothing.

ANSWER (only this JSON, these keys, your values):
{"report":"| ticket | title | route | what happened | waits on |\n|---|---|---|---|---|\n| LB-912 | Send for signature hidden | triage | started https://ai-factory.engineering.unifyapps.com/loops/e_6b0b0a6ad8aa736e989a349b/runs/lr0d22bb41c9e7a1f05b3c2d | nobody |\n| LB-905 | Version popover | build | skipped open PR #1001 | |\nstarted 1, parked for PM 0, already fixed 0, skipped 1, over max 0\nThe child runs open PRs and report on their own. This run moved no ticket and merged nothing.","counts":{"started":1,"pm":0,"fixed":0,"skipped":1,"overMax":0}}

STOP: always answer. There is no stop key.
