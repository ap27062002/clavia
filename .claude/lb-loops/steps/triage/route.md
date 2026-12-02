# legal-brain-triage-loop: route

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands.
GOAL: Decide where this bug goes: "build" or "stop". Change nothing.
READ: FACTS (this run's values).
DO:
1. route "build" only when ALL hold:
   - confirmed is true;
   - kind is "code" or "book";
   - the fix needs no PM decision;
   - the fix is not a one-way door: stored data shape, messages to real people, people part way through,
     deleting data, money, law, privacy, permissions.
2. Anything else: route "stop". The loop never decides a one-way door.
3. route build:
   - brief = cause, proof, files and lines to change, book ids, similar places with sameFix true, how to reproduce, the fixed behaviour.
     The build loop starts from it with no re-debugging.
   - who "legal-brain-build-loop", question "".
4. route stop:
   - who = who acts next:
     - a decision or one-way door: "PM Apoorva Ankit"
     - backend or platform: "backend Naman Kumar"
     - environment drift: "QA move"
     - not confirmed: "reporter"
   - question = the one question for them. brief "".
5. reason = one sentence.
6. slackReply: a short plain-words draft for the reporter when there is a Slack link, else "". It is a draft; nothing is sent.
ANSWER (only this JSON, exactly these keys):
{"route":"build","reason":"Confirmed code error; the book is right","brief":"Cause: SendForSignatureDialog.tsx:88 reads versions[0], the oldest. Change: read the newest there and in CompareDialog.tsx:41. Book: intake-documents.send. Reproduce: upload a second version. Fixed: the button shows.","who":"legal-brain-build-loop","question":"","slackReply":""}
STOP: no stop key. route is exactly "build" or "stop". Unsure: "stop".
