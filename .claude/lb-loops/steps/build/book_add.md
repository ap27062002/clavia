# legal-brain-build-loop: book_add

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Add the rule the ticket asks for to the book, as an open PM question. Book only: change nothing in app/ or backend/.
READ: .claude/lb-loops/references/recipes/book-edit.md; the prd/ page in the decision's bookIds; prd/data/answers.json.
DO:
1. Follow book-edit.md Case 1. Add ONE rule on that page:
   - Its words: the decision's proposal.
   - It is not decided: status unknown.
   - One question for the PM with options. The ticket's way is recommended.
   - Source: the ticket key.
2. Run `python3 .claude/skills/write-prd/book/scripts/build.py prd`.
3. Run `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`. It must show 0 blocking.
4. `git add prd prd-work`, then `git commit -m "LB-<n>: ask PM about <what> (<rule id>)"`.
ANSWER (this shape, your values):
{"summary":"Added request.filter.r.keep-on-reload as an open PM question.","files":["prd/part-4-requests/feature-request-list.md"],"ruleIds":["request.filter.r.keep-on-reload"],"stop":false}
STOP: stop true, summary = the reason, when the rule clashes with another rule or check.py stays blocking.
