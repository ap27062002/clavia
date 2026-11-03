---
slice: slice.obj-lb-playbook-lb-playbook-restore-version
kind: screen-rows
written_by: test writer (LB-307), before the build
---

# Screen rows: the owner restores an older version into the draft from the title menu

Rules: obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu,
obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored,
obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored,
obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once,
obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft.
The toast names clauses a review cites only when the automation answers kept_cited; that is one
optional sentence on one message, not a message built from per-item outcomes.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.rv-hidden-on-newest | obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored | /playbooks/<key of a playbook you own with 2 versions> | open the title menu on the newest | Versions is there; no Restore version | | |
| sr.rv-shown-on-older | obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | /playbooks/<key of a playbook you own with 2 versions> | open v1 from Versions, then open the title menu | Restore version sits right after Versions | | |
| sr.rv-press | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | /playbooks/<key of a playbook you own with 2 versions> | on v1, press Restore version | the toast says Restored v1 into the draft. Publish to make it live.; the sheet is back on the newest, holding v1's clauses; the version number is unchanged | | |
| sr.rv-once | obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once | /playbooks/<key of a playbook you own with 2 versions> | press Restore version and open the title menu again while it runs | the item reads Restoring… and is greyed; one restore call is made | | |
| sr.rv-hidden-archived | obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | /playbooks/<key of an archived playbook you own with 2 versions> | open v1 from Versions, open the title menu | no Restore version | | |
| sr.rv-refused | obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | /playbooks/<key of a playbook you own with 2 versions> | open v1, archive it from a second tab, then press Restore version in the first tab | the toast shows the automation's words, ending Restore it to a draft first. Nothing was written. | | |
| sr.rv-kept-cited | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | /playbooks/<key of a playbook you own whose newest clause a review cites> | open the older version without that clause and press Restore version | the toast says Restored v<n> into the draft. Kept because a review cites it: <clause title>. Publish to make it live. | | |
