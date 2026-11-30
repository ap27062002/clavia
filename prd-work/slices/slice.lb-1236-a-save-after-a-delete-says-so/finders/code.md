---
finder: code
slice: slice.lb-1236-a-save-after-a-delete-says-so
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the words are picked by matching the automation's sentence, which the automation owns | if `LB \| playbook.edit` rewords "No playbook found with key" or "is not on this playbook", the sheet falls back to the raw sentence with no error; the unit test pins today's two sentences, so a reword shows only in a browser check | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "No playbook found with key" |
| code.2 | noteSaveError feeds more than the banner: saveErrorRef is what saveNow, the Publish dialog, the chat turn's flush and sign out read | mapping inside noteSaveError changes the words all of them get; the Publish dialog throws the sentence as its error and sign out only checks it is not empty, so both still work, but the chat turn now says the playbook was deleted instead of the key | fe:clavia/playbooks/usePlaybookEditor.ts "const saveErrorRef = useRef<string \| null>(null)" |
| code.3 | the banner's retry line is decided from the words alone (saveCanBeRetried compares with PLAYBOOK_DELETED) | a playbook that is gone must never ask for another edit, yet every other refusal (not the owner, archived, a blank name) keeps the retry line; the check must stay an exact match so no other sentence loses it | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Your changes are still on screen — edit again to retry." |
| code.4 | after a refused save the sheet keeps the draft dirty and reads the records again, so the next keystroke tries the same save and is refused again | the deleted-playbook words must come back the same on every later try, and the typing must still not be re-seeded away; the fix only changes words, so both stay as built | fe:clavia/playbooks/usePlaybookEditor.ts "dirtyRef.current = true" |
