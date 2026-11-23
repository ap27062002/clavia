---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: decision-review
round: 2
reviewer: decisions-reviewer-lb997-r2b
judged: 8424a9a9b389fc7592c307db9f11c7db86f14f7207270044f365ff3bd75084a3
status: done
---

# Decision review, round 2: slice.obj-lb-playbook-admin-edit-with-chat

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 9 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

Round 2 of this review set (round 1 is kept as decisions-review-round-1.md). The slice has one outcome, the one-way question q.obj-lb-playbook-admin-first-chat-kept in questions.md. It has no decision pages and no two-way door. Code read at HEAD d5c37b62.

Quotes opened (each found with those words, 20 lines around read):
- pm:answers.md "so any editor on any device opens the same chat" (q.obj-lb-playbook-chat-id-stored, Saumya Pandey, 2026-11-02). One chat per playbook; silent on who may fill it first. Fair as the reference option.
- pm:answers.md "not something the legal team has by being in the legal team" (q.chat-conversation-ownership, Apoorva Ankit, 2026-10-29). Fair for differs_from_reference.
- pm:answers.md "edit via chat should be visible to a legal admin for all the playbooks" (2026-11-23). Fair as the reason the kept-chat case is settled.
- fe:clavia/playbooks/playbookChat.ts "if (!id || id === 'new' || !row || !isOwner) return undefined": holds, only the owner stores.
- fe:clavia/playbooks/PlaybookAgentThread.tsx "const caseMemory = (playbookKey: string, userId: unknown) => (userId != null ? `${playbookKey}.${String(userId)}` : playbookKey)": holds. The unkeyed fallback is reached only with no user id; PlaybookChatGate renders the thread only once "!me.loading", so the first render's `knownCase(memory)` already has the user in the key. knownCase, rememberCase, forgetCase and useLatestCase all take the keyed `memory`; no other code in app/src reads `lb.playbookCase` (only a stale doc comment in playbookChat.ts still names `lb.playbookCase.<key>`).
- fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}": holds; with no kept chat, `stored` is null and no grant is given.
- be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json "isAdmin ||": holds, v17 would take a Legal Admin.
- findings:part-2-playbooks.md F-2026-11-24-704664 "Every Legal Admin can read and send in every owner's kept playbook chat": present.
- call:calls/admin-memory-per-person.md "both remembered chats were ignored": present, supports step 4 and step 6.

Silent claims: step 3 says neither PM answer speaks to an Admin first into a playbook with no chat. Re-grepped pm/answers.md for "first message", "first chat", "chat_id", "kept chat", "hand-over", "remember"; the hand-over answer (pm:answers.md "the old chat no longer edits the playbook") is about the old chat, not who fills the new one. Silent holds.

