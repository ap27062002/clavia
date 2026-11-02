---
id: chg.2026-11-02.playbook-chat-follows-part-2
kind: change
title: A playbook's chat is picked by the chat id the playbook keeps, as part 2 decided
status: done
---

# A playbook's chat is picked by the chat id the playbook keeps, as part 2 decided

## 1. Why
Part 2 (Playbooks) was written on 2026-11-02. Saumya Pandey decided there that a playbook keeps the
id of its chat, that a copy starts with none, and that a hand-over or a deleted chat clears it. Part
1 was written on 2026-10-29, before that. It still said the address `pb-ses-<playbook id>` always
returns the playbook's one conversation, and it described two written opening turns that the
address no longer draws. Its two playbook link rows also said part 2 was not written.

The book had **missed** this. Part 1's playbook-thread page was not read again when the playbook's
chat moved to the Clavia agent's own chat. The review of part 2 found it (findings
`f.playbook-chat-keyed-by-playbook-id`, `f.part-1-one-conversation-per-playbook-handle`,
`f.playbook-thread-describes-nothing-drawn`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.playbook-thread.r.the-address-names-the-playbook | added | part-1-chat/chat-thread/playbook-thread.md | Edit with chat goes to `/chat/pb-ses-<key>`, which draws the agent's chat; today |
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | added | part-1-chat/chat-thread/playbook-thread.md | which chat opens today: the address's, this browser's last, the newest about the playbook, else new; today |
| chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | added | part-1-chat/chat-thread/playbook-thread.md | the chat id the playbook keeps decides; none means a new chat; decided from three PM answers |
| chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws | added | part-1-chat/chat-thread/playbook-thread.md | renamed from r.both-halves-of-the-first-exchange-are-written: the two turns are written and never drawn |
| chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written | removed | part-1-chat/chat-thread/playbook-thread.md | in old_ids, pointing at the new id |
| chat-thread.playbook-thread.r.one-conversation-for-each-playbook | changed | part-1-chat/chat-thread/playbook-thread.md | status removed: one handle per playbook cannot do what the PM decided |
| chat-thread.playbook-thread~obj-lb-playbook.l.chat | added | part-1-chat/chat-thread/playbook-thread.md | ripple: keep; opening reads the kept chat id |
| chat-thread.playbook-thread~chat-thread.l.playbook | changed | part-1-chat/chat-thread/playbook-thread.md | the address names the playbook, not the chat |
| chat-thread.playbook-thread.k.deleted-link | added | part-1-chat/chat-thread/playbook-thread.md | a deleted chat clears the id |
| chat-thread.playbook-thread.k.empty-input | added | part-1-chat/chat-thread/playbook-thread.md | n/a: no typed input |
| chat-thread.remove~obj-lb-playbook.l.chat | added | part-1-chat/chat-thread/remove.md | ripple: clear the playbook's chat id when its chat is deleted |
| chat-thread.l.playbook | changed | part-1-chat/chat-thread/00-about.md | names the playbook only; the chat id lives on obj-lb-playbook.l.chat |
| chat-thread.f.id | changed | part-1-chat/chat-thread/00-about.md | `pb-ses-<playbook>` is the playbook's address, not its chat |
| canvas.l.playbook | changed | part-1-chat/canvas/00-about.md | no longer says part 2 is not written (the merge with part 2 pointed it at obj-lb-playbook) |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.playbook-chat-follows-part-2
why: part 2 decided the playbook keeps its chat id, a copy starts with none, and a hand-over or a deleted chat clears it; part 1 still keyed the chat by the playbook id and described turns nothing draws
decisions: [dec.2026-11-02.playbook-stored-shape]
added: [chat-thread.playbook-thread.r.the-address-names-the-playbook, chat-thread.playbook-thread.r.today-each-browser-finds-the-chat, chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat, chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws, chat-thread.playbook-thread~obj-lb-playbook.l.chat, chat-thread.playbook-thread.k.deleted-link, chat-thread.playbook-thread.k.empty-input, chat-thread.remove~obj-lb-playbook.l.chat]
changed: [chat-thread.playbook-thread.r.one-conversation-for-each-playbook, chat-thread.playbook-thread~chat-thread.l.playbook, chat-thread.l.playbook, chat-thread.f.id, canvas.l.playbook]
removed: [chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written]
```

The rows are on their pages.

**Found while doing this, not changed.** chat-thread.r.history-lists-only-the-agents-conversations says the rail lists none of the chat
store's conversations. The code lists them again since PR 141
(`fe:clavia/Shell.tsx "{threads.map((t) => ("`). Written as
`f.history-lists-the-chat-store-again` in prd-work/findings.md.
