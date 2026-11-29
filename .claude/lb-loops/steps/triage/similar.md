# legal-brain-triage-loop: similar

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Find other places with the same kind of miss, so one build fixes them together.
READ: FACTS (this run's values).
DO:
1. Name the kind of miss in a few words, for example "reads the first version, not the newest".
2. Search app/src and backend/entities for the same pattern: same id, same data source, same helper, same mistake.
3. When kind is book: search prd/ for pages with the same gap.
4. If your tools can read Atlas, look for LB tickets with the same symptom. If not, skip it.
5. For each place: what it is, where (file:line, entity id or LB key), and sameFix true when the same change fixes it.
ANSWER (only this JSON, exactly these keys):
{"similar":[{"what":"Compare dialog also reads versions[0]","where":"app/src/clavia/intake/CompareDialog.tsx:41","sameFix":true}],"none":false}
STOP: nothing found: {"similar":[],"none":true}.
