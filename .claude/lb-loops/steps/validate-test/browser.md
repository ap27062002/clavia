# legal-brain-validate-test-loop: browser

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Run every case of the browser shard against the local dev server and write one result file per case.
READ: .claude/lb-loops/references/qa.md, ".claude/commands/lb-validate-test-loop.md" part "Stage 2" (the rule book for this step),
the header of .claude/lb-loops/scripts/qa_browser.mjs (its commands), the shard file and Actors from FACTS.

DO:
1. You are the only worker: no subagents (sandbox rule 2). App address: http://127.0.0.1:5173 (`bash .loop/dev.sh /` when it stops answering).
2. One browser session per actor: its FIRST command is
   `. .loop/env.sh; node .claude/lb-loops/scripts/qa_browser.mjs --session b-<actor> --state <state file of that actor from Actors> login-state http://127.0.0.1:5173`.
   Every later command of the session: `. .loop/env.sh; node .claude/lb-loops/scripts/qa_browser.mjs --session b-<actor> <command> ...`.
   An actor with no state file: every case of that actor is not-run "actor missing: <actor>".
3. Run the shard's cases in its order (flow happy first, then flow, access, ui), each exactly as written, by every rule of
   Stage 2: named test data, one read per expected part, evidence on every fail (screenshot to <run>/evidence/<case-id>.png,
   console --errors, network --failed), the verdict and class rules, never fix anything, 4 minutes per case.
4. Write <run>/results/<case-id>.json after every case (schema: the header of .claude/lb-loops/scripts/qa_report.py).
5. Time: after 170 minutes in this step, write each case not reached as not-run "timed out: the run's browser time ran out".
6. Delete or archive every record the run made (sandbox rule 15) and close every session.

ANSWER (this shape, your values):
{"ran":48,"pass":31,"fail":12,"notRun":5,"dataMade":["QA test only - playbooks-list - 1"],"dataDeleted":["QA test only - playbooks-list - 1"],"odd":"","stop":false}

STOP: the app does not answer at all after dev.sh, or every session lands on /login: write every case not-run with that reason and answer "stop": true.
