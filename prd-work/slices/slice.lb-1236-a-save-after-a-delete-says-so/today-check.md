---
slice: slice.lb-1236-a-save-after-a-delete-says-so
kind: today-check
checker: lb-1236-checker
made_at: 2026-11-28T14:40:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a save after a delete shows the automation's inside key

Sample from `check.py --sample`: t.03, t.04, t.06, t.07 (4 of 7 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | usePlaybookEditor.ts line 289 (285 on origin/main) has the quote inside flush's catch. On origin/main, noteSaveError (lines 147-150) did `saveErrorRef.current = message` and `setSaveError(message)` with no change to the words. callable.ts line 142: failureMessage returns the REFUSED_PREFIX sentence from rootCauseMessage or output.message, else payload.message, so the automation's "Refused: No playbook found with key <key>. Nothing was written." reaches the banner as is |
| t.04 | yes | yes | yes | origin/main PlaybookArtifact.tsx line 684: `{saveError} Your changes are still on screen — edit again to retry.` with no condition, so every refusal, a deleted playbook too, got the retry line. The words are still in the file at line 687, now behind saveCanBeRetried |
| t.06 | yes | yes | yes | the clause refusal goes through the same catch (usePlaybookEditor.ts line 289). The edit automation 6ae9162c9be7ac5b0797fb4b_29.json (the only and highest saved version) answers "Clause ' + key + ' is not on this playbook. Nothing was written." in its op checks, so the banner showed that sentence plus the retry line, not "This change could not be saved." |
| t.07 | yes | yes | yes | usePlaybookEditor.ts line 137 has the quote; saveErrorRef is read by sign out's registerUnsavedWork (line 359), the playbook chat's flush through registerPlaybookEditor (line 373) and saveNow (line 382). PublishPlaybookDialog.tsx lines 261-262 throw the sentence as an Error; chatStore.ts line 99 reads editor.flush()'s failure |
