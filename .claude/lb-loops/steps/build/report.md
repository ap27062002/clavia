# legal-brain-build-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write ONE plain-words report of this run. Read-only.
READ: only the facts above.
DO:
1. First line: the verdict and its one-line reason.
2. needs-pm, against-prd, missing-from-prd or needs-backend: the one question and who answers it, the book PR if one was opened, and whether the ticket comment and the move to Dev Blocked went through (Ticket note in FACTS; say plainly when they did not run or failed). Then end.
3. Built: each book gap and its question first, then what changed, the dev-server verification, regression, review and what was fixed, checks, the PR link, CI. Say plainly when CI is red, pending or not checked.
4. No PR opened: name the gate that stopped it (verify still failing, regression, review not fixed, checks, or dryRun) and what a person does next.
5. dryRun true: say no PR was opened.
6. Built with a PR: say whether the ticket got its comment, the PR link and its status move (Ticket note in FACTS).
7. Parent plan mode "parent": say whether a shared part was built (its PR) or already there (its base), then each sub-ticket started (key and run link) and each not started with why.
8. Never claim a merge or a deploy. Claim a ticket comment, link or move only when its output in FACTS shows it worked.
ANSWER (this shape, your values):
{"report":"solvable: Reset skipped the owner filter. Fixed in RequestFilters.tsx; 3 checks passed on the dev server; CI green.","verdict":"<verdict from FACTS>","pr":"https://github.com/unify-apps/legal-brain/pull/950"}
STOP: none. Always answer; pr is "none" when no PR was opened.
