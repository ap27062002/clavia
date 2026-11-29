# legal-brain-generate-test-loop: review

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Be the fresh reviewer of every case file the generate step wrote. You did not write them.
READ: .claude/lb-loops/references/qa.md, and ".claude/commands/lb-generate-test-loop.md", part "Stage 3". That part is the rule book.

DO:
1. For each feature in Written from FACTS, read its case file against the same book pages and do only the four things of Stage 3:
   cut, sharpen, fix the oracle, fill a hole. Never add behaviour the book does not hold.
2. `. .loop/env.sh; python3 .claude/lb-loops/scripts/qa_cases.py check --feature <feature>`; fix what it prints.
3. Write .loop/qa-gen/<feature>.review.md: what you cut, sharpened, re-oracled, filled.
4. Commit per feature: `git add prd-work/qa/cases && git commit -q -m "lb-qa: review <feature>"`. No change: no commit.

ANSWER (this shape, your values):
{"reviewed":[{"feature":"feat.playbooks-list","cut":3,"sharpened":5,"reoracled":1,"filled":2}],"stop":false}

STOP: none. A feature you cannot finish: leave its file as the generate step left it and say so in its entry ("cut":0 and a "note").
