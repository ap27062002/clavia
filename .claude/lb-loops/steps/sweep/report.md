# legal-brain-sweep-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Write ONE report of <assignee from FACTS>'s Legal Brain sweep.
READ: FACTS (this run's values).
DO:
1. One table, a row per ticket: ticket | title | route | what happened | waits on.
2. what happened is one of:
   - started <run link>
   - PM question posted
   - PM question already open, waiting
   - already fixed <proof>
   - skipped <why>
   - over max
3. Then one line of counts: started, parked for PM, already fixed, skipped, over max.
4. dryRun is "true": say nothing was started, commented or moved. Show what would have happened.
5. Say the child runs open PRs and report on their own. Say this run moved no ticket and merged nothing.
ANSWER (only this JSON, exactly these keys):
{"report":"| ticket | title | route | what happened | waits on |\n|---|---|---|---|---|\n| LB-912 | Send for signature hidden | triage | started <link> | nobody |\nstarted 1, parked for PM 0, already fixed 0, skipped 1, over max 0","counts":{"started":1,"pm":0,"fixed":0,"skipped":1,"overMax":0}}
STOP: no stop key. Always answer.
