# gap-confirmer-lb997 notes

Rule: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook (LB-997). One row, confirmed as `access`; the id still says `rule-differs`.

## What the code does
- List row menu: `fe:clavia/playbooks/playbookListRules.ts "const chatOpener = mine || !!s.chat?.canSend"`. Edit with Chat shows only for the owner or a chat Admin/Contributor, and the comment says "never a bare Legal Admin".
- Playbook panel: `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const canOpenChat = !!row && (isOwner(row, me.userId) || !!chat.rights?.canSend) && !open.published"`. This decides the Edit with chat button, Send to Clavia (`isOwner={canOpenChat}` on the comments panel), the row-click `then: 'edit'` way in, and the full-screen toggle.
- Chat page gate: `fe:clavia/playbooks/PlaybookChatGate.tsx "const opens = !row || isOwner(row, me.userId) || !!(chatRights && (chatRights.canSend || chatRights.canComment))"`. A bare Legal Admin who goes to /chat/pb-ses-<key> gets "This chat is the owner's" and Clone.
- Server: `LB | playbook.edit` v29 (6ae9162c9be7ac5b0797fb4b_29.json) already lets a Legal Admin in (`if (!allowed && !isAdmin)`). So the agent's writes from the chat would go through for an Admin. Only the screens refuse.

## Book work
- The code comments and the list row rules cite `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers` and `chat-thread.r.only-the-starter-may-read-it` to keep a bare Legal Admin out of the chat. The PM answered q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin on 2026-11-23 ("edit via chat should be visible to a legal admin for all the playbooks"). editors-are-the-owner-and-chat-openers still reads as if only the owner and chat Admin/Contributor work in the chat. It should name the Legal Admin as an exception, or point to this rule. chat-thread.r.only-the-starter-may-read-it (part-1-chat) needs the same exception for a playbook's chat. That is for part-1-chat's agent.
- obj-lb-playbook.c.may-edit says a Legal Admin may edit, but it does not say a Legal Admin opens the chat kept on the playbook.
- No feature `in` row names editing a playbook through its chat, or Edit with Chat. I picked the nearest one, feat.playbooks-build.scope.save-chat-id ("every editor on every device opens the same chat"). The slice's other confirmed rows in gaps.json name feat.playbooks-build.scope.server-checks-the-editor, which is about server checks and does not fit. So this row has its own slice, slice.obj-lb-playbook-admin-edit-with-chat.
- feat.playbooks-list.scope.old-row-menu marks Edit with chat on a list row as `out`. The code and the book's list-row rules still draw it. That conflict is older than this ticket. A fix for LB-997 should check whether the row menu entry stays.

## For the builder
- The platform chat case (`service_hub_case`) read: the app role grants ALL on every record (playbookAccess.ts header comment), so the platform probably will not refuse an Admin who is not shared on the chat. Test it live. The composer in the chat header may still read the share role and hide itself for a person with no share row. Check the chat header's composer test with an unshared Admin.

## Could not place
None.
