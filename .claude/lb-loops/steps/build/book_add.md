# legal-brain-build-loop: book_add

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Add the rule the ticket asks for to the book as an open PM question. Book only: change nothing in app/ or backend/.
READ: .claude/skills/write-prd/SKILL.md; the prd/ page in the decision's bookIds; prd-work/pm/answers.md.
DO:
1. Through .claude/skills/write-prd, add ONE rule on that page with the decision's proposal. It is not decided: status unknown, and one question for the PM with options, the ticket's way recommended. Source: the ticket key.
2. Run `python3 .claude/skills/write-prd/book/scripts/build.py prd` and `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`: 0 blocking.
3. `git add prd prd-work`, then `git commit -m "LB-<n>: ask PM about <what> (<rule id>)"`.
ANSWER (this shape, your values):
{"summary":"Added request.filter.r.keep-on-reload as an open PM question.","files":["prd/part-4-requests/feature-request-list.md"],"ruleIds":["request.filter.r.keep-on-reload"],"stop":false}
STOP: stop true, summary = the reason, when the rule clashes with another rule or check.py stays blocking.
