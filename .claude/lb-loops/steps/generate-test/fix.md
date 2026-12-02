# legal-brain-generate-test-loop: fix

GOAL: Make `qa_cases.py check` over the whole case store print errors=0.

READ:
- FACTS in your prompt: Check holds the error lines.

DO:
1. Never ask in chat. Never push or open a PR. No other agents. Change files only in `prd-work/qa/cases/`.
2. Each error line names a case file and a case. Fix it in that file. Ask in order; the first yes wins:
   a. Is a quote not on the page it names? Use the page's own words, or set status "stale" with a `stale_reason`.
   b. Is an id, state or field refused? Use the right one. Copy the shape of `.loop/qa-gen/examples.json`.
   c. Anything else: change only the part the line names.
3. A case you cannot fix in two tries: remove it from its file. Put its id in removed.
4. Run `python3 .claude/lb-loops/scripts/qa_cases.py check`. Repeat DO 2 and 3 until it prints errors=0.
5. Commit: `git add prd-work/qa/cases && git commit -q -m "lb-qa: check fixes"`.

ANSWER (this shape, your values):
{"errors":0,"fixed":4,"removed":["qa.flow.playbooks-list.two-tabs-rename"],"stop":false}

STOP: errors still above 0 after your fixes: answer with the count and stop true.
