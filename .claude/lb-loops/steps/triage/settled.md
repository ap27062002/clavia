# legal-brain-triage-loop: settled

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Decide if this report is already settled, before anyone reproduces it.
READ:
- .loop/context/open-prs.tsv, branches.txt, main-log.txt.
- The prd/ files in bookPages, and prd-work/pm/answers.md.
DO (stop at the first check that matches):
1. Search open-prs.tsv and branches.txt for the ticket key in any case (LB-912, lb-912). Found: settled "open-pr".
2. Search main-log.txt for the key. A commit that fixes this exact behaviour: settled "fixed".
3. The ticket or its comments name a duplicate that is fixed or being worked: settled "duplicate".
4. The book or a PM answer says the observed behaviour is right: settled "works-as-book-says".
5. Nothing matched: settled "no".
- With no ticket key, skip checks 1 and 2.
- When a context file says gh was not available, write "open PRs not checked" in summary.
- proof = the exact line or quote that matched, with its file.
ANSWER (only this JSON, exactly these keys):
{"summary":"An open PR already names LB-912","settled":"open-pr","proof":"open-prs.tsv: #1012 lb-912-send-button 2026-11-27 LB-912: show Send for signature on the newest version","stop":true}
settled is exactly one of: no, fixed, open-pr, duplicate, works-as-book-says.
STOP: stop true when settled is not "no". stop false when settled is "no".
