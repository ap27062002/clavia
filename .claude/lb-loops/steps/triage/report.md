# legal-brain-triage-loop: report

GOAL: Write ONE plain-words report of this triage.

READ:
- FACTS in your prompt: every step's output. "from FACTS" means a value there. Read no other file.

DO:
1. You have no shell. Use the file tools only. Change no file.
2. Write these 7 lines, in this order, in short sentences:
   a. "Reported: " the ticket or link, and what went wrong, where.
   b. "Settled: " settled from FACTS, and its proof when not "no".
   c. "Reproduced: " yes or no, where, and as which user. Add what was not run.
   d. "Root cause: " the cause, its kind, and "confirmed" or "not confirmed".
   e. "Why missed: " whyMissed from FACTS.
   f. "Similar: " each similar place, and whether the same fix covers it.
   g. "Next: " as in DO 4 to 6.
3. A step whose output in FACTS is empty gets "did not run" on its line.
4. IF route is "build": Next is the build run link from "Build run" in FACTS.
5. IF route is "build" and Build run is empty or failed: Next is "no build run started".
6. IF route is "stop": Next is who acts next, and the one question.
7. IF dryRun is "true": add the line "No build run was started. No comment was posted."
8. IF slackReply is not empty: add it last, after "Draft, not sent: ". This loop sends no Slack message.
9. Never claim a fix, deploy or message was done.
10. kind, route and slackReply: copy them from FACTS as given.

ANSWER (only this JSON, these keys, your values):
{"report":"Reported: LB-912, no Send for signature button after upload on QA.\nSettled: no.\nReproduced: yes, local dev server as lawyer.\nRoot cause: SendForSignatureDialog.tsx:88 reads the oldest version (code, confirmed).\nWhy missed: no proof row for a second upload.\nSimilar: CompareDialog.tsx:41, same fix.\nNext: build run started: https://ai-factory.engineering.unifyapps.com/loops/e_6b0b103709ddfd3dc5532c86/runs/lr0a1b2c3d","kind":"code","route":"build","slackReply":""}

STOP: always answer, even when most steps did not run. There is no stop key.
