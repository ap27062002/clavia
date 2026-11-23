---
id: cases.obj-lb-playbook-admin-edit-with-chat
kind: cases
slice: slice.obj-lb-playbook-admin-edit-with-chat
change: chg.2026-11-24.admin-edit-with-chat
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.obj-lb-playbook-admin-edit-with-chat

## 1. What changes
a Legal Admin is offered Edit with Chat on every playbook and works in the owner's kept chat with a send and comment grant for that one chat (c10321ab, f23562db); who may fill a playbook's first kept chat waits on q.obj-lb-playbook-admin-first-chat-kept

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.rename | obj-lb-playbook | domain | its page points at obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | yes |
| chat-thread.playbook-thread | chat-thread | create | chg names chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | yes |
| chat-thread.ask | chat-thread | domain | its page points at chat-thread.r.only-the-starter-may-read-it | yes |
| chat-thread.rename | chat-thread | update | its page points at chat-thread.r.only-the-starter-may-read-it | yes |
| chat-thread.request-thread | chat-thread | create | its page points at chat-thread.r.only-the-starter-may-read-it | yes |
| chat-thread.seed | chat-thread | create | its page points at chat-thread.r.only-the-starter-may-read-it | yes |
| chat-thread.start | chat-thread | create | its page points at chat-thread.r.only-the-starter-may-read-it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-thread.l.playbook | ripple | chat-thread.l.playbook | new-for-all | new-for-all | After the change a Legal Admin's Edit with Chat still puts only the playbook's key in the address (`pb-ses-<key>`), as for the owner; which chat opens is chosen from the playbook key, not from the address, unless the address carries a `?case=` (that case is k.admin-follows-an-address-naming-another-chat), so this link reads the same for everyone | none | two-way | see chat-thread.playbook-thread.r.the-address-names-the-playbook |
| chat-thread.playbook-thread~obj-lb-playbook.l.chat | ripple | obj-lb-playbook.l.chat | keep | keep | After the change the chat id the playbook keeps is left as it is when a Legal Admin presses Edit with Chat, and the Admin is put on that chat with a send and comment grant, as the decided obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook says (t.04); only the owner stores `chat_id` | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "const stored = isNew ? null : rowLoading ? undefined : (row?.chat_id?.trim() \|\| null)" |
| chat-thread.request-thread~chat-thread.l.draft | ripple | chat-thread.l.draft | new-for-all | new-for-all | After the change a request's chat is untouched: the Admin's grant is given only when the open chat is the `chat_id` the playbook keeps (f23562db), so a request's chat mounted on a playbook page gets no grant and this link reads as the book says | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | After the change a Legal Admin's Edit with Chat opens the owner's kept chat, where the owner's reply may still be running; it goes on untouched, because opening the chat page writes nothing to any conversation, and the Admin's Send waits for it (chat-thread.ask~chat-turn.s.running) | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "Nothing of the conversation is drawn here" |
| chat-thread.ask~chat-turn.s.running | part-way | chat-turn.s.running | block | block | After the change a Legal Admin may send in the owner's kept playbook chat, so while a reply still runs there the Admin's typed Send is refused and keeps their words, as for the owner and a Contributor | none | two-way | see chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.rename~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | After the change a Legal Admin is given no rename in the owner's kept chat (the grant leaves canEdit false), so renaming stays the owner's and a running reply is untouched as the book says | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "canSend: true, canComment: true, canEdit: false, canDelete: false, canShare: false" |
| chat-thread.request-thread~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | After the change a request's chat is untouched: the grant is given only when the open chat is the playbook's kept `chat_id`, and a running reply blocks Send for everyone anyway, so a running reply there goes on as the book says | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" |
| chat-thread.seed~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | After the change seeding a new conversation is untouched: the exception gives a Legal Admin a route into an existing kept playbook chat, never a seeded one | none | two-way | see chat-thread.r.only-the-starter-may-read-it |
| chat-thread.start~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | After the change starting a conversation is untouched: the exception reaches only a playbook's kept chat that already exists | none | two-way | see chat-thread.r.only-the-starter-may-read-it |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id | other | obj-lb-playbook.f.chat-id | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | unknown | After the change a Legal Admin's first chat on a playbook that keeps no chat id is still not stored, because the screen saves `chat_id` only for the owner (LB playbook.save_chat_id v17 would take a Legal Admin); the shared-browser case (the owner's page opening and storing the Admin's remembered chat) is closed for every viewer by d5c37b62, which keys the browser memory per person (call:calls/admin-memory-per-person.md). The book's first-turn rule names the Admin among who may store it; storing an Admin's chat as the kept one gives the owner a route into a chat they did not start, so who may store it waits on the PM (hp.admin-first-chat-is-never-kept) | q.obj-lb-playbook-admin-first-chat-kept | one-way | fe:clavia/playbooks/playbookChat.ts "if (!id \|\| id === 'new' \|\| !row \|\| !isOwner) return undefined" |
| chat-thread.playbook-thread.k.admin-chat-after-a-hand-over | other | obj-lb-playbook.l.chat | obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over | clear | After a hand-over the kept chat id is cleared and every editor, the Admin too, starts from no kept chat; an old owner who is a Legal Admin must not be put back on their old chat by this browser's memory or its playbook tag, as the decided obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over says (the old chat no longer edits) | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)" |
| chat-thread.playbook-thread.k.admin-opens-an-archived-playbooks-chat | other | obj-lb-playbook.s.archived | obj-lb-playbook.s.archived | block | After the change a Legal Admin who types the chat address of an archived playbook opens its chat page, as the owner does today, and every edit the agent's import asks for is refused by LB playbook.edit with its archived words, so the archived playbook stays read only (hp.archived-chat-opens-by-address) | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "This playbook is archived. Restore it to drafts first to change it." |
| chat-thread.playbook-thread.k.admin-follows-an-address-naming-another-chat | other | chat-thread.l.playbook | chat-thread.playbook-thread.r.the-address-names-the-playbook | keep | After the change the Admin's grant is given only when the open chat is the playbook's kept `chat_id` (f23562db). An address whose `?case=` names any other chat is mounted on that chat's own sharing, so a Legal Admin not shared on it is sent home like anyone else (call:calls/admin-grant-only-kept-chat.md "the address chat was refused and hk was sent to"); a chat the Admin started themselves opens as it does for the owner today, and its edits are the subject of task:hand-over-does-not-reopen-the-old-chat; a clearer path is left to another slice (hp.address-names-a-chat-they-cannot-read) | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" |
| chat-thread.playbook-thread.k.admin-browser-remembers-another-chat | other | obj-lb-playbook.f.chat-id | chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | keep | After the change the kept chat wins: the remembered chat is shown at once, and once the row names its `chat_id` the remembered other chat is swapped for the kept one, unless a new chat has already started here (f23562db; call:calls/admin-grant-only-kept-chat.md "the remembered chat was swapped for her kept chat"); on a playbook with no kept chat id the remembered chat opens on its own sharing with no grant (see chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id) | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!stored \|\| !remembered.current \|\| asked \|\| mounted \|\| found === stored \|\| found !== remembered.current) return" |
| chat-thread.playbook-thread.k.owner-and-admin-edit-at-once | other | obj-lb-playbook.f.chat-id | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | keep | After the change the owner and a Legal Admin work in the one kept chat, so their turns go into one conversation one at a time, as with a Contributor on the chat today, and each import reads the playbook as the chat last left it | none | two-way | see chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat |
| chat-thread.playbook-thread.k.admin-chat-found-again-on-another-device | other | obj-lb-playbook.f.chat-id | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | keep | After the change a Legal Admin gets the playbook's kept chat on every device, as the owner does (t.05), also on a device that remembers another chat for it (the swap in k.admin-browser-remembers-another-chat); the recent-chat search of the newest 12 still runs whenever no tagged chat is found, and can pass over a kept chat whose context names no playbook, the same for the owner as before this slice (LB-527 behaviour, not changed here) | none | two-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!stored \|\| !remembered.current \|\| asked \|\| mounted \|\| found === stored \|\| found !== remembered.current) return" |

