---
slice: slice.lb-1360-playbook-server-guards-and-history
kind: cases
made_by: lb-build LB-1360
date: 2026-11-30
---

# Cases: slice.lb-1360-playbook-server-guards-and-history

| id | case | answer | rule or reason |
|---|---|---|---|
| c.01 | happy: the owner sets who can view on a published playbook | written, updated_at unchanged, no version | obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version |
| c.02 | happy: rename, a clause edit or the source EB id | still stamps updated_at | dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time |
| c.03 | not allowed: a Legal Admin who is not the owner sets who can view or the link name | refused, nothing written | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view |
| c.04 | not allowed: an editor who is not the owner | refused (as before) | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view |
| c.05 | bad input: a link name with capitals, spaces or over 40 | shaped and stored | obj-lb-playbook.set-link-name.r.the-link-name-shape |
| c.06 | empty input: a name that shapes to nothing | refused, "A link name is required" | obj-lb-playbook.set-link-name.r.the-link-name-shape |
| c.07 | a second, different name once one is stored | refused, nothing written | obj-lb-playbook.set-link-name.r.the-link-name-is-set-once |
| c.08 | the same name again, any case | answered ok, nothing written | obj-lb-playbook.set-link-name.r.the-link-name-is-set-once |
| c.09 | two at the same time pick one name on a first publish | one live with the name; the other a draft with no version | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact |
| c.10 | a publish with no link_name | unchanged behaviour | dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name |
| c.11 | a step fails half way: the version write fails twice after the claim | the claim stays on the draft (known limit) | dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name |
| c.12 | history: each publish | one published row, ids only | obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row |
| c.13 | history: a real delete; an archive | one deleted row; none for an archive | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row |
| c.14 | history: a restore; a refused restore | one restored row; none when refused | obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row |
| c.15 | a step fails half way: the history write fails | the action still succeeds (on error: continue) | dec.2026-11-30.playbook-history-rows-live-in-their-own-object |
| c.16 | the linked thing is gone: a deleted playbook's history row | kept, the key is plain text | dec.2026-11-30.playbook-history-rows-live-in-their-own-object |
| c.17 | people part way through | n/a: a playbook has no part-way state | obj-lb-playbook section 4 |
| c.18 | privacy: what a history row keeps | ids only, no name or email, kept for ever | obj-lb-playbook.history.playbook-events |
