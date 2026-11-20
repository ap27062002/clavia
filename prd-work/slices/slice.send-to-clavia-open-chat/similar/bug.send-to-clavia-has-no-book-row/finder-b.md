---
slice: slice.send-to-clavia-open-chat
bug: bug.send-to-clavia-has-no-book-row
finder: b
angle: by link kind
kind_of_miss: "a control or action shipped from a ticket with no book id, so no book row exists to check it against"
---

| place | why it may be the same miss |
|---|---|
| chat-thread.l.playbook | screens/part-1-chat.md's own row for `screen.thread-screen.comment` says in as many words "no action: the book has no comment action page yet" — the chat header's Comment button opens `ChatComments.tsx`, which calls a real backend automation (`LB \| chat.comments`, add and delete jobs; inventory's `screen.chat-comments-panel.comment` and `screen.chat-comments-panel.delete-comment` both list `actions: []`) on a conversation that can be a playbook's own chat (`chat-thread.l.playbook`). Exactly like Send to Clavia, a real control that writes a real automation has no action page naming who may use it, what each case does, or what its history/ripple rows are. |
| chat-thread.l.playbook | screens/part-1-chat.md's row for `screen.thread-screen.share` also says "no action: the book has no share action page yet." `ShareChat.tsx` (inventory's `screen.share-dialog.invite`, `.pick`, `.back`, `.set-pop`, all `actions: []`) writes real grants (Admin/Contributor/Commenter) through the platform's governance API on a chat that can be `chat-thread.l.playbook` — and those same roles are what `obj-lb-playbook.c.may-edit` and `obj-lb-playbook.c.may-see` read to decide who may edit or see the **playbook**. A control that writes the very link the playbook's permission rules depend on has no action page of its own; today its rules are stated only inline on `chat-thread.r.only-the-starter-may-read-it` and a decision row, never as a page with cases, ripple and proofs the way Send to Clavia now has. |
| obj-lb-playbook.l.chat | the chat the "Comment" and "Share" controls above write/grant on is the same `chat_id` the playbook keeps (`obj-lb-playbook.l.chat`) and the same chat Send to Clavia sends into — so a gap in either control's book row is a gap that reaches the playbook through this one link, not just the chat. |
| chat-turn.l.artifact-playbook | the row for this link says plainly "no action in this book deletes a playbook. The code has one, in the Playbooks part, and that part is not written" — a different flavour of the same miss (a real code action with nothing in the book to check it against), surfaced on the exact link a chat card uses to open a playbook. |
