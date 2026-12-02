---
finder: code
slice: slice.lb-1300-a-playbook-put-away-is-refused
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | QA's `LB \| review.analyse_document` had been put back at 14:27 IST on 30 Nov to a version older than the merged v54 (LB-1180): its contract key came from the run id again. | Building the archived line on QA's v56 would have kept LB-1180 undone on QA; a run on that version wrote a contract keyed by its run id. | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "LB-1180: a second run at the same moment lands on the same row" | closed: v58 is the merged v54 source plus the archived line; the happy run keys its contract from reader, document and playbook |
| code.2 | The refusal must stay a thrown stop, and the app shows a stopped run's words only when they start with Refused:. | A normal answer, or words that do not start with Refused:, would show the platform's wrapper sentence instead of ours. | fe:data/callable.ts "find((m) => m?.startsWith(REFUSED_PREFIX))" | closed: the new words start with Refused: and the step still throws |
| code.3 | The same step answers a draft, a playbook with no status, a missing playbook and one with no published version, each naming the key. | The decision covers only a playbook put away; changing the others would be deciding words nobody decided. | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "not live. Nothing was written." | closed: only the archived branch is added, before the general not-live check; the others are listed as brothers |
| code.4 | The Word add-in calls the same automation. | It also shows the new words for a playbook put away. | fe:data/callables.ts "export const WORD_ADD_IN_REVIEW_DOCUMENT_AUTOMATION_ID: string = '6ae6c2536c50a7193c1c20dc'" | closed: same decision, same words; the answer shape is unchanged |
| code.5 | analyse_document is flagged standard on QA, so a save is refused. | The save needs the flag cleared first, and the restore helper does not list this id. | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "LB-1300 (legal-document.run-playbook.r.a-playbook-put-away-is-refused)" | closed: cleared with 6afb30065d7fcf776683ccb1 (action clear); left unflagged, listed for Harshal |
