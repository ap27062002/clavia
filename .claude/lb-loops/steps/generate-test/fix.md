# legal-brain-generate-test-loop: fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Make `qa_cases.py check` over the whole store print errors=0.
READ: Check from FACTS (the error lines), .claude/lb-loops/references/qa.md.

DO:
1. Fix each error line in its case file: a quote that is not on the page it names gets the page's own words, or the case
   becomes status "stale" with a stale_reason; an id, state or field the schema refuses gets the right one.
2. A case you cannot fix in two tries: remove it, and name it in removed.
3. `. .loop/env.sh; python3 .claude/lb-loops/scripts/qa_cases.py check` until errors=0.
4. `git add prd-work/qa/cases && git commit -q -m "lb-qa: check fixes"`.

ANSWER (this shape, your values):
{"errors":0,"fixed":4,"removed":["qa.flow.x.y"],"stop":false}

STOP: errors still above 0 after your fixes: answer with the count and "stop": true.
