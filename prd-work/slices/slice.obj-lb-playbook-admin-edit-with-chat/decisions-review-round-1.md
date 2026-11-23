---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: decision-review
round: 1
reviewer: decisions-reviewer-lb997-r3fresh
judged: 25965b350732029b70d51c2779be6c63ac84dde79227ab60be7bc33cb8c27d86
status: done
---

# Decision review, round 1: slice.obj-lb-playbook-admin-edit-with-chat

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 7 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

A new review set: the earlier set (rounds 1 and 2, closed with rv2.03 handed to the person) is kept in agreed/decisions-review.2026-11-24/; this round starts again because questions.md changed after it. The slice has one outcome, the one-way question q.obj-lb-playbook-admin-first-chat-kept in questions.md. It has no decision pages and no two-way door. Code read at HEAD f23562db.

Quotes opened (each found with those words, 20 lines around read):
- pm:answers.md "so any editor on any device opens the same chat" (q.obj-lb-playbook-chat-id-stored, Saumya Pandey, 2026-11-02). One chat per playbook for every editor; silent on who may fill it first. Fair reading as the reference option.
- pm:answers.md "not something the legal team has by being in the legal team" (q.chat-conversation-ownership, Apoorva Ankit, 2026-10-29). Reaching a chat is the starter's grant. Fair reading for differs_from_reference.
- pm:answers.md "edit via chat should be visible to a legal admin for all the playbooks" (q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin, Apoorva Ankit, 2026-11-23). The question reads it as settling which chat; fair.
- fe:clavia/playbooks/playbookChat.ts "if (!id || id === 'new' || !row || !isOwner) return undefined" (line 124). Only the owner's page stores; holds.
- fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" (line 282), with `adminMayWorkIn` = `stored` for a non-owner Legal Admin. With no kept chat, `stored` is null and no grant is given; holds. The swap effect "if (!stored || !remembered.current || asked || mounted ..." returns at once when `stored` is null, so on a playbook with no kept chat the remembered chat stays mounted; holds (step 4).
- be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json: the check holds "isAdmin ||\n    chatEditor(...)", so "v17 would take a Legal Admin" holds.
- findings:part-2-playbooks.md F-2026-11-24-704664 "Every Legal Admin can read and send in every owner's kept playbook chat": written and dated, as step 8 says.
- call:calls/admin-grant-only-kept-chat.md "the address chat was refused and hk was sent to": present; supports the ask's "a `?case=` naming another chat is refused".

Silent claims: step 3 says neither PM answer speaks to an Admin first into a playbook with no chat. I grepped pm/answers.md for "first message", "first chat", "chat_id", "kept chat" and "hand"; the hand-over answer (pm:answers.md "the old chat no longer edits the playbook") is about the old chat, not who fills the new one. Silent holds.

Door re-test of the question (one-way, so no blind row): stored data no (the `chat_id` shape stays), people part way yes, deletes no, sends no, money no, law or privacy yes, permissions yes (option 1 also narrows the decided rule obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, whose words store "the chat's id" from whoever sends first, and whose action's who_may names actor.legal-admin). I agree with the maker on all 7. Default `wait` is right for a one-way door.

Pick lands: option 1's guard (the owner's page passes over a remembered chat she did not start) lands in tasks.md task:owner-never-stores-a-chat-they-did-not-start ("it neither mounts it nor reports it"), which waits on this question. Option 2 lands in the same task's "under the other option" words. The earlier rv2.03 asked for exactly this mount change in the task and in option 1's words; both now carry it (its build is still owed, as the earlier set handed over).

Option left out: the Admin may not start a chat on a playbook with no kept chat (Edit with Chat tells them the owner must start it). It would remove the split and widen nobody, but it hides Edit with Chat on some playbooks, against the 23 Nov answer "visible to a legal admin for all the playbooks"; leaving it out does not matter. Part-way state not covered: see rv3.01.

## Blind door tests
None: the slice has no two-way decision, so `blind-doors/` is empty and there is nothing to test blind.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv3.01 | q.obj-lb-playbook-admin-first-chat-kept | part-way-missed | The ask and option 1 say that with no kept chat "the Admin works in a chat they started", and the guard is only "the owner's page passes over a remembered chat she did not start". The browser memory has no user in its key (fe:clavia/playbooks/PlaybookAgentThread.tsx "isNew \|\| asked \|\| brief ? undefined : knownCase(playbookKey)"), and the kept-chat swap does nothing when `stored` is null. The question itself lists "just handed over" among the no-kept-chat cases: obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over clears `chat_id`, and the old owner's chat still exists and is still remembered on any browser the old owner used. A Legal Admin (or any other editor) who is not the old owner and presses Edit with Chat on that browser has the old owner's chat mounted, gets no grant (`adminMayWorkIn` is null), and CaseChatHeader "if (denied) navigate('/', { replace: true })" sends them home on every press, so they never reach a chat they started there. The same holds after an owner's save failed silently ("`.catch(() => undefined)`"). Change: step 6 must name this state (a non-owner on a browser that remembers another person's chat for a playbook with no kept chat, most often the old owner's after a hand-over), and option 1's guard and task:owner-never-stores-a-chat-they-did-not-start must say "a viewer's page passes over a remembered chat that viewer did not start" (or the memory key is per user), not only the owner's. | yes | fixed |
| rv3.02 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Step 10's proof is not in prd/proofs.md, and task:owner-never-stores-a-chat-they-did-not-start names only proof.a-new-playbooks-chat-greets-once-and-keeps-its-id, a one-user row ("actor.lawyer Ana (the one test user)") that passes whether or not the pass-over is built. tasks.md section 6 lists "the owner never stores a chat they did not start (hp.admin-first-chat-is-never-kept)" as a proof still to write, so it is tracked. Suggest: once the PM answers, write step 10 (with rv3.01's Admin-after-hand-over case) as an agreed proof row before the task is built, and point the task at it. | no | open |
| rv3.03 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Step 2 still gives no count of playbooks without a kept chat id (QA read owed, rv2.07 of the earlier set). Suggest the count, and how many were handed over, so the PM can weigh how often rv3.01's state comes up. | no | open |

## Pre-mortems
- It is 3 months later and q.obj-lb-playbook-admin-first-chat-kept failed. The likely reason: the PM picked option 1 and the task was built only for the owner's page; after a hand-over on a shared team laptop, the old owner's chat was still remembered, so every Legal Admin and the new owner's co-editors who pressed Edit with Chat there were sent home with no message, and support read it as "Edit with Chat is broken for Admins". Does the outcome guard against it? No for non-owners (rv3.01); yes for the owner (the task's pass-over), once built and proved (rv3.02).

## How round 1 was closed

- rv3.01: fixed in code by d5c37b62. The browser memory is keyed per person (fe:clavia/playbooks/PlaybookAgentThread.tsx "const caseMemory = (playbookKey: string, userId: unknown) => (userId != null ? `${playbookKey}.${String(userId)}` : playbookKey)"), and the old unkeyed memory is ignored, so after a hand-over or a failed save no viewer meets another person's remembered chat (call:calls/admin-memory-per-person.md "both remembered chats were ignored"). Step 6, step 4, the ask, option 1 and task:owner-never-stores-a-chat-they-did-not-start now say the guard is built for every viewer.
- rv3.02: open, not blocking, owed. The step-10 row needs the proofs step to write it into prd/proofs.md once the PM answers; this slice may not edit prd/. Step 10 and the task say so.
- rv3.03: open, not blocking, owed. The QA count of playbooks without a kept chat id (and how many were handed over) is not read yet; step 2 says so.
