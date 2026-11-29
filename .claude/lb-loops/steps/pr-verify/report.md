# legal-brain-pr-verify-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write ONE plain-words report of this run. Read-only.
DO:
1. First line: merged, not merged, or no PR, and the one-line reason.
2. Then each gate from Judge: pass or fail, why.
3. Then what went on the ticket: status move, comment, description block. Claim one only when its output in FACTS shows it worked.
4. Never claim a merge that Merged in FACTS does not show.
ANSWER (this shape, your values):
{"report":"merged PR #950: every gate passed; LB-123 moved to In QA with a comment.","merged":true,"pr":"https://github.com/unify-apps/legal-brain/pull/950"}
STOP: none. Always answer.
