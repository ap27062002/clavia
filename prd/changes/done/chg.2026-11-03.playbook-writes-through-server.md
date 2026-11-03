---
id: chg.2026-11-03.playbook-writes-through-server
kind: change
title: The Playbooks screens write through the edit, create and chat-id automations
status: done
---

# The Playbooks screens write through the edit, create and chat-id automations

## 1. Why
LB-295, LB-296, LB-297 (server half), LB-298, LB-299, LB-302, LB-310, LB-300 and LB-311. The PM decided every
playbook write goes through an automation that checks the person (obj-lb-playbook.r.every-write-checks-the-editor).
`LB | playbook.edit`, `LB | playbook.create` and `LB | playbook.save_chat_id` are live on orbit UAT, and the app
now calls them: the sheet's save, Rename and the chat import's description send `LB | playbook.edit` ops; Build
manually calls `LB | playbook.create`; the playbook's chat stores its id on its first turn and Edit with chat reads
it from the row first. Who can view a playbook, its link name and its link to the agent's playbook are still written
straight onto the row: no automation has an op for them yet (LB-312, LB-313). This note is the write-back of the
slice change notes in `prd-work/slices/slice.obj-lb-playbook-{clause-add,clause-edit,clause-remove,clause-rename-section,clause-reorder,edit-description,rename,create,save-chat-id}/chg.md`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-browser-writes-the-row-itself | changed | part-2-playbooks/obj-lb-playbook/00-about.md | today: only the audience, people, link name and agent link are still written by the browser |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | today: the screens write clause rows only through the edit automation; the store's own writes stay open |
| obj-lb-playbook.f.chat-id | changed | part-2-playbooks/obj-lb-playbook/00-about.md | stored now |
| obj-lb-playbook.rename.r.rename-writes-the-name | changed | part-2-playbooks/obj-lb-playbook/rename.md | decided to today |
| obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops | changed | part-2-playbooks/obj-lb-playbook/edit-description.md | decided to today |
| obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked | changed | part-2-playbooks/obj-lb-playbook-clause/add.md | decided to today |
| obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written | changed | part-2-playbooks/obj-lb-playbook-clause/edit.md | decided to today |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | changed | part-2-playbooks/obj-lb-playbook/create.md | decided to today |
| obj-lb-playbook-clause.add | changed | part-2-playbooks/obj-lb-playbook-clause/add.md | `ours: no-code-yet` off |
| obj-lb-playbook-clause.edit | changed | part-2-playbooks/obj-lb-playbook-clause/edit.md | `ours: no-code-yet` off |
| obj-lb-playbook-clause.remove | changed | part-2-playbooks/obj-lb-playbook-clause/remove.md | `ours: no-code-yet` off |
| obj-lb-playbook-clause.rename-section | changed | part-2-playbooks/obj-lb-playbook-clause/rename-section.md | `ours: no-code-yet` off |
| obj-lb-playbook-clause.reorder | changed | part-2-playbooks/obj-lb-playbook-clause/reorder.md | `ours: no-code-yet` off |
| obj-lb-playbook.rename | changed | part-2-playbooks/obj-lb-playbook/rename.md | `ours: no-code-yet` off |
| obj-lb-playbook.edit-description | changed | part-2-playbooks/obj-lb-playbook/edit-description.md | `ours: no-code-yet` off |
| obj-lb-playbook.create | changed | part-2-playbooks/obj-lb-playbook/create.md | `ours: no-code-yet` off |
| obj-lb-playbook.save-chat-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | `ours: no-code-yet` off |

The other quotes that named the old store writes now name the new code. Rules the code does not fully do yet stay
`decided`: every write checks the editor (the server checks the owner alone, not the chat's editors), only the
Legal team creates (the server counts the Legal role or Admin), a deleted chat clears the id, and the refusal words
for a save after a delete or a restore.

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-writes-through-server
why: the Playbooks screens now write through LB | playbook.edit, LB | playbook.create and LB | playbook.save_chat_id
decisions: []
added: []
changed: [obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself, obj-lb-playbook.f.chat-id, obj-lb-playbook.rename.r.rename-writes-the-name, obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops, obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked, obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written, obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook-clause.add, obj-lb-playbook-clause.edit, obj-lb-playbook-clause.remove, obj-lb-playbook-clause.rename-section, obj-lb-playbook-clause.reorder, obj-lb-playbook.rename, obj-lb-playbook.edit-description, obj-lb-playbook.create, obj-lb-playbook.save-chat-id]
removed: []
```
