---
finder: code
slice: slice.lb-1233-two-copies-at-once
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The create's failure is the platform's, not ours (duplicate key error 11000 on the primary key). | A retry on every failure could hide another error. | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Read the keys in use again, now that another copy took the planned one" | closed: the retry runs once; a second failure answers "Refused: …" with nothing written, so another error still ends the copy |
| code.2 | The read back may not yet show the key the other run took. | The retry would pick the same key again. | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "the key the first create could not take counts as used" | closed: the lost key is added to the taken keys before the next free one is picked |
| code.3 | The clause keys and the version key are made from the playbook key. | A retry under a new key must rename them all, or the clauses land under the lost key. | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Pick the next free key, with -2, -3 and so on" | closed: the pick rewrites every planned clause row's clause_key and playbook, and the version key, to the new key; read back on QA: qa-test-only-lb-1233-race-2-c1 and qa-test-only-lb-1233-race-2-v1 |
| code.4 | The key read took every playbook, capped at 500; QA has more. | Every copy on QA was refused before the create, so the race could not even be reached. | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Read the keys already in use that start with the copy's key, so the new one is free" | closed: both key reads filter on keys that start with the copy's key (worked out once by the input check) |
| code.5 | One automation, two callers in the app (the list's Duplicate and the title menu's Clone). | Both read only `playbook_key` and `message` from the answer. | fe:clavia/playbooks/PlaybooksListScreen.tsx "if (result.playbook_key) flash(result.playbook_key)" | closed: the answer's shape is unchanged; a refusal is success false with a message, as before |
