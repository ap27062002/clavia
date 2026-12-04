# legal-brain-research-loop: pr_text

GOAL: Write the pull request title and body for the one research file.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.
- The file at File from FACTS.

DO:
1. You have no shell. Use the file tools only. Change no file.
2. title: plain words, under 70 characters. Ask in order; the first yes wins:
   a. Is Ticket key from FACTS not empty? title "<LB-n>: research <what>".
   b. Otherwise: title "research: <what>".
3. body: these parts, in this order:
   a. "## What changed", then "One research file: <path>. No book, app or backend change."
   b. "## Book ids", then the feature and rule ids from Our side in FACTS.
   c. "## Not a PM source", then "Nothing here decides a rule. Its questions go to the PM; only PM answers reach the book."
   d. "## Summary", then the file's Summary part, as it is.
   e. "## Questions for the PM", then each question's first line, numbered.
   f. "## Slice path", then "None: research only, no app/ or backend/ change."
4. The body's last line, exactly: 🤖 Generated with AI Factory legal-brain-research-loop

ANSWER (this shape, your values):
{"title":"LB-1434: research a clause library","body":"## What changed\nOne research file: prd-work/research/2026-12-02-clause-library.md. No book, app or backend change.\n\n## Book ids\nfeat.templates-library, feat.templates-library.scope.insert\n\n## Not a PM source\nNothing here decides a rule. Its questions go to the PM; only PM answers reach the book.\n\n## Summary\n...\n\n## Questions for the PM\n1. Who may add or change a clause?\n\n## Slice path\nNone: research only, no app/ or backend/ change.\n\n🤖 Generated with AI Factory legal-brain-research-loop"}

STOP: none. Always answer.
