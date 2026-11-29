---
slice: slice.chat-thread-attach-context
round: 3
status: done
checked: [chat-thread.attach-context.k.who-may-the-bar, chat-thread.attach-context.k.upload-on-pick, chat-thread.attach-context.k.attachment-readers, chat-thread.attach-context.k.repository-copy-readers, chat-thread.attach-context.k.repository-row-for-non-legal, chat-thread.attach-context.k.cloud-pickers, chat-thread.attach-context.k.size-ceiling, chat-thread.attach-context.k.repository-read-cap, chat-thread.attach-context.k.which-chip-is-last]
---

# Case review: slice.chat-thread-attach-context, round 3

Counts: 9 rows checked (8 one-way, the new chat-thread.attach-context.k.attachment-readers among them; the round 1 sample row chat-thread.attach-context.k.which-chip-is-last); the one row changed since round 2 is the new attachment-readers row; 0 new findings; 0 blocking findings open.

Notes on the rows that hold: the new row is one-way, answers unknown and names q.chat-thread-attach-context-attachment-readers, whose block in section 8 is one-way, `who: product owner`, `default_if_no_answer: wait`, status open. Its fact holds: the attachments hook uploads with `accessScope: ATTACHMENT_SCOPE`, and fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const"; the disk and folder rows and the SharePoint picker (its onFiles is addMany, which calls files.addFiles) all reach that one upload, so every attachment origin is readable by any user of the app. A privacy and access door is left to the PM, not decided by an agent. It does not clash with chat-thread.attach-context.k.repository-copy-readers: that row keeps the stricter case of a Repository copy on its own question. The other seven one-way rows and the sample row are unchanged and their code quotes are still found (upload at pick, Repository and Add rows, useSharePoint, MAX_FILES = 30, READ_CAP = 200, the Backspace guard on `sorted`).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.attach-context.k.who-may | should-be-unknown | book:part-1-chat/chat-thread/attach-context.md "who_may: [actor.lawyer, actor.legal-admin]" while the case row says "anybody who may write in the box may attach, as who_may names"; now answered by slice:cases.md "chat-thread.attach-context.k.who-may-the-bar" as one-way unknown on q.chat-composer-who-may-use-the-bar-controls | yes | fixed |
