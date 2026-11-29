---
id: bugs.lb-1299-link-name-rides-on-publish
slice: slice.lb-1299-link-name-rides-on-publish
---

# Bugs found during slice.lb-1299-link-name-rides-on-publish

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-1299-loser-goes-live | S1 | the Publish dialog published first and claimed the link name after, so the loser of a race went live with no link (Atlas LB-1299, QA run 2026-11-28) | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (!linkSet) await edit(setLinkNameInput(pb.id, name_))" | code | book is right: obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact; caught by the line's own QA run (qa.flow.playbooks-publish.two-pick-one-name) | chg.2026-11-30.lb-1299-link-name-rides-on-publish | app/src/clavia/playbooks/PublishPlaybookDialog.linkName.dom.test.ts |
| bug.lb-1356-admin-sends-link-name | S1 | a Legal Admin's first publish of someone else's playbook sent set_link_name (Atlas LB-1356, LB-1294) | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (!linkSet) await edit(setLinkNameInput(pb.id, name_))" | code | book is right: obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view; caught by the line's own QA run | chg.2026-11-30.lb-1299-link-name-rides-on-publish | app/src/clavia/playbooks/PublishPlaybookDialog.linkName.dom.test.ts |
