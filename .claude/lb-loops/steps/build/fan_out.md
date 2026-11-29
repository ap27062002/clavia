# legal-brain-build-loop: fan_out

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it.
Never push, never open a PR. Never print a secret, cookie or token.
Starting child loop runs with Start Loop Run is this step's job. It is not handing work to an agent.
GOAL: Start one child build run per lane of the parent plan, all at once, on the shared part. Never wait for a run.
READ: FACTS.

DO:
1. base for every child:
   - Parent plan foundation is true and CI from FACTS is green: "chore/loop-<runId from FACTS>" (this run's PR branch).
   - Otherwise (no shared part, or it was not built: build stopped, verdict not solvable, or CI red): Parent plan base. Empty: "main".
     When the shared part was not built, add to each task: "Shared part: not built (<why, from FACTS>). Build what this ticket needs on main; reuse code that exists."
     and leave out the "It is already built" sentence.
2. Build runs from FACTS lists runs of this loop. A lane whose first key already has a RUNNING or PENDING run: start nothing, notStarted with why "already running <runId>".
3. For each other lane, start ONLY its first key. Each later key in that lane: notStarted, why "waits for <first key>: run the parent again after it merges".
4. task for a key, from its row in Sub tickets from FACTS:
   "Atlas ticket <key> (https://atlas.unifyapps.com/issue/<key>, team Legal BRAIN): <title>\n\n<description>\n\nParent: <parent key>. Design: <Parent plan design, or none>.\nShared part: <base>. It is already built: build on it, never build it again."
   With Foundation PR from FACTS: add "Shared part PR: <its url>." on the last line.
5. kind: the row's Type field: Bug -> "bug", anything else -> "feature".
6. dryRun from FACTS is "true": start nothing. Put every lane's first key in notStarted with why "dry run: would start with base <base>".
7. Otherwise Start Loop Run with loopId "e_6b0b103709ddfd3dc5532c86", task, inputs {"task":<task>,"key":"<key>","kind":<kind>,"change":"","dryRun":"false","qaUser":"<qaUser from FACTS>","base":"<base>"}.
   Pass only loopId, task and inputs. Never put wait, scope or repository inside inputs.
8. Refused: fix what the reason names and call once more. Still refused: notStarted with the reason.

ANSWER (only this JSON, exactly these keys):
{"base":"chore/loop-e_6b0e11aa","started":[{"key":"LB-1437","runId":"e_6b0e22bb","runUrl":"https://<the link Start Loop Run returned>"}],"notStarted":[{"key":"LB-1439","why":"waits for LB-1438: run the parent again after it merges"}]}
STOP: no lanes: {"base":"","started":[],"notStarted":[]}.
