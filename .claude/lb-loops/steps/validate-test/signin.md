# legal-brain-validate-test-loop: signin

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Sign in each QA test user this run needs on the local dev server. Later steps reuse the saved sessions.
READ: Secrets from FACTS (the AI Factory secret names, one per test user).

DO:
1. Sign in FIRST, before any other command (sandbox rule 12a). Per name in Secrets, ONE Bash command with secrets ["<name>"]:
   `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <name>`. It saves .loop/auth/<name>.json.
2. Read each command's one JSON line:
   a. ok: signed in.
   b. Not ok, a missing secret or a 401: never try another user (rule 13). Put it in failed with the line's reason.
      Secret missing or wrong: add "add the AI Factory secret <name>".
3. Run nothing else. Print no value, only names.

ANSWER (this shape, your values):
{"signedIn":["lb-qa-legal-admin","lb-qa-lawyer"],"failed":[{"secret":"lb-qa-requester","reason":"401: add the AI Factory secret lb-qa-requester"}],"stop":false}

STOP: no secret signed in at all: answer "stop": true with the reasons in failed.
