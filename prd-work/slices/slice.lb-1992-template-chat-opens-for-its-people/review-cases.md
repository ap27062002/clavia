---
slice: slice.lb-1992-template-chat-opens-for-its-people
round: 1
status: done
checked: [chat-thread.template-thread.k.the-template-read-fails, chat-thread.template-thread.k.removed-while-open, legal-template.start-editing-with-chat.k.json-legal-request-templateids]
skill_version: git:082da3a2b files:d57ff6c2
---

# Review of cases: slice.lb-1992-template-chat-opens-for-its-people

Rows checked: 3. One-way rows checked: 2 of 2. Section 1 has no `no one is part way through` line. The sample is row 1 of the 4 rows that are not one-way (sections 3 to 7, in file order): legal-template.start-editing-with-chat.k.json-legal-request-templateids.

## What was checked

- **legal-template.start-editing-with-chat.k.json-legal-request-templateids** (keep, two-way). The change reads the template (`useTemplatePage`) and compares its kept chat id. It writes no template and no request. The only new write path in the file is the existing `saveTemplateChat` for a chat started on the page, and this change does not touch it. Keep holds.
- **chat-thread.template-thread.k.the-template-read-fails** (keep, one-way, q.lb-1992-template-read-fails open). `keptChatAccessOf` returns `{ settled: true }` with no grant when the read is `failed`, `no-access` or `gone`, or when it is `ready` from the store (`server: false`). The chat's own share then decides, as the reason says. A refetch that fails after a good read keeps react-query's old `data`, so `ready` with the old rights stays; that matches "nobody is let in on a read nobody has". The door is right: the row decides who reads a conversation, which is a permission. The question is open and its default is `wait`.
- **chat-thread.template-thread.k.removed-while-open** (keep, one-way, q.lb-1992-removed-while-the-chat-is-open open). `KeptChatGate` sets `last.current = now` on every settled read. A re-read that returns `no-access` drops the grant, and `CaseChatHeader` then sends the person to `/` with no message. This matches the reason and the hard part. The door is right: the row changes things for people already inside.
- Also read, not counted: chat-thread.template-thread~chat-turn.s.running. A chat started on the page sets `live.current = id` before the address changes, so `mounted` stays unset and the gate never wraps it. The reason "a chat started on this page is never held back" holds.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.template-thread.k.removed-while-open | unclear | fe:clavia/templates/chat/TemplateServerThread.tsx "known the chat stays mounted, whatever a later read of the template is doing". The code comment says a later read never changes the open chat, but `if (now.settled) last.current = now` lets a later read take the grant away. That is what the row's answer says. The comment disagrees with the code and with the row, so a builder could "fix" the code to match the comment. Reword the comment, or change the row if the PM picks "stays until they leave". | no | open |
| r1.02 | chat-thread.template-thread.k.removed-while-open | unclear | fe:clavia/templates/chat/keptChatAccess.ts "shut: t.status === 'archived' ? ARCHIVED_BOX : send ? undefined : COMMENTER_BOX". A brother case with no row: an Editor whose role is lowered to Commenter while the chat is open keeps a working box until the next read, then sees the Commenter line. The template being archived while the chat is open works the same way. The row and its question speak only of being taken off the share. The question could also name a role change and an archive, so one answer covers all three. | no | open |
