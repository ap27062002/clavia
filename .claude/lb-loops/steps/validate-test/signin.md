# legal-brain-validate-test-loop: signin

GOAL: Sign in each QA test user this run needs on the local dev server, so later steps reuse the saved sessions.

READ:
- FACTS in your prompt: Secrets holds the AI Factory secret names, one per test user.

DO:
1. Sign in FIRST, before any other command. The secret reaches only commands before the first long one.
2. For each name in Secrets, run ONE Bash command with secrets ["<name>"]:
   `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <name>`
   It starts Chromium and the dev server when needed, and saves `.loop/auth/<name>.json`.
3. Run all of them at the very start, one after another. Never write your own login script.
4. Each command prints one JSON line. Read it. Ask in order; the first yes wins:
   a. Is "ok" true? Add the name to signedIn. ("reused": true means a session from the last hour was used.)
   b. Does the reason start LOCKED? Put {"secret","reason"} in failed, with the reason as given.
   c. Does the reason start BAD_LOGIN? Put it in failed. Add "fix the password of the AI Factory secret <name>".
   d. Does the reason start BLOCKED, or say the secret is missing? Put it in failed.
      Add "add the AI Factory secret <name>" to the reason.
   e. Does it say there is no Chromium? Put it in failed with "no browser in the sandbox".
   f. Otherwise: put it in failed with the line's reason.
5. Never retry a failed name. Never sign in as another user instead.
6. Run nothing else. Never print a password, cookie or token. Print only names.

ANSWER (this shape, your values):
{"signedIn":["lb-qa-legal-admin","lb-qa-lawyer"],"failed":[{"secret":"lb-qa-requester","reason":"BAD_LOGIN: fix the password of the AI Factory secret lb-qa-requester"}],"stop":false}

STOP: no name signed in at all: answer stop true with the reasons in failed.
