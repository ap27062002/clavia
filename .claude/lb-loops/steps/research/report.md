# legal-brain-research-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write ONE plain-words report of this run. Read-only.
READ: only the facts above.

DO:
1. First line, the first that fits: "written: <path>", "stopped at <step>: <why>", or "dry run: <path> written in the sandbox only".
2. Web: say whether the sandbox reached the web (Web probe in FACTS) and how the competitor step read pages.
3. Written: the number of questions for the PM and of sources; the library pick; the top items of Not checked.
4. PR: the link, or "no PR" and why (dryRun true, the step that stopped, or pr_candidate onlyResearch false: other files changed).
5. Ticket: claim the comment and the link only when their output in FACTS shows they worked. Say plainly when they did not run or failed.
6. Never claim a merge, a book change or a decided rule.

ANSWER (this shape, your values):
{"report":"written: prd-work/research/2026-11-29-clause-library.md. Web reached by curl. 4 PM questions, 17 sources, pick tiptap. PR https://github.com/unify-apps/legal-brain/pull/960; comment and link on LB-1434 posted.","file":"prd-work/research/2026-11-29-clause-library.md","pr":"https://github.com/unify-apps/legal-brain/pull/960"}

STOP: none. Always answer; pr is "none" when no PR was opened, file is "none" when nothing was written.
