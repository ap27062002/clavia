# legal-brain-triage-loop: route

GOAL: Decide where this bug goes, "build" or "stop", and write what the next one needs. Change nothing.

READ:
- FACTS in your prompt: the cause, the similar places and the Slack link. "from FACTS" means a value there.

DO:
1. You have no shell. Use the file tools only. Change no file.
2. A one-way door is a fix that touches any of: stored data shape, messages sent to real people,
   people part way through, deleting data, money, law, privacy, permissions.
3. Ask these questions in order. The first yes wins. Then stop asking.
   a. confirmed in FACTS is not true? route "stop", who "reporter".
   b. kind is "environment drift"? route "stop", who "QA move".
   c. kind is "backend", "platform" or "data"? route "stop", who "backend Naman Kumar".
   d. kind is "permission" (a one-way door)? route "stop", who "PM Apoorva Ankit".
   e. The fix needs a PM decision? route "stop", who "PM Apoorva Ankit".
   f. The fix is a one-way door? route "stop", who "PM Apoorva Ankit".
   g. None of these (kind is "code" or "book"): route "build", who "legal-brain-build-loop".
4. You are unsure at any question: route "stop". The loop never decides a one-way door.
5. IF route is "build": brief holds, in this order:
   a. the cause and its proof;
   b. the files and lines to change;
   c. the book ids;
   d. the similar places with sameFix true;
   e. how to reproduce;
   f. the fixed behaviour.
   The build loop starts from the brief with no re-debugging. question is "".
6. IF route is "stop": brief is "". question is the one question for who.
7. reason: one sentence.
8. slackReply: a short plain-words draft for the reporter when FACTS has a Slack link. No link: "".
   It is a draft. Nothing is sent.

ANSWER (only this JSON, these keys, your values):
{"route":"build","reason":"Confirmed code error; the book is right","brief":"Cause: SendForSignatureDialog.tsx:88 reads versions[0], the oldest. Change: read the newest there and in CompareDialog.tsx:41. Book: intake-documents.send. Reproduce: upload a second version. Fixed: the button shows.","who":"legal-brain-build-loop","question":"","slackReply":""}

STOP: route is exactly "build" or "stop". There is no stop key.
