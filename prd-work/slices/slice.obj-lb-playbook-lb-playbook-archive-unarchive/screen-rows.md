---
slice: slice.obj-lb-playbook-lb-playbook-archive-unarchive
kind: screen-rows
written_by: test writer (LB-304), before the build
---

# Screen rows: a restored archived playbook comes back as a draft, and the screen says so

Rules: obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so,
obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft,
obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored.
No message here is built from per-item outcomes: Restore acts on one playbook.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.restore-published | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | /playbooks/<key of an archived playbook you own that was once published> | press Restore in the Archived band | the toast says Restored to drafts.; the band is gone; the Playbooks list shows it as Draft | | |
| sr.restore-never-published | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | /playbooks/<key of an archived playbook you own never published> | open the title menu and press Restore | the toast says Restored to drafts.; the sheet can be typed into again | | |
| sr.restore-refused | obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | /playbooks/<key of an archived playbook you own> | restore it from a second tab first, then press Restore in the first tab before it re-reads | the toast shows the automation's words (… is not archived, so there is nothing to unarchive. Nothing was written.), never Restored to drafts. | | |
| sr.restore-no-answer | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | /playbooks/<key of an archived playbook you own> | an answer whose action_taken is not unarchive (proved by a unit test of restoreAnswerWords) | the toast says This playbook could not be changed., never Restored to drafts. | | |
