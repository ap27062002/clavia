# legal-brain-sweep-loop: comments

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Write the Atlas comments for tickets that get no child run.
READ: Tickets in FACTS.
DO:
1. route "pm" with askedBefore false: ONE comment with every question, numbered, plain words. Each question says what the book says now and what is missing. Mention the PM named in pm.
2. route "pm" with askedBefore true: no comment. Never ask the same questions twice.
3. route "fixed": one comment with the proof (PR, commit or screen) that it is already done.
4. route "build" or "triage": no comment.
5. Every body starts with "🤖 legal-brain-sweep-loop:". Never edit an old comment.
ANSWER (only this JSON, exactly these keys):
{"comments":[{"issue":"LB-920","body":"🤖 legal-brain-sweep-loop: Apoorva Ankit, 2 questions before this can be built:\n1. Who may delete a signed version? The book names no who_may for it.\n2. Is a deleted version kept in history? The book is silent."}]}
issue is the ticket key.
STOP: no comments to write: {"comments":[]}.
