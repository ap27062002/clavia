# legal-brain-triage-loop: report

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Write ONE plain-words report of this triage.
READ: FACTS (this run's values).
DO:
1. Write these lines, short sentences, "did not run" for a step that is empty:
Reported: ... / Settled: ... / Reproduced: ... / Root cause: ... (class, confirmed yes or no) / Why missed: ... / Similar: ... / Next: ...
2. Next: for build, the build run link, or "no build run started" when there is none. For stop, who acts next and the one question.
3. When dryRun is "true": say no build run was started and no comment was posted.
4. A drafted Slack reply goes last, marked "Draft, not sent". This loop sends no Slack message.
5. Never claim a fix, deploy or message was done.
ANSWER (only this JSON, exactly these keys; copy kind, route and slackReply from FACTS as given):
{"report":"Reported: LB-912, no Send for signature button after upload on QA.\nSettled: no.\nReproduced: yes, local dev server as lawyer.\nRoot cause: SendForSignatureDialog.tsx:88 reads the oldest version (code, confirmed).\nWhy missed: no proof row for a second upload.\nSimilar: CompareDialog.tsx:41, same fix.\nNext: build run started: <link>.","kind":"<kind from FACTS>","route":"<route from FACTS>","slackReply":"<slackReply from FACTS>"}
STOP: no stop key. Always answer, even when most steps did not run.
