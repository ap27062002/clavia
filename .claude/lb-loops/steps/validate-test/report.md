# legal-brain-validate-test-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Say in plain lines what this run found. Read-only.
READ: FACTS (this run's values), and the run's report.md at Report file from FACTS when it exists.

DO:
1. First line: planned, pass, fail (code), fail (book), pm findings, not run; and the PR url from FACTS or why there is none.
2. Then the worst 10 failures, one line each: severity, title, case id. Then not-run reasons with counts, and the
   test users that could not sign in ("add the AI Factory secret <name>").
3. Say nothing a step did not show. A skipped step is "not run", never "passed". Evidence files live only in the sandbox; say so.

ANSWER (this shape, your values):
{"report":"48 planned: 31 pass, 10 fail (code), 2 fail (book), 1 pm finding, 4 not run; PR https://github.com/unify-apps/legal-brain/pull/971.\nWorst:\n- High: ...\nNot run: 4 actor missing (lb-qa-requester)."}

STOP: none. Always answer.
