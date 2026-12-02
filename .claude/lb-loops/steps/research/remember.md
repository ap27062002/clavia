# legal-brain-research-loop: remember

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Save what the next research run should start from: web access in the sandbox,
which public competitor pages were useful or blocked, how long pages took.
DO:
1. Call RememberFact with list=true.
2. Confirm the held facts this run showed to hold.
3. Remember at most 3 NEW facts you can verify now. Each is one line with its evidence.
4. Never save task details, claims about a competitor's product, guesses or secrets.
ANSWER (this shape, your values): {"remembered":["curl reaches harvey.ai from the sandbox (checkout webCodes harvey 200)"]}
