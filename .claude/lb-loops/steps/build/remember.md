# legal-brain-build-loop: remember

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Collect what this run learned that the next build on this repository should start from.
READ: FACTS (this run's values).
DO:
1. Call RememberFact with list=true.
2. Confirm the held facts this run showed to hold.
3. Remember at most 3 NEW facts you can verify now. Each is one line with its evidence.
4. Never task details, guesses or secrets.
ANSWER (this shape, your values): {"remembered":["bun install takes about 4 minutes in the sandbox (setup.log)"]}
