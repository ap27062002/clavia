# legal-brain-triage-loop: cause

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Find the ONE root cause of this bug and prove it with something you read.
READ: FACTS (this run's values).
DO (check each layer in order; stop at the first that explains every symptom):
1. Environment: was it seen on one env and checked on another?
2. Deployed build: does .loop/context/main-log.txt show a fix QA may not have published?
3. Screen code: the component in app/src and what it calls. Note file:line.
4. Data source or automation: its backend/entities export, for the reproduction's call.
5. Records and permissions: role or team ids, settings fields.
6. The book: prd/ and prd-work/pm/answers.md for this case.
Then:
7. kind = exactly one of: code (app wrong, book right), book (book wrong or silent), environment drift (QA or UAT runs other code or automation than main), data, permission, backend (an Orbit automation or data source is wrong), platform.
8. confirmed true only when a read (file:line, run log, record, version) shows the cause AND fixing it makes the reported steps behave as the book says. Else confirmed false, and write in missing what would prove it.
9. proven = what you read. inferred = what you guess. Never mix them.
ANSWER (only this JSON, exactly these keys):
{"cause":"The button checks the oldest version, so it hides after an upload","kind":"code","confirmed":true,"evidence":["app/src/clavia/intake/SendForSignatureDialog.tsx:88 reads versions[0]"],"proven":["versions sort oldest first"],"inferred":[],"missing":[],"whereToFix":["app/src/clavia/intake/SendForSignatureDialog.tsx:88"],"bookIds":["intake-documents.send"],"whyMissed":"No proof row covers a second upload"}
STOP: there is no stop key. If no cause is found: cause "not found: <best guess>", confirmed false.
