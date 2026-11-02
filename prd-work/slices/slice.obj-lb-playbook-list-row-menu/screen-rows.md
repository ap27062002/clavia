---
slice: slice.obj-lb-playbook-list-row-menu
kind: screen-rows
written_by: test writer (LB-309)
---

# Screen rows: a Playbooks list row's menu holds Copy Link and Download only

Rules: obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download,
obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published,
obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version.
No message here is built from per-item outcomes: each item acts on one row.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.menu-own-row | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | /playbooks | open the ⋯ menu on a playbook you own | Copy Link, Download, and nothing else (no View, Edit with Chat, Rename, Share, Duplicate, Delete) | | |
| sr.menu-others-row | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | /playbooks | open the ⋯ menu on a published playbook someone else owns | Copy Link, Download, and nothing else, neither greyed | | |
| sr.menu-archived-row | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | /playbooks | pick Archived in the status filter, open the ⋯ menu on an archived playbook | Copy Link, Download, and nothing else | | |
| sr.copy-published | obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | /playbooks | Copy Link on a published playbook with a link name | the toast says Link copied.; the clipboard holds <origin>/playbooks/<link name>/details?isArtifactPreview=true | | |
| sr.copy-draft | obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | /playbooks | Copy Link on a draft you own | the toast says Link copied.; the clipboard holds <origin>/playbooks/<playbook key> | | |
| sr.download-owner | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | /playbooks | Download on your own published playbook after editing a clause since the publish | a file <name>.doc is saved, and it holds the edited clause text | | |
| sr.download-non-owner | obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | /playbooks | Download on a published playbook someone else owns, whose owner edited it since the publish | a file <name>.doc is saved, and it holds the published text, not the edit | | |
| sr.row-opens | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | /playbooks | click a row's name | the playbook opens on its own page (/playbooks/<key>, or its link page for someone else's published one) | | |
