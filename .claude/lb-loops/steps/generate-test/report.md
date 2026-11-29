# legal-brain-generate-test-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Say in a few plain lines what this run did. Read-only.
READ: FACTS (this run's values).

DO:
1. First line: how many cases for which features, and the PR url from FACTS, or why there is no PR (dry run, check not at 0, nothing changed).
2. Then: features not done and why; the book holes (one line each, "<feature>: <what the book does not say>"); the stale count.
3. Say nothing a step did not show. A step that was skipped is "not run", never "passed".

ANSWER (this shape, your values):
{"report":"310 cases for 5 Playbooks features; PR https://github.com/unify-apps/legal-brain/pull/970.\nNot done: none.\nBook holes:\n- feat.playbooks-list: ...\nStale: 39."}

STOP: none. Always answer.
