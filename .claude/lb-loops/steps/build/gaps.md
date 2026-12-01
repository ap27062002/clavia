# legal-brain-build-loop: gaps

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Gather every book gap this run found into one list. Read-only.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected".
DO:
1. Join them. The same screen and case appears once.
2. Drop a gap only when a prd/ row or PM answer does state that case. Name it in dropped with the row id.
3. hasGap true when any gap is left.
ANSWER (this shape, your values):
{"hasGap":true,"gaps":[{"screen":"/login","case":"500 with empty body","shows":"nothing","siblingsShow":"Forgot password and Update password show their own fallback words","why":"screen.login.error gives no words for no reason","question":"What does sign-in say when the platform gives no reason?","options":["Couldn’t sign in","Show nothing"],"recommended":"Couldn’t sign in"}],"dropped":[]}
STOP: none found: {"hasGap":false,"gaps":[],"dropped":[]}.
