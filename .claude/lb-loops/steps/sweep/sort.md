# legal-brain-sweep-loop: sort

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Sort ONE person's open Legal Brain tickets: build, triage, pm, fixed or skipped.
READ:
- .loop/context/open-prs.tsv, branches.txt, main-log.txt if they exist. Missing: write "open PRs not checked" in summary.
- The prd/ pages each kept ticket touches; prd-work/pm/answers.md.
DO:
1. Keep or skip each ticket. Ask IN ORDER; the FIRST yes wins.
   a. Not assigned to the person (email or display name)? -> drop it, no row.
   b. Status In Dev, Dev Review, In QA or later? -> skipped "in dev"
   c. Status not in the list, Awaiting Customer, or Dev Blocked with no person comment since? -> skipped "status"
   d. A parent (has sub-issues) or a research ticket? -> skipped "parent"
   e. Kind not in kinds? -> skipped "kind"
   f. Its key is in the task or inputs of a RUNNING, QUEUED, WAITING or NEEDS_HUMAN run? -> skipped "run going <runId>"
   g. Its key (any case) is in open-prs.tsv or branches.txt? -> skipped "open PR <#n or branch>"
2. Route each kept ticket. Ask IN ORDER; the FIRST yes wins.
   a. A merged commit or a fixed duplicate covers it? -> route "fixed". proof = that commit or ticket.
   b. Any of these? -> route "pm"
      - the book and PM answers leave the behaviour open;
      - the description is empty or unclear;
      - it is a one-way door: stored data shape, messages to real people, people part way through,
        deleting data, money, law, privacy, permissions.
   c. Status QA Rejected, UAT Rejected or Reopened, or a bug whose cause is not plain from the code? -> route "triage"
   d. Otherwise -> route "build". brief = what to change and the book ids, in 1 to 3 sentences.
3. For route "pm":
   - questions = every open question.
   - askedBefore true when a comment starting "🤖 legal-brain-sweep-loop" asks a question still unanswered.
   - pm = "Apoorva Ankit" unless the ticket names another PM.
ANSWER (only this JSON, exactly these keys):
{"tickets":[{"key":"LB-912","id":"e_6b0c11aa","title":"Send button hidden","status":"QA Rejected","route":"triage","brief":"Button hides after a 2nd upload; book intake-documents.send says it shows.","questions":[],"askedBefore":false,"pm":"Apoorva Ankit","proof":""}],"skipped":[{"key":"LB-905","why":"open PR #1001"}],"summary":"1 kept, 1 skipped"}
STOP: no stop key. No ticket kept: tickets [] and say so in summary.
