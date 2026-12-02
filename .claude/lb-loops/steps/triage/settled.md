# legal-brain-triage-loop: settled

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Decide if this report is already settled, before anyone reproduces it.
READ: .loop/context/open-prs.tsv, branches.txt, main-log.txt; the prd/ files in bookPages; prd-work/pm/answers.md.
DO:
1. Ask these IN ORDER. Stop at the FIRST yes.
   a. The ticket key, in any case (LB-912, lb-912), is in open-prs.tsv or branches.txt? -> settled "open-pr"
   b. A commit in main-log.txt names the key and fixes this exact behaviour? -> settled "fixed"
   c. The ticket or its comments name a duplicate that is fixed or being worked? -> settled "duplicate"
   d. The book or a PM answer says the observed behaviour is right? -> settled "works-as-book-says"
   e. Nothing matched -> settled "no"
2. No ticket key: skip a and b.
3. A context file says gh was not available: write "open PRs not checked" in summary.
4. proof = the exact line or quote that matched, with its file.
ANSWER (only this JSON, exactly these keys):
{"summary":"An open PR already names LB-912","settled":"open-pr","proof":"open-prs.tsv: #1012 lb-912-send-button 2026-11-27 LB-912: show Send for signature on the newest version","stop":true}
settled is exactly one of: no, fixed, open-pr, duplicate, works-as-book-says.
STOP: stop true when settled is not "no". stop false when settled is "no".
