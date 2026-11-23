---
id: chg.2026-11-24.admin-edit-with-chat
kind: change
title: A Legal Admin edits every playbook through chat
slice: slice.obj-lb-playbook-admin-edit-with-chat
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A Legal Admin edits every playbook through chat

## 1. Why
The gap list found a Legal Admin was never offered Edit with Chat on a playbook they do not own
(LB-997). Commit c10321ab offers it and lets them into the chat kept on the playbook with a send
and comment grant, as the decided rule says; commit f23562db limits that grant to the kept chat
alone and lets the kept chat win over one a browser remembers. The book's own chat ownership rule still says no role
gives a route into another person's conversation, so it gains the playbook exception.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it, and after c10321ab it does; why: rule-differs:obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, t.04 |
| chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | changed | part-1-chat/chat-thread/playbook-thread.md | target text kept; the code must follow it, and a Legal Admin now gets the kept chat on every device, also one that remembers another chat (f23562db); why: t.05 |
| chat-thread.r.only-the-starter-may-read-it | changed | part-1-chat/chat-thread/00-about.md | adds the one exception the decided Admin rule makes: a Legal Admin is let into a playbook's kept chat without a share, never to rename, delete or share it; why: d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.admin-edit-with-chat
why: a Legal Admin edits every playbook in the chat kept on it, and the chat ownership rule names that exception
decisions: []
added: []
changed: [obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat, chat-thread.r.only-the-starter-may-read-it]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook · A Legal Admin does every action on every playbook
**While** a person is a Legal Admin, **the system shall** let them see, edit, publish, archive and delete every playbook in the workspace, their own and anybody else's, in every state, and **shall** draw each of those controls for them, so an Admin never has to be made an editor of a playbook to work on it. **The system shall** count editing through the playbook's chat as one of those controls: an Admin **shall** be offered it on every playbook and **shall** be let into the chat kept on it (`chat_id`) to edit there, without being shared on that chat and whatever share role the chat holds for them. A Legal Admin holds the Legal access and Admin roles. Neither a Non-Legal Admin nor a chat's Admin share role counts. **One thing is outside this**, settled by the PM on 2026-11-23 as dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners: who can view a playbook, and its link name, stay the owner's alone, so an Admin may publish a playbook they do not own and still **shall** be refused a change to who it reaches (obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view). The heading above says every action; this is the exception to read it against.

### part-1-chat/chat-thread/playbook-thread.md, 2. Rules

#### chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat · The chat id the playbook keeps decides which chat opens
**When** somebody presses Edit with chat on a playbook, **the system shall** open the chat named by the chat id the playbook keeps; whoever presses it, and on whichever device, gets that same chat. **If** the playbook keeps no chat id, **then the system shall** start a new chat; obj-lb-playbook.save-chat-id keeps that chat's id once it exists. A playbook keeps no chat id when it is new, when it is a copy, when it was just handed over, and when its chat was deleted.

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.only-the-starter-may-read-it · Only the person who started a conversation may read it, and only they can let anybody else in
**The system shall** let only the person who started a conversation read it, and **shall** give nobody else any route to it — no role, no seat and no membership of the legal team — unless that person has shared it with them. **One exception**, decided by the PM on 2026-11-23 through obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook: a Legal Admin **shall** be let into the chat kept on a playbook (`chat_id`) to read it and work in it, without being shared on it, and **shall** never rename, delete or share that chat.
