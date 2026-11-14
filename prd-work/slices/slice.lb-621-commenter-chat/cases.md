---
id: cases.lb-621-commenter-chat
kind: cases
slice: slice.lb-621-commenter-chat
change: chg.2026-11-14.lb-621-commenter-chat
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.lb-621-commenter-chat

## 1. What changes
a Commenter on a shared chat could prompt and could not comment; the code now follows the book's rule, and the book is kept

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.ask.k.commenter-other-send-controls | other | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | block | After the change a Commenter on the chat gets no composer on any chat screen: ClaviaCopilot (through CaseChatHeader or CaseSendWatch), PlaybookAgentThread, AssistantScreen and a resumed Ask About Request hide the dock when canSend is false, as the decided obj-lb-playbook.r.editors-are-the-owner-and-chat-openers says (no composer); a suggested follow-up, an edit of a sent message and a retry are held to the same answer by the proof of hp.commenter-sends-without-the-composer, and the refusal on the server is out of slice (slice.chat-thread-ask-server-refuses-a-commenter) | none | two-way | fe:clavia/assistant/AssistantScreen.tsx "{started && <CopilotDock hidden={!canSend} />}" |
| chat-thread.ask.k.rights-not-yet-read | other | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | keep | After the change caseAccessOf still lets the merged rights stand alone until the chat record and the signed-in user have answered, and when the record read fails, so a Commenter sees every control in that moment, as dec.2026-10-31.chat-sharing-follows-the-enterprise-chat chose for the owner (every control shows until the record is read); once both answer, a non-owner is held to read and comment while the grant is read; whether a Commenter may hold the composer in that moment changes what a role may do, so it waits on the question (hp.rights-stand-alone-until-record-and-me-read). Decided: dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current. | q.lb-621-controls-while-the-grant-is-not-current | one-way | fe:data/chatShare.ts "while `me` is unknown, the merged rights stand alone" |
| chat-thread.ask.k.role-changed-while-open | other | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | old-for-started | After the change the grants are one cached query per chat with no refresh of its own, so a person whose role is changed while the chat is open keeps the old role's controls until the chat is opened again; no server check closes the gap in this slice (slice.chat-thread-ask-server-refuses-a-commenter), so what a person part way through keeps waits on the question (hp.role-change-keeps-old-controls). Decided: dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current. | q.lb-621-controls-while-the-grant-is-not-current | one-way | fe:data/chatShare.ts "One chat's grants, read when the dialog or the button needs them." |
| legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies | other | obj-lb-playbook.c.may-see | dec.2026-11-02.playbook-comments-are-legal-comments | keep | After the change the QA gate Legal Playbook / Comments v5 lets anyone with any of the three chat roles on the playbook's chat_id through every op (list, add, reply, resolve, reopen), on a draft too, while edit and delete stay the author's own; dec.2026-11-02.playbook-comments-are-legal-comments opens resolve to anyone who may comment, so a Commenter resolves and reopens the owner's threads; whether a Commenter keeps reply, resolve and reopen is a permissions door (hp.comments-gate-opens-every-op-to-chat-roles). Decided: dec.2026-11-14.lb-621-commenter-comment-ops. | q.lb-621-commenter-comment-ops | one-way | see dec.2026-11-02.playbook-comments-are-legal-comments |
| legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments | other | obj-lb-playbook.c.may-see | obj-lb-playbook.c.may-see | keep | After the change both the chat controls and the v5 comments gate count the chat's link (`g`) row for anyone signed in, so while the link is on every user of the tenant reads, adds, replies to and resolves a draft playbook's comments with the link's role; no PM answer says the link reaches a draft's comments, so it is a permissions door (hp.link-share-opens-draft-comments-to-the-tenant). Decided: dec.2026-11-14.lb-621-link-opens-draft-comments. | q.lb-621-link-opens-draft-comments | one-way | fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')" |
| legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id | other | obj-lb-playbook.f.chat-id | obj-lb-playbook.c.may-see | block | After the change the v5 gate lets a chat sharer in only through the playbook row's chat_id, and fails closed with the not-found words when it is empty, the chat is deleted or the chat cannot be read; a chat sharer was refused there before the change too, the owner and the audience of a live playbook still pass, and a deleted chat clears the id by obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id, so the change adds no new refusal (hp.no-chat-id-refuses-chat-sharers) | none | two-way | see obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id |

## 8. Questions
```question
id: q.lb-621-commenter-comment-ops
blocks: [legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies]
ask: For LB-621 the playbook's comments now let in anyone with a role on the playbook's chat (Admin, Contributor or Commenter), on a draft too. The server check is one gate for every comment action, so a Commenter may list, add, reply to, resolve and reopen threads, the owner's included; editing and deleting stay the author's own. Today anyone who may see a live playbook can already do all of these. Should a Commenter on the chat keep every one of these, or only some?
options: [keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today (recommended); a Commenter reads, adds and replies, and only the owner, an Admin or a Contributor resolves and reopens; a Commenter reads and adds only, with no reply, resolve or reopen]
recommended: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today
default_if_no_answer: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today (dec.2026-11-14.lb-621-commenter-comment-ops)
```

```question
id: q.lb-621-link-opens-draft-comments
blocks: [legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments]
ask: When the owner shares the playbook's chat by link, you said the link opens the chat to every user of the tenant. The playbook's comments now follow the chat's roles, so while the link is on, every signed-in user may also read and write the comments of the playbook, while it is a draft too. Should a link share open a draft playbook's comments to the tenant this way?
options: [keep as built: the link's role counts for the comments, as it does for the chat and the playbook (recommended); the link opens the chat only, and a draft's comments stay with the owner and the people the chat is shared with by name]
recommended: keep as built: the link's role counts for the comments, as it does for the chat and the playbook
default_if_no_answer: keep as built: the link's role counts for the comments, as it does for the chat and the playbook
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep as built: the link's role counts for the comments, as it does for the chat and the playbook (dec.2026-11-14.lb-621-link-opens-draft-comments)
```

```question
id: q.lb-621-controls-while-the-grant-is-not-current
blocks: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open]
ask: For LB-621 a Commenter on a shared chat gets no composer. Two moments are left open. First, until the chat itself has been read (the first moments of opening it, or always when that read fails) every control shows, as you chose so nothing flickers for the owner, so a Commenter could send a prompt then. Second, when the owner changes someone's role while that person has the chat open, they keep the old role's controls until they open the chat again. The server does not yet refuse a Commenter's prompt. Is this acceptable until the server refuses it?
options: [keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt (recommended); show no composer to anyone but the owner until the chat and their own grant are read, also when the read fails, and read the grant again when the person comes back to the tab]
recommended: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt
default_if_no_answer: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt (dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current)
```
