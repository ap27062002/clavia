---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: questions
made_by: make-decisions
date: 2026-11-24
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.obj-lb-playbook-admin-edit-with-chat

One question, a one-way door (who may read a chat, and who may store a playbook's chat). Which chat a Legal Admin works in is settled: the PM's answer of 23 Nov to q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin, built in c10321ab (the owner's kept chat). This question blocks only the case of a playbook with no kept chat yet. Since f23562db the Admin's grant covers only the kept chat (a `?case=` naming another chat is refused), and a kept chat wins over the one a browser remembers. While nobody answers, that case stays as built, and the task that changes it waits.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.obj-lb-playbook-admin-first-chat-kept | chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | keep as built: only the owner's first chat is kept, an Admin's first chat on a playbook with no kept chat stays the Admin's with no grant for anyone else, and the browser remembers a playbook's chat per person, so no viewer opens or stores a chat they did not start | wait |

## q.obj-lb-playbook-admin-first-chat-kept

```question
id: q.obj-lb-playbook-admin-first-chat-kept
slice: slice.obj-lb-playbook-admin-edit-with-chat
cases: [chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id, hp.admin-first-chat-is-never-kept, hp.browser-memory-beats-admin-own-chat]
ask: A Legal Admin now works in the chat kept on any playbook, as you answered on 23 Nov. One case is left. A playbook may keep no chat yet (made by hand, a copy, just handed over, or its chat deleted). When a Legal Admin who is not the owner sends the first message there, should that chat become the playbook's kept chat? If it does, the owner (who is often not an Admin) is let into a chat the Admin started, so the app must grant the owner sending in it too. If it does not, the Admin's chat stays theirs, the owner's own first chat becomes the kept one later, and nobody may open or store another person's chat by mistake (since d5c37b62 the browser remembers a playbook's chat per person, so on a browser both used, or after a hand-over, no viewer meets another person's remembered chat). As built, the Admin's grant covers only the playbook's kept chat; with no kept chat there is no grant, and the Admin works in a chat they started.
options: [keep as built: only the owner's first chat is kept, an Admin's first chat on a playbook with no kept chat stays the Admin's with no grant for anyone else, and the browser remembers a playbook's chat per person, so no viewer opens or stores a chat they did not start; the Admin's first chat becomes the kept chat, and the app grants the owner sending and commenting in it as it does the Admin]
recommended: keep as built: only the owner's first chat is kept, an Admin's first chat on a playbook with no kept chat stays the Admin's with no grant for anyone else, and the browser remembers a playbook's chat per person, so no viewer opens or stores a chat they did not start
default_if_no_answer: wait
reference: pm:answers.md "so any editor on any device opens the same chat"
reference_option: the Admin's first chat becomes the kept chat, and the app grants the owner sending and commenting in it as it does the Admin
differs_from_reference: the PM's one-chat answer favours storing whichever editor's first chat comes first, but that makes the owner read a chat they did not start, which the PM's ownership answer refuses (pm:answers.md "not something the legal team has by being in the legal team"); keeping only the owner's first chat costs one short split (the Admin's first chat stays beside the playbook until the owner's first chat) and needs no new grant
door: one-way
door_tests:
- stored data: no, the kept chat id field keeps its shape; only who may fill it changes
- people part way: yes, an Admin who already started a chat on a playbook with no kept chat would see it become, or not become, the playbook's chat
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the second option lets the owner read a conversation the Admin started
- permissions: yes, who may store a playbook's chat, and a new app grant for the owner in the Admin's chat
blocks: [chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id]
who: the PM, Apoorva Ankit
level: main
batch: 1
status: open
answer: none
```

### 1. Restate the case
A playbook may keep no chat id: made by hand, a copy, just handed over, or its chat deleted. With c10321ab a Legal Admin opens the kept chat of any playbook. When there is none, the Admin's Edit with Chat starts a new chat, and the screen stores it only for the owner, so the Admin's chat is not kept.

### 2. Who is hurt, and how many
Every Legal Admin who is first into a playbook with no kept chat, and that playbook's owner. Before d5c37b62, on a browser both used (a shared machine, or after a hand-over on a browser the old owner used), a viewer's page could open another person's remembered chat and be sent home, and the owner's save could store the Admin's chat; d5c37b62 keys the memory per person, so that no longer happens for any viewer. How many playbooks keep no chat id today is not counted (a QA read is owed, rv3.03, with how many were handed over).

### 3. What the reference product does
The PM team is the reference. pm:answers.md "so any editor on any device opens the same chat" asks for one chat per playbook; pm:answers.md "not something the legal team has by being in the legal team" says reaching a chat is the starter's grant. Neither speaks to an Admin who is first into a playbook with no chat. The first-turn action's who_may names the Legal Admin among who may store the chat id.

### 4. What our code does today
fe:clavia/playbooks/playbookChat.ts "if (!id \|\| id === 'new' \|\| !row \|\| !isOwner) return undefined" stores only the owner's chat; the browser memory is keyed per person since d5c37b62 (fe:clavia/playbooks/PlaybookAgentThread.tsx "const caseMemory = (playbookKey: string, userId: unknown) => (userId != null ? `${playbookKey}.${String(userId)}` : playbookKey)"), and the old unkeyed memory is ignored, so no viewer's page opens another person's remembered chat (call:calls/admin-memory-per-person.md). LB playbook.save_chat_id v17 would take a Legal Admin. Since f23562db the Admin's grant is passed only when the open chat is the kept one (fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}"), and a remembered chat is swapped for the kept one once the row names it. The shared-browser case is closed for every viewer by d5c37b62.

### 5. Options
1. Keep as built: only the owner's first chat is kept; the browser remembers a playbook's chat per person (built in d5c37b62 for every viewer), so nobody opens or stores a chat they did not start. Nothing is left to build; its proof is owed.
2. The Admin's first chat becomes the kept chat (the screen lets a Legal Admin store it), and the app grants the owner sending and commenting in it, as it grants the Admin in the owner's chat.

### 6. Cost to people part way through
Option 1: an Admin's chat already started on such a playbook stays theirs; nobody moves. A viewer on a browser that remembers another person's chat for such a playbook (most often the old owner's after a hand-over, or after a save that failed) was sent home on each Edit with Chat before d5c37b62; now each person's memory holds only their own chats, so every viewer, owner, Legal Admin or co-editor, starts or reopens their own chat there. Old unkeyed memory is ignored and the look-up falls back to the kept chat id. Option 2: such a chat becomes the playbook's chat for every editor from the next open, and the owner is put into it.

### 7. Data shape and undo
Neither option changes the stored shape. Option 2 writes Admin-started ids into `chat_id`; undo would clear those ids, and the owner would lose the chat they had been using.

### 8. Law and privacy
Duty checked: GDPR Art. 5(1)(c) and 5(1)(f) and Art. 32 (need to know, confidentiality, access control) and legal professional privilege. Option 2 lets the owner read a conversation an Admin started; option 1 widens nobody's reading. The wider reach already decided (every Legal Admin reads every owner's kept chat) is written as finding F-2026-11-24-704664 in findings:part-2-playbooks.md for the PM to confirm.

### 9. Pick and why
Recommended: option 1. It widens no one's reading (the Admin's grant covers only the kept chat since f23562db), needs no new grant, and the split lasts only until the owner's first chat. Pre-mortem: three months later an Admin builds a whole playbook from a hand-made draft in their own chat, the owner then starts a chat and Clavia knows nothing of the Admin's work. Guard: the playbook itself carries the Admin's edits, which the owner's chat reads as the current playbook, and the proof below. The PM decides: this is a privacy and who-may door.

### 10. Proof that it works
Given Ana owns the hand-made draft "Vendor MSA" with no kept chat, and Priya, a Legal Admin, uses the same browser
When Priya presses Edit with Chat and sends a first message, and Ana then opens Edit with Chat in that browser
Then under option 1 the playbook's `chat_id` stays empty after Priya's message and becomes a chat Ana started, never Priya's, and neither is sent home; under option 2 it is Priya's chat and Ana can read and send in it. This row is not yet in prd/proofs.md: the proofs step writes it once the PM answers (owed, rv3.02).
