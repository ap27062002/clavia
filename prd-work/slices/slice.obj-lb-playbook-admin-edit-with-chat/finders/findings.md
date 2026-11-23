---
finder: findings
slice: slice.obj-lb-playbook-admin-edit-with-chat
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The refusal the build rests on (t.08) is the app's own screen check, not the platform: the platform's everyone role answers VIEW on every chat record, the UI alone refuses, and a direct call still reads any chat in full; so letting an Admin into the kept chat is an app choice, and both the owner's and the Admin's chats are private only on screen | o.01 is framed as "make the platform let a Legal Admin read", but the gate is ours; and the privacy promise to the owner (and to the Admin about their own chat) is not held by the backend | findings:part-1-chat.md "role itself still answers VIEW for anyone" |
| findings.2 | `LB \| playbook.save_chat_id` refuses anyone but the owner, so an Admin who may edit every playbook and sends the first message on a playbook with no chat id has the store refused | the change adds an editor the store automation was never widened for; the book's first-turn rule does not hold for them | findings:before-2026-11-15.md "lets only the owner store a playbook's chat id" |
| findings.3 | The book already holds a mismatch between the per-browser lookup (superseded) and the decided kept chat id; the Admin's own chat brings the per-browser lookup back as the live rule for every Legal Admin | the decided rule was meant to retire the per-browser way; this change revives it for one group | findings:part-1-chat.md "disagrees with the decided chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat" |
| findings.4 | The playbook comments automation refuses a Legal Admin who can see a playbook, so the Admin editing through chat beside the playbook cannot read its comments or use Send to Clavia, which sends a comment thread into the chat open beside it | an Admin is now offered chat editing on every playbook, but the comments that feed that chat stay closed to them | findings:part-2-playbooks.md "a Legal Admin who can see a playbook is refused its comments" |
