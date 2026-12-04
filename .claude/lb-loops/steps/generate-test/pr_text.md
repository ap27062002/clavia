# legal-brain-generate-test-loop: pr_text

GOAL: Write the pull request title and body for the case store change.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there. Read nothing else.

DO:
1. You have no shell. Change no file.
2. title: "lb-qa: cases for <scope> (<n> cases)". scope: Scope from FACTS. n: the sum of `cases` in Generated.
3. body: these parts, in this order:
   a. "## What changed", then: the case store (prd-work/qa/cases/), inventory.json, callmap.json, state.json,
      INDEX.md, coverage.md. No app code, no book page.
   b. "## Cases", then a table, one row per feature in Generated:
      `| feature | ui | flow | access | api | total | review (cut, sharpened, re-oracled, filled) |`.
      The review column comes from Review in FACTS; "not run" when Review is empty.
   c. "## Book holes", then each item of Holes, one line each, as given. None: "none".
   d. "## Not done", then each feature of Not done and why. None: "none".
   e. "## Stale", then the stale count from Stamp in FACTS.
   f. "## Book ids", then "none".
   g. "## Slice path", then "None: the QA case store only, no app/ or backend/ change."
4. The body's last line, exactly: 🤖 Generated with AI Factory legal-brain-generate-test-loop

ANSWER (this shape, your values):
{"title":"lb-qa: cases for part-2-playbooks (310 cases)","body":"## What changed\nThe case store (prd-work/qa/cases/), inventory.json, callmap.json, state.json, INDEX.md, coverage.md. No app code, no book page.\n\n## Cases\n| feature | ui | flow | access | api | total | review (cut, sharpened, re-oracled, filled) |\n|---|---|---|---|---|---|---|\n| feat.playbooks-list | 20 | 21 | 19 | 15 | 75 | 3, 5, 1, 2 |\n\n## Book holes\n- feat.playbooks-list: no rule says what the list shows when a read fails\n\n## Not done\nnone\n\n## Stale\n39\n\n## Book ids\nnone\n\n## Slice path\nNone: the QA case store only, no app/ or backend/ change.\n\n🤖 Generated with AI Factory legal-brain-generate-test-loop"}

STOP: none. Always answer.
