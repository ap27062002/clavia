---
finder: book
slice: slice.lb-621-commenter-chat
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A Commenter can still have the agent answer a prompt through any path but the composer: the book asks only for "no composer", and no rule says the server refuses a Commenter's turn | the change hides the composer in the browser only; the decision ties the composer to CREATE, and the record's merged rights give CREATE on chats to every user, so a direct call, or any other control in the chat that sends a turn, is still answered | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers · dec.2026-10-31.chat-sharing-follows-the-enterprise-chat · fe:data/chatShare.ts "they add the app-wide role every user holds (CREATE and EDIT on chats" |
| book.2 | The decision behind playbook comments still says the automation refuses anyone who is not the owner and not in the live audience, while the changed gate now also lets in every chat role holder | chg.md changes no row and names no decision, so the book's own statement of the comments gate is now wrong; the next reader of dec.2026-11-02 builds or tests the old gate | dec.2026-11-02.playbook-comments-are-legal-comments · obj-lb-playbook.c.may-see · be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json "if (!callerOwns && !visible) throw new IllegalArgumentException(notFound)" |
| book.3 | Every op of the comments automation passes the new gate, so a Commenter, and anyone signed in while the chat's link is on, may also reply to, resolve and reopen the owner's threads on a draft, and no proof row tries any op but add | the gate is per automation, not per op; the decision opens resolve to anyone who may comment, but the only proof row for a chat Commenter (Ben) checks one new comment, and the link case has no comment proof at all | dec.2026-11-02.playbook-comments-are-legal-comments · proof.playbook-chat-contributor-edits-commenter-reads · proof.playbook-chat-admin-and-link-roles-decide-who-edits |
| book.4 | The let-in hangs on the playbook row's `chat_id`: a playbook whose chat id was never stored on the row, or whose chat was deleted, refuses every person the chat is shared with, and they lose sight of the comments they already wrote | the book's link row says the chat id is cleared when the chat is deleted, and the field row says the id was for a time kept only in each browser's local storage; the new gate fails closed on an empty or gone chat | obj-lb-playbook.f.chat-id · obj-lb-playbook.l.chat · obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id · obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id |
