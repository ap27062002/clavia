# legal-brain-build-loop: remember

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
Collect what this run learned that the next build on this repository should start from. First call RememberFact with list=true; confirm the held facts this run showed to hold, then remember at most 3 NEW facts you can verify now, each one line with its evidence. Never task details, guesses or secrets.
ANSWER (this shape, your values): {"remembered":["bun install takes about 4 minutes in the sandbox (setup.log)"]}