Door re-test of the question (one-way, so no blind row): stored data no (the `chat_id` shape stays), people part way yes, deletes no, sends no, money no, law or privacy yes, permissions yes (option 2 adds an app grant for the owner and widens who may store; the book's save-chat-id who_may already names actor.legal-admin, prd/part-2-playbooks/obj-lb-playbook/save-chat-id.md). I agree with the maker on all 7. Default `wait` is right for a one-way door.

Pick lands: option 1 is now built (d5c37b62 for the per-person memory, playbookChat.ts for owner-only store); task:owner-never-stores-a-chat-they-did-not-start says nothing is left to build and points at the step-10 row once written. Option 2 lands in the same task's "under the other option" words. The hand-over case named in the ask lands in task:hand-over-does-not-reopen-the-old-chat (decided rule obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over), not in this question.

Option left out: keep reading the old unkeyed memory in the look-up only (each candidate is read before it is opened, chatsToTry, so another person's chat falls through), but never mount it at once. It would have closed rv3.01 without dropping anyone's route to their own chat; see rv4.01. Part-way state not covered: see rv4.01 and rv4.02.

## Blind door tests
None: the slice has no two-way decision, so `blind-doors/` is empty and there is nothing to test blind.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv3.01 | q.obj-lb-playbook-admin-first-chat-kept | part-way-missed | Re-checked at d5c37b62: the memory key carries the user (fe:clavia/playbooks/PlaybookAgentThread.tsx "const caseMemory = (playbookKey: string, userId: unknown) => (userId != null ? `${playbookKey}.${String(userId)}` : playbookKey)"), the user id is known on first render (fe:clavia/playbooks/PlaybookChatGate.tsx "const ready = !loading && !me.loading && !chat.loading"), every read and write uses the keyed `memory`, and call:calls/admin-memory-per-person.md "both remembered chats were ignored". Step 4, step 6, the ask, option 1 and the task now say so. A viewer no longer mounts another person's remembered chat on a playbook with no kept chat. | yes | fixed |
| rv3.02 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Still open: step 10 is not in prd/proofs.md and task:owner-never-stores-a-chat-they-did-not-start still names only proof.a-new-playbooks-chat-greets-once-and-keeps-its-id, a one-user row. Also, as written, step 10's When has Ana only open Edit with Chat, yet its Then says `chat_id` "becomes a chat Ana started"; a chat id exists only after a first message, so the When must have Ana send one, and the row needs a "fail if" (Ana is sent home, Ana's page mounts Priya's chat, or `chat_id` holds Priya's chat). Change: when the proofs step writes it, use that When and fail-if, and point the task at it. | no | open |
| rv3.03 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Still open: step 2 gives no count of playbooks with no kept chat id, nor how many were handed over (QA read owed). Change: add the count, and also how many playbooks with no kept chat have a chat only in the old unkeyed memory (rv4.01). | no | open |
| rv4.01 | q.obj-lb-playbook-admin-first-chat-kept | part-way-missed | d5c37b62 itself moves people part way, and step 6 says option 1 moves nobody ("an Admin's chat already started on such a playbook stays theirs; nobody moves") and only "Old unkeyed memory is ignored and the look-up falls back to the kept chat id". On a playbook with no kept chat id (the very case of this question: an owner whose save failed with ".catch(() => undefined)", an Admin who worked in their own chat under the 274b9388 build, a playbook whose chat predates `chat_id`), the viewer's own chat was remembered only under the old key `lb.playbookCase.<key>`, which is now never read. The look-up then has no first candidate (fe:clavia/playbooks/PlaybookAgentThread.tsx "const first = chatsToTry(stored ?? undefined, known)" with both empty) and finds the chat only by its playbook tag among the newest 20 chats, 12 read, or the 5-second give-up ("stored \|\| knownCase(memory) \|\| null") opens a blank new chat (hp.admin-chat-lost-across-devices). For the owner, that blank chat's first message is then stored as the kept chat ("chatIdToSave(reported, row, !!row && isOwner(row, me))"), so the earlier working chat is left off the playbook for good. Change: step 6 must name this state (people whose own chat for a playbook with no kept chat was remembered only under the old key) and its cost, with the count in rv3.03; or the code reads the old key as one more read-checked candidate in useLatestCase (never as the at-once mount), so a chat the viewer cannot read falls through and their own is kept, and step 6 says so. | yes | open |
| rv4.02 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Step 6 says under option 1 "every viewer, owner, Legal Admin or co-editor, starts or reopens their own chat there". After a hand-over the old owner's own per-person memory still names the old chat, so "reopens their own chat" puts them back on a chat that the decided obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over says no longer edits (pm:answers.md "the old chat no longer edits the playbook"). The guard is owed in task:hand-over-does-not-reopen-the-old-chat and hp.hand-over-leaves-admin-chat-editing, so it lands; step 6 should name that exception and the task, so the PM does not read option 1 as closing it. | no | open |

## Pre-mortems
- It is 3 months later and q.obj-lb-playbook-admin-first-chat-kept failed. The likely reason: the PM picked option 1 (as built), and after d5c37b62 shipped, owners and Admins whose own chat on a playbook with no kept chat lived only in the old browser memory pressed Edit with Chat and got a blank chat; the owner's first message there became the kept chat, the earlier working chat was off the playbook, and Clavia "forgot" weeks of drafting. Does the outcome guard against it? No (rv4.01). The other likely reason, an old owner still editing from the old chat after a hand-over, is guarded only once task:hand-over-does-not-reopen-the-old-chat is built (rv4.02).

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv4.01 | d5c37b62 itself moves people part way, and step 6 says option 1 moves nobody ("an Admin's chat already started on such a playbook stays theirs; nobody moves") and only "Old unkeyed memory is ignored and the look-up falls back to the kept chat id". On a playbook with no kept chat id (the very case of this question: an owner whose save failed with ".catch(() => undefined)", an Admin who worked in their own chat under the 274b9388 build, a playbook whose chat predates `chat_id`), the viewer's own chat was remembered only under the old key `lb.playbookCase.<key>`, which is now never read. The look-up then has no first candidate (fe:clavia/playbooks/PlaybookAgentThread.tsx "const first = chatsToTry(stored ?? undefined, known)" with both empty) and finds the chat only by its playbook tag among the newest 20 chats, 12 read, or the 5-second give-up ("stored // knownCase(memory) // null") opens a blank new chat (hp.admin-chat-lost-across-devices). For the owner, that blank chat's first message is then stored as the kept chat ("chatIdToSave(reported, row, !!row && isOwner(row, me))"), so the earlier working chat is left off the playbook for good. Change: step 6 must name this state (people whose own chat for a playbook with no kept chat was remembered only under the old key) and its cost, with the count in rv3.03; or the code reads the old key as one more read-checked candidate in useLatestCase (never as the at-once mount), so a chat the viewer cannot read falls through and their own is kept, and step 6 says so. | Reading the old shared key back cannot tell whose chat it is: the platform's everyone role lets anyone read any chat, so it would bring back rv3.01. The cost is a chat remembered only under the old key on a playbook with no kept chat_id; the look-up still finds it by its playbook tag among the person's newest chats. A person decides whether that loss is acceptable. |
