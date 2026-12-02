# legal-brain-generate-test-loop: pr_text

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write the pull request title and body for the case store change. Read-only.
READ: FACTS (this run's values).

DO:
1. Title: "lb-qa: cases for <scope> (<n> cases)". scope = Scope from FACTS. n = total of Generated from FACTS.
2. Body, in this order:
   - "## What changed": the case store (prd-work/qa/cases/), inventory.json, callmap.json, state.json, INDEX.md, coverage.md.
     No app code, no book page.
   - "## Cases": table, one row per feature: feature | ui | flow | access | api | total | review (cut, sharpened, re-oracled, filled).
   - "## Book holes": Holes from FACTS, one line each, as given. None: "none".
   - "## Not done": features not written and why. None: "none".
   - "## Stale": the stale count from Stamp in FACTS.
   - "## Book ids": none.
   - "## Slice path": "None: the QA case store only, no app/ or backend/ change."
3. Last line, exactly: 🤖 Generated with AI Factory legal-brain-generate-test-loop

ANSWER (this shape, your values):
{"title":"lb-qa: cases for part-2-playbooks (310 cases)","body":"## What changed\n...\n\n🤖 Generated with AI Factory legal-brain-generate-test-loop"}

STOP: none. Always answer.
