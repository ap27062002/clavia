# legal-brain-validate-test-loop: pr_text

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write the pull request title and body for the run history (the run's summary.json and the new findings lines). Read-only.
READ: FACTS (this run's values); the run's report.md at Report file from FACTS.

DO:
1. Title: "lb-qa: run <run name> (<pass> pass, <fail> fail, <not-run> not run)".
2. Body, in this order:
   - "## What changed": the run's summary.json and the PM findings it added to prd-work/qa/findings.md. No app code, no book page.
   - "## Run": scope, app address and commit, tenant qa, who it signed in as (names only).
   - "## Worst failures": up to 10 lines from report.md: severity, title, case id.
   - "## Not run": the reasons and counts, and the users missing ("add the AI Factory secret <name>").
   - "## Book ids": none.
   - "## Slice path": "None: QA run history only, no app/ or backend/ change."
3. Last line, exactly: 🤖 Generated with AI Factory legal-brain-validate-test-loop

ANSWER (this shape, your values):
{"title":"lb-qa: run 2026-11-29-1400 (31 pass, 12 fail, 5 not run)","body":"## What changed\n...\n\n🤖 Generated with AI Factory legal-brain-validate-test-loop"}

STOP: none. Always answer.
