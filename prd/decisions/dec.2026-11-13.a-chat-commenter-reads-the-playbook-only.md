---
id: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only
kind: decision
title: A Commenter on a playbook's chat sees the playbook and comments, and only its owner, Admins and Contributors edit it
status: agreed
---

# A Commenter on a playbook's chat sees the playbook and comments, and only its owner, Admins and Contributors edit it

## 1. Question
A playbook keeps the chat it was built in, and that chat can be shared with a role: Admin,
Contributor or Commenter. The book said anyone who may open the chat behind a playbook may edit it.
Atlas LB-637 ("Sharing chat not working") asked: does a Commenter count as an editor of the playbook?

## 2. Choice

```decision
id: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only
question: Does a Commenter on a playbook's chat count as an editor of the playbook?
options: [no: a Commenter sees the playbook and the chat, read only, and can comment; the owner, and an Admin or a Contributor on the playbook's own chat, edit it | yes: anyone the chat is shared with, any role, edits the playbook]
chosen: no: a Commenter sees the playbook and the chat, read only, and can comment; the owner, and an Admin or a Contributor on the playbook's own chat, edit it
reason: pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook".
door: one-way
decided_by: Nishtha Sharma (on Atlas LB-637, for Apoorva Ankit, 2026-11-13)
date: 2026-11-13
answers: [q.obj-lb-playbook-chat-commenter-edits]
changes: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see, chat-thread.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook]
may_change_if: a chat role is added beside Admin, Contributor and Commenter, or the PM wants a Commenter to edit
```

## 3. Why
Sujal Aggarwal asked Apoorva Ankit on Atlas LB-637, with "No: a Commenter sees the playbook and the
chat, read only, and can comment. No composer, no edits." as the recommended option. Apoorva tagged
Nishtha Sharma, who answered on 2026-11-13 with the first option. It narrows the 2026-10-31 answer
(pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it"): the
chat's own role now says who edits. Only the chat kept on the playbook (`chat_id`) counts, never a
chat named in an address. Publish, Rename, Versions and Delete stay the owner's (and Delete a legal
admin's too), as their own pages say. The standing authority for answers of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
