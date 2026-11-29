# legal-brain-research-loop: remember

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
Collect what this run learned that the next research run should start from (web access in the sandbox, which
public pages of a competitor were useful or blocked, how long pages took). First call RememberFact with list=true;
confirm the held facts this run showed to hold, then remember at most 3 NEW facts you can verify now, each one line
with its evidence. Never task details, claims about a competitor's product, guesses or secrets.
ANSWER (this shape, your values): {"remembered":["curl reaches harvey.ai from the sandbox (checkout webCodes harvey 200)"]}
