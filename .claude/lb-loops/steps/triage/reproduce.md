# legal-brain-triage-loop: reproduce

GOAL: Reproduce the reported bug ONCE, as it was reported. Change no code.

READ:
- FACTS in your prompt: the report and qaUser. "from FACTS" means a value there.
- `.claude/lb-loops/references/sandbox.md`: the rules named below (SIGN IN, SETUP, DEV SERVER, CHECK A SCREEN, USERS, QA DATA, ALWAYS).
- `.claude/lb-loops/qa-users.json`.
- The `who_may:` line in the front matter of each prd/ page in bookPages from FACTS.

DO:
1. Do ALWAYS. Never push, never open a PR, never change app code.
2. Pick the user: match who_may to `bookActors` in qa-users.json by its "pick" rule.
3. IF no page has who_may: the user is qaUser from FACTS.
4. Do SIGN IN as that user. It is the FIRST command of this step.
   `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <secret>` with secrets ["<secret>"].
5. Do SETUP.
6. Pick the env from where.env in FACTS:
   a. QA: use the local dev server http://127.0.0.1:5173. It proxies to QA.
   b. UAT or ChargePoint: look only. Never change data there.
7. IF a later check stops answering: run `. .loop/env.sh; bash .loop/dev.sh <route>` (DEV SERVER).
8. Write the report's steps as clicks and typing in `.loop/steps/repro.mjs`:
   `export default async (page) => { /* clicks and typing */ }`
9. Run it once (CHECK A SCREEN):
   `. .loop/env.sh; node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> repro/1 --steps .loop/steps/repro.mjs`
10. Copy what pw-check printed:
    a. screenshots: its screenshot path.
    b. console: its console errors.
    c. calls: its failed requests, with url and status.
    d. automation and runId of a call: from the request when shown, else "".
11. reproduced true: the page showed what the report says went wrong.
12. reproduced false: it worked as expected, or you could not run the steps.
13. Do QA DATA: delete every record you made. Name each in summary.
14. Each thing you could not run goes in notRun, with one of these reasons:
    a. "no browser in the sandbox"
    b. "add the AI Factory secret <name>"
    c. "fix the password of the AI Factory secret <name>"
    d. "needs QA publish" (the change is not on QA yet)
    e. "session expired"
    f. the BLOCKED line pw-login printed
15. stop: true only when SETUP is not green. Put its failed text in summary.

ANSWER (only this JSON, these keys, your values):
{"summary":"Reproduced locally as lb-qa-lawyer (who_may actor.lawyer): no button after upload","reproduced":true,"screenshots":[".loop/proof/repro/1.png"],"calls":[{"url":"/api/automations/run","status":500,"automation":"6af8d0da","runId":"r_123"}],"console":["TypeError: cannot read 'status' of undefined"],"notRun":[],"stop":false}

STOP: answer after ONE reproduction. Never fix anything. Never sign in again mid-step.
