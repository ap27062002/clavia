---
slice: slice.lb-1300-a-playbook-put-away-is-refused
bug: bug.a-playbook-put-away-shows-its-key
finder: finder-c
angle: by code
kind_of_miss: an action that reads another thing has no rule for that thing being put away or gone by the time it runs, so its refusal shows inside words such as a record key instead of plain words
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.r.a-playbook-put-away-is-refused | Same step still names the key for every status other than archived (a draft or any other value): be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "'Refused: playbook ' + pk + ' is '"; the rule covers only a playbook put away. |
| legal-document.run-playbook | Same step, playbook gone: be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "Refused: no playbook found with key ' + pk"; the case "the linked thing is gone" for a deleted playbook has no plain-words rule (only the document-deleted example). |
| legal-document.run-playbook.r.the-pane-shows-words-states | Same step, no published version: be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "' has no published version. Nothing was written.'" shows the key in the pane; fe:data/callable.ts "export const REFUSED_PREFIX = 'Refused:'" shows the server text as it is. |
| legal-document.run-playbook.x.a-run-that-fails | Example of a failed run: the same step's refusals (`'Refused: ' + errors.join('; ')`) join raw error text into the pane, so the example may not hold for the key-bearing refusals. |
| legal-document.run-playbook | The speed-test copy reads the same playbook and refuses with the key: be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json "'Refused: playbook ' + pk + ' is ' + (status.isEmpty()"; it has no archived branch at all, so a put-away playbook shows "is archived, not live" with the key. |
| obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version | review.start reads the playbook at the moment a review starts and refuses with the key: be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "' is ' + (status.isEmpty() ? 'without a status'"; the page's source is this automation and it has no rule for the playbook being put away or gone then. |
| obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook | A review started on a playbook put away shows: be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "', not live, so a review cannot start against it.'" and "names playbook ' + pk + ', which does not exist"; both name the playbook key and contract key. |
| obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused | Publish on a playbook gone by then: be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refused: No playbook found with key ' + key" shows the key. |
| obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | Same automation: be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refused: Playbook ' + key + ' has more than 500 clauses" names the key in the refusal. |
| obj-lb-playbook.r.publish-from-archived | Publish on an archived playbook is in plain words with no key: be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refused: This playbook is archived. Restore it to a draft first"; listed to show the model the other refusals miss. |
| obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | Restore refuses with the key: be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Refused: Playbook ' + key + ' is archived, so no version". |
| obj-lb-playbook.lb-playbook-restore-version | Same automation, the version gone and the clause cap: be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Refused: Playbook ' + key + ' has no version ' + wanted" and "has more than 500 clause rows" name the key. |
| obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | Import skips an archived playbook with the key: be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Refused: Playbook ' + txt(existing['playbook_key']) + ' is archived". |
| obj-lb-playbook.lb-playbook-import-from-eb | Same automation, the owner refusal: be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Refused: Only the owner of playbook ' + txt(existing['playbook_key'])" names the key. |
