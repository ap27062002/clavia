# legal-brain-sweep-loop: dispatch

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
This step's job is to start child loop runs with Start Loop Run. That is not handing work to an agent.
GOAL: Start one child loop run per build or triage ticket. Never wait for a run.
READ: Tickets in FACTS.
DO:
1. Take tickets with route "build" or "triage", in list order. Start at most <max from FACTS>.
   Each one after that: notStarted, why "over max".
2. Route "pm" or "fixed": start nothing, add no row.
3. task = "Atlas ticket <key>: <title> (https://atlas.unifyapps.com/issue/<key>/details), status <status>\n\n<brief>\n\nStarted by legal-brain-sweep-loop run <runId from FACTS> for <assignee from FACTS>"
4. build: Start Loop Run with loopId "e_6b0b103709ddfd3dc5532c86", task, inputs {"task":<task>,"key":"<key>","kind":"bug" or "feature","dryRun":"false"}.
5. triage: Start Loop Run with loopId "e_6b0b0a6ad8aa736e989a349b", task, inputs {"task":<task>,"key":"<key>","mode":"qa","dryRun":"false"}.
6. kind: "bug" when the brief describes a fault, else "feature".
7. Pass only loopId, task and inputs. Never put wait, scope or repository inside inputs.
8. Refused: fix what the reason names and call once more. Still refused: notStarted with the reason.
ANSWER (only this JSON, exactly these keys):
{"started":[{"key":"LB-912","loop":"legal-brain-triage-loop","runId":"e_6b0d22bb","runUrl":"https://<the link Start Loop Run returned>"}],"notStarted":[{"key":"LB-930","why":"over max"}]}
STOP: nothing to start: {"started":[],"notStarted":[]}.
