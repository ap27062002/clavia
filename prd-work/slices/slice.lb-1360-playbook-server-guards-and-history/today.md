---
slice: slice.lb-1360-playbook-server-guards-and-history
kind: today
made_by: lb-build LB-1360 (check-today, written after the QA build)
date: 2026-11-30
tickets: [LB-1360, LB-1376, LB-1294, LB-1344, LB-1356, LB-1176, LB-1175, LB-1299, LB-1361, LB-1358, LB-1362]
---

# Today: slice.lb-1360-playbook-server-guards-and-history

Read on origin/main 243a842a5 and on QA on 2026-11-30. Engineering (Harshal Kotti) built and deployed
the backend on QA the same day; this file says what the code did before, and what it does now.

## 1. Before (the exports on main)

| book id | what the code did | quote |
|---|---|---|
| obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version | `LB \| playbook.edit` stamped `updated_at` on every changed op, set_audience and set_link_name included; the app's `hasUnpublishedChanges` then read a published playbook as changed and Publish Changes made an empty version (LB-1360, LB-1376) | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json (main) "if (changed) setFields << set('updated_at', System.currentTimeMillis())" |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | the edit automation let a Legal Admin in as an editor, and every editor's set_audience and set_link_name through (LB-1294, LB-1344, LB-1356) | QA run of 2026-11-28, case qa.access.playbooks-publish.admin-cannot-set-audience-r |
| obj-lb-playbook.set-link-name.r.the-link-name-shape | set_link_name checked only that a name was given, and stored it as sent (LB-1176) | QA case qa.api.playbooks-publish.raw-link-name-outside-shape |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | set_link_name wrote over a stored name (LB-1175) | QA case qa.api.playbooks-publish.link-name-set-once |
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | publish wrote the version and set the playbook live before the dialog claimed the name, so the loser of a race went live with no name (LB-1299) | QA case qa.flow.playbooks-publish.two-pick-one-name |
| obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | no history store existed; none of the three wrote a row (LB-1361, LB-1358, LB-1362; f.playbook-history-has-no-store) | QA read: "ENTITY_TYPE with id OBJ_lb_playbook_history not found" |

## 2. Now (QA, 2026-11-30)

| book id | quote |
|---|---|
| obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "A real change of the source EB id stamps updated_at; who can view and the link name never do" |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written." |
| obj-lb-playbook.set-link-name.r.the-link-name-shape | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "shaped as the browser does it: lower case," |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "once stored, a different name is refused;" |
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refuse: the address is taken; no version, the playbook stays a draft" |
| obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Write one published history row of ids (LB-1361)" |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Write one deleted history row of ids (LB-1358)" |
| obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Write one restored history row of ids (LB-1362)" |

## 3. Found by the book or missed

Found by the book: every rule was already decided; the QA proof run of 2026-11-28 found the code did
not follow it. Book error in one place: the store of the history rows was left open (a finding, not
a question), so the three history rules could not be built; it is now decided.
