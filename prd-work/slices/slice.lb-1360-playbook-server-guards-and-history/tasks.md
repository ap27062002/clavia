---
id: tasks.lb-1360-playbook-server-guards-and-history
kind: tasks
slice: slice.lb-1360-playbook-server-guards-and-history
change: chg.2026-11-30.lb-1360-playbook-server-guards-and-history
planned_by: lb-build LB-1360
status: done
---

# Tasks: slice.lb-1360-playbook-server-guards-and-history

## 1. Size
| measure | value | source |
|---|---|---|
| features | feat.playbooks-publish, feat.playbooks-archive-and-delete | the rules' home features |
| rows to cover | 8 rules | chg.md |
| proofs | 8 (draft) | prd/proofs.md |
| layers | 2 | automation and object |
| data moves | 0 | a new object, no existing rows move |

## 2. Build items
| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | new object OBJ_lb_playbook_history, linked to QA's Legal Brain solution | BE | c.12 to c.16, c.18 | proof.playbook-each-publish-writes-one-history-row-of-ids | 1 |
| T2 | LB \| playbook.edit v37: no updated_at for set_audience and set_link_name; owner-only for both; shape; set once | BE | c.01 to c.08 | proof.playbook-who-can-view-alone-keeps-publish-changes-held-back, proof.playbook-a-legal-admin-cannot-set-who-can-view-or-the-link-name, proof.playbook-a-link-name-sent-with-capitals-is-stored-shaped, proof.playbook-a-stored-link-name-is-never-replaced | 2 |
| T3 | LB \| playbook.publish v33: optional link_name claimed before the version; published history row | BE | c.09 to c.12, c.15 | proof.playbook-of-two-who-pick-one-name-the-other-stays-a-draft, proof.playbook-each-publish-writes-one-history-row-of-ids | 2 |
| T4 | LB \| playbook.archive v29: deleted history row | BE | c.13, c.15 | proof.playbook-a-real-delete-writes-one-history-row-of-ids | 2 |
| T5 | LB \| playbook.restore_version v31: restored history row | BE | c.14, c.15 | proof.playbook-a-restore-writes-one-history-row-of-ids | 2 |
| T6 | exports in backend/entities, feature doc, book, gap rows | repo | all | all | 3 |
| T7 (not here) | PublishPlaybookDialog sends link_name on a first publish and skips set_link_name for a non-owner | UI | c.09, hard part 1 | proof.playbook-of-two-who-pick-one-name-the-other-stays-a-draft | separate pull request |

All of T1 to T5 were built and deployed on QA on 2026-11-30; run ids are in
backend/docs/features/playbook-server-guards-and-history.md.
