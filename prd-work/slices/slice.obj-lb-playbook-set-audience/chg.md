---
id: chg.2026-11-15.lb-765-edit-ops-replace-direct-writes
kind: change
title: The Publish, Share and import writes go through LB | playbook.edit, not the browser
slice: slice.obj-lb-playbook-set-audience
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# The Publish, Share and import writes go through LB | playbook.edit, not the browser

## 1. Why
LB-765: the backend team added `set_audience`, `set_link_name` and `set_source_eb` to
`LB | playbook.edit` (deployed on QA as v11), closing the gap the two `marked-not-built` rows
missing-action:obj-lb-playbook.set-audience and missing-action:obj-lb-playbook.set-link-name
named, and the rule-differs:screen.share-playbook-dialog.not-ok-answer row (a refusal of the
old direct write was never shown). The app now calls the three ops instead of writing the row
itself.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-browser-writes-the-row-itself | changed | part-2-playbooks/obj-lb-playbook/00-about.md | status removed; why: missing-action:obj-lb-playbook.set-audience, missing-action:obj-lb-playbook.set-link-name |
| obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | status removed; why: f.playbook-writes-skip-the-editor-check |
| obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | the audience is now written after publish lands, not before and rolled back; why: missing-action:obj-lb-playbook.set-audience |
| obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the link name is now written after publish lands, not before and rolled back; why: missing-action:obj-lb-playbook.set-link-name |
| obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | a failed publish no longer puts back a written link name or audience, since neither is written until the publish lands; why: missing-action:obj-lb-playbook.set-audience |
| rule-differs:screen.share-playbook-dialog.not-ok-answer | dropped (gap row) | n/a | the Share dialog's write now throws the automation's own refusal, read by failureMessage; why: LB-765 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-765-edit-ops-replace-direct-writes
why: LB-765 — the editor-check gap on set_audience, set_link_name and set_source_eb is closed
decisions: []
added: []
changed: [obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first, obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes]
removed: []
```

The rows are written in full on their own pages already (this PR edits them directly, with the
sources above); this change note records what moved and why, for the PR and the gap list.
