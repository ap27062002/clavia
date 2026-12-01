# legal-brain-research-loop: pr_text

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write the pull request title and body for the one research file. Read-only.
READ: the file at File from FACTS.

DO:
1. Title: plain words, under 70 characters.
   - Ticket key from FACTS not empty: "<LB-n>: research <what>".
   - Else: "research: <what>".
2. Body, in this order:
   - "## What changed": "One research file: <path>. No book, app or backend change."
   - "## Book ids": the feature and rule ids from Our side in FACTS.
   - "## Not a PM source": "Nothing here decides a rule. Its questions go to the PM; only PM answers reach the book."
   - "## Summary": the file's Summary part, as it is.
   - "## Questions for the PM": each question's first line, numbered.
   - "## Slice path": "None: research only, no app/ or backend/ change."
3. Last line, exactly: 🤖 Generated with AI Factory legal-brain-research-loop

ANSWER (this shape, your values):
{"title":"LB-1434: research a clause library","body":"## What changed\nOne research file: prd-work/research/2026-11-29-clause-library.md. No book, app or backend change.\n\n...\n\n🤖 Generated with AI Factory legal-brain-research-loop"}

STOP: none. Always answer.
