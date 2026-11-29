# legal-brain-triage-loop: read

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Read one Legal Brain bug report in full and write down the facts.
READ:
- .claude/lb-loops/references/legal-brain.md, and the prd/ pages for the screen or action.
DO:
1. Read every source: the Atlas ticket with all comments and history, the whole Slack thread, every link.
2. List each source you could not read in notChecked (Atlas attachments often give 401). Never guess what it shows.
3. observed = what the person saw. expected = what they expected.
4. where = screen, env (QA, UAT or ChargePoint), user and role. QA Rejected means QA.
5. steps = what they did, in order.
6. bookPages = the prd/ files that cover this behaviour.
7. If the screen, the env or the steps are missing and no source has them: set stop true and needInfo.
ANSWER (only this JSON, exactly these keys):
{"summary":"No Send for signature button after upload","ticket":"LB-912","slack":null,"observed":"Button missing after upload","expected":"Button shows for the newest version","where":{"screen":"Request page, Documents","env":"QA","user":"lawyer, team Legal"},"steps":["Open a request","Upload final.docx"],"bookPages":["prd/part-4-requests/feature-intake-documents.md"],"notChecked":["screenshot.png (Atlas 401)"],"stop":false,"needInfo":null}
ticket is the LB key, or null when there is none. slack is the thread link, or null.
STOP: stop true only for DO 7. Then needInfo = {"ask":"the one question","why":"why the triage needs it","alreadyRead":"the sources you read"}. Otherwise stop false and needInfo null.
