# legal-brain-validate-test-loop: browser

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Run every case of the browser shard against the local dev server. Write one result file per case.
READ: .claude/lb-loops/references/qa.md; ".claude/commands/lb-validate-test-loop.md" part "Stage 2" (the rule book for this step);
the header of .claude/lb-loops/scripts/qa_browser.mjs (its commands); the shard file; Actors from FACTS.

DO:
1. You are the only worker: no subagents (sandbox rule 2). App: http://127.0.0.1:5173. No answer: `bash .loop/dev.sh /`.
2. One browser session per actor.
   a. FIRST command: `. .loop/env.sh; node .claude/lb-loops/scripts/qa_browser.mjs --session b-<actor> --state <state file of that actor from Actors> login-state http://127.0.0.1:5173`.
   b. Every later command: `. .loop/env.sh; node .claude/lb-loops/scripts/qa_browser.mjs --session b-<actor> <command> ...`.
   c. An actor with no state file: each of its cases is not-run "actor missing: <actor>".
3. Run the shard's cases in its order (flow happy first, then flow, access, ui), each exactly as written.
   Keep every Stage 2 rule: named test data; one read per expected part; the verdict and class rules; never fix anything;
   4 minutes per case; evidence on every fail (screenshot to <run>/evidence/<case-id>.png, console --errors, network --failed).
4. After every case, write <run>/results/<case-id>.json (schema: the header of .claude/lb-loops/scripts/qa_report.py).
5. After 170 minutes in this step, write each case not reached as not-run "timed out: the run's browser time ran out".
6. Delete or archive every record the run made (sandbox rule 15). Close every session.

ANSWER (this shape, your values):
{"ran":48,"pass":31,"fail":12,"notRun":5,"dataMade":["QA test only - playbooks-list - 1"],"dataDeleted":["QA test only - playbooks-list - 1"],"odd":"","stop":false}

STOP: the app does not answer at all after dev.sh, or every session lands on /login:
write every case not-run with that reason and answer "stop": true.
