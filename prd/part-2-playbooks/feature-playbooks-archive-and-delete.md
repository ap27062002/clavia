---
id: feat.playbooks-archive-and-delete
kind: feature
title: Copy, archive, delete and hand over a playbook
part: part-2-playbooks
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester]
---

# Copy, archive, delete and hand over a playbook

## 1. Job
When a playbook is old, wrong, or needs a new home, I want to copy it, put it away, delete it, or give it to someone else, so I can keep the list true without breaking the reviews that already use it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.playbooks-archive-and-delete.scope.duplicate | in | Duplicate and Clone make one new draft, named "<name> copy", with its clauses copied and version 1. Clone says "(Cloned)" today, which is a gap | a person may start from a playbook they cannot change | pm:answers.md "one name for every copy" · pm:answers.md "a version is saved only on publish and on duplicate" |
| feat.playbooks-archive-and-delete.scope.archive-archive | in | an Archive item in the playbook's title menu, for an Admin on the Legal team alone on any playbook and not for its owner (2026-11-17, taking back the owner's half of 2026-11-09): reviews stop using the playbook, and a review already started finishes on its version. Not built yet | a playbook must be retirable on purpose, and the PM put putting one away with the Admins | pm:answers.md "archiving and deleting a playbook belong to an Admin on the Legal team alone, and not to the owner" · pm:answers.md "an Admin on the Legal team has them on every playbook" |
| feat.playbooks-archive-and-delete.scope.archive-unarchive | in | Restore to drafts brings an archived playbook back, always as a draft, for the owner and for an Admin on the Legal team (2026-11-09). Today a published one goes back live, which is a gap | reviews must use it again only after someone publishes it | pm:answers.md "a restored archived playbook always comes back as a draft" · pm:answers.md "so may restore an archived one to drafts" |
| feat.playbooks-archive-and-delete.scope.archive-delete | in | Delete is complete and without any condition — published or not, contract-using or not — for an Admin on the Legal team on any playbook and for nobody else, its owner included (2026-11-17); nothing archives instead (2026-11-09, overruling the never-published/no-contract guard). LB-642 has just taught the automation to let the owner and the Admin in, so the owner now has to come back out | the PM ruled a delete is complete, and then that only an Admin may make one | pm:answers.md "completely and without any condition" · pm:answers.md "archiving and deleting a playbook belong to an Admin on the Legal team alone, and not to the owner" |
| feat.playbooks-archive-and-delete.scope.delete-erases | in | a real delete erases the playbook, its clauses and its versions, and writes one history row with ids only | the PM asked for a record of who deleted which playbook | pm:answers.md "keeping ids and not personal values" |
| feat.playbooks-archive-and-delete.scope.undo | out | an Undo after a confirmed delete | the dialog is the one check; Harshal Kotti took the Undo out on 2026-11-14 (Atlas LB-599) | pm:answers.md "no Undo: a confirmed delete goes out at once" |
| feat.playbooks-archive-and-delete.scope.change-owner | in | the owner, or an Admin on the Legal team, hands a playbook to a new owner; a history row records it. Not built yet | people leave and change teams | pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner" |
| feat.playbooks-archive-and-delete.scope.old-store | out | the old ChargePoint playbook store. It is removed once the Word add-in's agent reads Legal Brain's playbooks | it has no link to Legal Brain's playbooks | pm:answers.md "then delete the old object and its rows" |
| feat.playbooks-archive-and-delete.scope.bin | out | a bin to bring back a deleted playbook | the dialog is the one check, and a delete is final | pm:answers.md "no Undo: a confirmed delete goes out at once" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.playbooks-archive-and-delete.step.duplicate-from-a-row | duplicate a playbook from a list row's menu | screen.playbooks-list-screen.duplicate | obj-lb-playbook.lb-playbook-duplicate |
| feat.playbooks-archive-and-delete.step.clone-from-chat | clone a playbook whose chat is the owner's | screen.playbook-chat-gate.clone | obj-lb-playbook.lb-playbook-duplicate |
| feat.playbooks-archive-and-delete.step.archive | archive it from the title menu | screen.playbook-artifact.archive | obj-lb-playbook.lb-playbook-archive-archive |
| feat.playbooks-archive-and-delete.step.restore | restore an archived playbook to drafts | screen.playbook-artifact.restore-to-drafts | obj-lb-playbook.lb-playbook-archive-unarchive |
| feat.playbooks-archive-and-delete.step.delete | delete it, after the question asks first | screen.confirm-delete-playbook.delete | obj-lb-playbook.lb-playbook-archive-delete |
| feat.playbooks-archive-and-delete.step.delete-from-a-row | delete it from a list row's menu | screen.playbooks-list-screen.delete | obj-lb-playbook.lb-playbook-archive-delete |
| feat.playbooks-archive-and-delete.step.change-owner | give it to a new owner | screen.playbook-artifact.change-owner | obj-lb-playbook.change-owner |

## 4. Work with no screen
None: every action here starts from a control. The delete is sent as soon as the dialog's Delete is pressed.

## 5. Targets
None: no target with a number has been set for Playbooks yet.

## 6. Slices
None: no slice is written yet for part-2-playbooks.

## 7. Questions about scope
None: depth is full, from [dec.2026-11-02.playbooks-depth](../decisions/dec.2026-11-02.playbooks-depth.md). Archive, restore and delete come from [dec.2026-11-02.playbook-delete-and-archive](../decisions/dec.2026-11-02.playbook-delete-and-archive.md). Change owner comes from [dec.2026-11-02.who-may-see-and-change-a-playbook](../decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md).
