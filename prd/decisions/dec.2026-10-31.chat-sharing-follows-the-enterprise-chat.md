---
id: dec.2026-10-31.chat-sharing-follows-the-enterprise-chat
kind: decision
title: A chat is shared the way the enterprise chat shares one, and a shared person may do only what their role gives them
status: agreed
---

# A chat is shared the way the enterprise chat shares one, and a shared person may do only what their role gives them

## 1. Question
The starter of a conversation may let other people in (chat-thread.r.only-the-starter-may-read-it).
How do they, what can each person they let in do, and what happens to someone who opens a chat
they were not let into?

## 2. Choice

```decision
id: dec.2026-10-31.chat-sharing-follows-the-enterprise-chat
question: How is a chat shared, what may each person it is shared with do, and what does a link open for someone with no access?
options: [the enterprise chat's model: grants on the chat's platform record with three roles (Admin all rights, Contributor read write rename and comment, Commenter read and comment), Restricted or Shared via link, Share for whoever holds SHARE, each control shown only for its right, a Comments panel on every saved chat, and a link with no access quietly opening a new chat; only the starter, with no sharing]
chosen: the enterprise chat's model: grants on the chat's platform record with three roles (Admin all rights, Contributor read write rename and comment, Commenter read and comment), Restricted or Shared via link, Share for whoever holds SHARE, each control shown only for its right, a Comments panel on every saved chat, and a link with no access quietly opening a new chat
reason: asked for on 2026-10-31, pm:request-2026-10-31-chat-history-chargepoint-parity.md:26 "I want you to complement implement the complete thing similarly to as done in charge point." and pm:request-2026-10-31-chat-history-chargepoint-parity.md:38 "go and completely compare my flow the legal brain flow with the charge point share flow". The three roles, link access and who shares were chosen in chat the same day (the request file's "Answers on chat sharing").
door: one-way
decided_by: Harshal Kotti
date: 2026-10-31
answers: []
changes: [chat-thread.r.only-the-starter-may-read-it]
may_change_if: the firm wants a chat readable by its legal team without a grant, or wants a Commenter able to write to the assistant
```

## 3. Why
**The grants are the platform's.** A chat is one `service_hub_case` record. Each person let in holds
a role on it; "Shared via link" is one more grant, for anyone signed in to the workspace who has the
link. The roles were made for this app on orbit on 2026-10-31 to the enterprise chat's rights on a
chat (backend/docs/features/chat-sharing-roles.md):

| Role | On the chat | So they may |
|---|---|---|
| Admin | ALL | everything: write, rename, delete, comment, share |
| Contributor | VIEW, CREATE, EDIT, COMMENT | read, write to the assistant, rename, comment |
| Commenter | VIEW, COMMENT | read and comment only |

A person invited gets Admin unless another role is picked, as there. The link gets Commenter unless
another role is picked: an Admin link would let anyone holding it delete or re-share the chat.

**Each control follows its right, as the enterprise chat's do.** The composer needs CREATE, Rename
EDIT, Delete DELETE, Share SHARE, the Comments box COMMENT; the owner holds ALL. Until the chat's
record has been read every control shows, so nothing flickers for the owner. A Commenter therefore
reads the conversation, sees no composer and no Share, Rename or Delete, and comments.

**Comments** live in the platform's own comments app on the chat's record. The header's Comment
button (the prototype's speech bubble with a plus, beside Share) opens a panel beside the
conversation that counts the chat's members, lists every comment oldest first, and lets a person
delete only their own comment. The screens follow the prototype's look, not the enterprise chat's.

**A link with no access** opens a new chat with no message, as the enterprise chat does; there is
no request for access.

**What this does not do.** The enterprise chat also posts "X added Y" rows into the conversation and
a notice to the person's inbox when a chat is shared; the platform does that, not the screens, and
this app has no inbox. Replies to a comment are not offered yet. The enterprise chat's comment box
is a rich-text editor (bold, lists, images, attachments, emoji); this one takes plain text.
