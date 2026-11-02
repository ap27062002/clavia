---
id: dec.2026-11-02.playbook-stored-shape
kind: decision
title: A playbook stores its chat id, live names are unique, and the old member fields and the old ChargePoint store go after a move
status: agreed
---

# A playbook stores its chat id, live names are unique, and the old member fields and the old ChargePoint store go after a move

## 1. Question
Four questions change what is stored. Should a playbook keep its chat's id? May two live playbooks share a name? What happens to the old member fields `owner`, `by` and `by_label`? What happens to the old `chargepoint_legal_playbook_final` store?

## 2. Choice

```decision
id: dec.2026-11-02.playbook-stored-shape
question: What does the stored playbook keep, and what old fields and stores are removed?
options: [store the chat id on the playbook; two live playbooks may not share a name; copy any needed member value onto the platform user id, then drop owner, by and by_label; point the Word add-in's agent at Legal Brain's playbooks, then delete the old ChargePoint store | keep the chat id in each browser; allow the same name; keep the old fields and the old store]
chosen: store the chat id on the playbook; two live playbooks may not share a name; copy any needed member value onto the platform user id, then drop owner, by and by_label; point the Word add-in's agent at Legal Brain's playbooks, then delete the old ChargePoint store
reason: the PM answered each part in chat on 2026-11-02. pm:answers.md "store it: the playbook keeps the id of its chat". pm:answers.md "names unique: two live playbooks may not share a name". pm:answers.md "drop after move". pm:answers.md "remove after move: point the Word add-in's agent at the Legal Brain playbook objects first". For a hand-over, pm:answers.md "prove first, then decide".
door: one-way
decided_by: Saumya Pandey
date: 2026-11-02
answers: [q.obj-lb-playbook-chat-id-stored, q.obj-lb-playbook-live-names-unique, q.obj-lb-playbook-drop-old-member-fields, q.chargepoint-legal-playbook-final-remove, q.obj-lb-playbook-owner-stamp-cannot-be-set]
changes: [obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat, obj-lb-playbook.r.live-names-are-unique, obj-lb-playbook.r.old-member-fields-go-after-the-move, obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move, obj-lb-playbook-version.keep.with-the-playbook, obj-lb-playbook.keep.until-deleted, obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat, obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept]
may_change_if: the Word add-in still needs the old store after the move
```

## 3. Why
Each part needs a backend change: a new `chat_id` field, a unique check, and two removals. Each removal waits for its move, so no value is lost. What a copy or a deleted chat does to the chat id was answered as a small two-way question under [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
