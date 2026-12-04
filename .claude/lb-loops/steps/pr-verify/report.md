# legal-brain-pr-verify-loop: report

GOAL: Write ONE plain-words report of this run.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- This step is read-only. Run no commands. Never write a secret, cookie or token.

DO:
1. Pick the kind of run. Take the FIRST that holds:
   a. REBASE: Verify is "false" (rebase only). Go to step 2.
   b. FULL: anything else. Go to step 3.
2. REBASE. Review, checks, merge and the ticket are skipped by design. Never list them as missing.
   a. First line, the FIRST that holds:
      - Refresh notOpen is true: "PR is merged or closed".
      - Refresh upToDate is true: "already up to date".
      - Refresh push pushed is true: "rebased PR #<n> (<Refresh push sha>) on <base>, pushed".
      - Refresh pushed is true: "rebased PR #<n> (<Refresh sha>) on <base>, pushed".
      - Refresh dryRun is true: "rebased PR #<n> on <base>, merged locally only (dry run)".
      - Else: "not rebased", and the reason.
   b. Then: the files settled by script (from the Refresh log).
   c. Then: the files Settle settled, and how.
   d. Then: Refresh push: pushed, its sha, or its error.
   e. Go to step 5.
3. FULL. First line: "merged", "not merged" or "no PR", and the one-line reason.
   a. Say "merged" only when Merged shows merged true.
4. FULL. Then one part each:
   a. Rebuild: kind, one commit on which base, its conflicts, and whether Resolve settled them.
   b. Checks (Checks after resolve when set): book, types, tests, and what fails on the base too.
   c. Review: pass or not, what it checked, its problems and PM questions.
   d. Merged: pushed, merged, sha, or its error.
   e. The ticket: status move, comment, description block.
   f. Claim a ticket change only when its output in FACTS shows it worked.
5. A step with no output in FACTS did not run. Say so, unless step 2 says it is skipped by design.
6. merged in your answer: true only when Merged shows merged true.

ANSWER (this shape, your values):
{"report":"merged PR #950 (a1b2c3d): rebuilt as one commit on main, checks green, review passed; LB-123 moved to In QA with a comment.","merged":true,"pr":"https://github.com/unify-apps/legal-brain/pull/950"}

STOP:
- None. Always answer.
- Never claim a merge, push or ticket change that FACTS does not show.
