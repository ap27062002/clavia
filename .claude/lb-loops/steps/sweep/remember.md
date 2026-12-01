# legal-brain-sweep-loop: remember

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Keep what this run learned for the next sweep on this repository.
READ: this run's step outputs.
DO:
1. Call RememberFact with list=true.
2. Confirm each held fact that this run showed still holds.
3. Remember at most 3 NEW facts you can verify now. One line each, with its evidence.
4. Never remember task details, guesses or secrets.
ANSWER (only this JSON):
{"remembered":["Atlas query_team_issues returns at most 1000 open LB tickets (list step, 2 pages)"]}
STOP: nothing new: {"remembered":[]}.
