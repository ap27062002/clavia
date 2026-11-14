---
id: chg.2026-11-15.lb-765-edit-ops-replace-direct-writes
kind: change
title: The Publish, Share and import writes go through LB | playbook.edit, not the browser
status: done
---

# The Publish, Share and import writes go through LB | playbook.edit, not the browser

## 1. Why
Atlas LB-765: the Publish and Share dialogs, and the chat's import, wrote `audience`,
`shared_with`, `unique_name` and `source_eb_playbook_id` straight onto `OBJ_lb_playbook` from the
browser, with no server check — the gap `obj-lb-playbook.r.the-browser-writes-the-row-itself`
named, under `missing-action:obj-lb-playbook.set-audience`,
`missing-action:obj-lb-playbook.set-link-name` and
`rule-differs:screen.share-playbook-dialog.not-ok-answer` in `prd-work/gaps/gaps.json`. The PM had
already decided every playbook write goes through an automation that checks the editor
(`dec.2026-11-02.who-may-see-and-change-a-playbook`, carried in
obj-lb-playbook.r.every-write-checks-the-editor); this PR builds that for these three fields. The
backend team added `set_audience`, `set_link_name` and `set_source_eb` to `LB | playbook.edit`
(deployed on QA as v11): `set_audience` and `set_link_name` are owner-only, matching Publish;
`set_source_eb` is open to the owner or a chat Admin/Contributor, matching every other edit op. A
failed call writes nothing, so the Publish dialog's old "write then roll back on a failed
publish" dance (and the Share dialog's silent "no automation, so no refusal is possible") are
both replaced by: publish first, then write the op only once it has landed.

The book found this gap (`find.py`, on the `obj-lb-playbook` and `screens` parts); nothing was
missed by a line step, since the three `ours: no-code-yet` pages were already marked as not
built.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-browser-writes-the-row-itself | changed | part-2-playbooks/obj-lb-playbook/00-about.md | status removed; why: missing-action:obj-lb-playbook.set-audience, missing-action:obj-lb-playbook.set-link-name |
| obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | status removed; why: f.playbook-writes-skip-the-editor-check |
| obj-lb-playbook.set-audience | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | `ours: no-code-yet` taken off, code exists; why: missing-action:obj-lb-playbook.set-audience |
| obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | the audience is now written after publish lands, not before and rolled back; why: missing-action:obj-lb-playbook.set-audience |
| obj-lb-playbook.set-link-name | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | `ours: no-code-yet` taken off, code exists; why: missing-action:obj-lb-playbook.set-link-name |
| obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the link name is now written after publish lands, not before and rolled back; why: missing-action:obj-lb-playbook.set-link-name |
| obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | a failed publish no longer puts back a written link name or audience, since neither is written until the publish lands; why: missing-action:obj-lb-playbook.set-audience |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-765-edit-ops-replace-direct-writes
why: LB-765 — the editor-check gap on set_audience, set_link_name and set_source_eb is closed
decisions: []
added: []
changed: [obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first, obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes]
removed: []
```

Every changed row above is written in full, in place, on its own page (this PR edits
`part-2-playbooks/obj-lb-playbook/00-about.md`, `set-audience.md`, `set-link-name.md`,
`lb-playbook-import-from-eb.md` and `part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md`
directly); this note is the record of what moved and why.

Still open, unanswered by this PR: `q.playbook-sharing-who-publishes` and
`q.playbook-sharing-view-choices` (who may publish, and which audiences are offered) stay as they
were; `set_link_name` still checks uniqueness against playbooks only, not every kind of artifact,
as the PM decided (`q.playbook-link-name-scope`) — that part of the gap is unchanged by this PR.
