---
finder: reference
slice: slice.lb-621-commenter-chat
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | When the playbook's chat is shared via link, every user of the tenant may now read, add, reply to and resolve comments on a draft playbook, by its id alone | the PM took the link share knowing it opens the chat to the whole tenant; the comments gate now counts the link's `g` row for anyone, so that choice reaches the draft playbook's comments too, which no PM answer names | pm:request-2026-10-31-chat-history-chargepoint-parity.md "knowing a link share opens the chat to every user of the tenant" · obj-lb-playbook.c.may-see |
| reference.2 | An Admin on the Legal team who opens a draft playbook still gets a failed Comments panel, because the reworked gate lets in the owner, the live audience and chat role holders, and no Admin case | the PM answered that an admin sees every playbook; the gate was rewritten in this change and still leaves the Admin out, while the see-rule for Admins is open again | pm:answers.md "every playbook also grants the admin group access" · obj-lb-playbook.r.an-admin-reads-drafts-too |