## 8. Questions
```question
id: q.obj-lb-playbook-admin-first-chat-kept
blocks: [chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id]
ask: A Legal Admin now works in the chat kept on any playbook, as you answered on 23 Nov. One case is left. A playbook may keep no chat yet (made by hand, a copy, just handed over, or its chat deleted). When a Legal Admin who is not the owner sends the first message there, should that chat become the playbook's kept chat? If it does, the owner (who is often not an Admin) is let into a chat the Admin started, so the app must grant the owner sending in it too. If it does not, the Admin's chat stays theirs, the owner's own first chat becomes the kept one later, and nobody may open or store another person's chat by mistake (since d5c37b62 the browser remembers a playbook's chat per person, so on a browser both used, or after a hand-over, no viewer meets another person's remembered chat). As built, the Admin's grant covers only the playbook's kept chat; with no kept chat there is no grant, and the Admin works in a chat they started.
options: [keep as built: only the owner's first chat is kept, an Admin's first chat on a playbook with no kept chat stays the Admin's with no grant for anyone else, and the browser remembers a playbook's chat per person, so no viewer opens or stores a chat they did not start; the Admin's first chat becomes the kept chat, and the app grants the owner sending and commenting in it as it does the Admin]
recommended: keep as built: only the owner's first chat is kept, an Admin's first chat on a playbook with no kept chat stays the Admin's with no grant for anyone else, and the browser remembers a playbook's chat per person, so no viewer opens or stores a chat they did not start
default_if_no_answer: wait
level: main
door: one-way
who: the PM, Apoorva Ankit
status: open
```
