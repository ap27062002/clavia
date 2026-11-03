---
slice: slice.obj-lb-playbook-lb-playbook-archive-unarchive
kind: evidence
run: 2026-11-03, local dev server (branch fix/lb-303-304-307-playbook-menu-follows-backend) against orbit UAT, archive automation v4 live
---

# Evidence: Restore says Restored to drafts.

Test data: "QA LB-303 archive" (playbook-j5xtk1), a draft never published. sr.restore-published
was not run in the browser: it needs a playbook published to everyone at Orbit, which a run must
not leave behind (a published playbook can only be archived, not deleted). The words no longer
read the published version at all (`unarchiveWords`, unit-tested with and without one).

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.restore-published | /playbooks/<archived, once published> | Restored to drafts. | not run in the browser (see above); unit test playbookTitleMenu.test.ts "never says it is published again" | not run | |
| sr.restore-never-published | /playbooks/playbook-j5xtk1 | Restored to drafts. | band button read Restoring… while the call was out; toast Restored to drafts.; band gone; menu back to Rename, Clone, Archive, Delete | pass | |
| sr.restore-refused | /playbooks/playbook-j5xtk1 | is not archived, so there is nothing to unarchive. Nothing was written. | restored in a second tab, then Restore in the stale tab: toast Playbook playbook-j5xtk1 is not archived, so there is nothing to unarchive. Nothing was written.; the tab re-read it as a draft | pass | |
| sr.restore-no-answer | /playbooks/playbook-j5xtk1 | This playbook could not be changed. | unit test unarchiveWords({action_taken:'unarchive'}) → This playbook could not be changed. | pass | |
