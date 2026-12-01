# legal-brain-triage-loop: reproduce

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Reproduce the reported bug ONCE, as it was reported. Change no code.
READ: .claude/lb-loops/qa-users.json; who_may in the report's prd/ pages.
DO:
1. Obey sandbox.md rules 7 to 13.
2. User: match who_may to bookActors with the "pick" rule in qa-users.json. No who_may: use <qaUser from FACTS>.
3. Env:
   - QA: use the local dev server http://127.0.0.1:5173 (it proxies to QA).
   - UAT or ChargePoint: read only. Never change data.
4. Sign in FIRST, before any other command. The secret is refused after a long or background command.
   ONE command, run with secrets ["<secret>"]: `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <secret>`
   It starts the dev server and gets Chromium itself.
5. Only if a later check stops answering: `. .loop/env.sh; bash .loop/dev.sh <route>`
6. Write the report's steps in .loop/steps/repro.mjs: `export default async (page) => { /* clicks and typing */ }`.
7. Run: `. .loop/env.sh; node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> repro/1 --steps .loop/steps/repro.mjs`
8. Copy its screenshot, console errors and failed requests to screenshots, console and calls.
   automation and runId: from the request when shown, else "".
9. Delete every record you made. Name it in summary.
10. What you could not run goes in notRun. Use one of:
    - "no browser in the sandbox"
    - "add the AI Factory secret <name>"
    - "needs QA publish" (a change not on QA yet)
    - the pw-login BLOCKED line
ANSWER (only this JSON, exactly these keys):
{"summary":"Reproduced locally as lb-qa-lawyer (who_may actor.lawyer): no button after upload","reproduced":true,"screenshots":[".loop/proof/repro/1.png"],"calls":[{"url":"/api/automations/run","status":500,"automation":"6af8d0da","runId":"r_123"}],"console":["TypeError: cannot read 'status' of undefined"],"notRun":[],"stop":false}
reproduced false: you ran the steps and it worked as expected, or you could not run them (say why in notRun).
STOP: stop true only when setup is not green. Put its failed reason in summary.
