# legal-brain-pr-verify-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write ONE plain-words report of this run. Read-only.
DO:
1. First line: merged, not merged, or no PR, and the one-line reason.
2. Then, one part each:
   - Rebuild: kind, one commit on which base, conflicts and whether Review resolved them.
   - Checks: book, types, tests, and what fails on the base too.
   - Review: pass, what it checked, its problems and PM questions.
   - Merged: pushed, merged, sha, or its error.
3. Then what went on the ticket (status move, comment, description block). Claim one only when its output in FACTS shows it worked.
4. Never claim a merge that Merged in FACTS does not show. A step with no output did not run: say so.
5. Verify "false" (rebase only): the report is about the rebase alone; review, checks, merge and the ticket are skipped
   by design, so do not list them as missing. First line: "rebased PR #n (<sha>) on <base>, pushed", "already up to date",
   "PR is merged or closed", or "not rebased" with the reason. Then: the files settled by script (Refresh log), the
   files Settle settled and how, and Refresh push (pushed, sha, or its error). dryRun "true": say it merged locally only.
ANSWER (this shape, your values):
{"report":"merged PR #950 (a1b2c3d): rebuilt as one commit on main, checks green, review passed; LB-123 moved to In QA with a comment.","merged":true,"pr":"https://github.com/unify-apps/legal-brain/pull/950"}
STOP: none. Always answer.
