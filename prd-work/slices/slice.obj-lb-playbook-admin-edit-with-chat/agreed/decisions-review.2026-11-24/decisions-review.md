---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: decision-review
round: 2
reviewer: decisions-reviewer-lb997-r2
judged: 2b7b35e74270db1942caa3f2222a962c10f3b36cb35e65b725c85381907dbd39
---

# Decision review, round 2: slice.obj-lb-playbook-admin-edit-with-chat

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 7 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

The slice has one outcome: the one-way question q.obj-lb-playbook-admin-first-chat-kept in questions.md. It has no decision pages and no two-way door, so `blind-doors/` is empty. The round 1 question (q.obj-lb-playbook-admin-chat-own-or-kept) was withdrawn after c10321ab built option 2; its findings are kept below with my own re-check.

Quotes opened (each found on its page with those words, 20 lines around read):
- pm:answers.md "so any editor on any device opens the same chat" (q.obj-lb-playbook-chat-id-stored, Saumya Pandey, 2026-11-02). Says one chat per playbook for every editor; silent on who may fill it first. Fair reading.
- pm:answers.md "not something the legal team has by being in the legal team" (q.chat-conversation-ownership, Apoorva Ankit, 2026-10-29). Says reaching a chat is the starter's grant. Fair reading.
- pm:answers.md "edit via chat should be visible to a legal admin for all the playbooks" (q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin, Apoorva Ankit, 2026-11-23). The slice now reads it as the "let into the kept chat" option, as round 1 asked.
- fe:clavia/playbooks/playbookChat.ts "if (!id || id === 'new' || !row || !isOwner) return undefined" (chatIdToSave). Present; only the owner's save stores.
- be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json (LB playbook.save_chat_id v17): its check is "ownerUserId == caller || isAdmin || chatEditor(...)". The claim "v17 would take a Legal Admin" holds.
- fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminGrant = !isNew && !!row && !isOwner(row, viewer.userId) && isLegalAdmin(viewer) ? ADMIN_IN_PLAYBOOK_CHAT : undefined" and fe:clavia/chat/caseControls.tsx "denied: (access.denied && !grant) || (missing && !busy),". Present; see rv2.01.
- call:calls/admin-opens-owners-chat-with-grant.md "the owner's chat opened with her messages and the composer enabled". Present.

Door re-test of the question (one-way, so not a blind row): stored data no (the `chat_id` shape stays; option 2 only writes Admin-started ids into it), people part way yes, deletes no, sends no, money no, law or privacy yes, permissions yes. I agree with the maker on all 7. The door stays one-way, default `wait`.

Round 1 closings re-checked: rv1.01, rv1.03, rv1.04, rv1.06 and rv1.07 hold as the maker wrote. rv1.02 holds in that task:owner-never-stores-a-chat-they-did-not-start exists in tasks.md and hp.admin-first-chat-is-never-kept has the proof; that task only covers the save, which is rv2.03. rv1.05 holds in that step 8 now names GDPR Art. 5(1)(c), 5(1)(f) and 32; the "finding for the PM to confirm" the closing promises is written nowhere, which is rv2.04.

## Blind door tests
None: the slice has no two-way decision, so `blind-doors/` is empty and there is nothing to test blind.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-playbook-admin-chat-own-or-kept | quote-does-not-say-it | Round 1: the 23 Nov answer was read as not naming a chat. Re-check: the question was withdrawn; questions.md now says "Which chat a Legal Admin works in is settled: the PM's answer of 23 Nov", and no reference_option sits on an own-chat option. | yes | fixed |
| rv1.02 | q.obj-lb-playbook-admin-chat-own-or-kept | pick-lands-nowhere | Round 1: the history guard landed nowhere. Re-check: the new question's guard lands in tasks.md task:owner-never-stores-a-chat-they-did-not-start and in hp.admin-first-chat-is-never-kept's proof. (Its reach is too short: rv2.03.) | yes | fixed |
| rv1.03 | q.obj-lb-playbook-admin-chat-own-or-kept | missing-option | Round 1: an Admin-own-chat-shared-back option was missing. Re-check: withdrawn with every own-chat option. | yes | fixed |
| rv1.04 | q.obj-lb-playbook-admin-chat-own-or-kept | part-way-missed | Round 1: an Admin with a Commenter share, and a written share outliving the Admin level. Re-check: fe:clavia/chat/caseControls.tsx "can: grant ? widen(access, grant) : access," lifts a Commenter Admin to send; no written share exists. | yes | fixed |
| rv1.05 | q.obj-lb-playbook-admin-chat-own-or-kept | law-missed | Round 1: step 8 said GDPR n/a. Re-check: q.obj-lb-playbook-admin-first-chat-kept step 8 names GDPR Art. 5(1)(c), 5(1)(f), Art. 32 and privilege. (The PM finding it promises is rv2.04.) | yes | fixed |
| rv1.06 | q.obj-lb-playbook-admin-chat-own-or-kept | unclear | Round 1: the QA refusal "may be" the app. Re-check: call:calls/admin-opens-owners-chat-with-grant.md "So the earlier refusal was the app's own check". | no | fixed |
| rv1.07 | q.obj-lb-playbook-admin-chat-own-or-kept | unclear | Round 1: Send to Clavia follows the pick. Re-check: withdrawn; no option makes the Admin a Contributor. | no | fixed |
| rv2.01 | q.obj-lb-playbook-admin-first-chat-kept | part-way-missed | Option 1 says "keep as built", and step 9 says it "widens no one's reading". As built, the Admin's grant is not tied to the kept chat: fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminGrant = !isNew && !!row && !isOwner(row, viewer.userId) && isLegalAdmin(viewer) ? ADMIN_IN_PLAYBOOK_CHAT : undefined" never compares the mounted `chatId` with `row.chat_id`, and fe:clavia/chat/caseControls.tsx "denied: (access.denied && !grant) \|\| (missing && !busy)," then clears `denied` for whatever chat is mounted. So on a playbook that keeps no chat id, a Legal Admin's page that mounts a chat they did not start (this browser's `lb.playbookCase.<key>`, for example the old owner's chat after a hand-over, or an owner chat whose save failed silently, "`.catch(() => undefined)`") gets send and comment in it. The same holds for any `?case=<id>` in the address (`const [mounted, setMounted] = useState(() => asked)`), on any playbook, since PlaybookChatGate lets every Legal Admin in: an Admin can read and send in any conversation by its id, beyond the decided "let into the chat kept on it" and the chg.md starter-rule exception "the chat kept on a playbook (`chat_id`)". Change: step 4 and step 6 must name this state, and option 1 must say whether "as built" includes it; either add to option 1 (and to a task) "the grant applies only when the mounted chat is the playbook's `chat_id`", or ask it as part of this question. Without it the PM picks "keep as built" believing nobody's reading is widened. | yes | fixed |
| rv2.02 | q.obj-lb-playbook-admin-first-chat-kept | quote-does-not-say-it | cases.md row chat-thread.playbook-thread.k.admin-follows-an-address-naming-another-chat answers keep: "the reader is sent home, the Admin as anyone else", sourced on fe:clavia/playbooks/PlaybookAgentThread.tsx "const [mounted, setMounted] = useState(() => asked)". That quote only says the address chat is mounted; after c10321ab the Admin is granted and not sent home (caseControls `denied` above). tasks.md repeats it ("an ungranted reader is sent home") and plans a test where "a Legal Admin opens the playbook chat address carrying a case id of another playbook's chat", which will see the Admin let in, not sent home. This row feeds the question's step 6 picture of who is part way. Change: correct the row's answer and reason (the Admin is granted into the address chat today), and route it with rv2.01 to the question or a task that limits the grant to the kept chat. | yes | fixed |
| rv2.03 | q.obj-lb-playbook-admin-first-chat-kept | pick-lands-nowhere | Option 1's promise and step 10's Then ("becomes a chat Ana started, never Priya's") need the owner, on the shared browser, to start her own chat. The only task, task:owner-never-stores-a-chat-they-did-not-start, changes the save ("the owner's save stores only a chat the owner started"). It does not change the mount: for Ana, useLatestCase tries `chatsToTry(stored ?? undefined, known)` with `known` = Priya's remembered chat; its runtimeContext names the playbook, so pickPlaybookChat picks it; Ana holds no grant (adminGrant is for non-owners), so CaseChatHeader "if (denied) navigate('/', { replace: true })" sends her home on every press from that browser. Ana never reaches a chat she started there, and the proof fails even with the task built. Change: the task (and option 1's words) must also say the owner's page passes over a remembered chat she did not start (or the browser key is per user), so her own first chat can start and be kept. | yes | open |
| rv2.04 | q.obj-lb-playbook-admin-first-chat-kept | pick-lands-nowhere | Step 8: "The wider reach already decided (every Legal Admin reads every owner's kept chat) is noted as a finding for the PM to confirm." No such finding exists: prd-work/findings/part-1-chat.md and part-2-playbooks.md have no entry dated 2026-11-23 or 2026-11-24 and none naming LB-997, the kept chat or q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin; hard-parts hp.owners-conversation-is-private's `becomes` holds only a case row and a proof. today.md o.02 calls it "worth a PM confirmation (finding)". Change: write the finding (in prd-work/findings/part-1-chat.md or part-2-playbooks.md) or put the confirmation in questions.md as its own one-way question; otherwise drop the claim from step 8. | yes | fixed |
| rv2.05 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Step 3: "The book's first-turn rule names the Legal Admin among who may store the chat id." The rule's text (prd/part-2-playbooks/obj-lb-playbook/save-chat-id.md obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id) names no one; it is the action's front matter `who_may: [actor.lawyer, actor.legal-admin]`. Suggest "the action's who_may names the Legal Admin". | no | fixed |
| rv2.06 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Stale own-chat words after c10321ab, which the PM and the next steps will read beside the question: cases.md chat-thread.playbook-thread~chat-turn.s.running "the Admin's own chat is a separate conversation"; today.md section 2 "the build opens a chat of the Admin's own instead", t.06 "The Admin's own conversation is never stored", h.01 and h.02; hard-parts hp.two-rules-disagree "the build follows the starter rule and gives the Admin a chat of their own", hp.owner-and-admin-import-at-once "two chats with two agent copies", hp.admin-chat-lost-across-devices. Suggest re-wording to the built option 2, keeping the own-chat words only for a playbook with no kept chat. | no | fixed |
| rv2.07 | q.obj-lb-playbook-admin-first-chat-kept | unclear | Step 2 gives no number (check.py R4). Suggest a count of playbooks that keep no `chat_id` today (QA read) and of Legal Admins, so the PM can weigh the split. | no | open |

Option left out (not a finding): the Admin's first chat becomes kept and the owner gets read-only sight of it; it breaks the PM's one-chat answer for the owner, so leaving it out does not matter. Part-way state: Admin chats made under the own-chat build 274b9388 exist only on branch lb-1020 (`git branch -a --contains 274b9388`), so no user holds one; not a finding.

## Pre-mortems
- It is 3 months later and q.obj-lb-playbook-admin-first-chat-kept failed. The likely reason: the PM picked "keep as built" to widen nobody's reading, but as built the Admin's grant follows any mounted chat, so an Admin opened a former owner's (or any person's) conversation by browser memory or by a `?case=` link and could send in it; and on a shared browser the owner was sent home on every Edit with Chat because her page kept mounting the Admin's remembered chat, so the promised "owner's own first chat becomes kept" never happened. Does the outcome guard against it? No: rv2.01, rv2.02 and rv2.03.

## How round 2 was closed

Closed by the maker on the code and a QA run; a fresh round 3 decision reviewer may re-check them.

- rv2.01: fixed in code by f23562db. The grant is passed only when the open chat is the kept chat: fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}". A playbook with no kept chat gives no grant, and a `?case=` naming another chat gets none (call:calls/admin-grant-only-kept-chat.md "the address chat was refused and hk was sent to"). The question's ask, steps 4, 6 and 9 and option 1 now say this, so "keep as built" widens nobody's reading.
- rv2.02: the cases.md row k.admin-follows-an-address-naming-another-chat is re-answered for f23562db (another chat's address gets no grant; a Legal Admin not shared on it is sent home), and tasks.md section 4 quotes the grant line.
- rv2.03: kept open as a task with the question. After f23562db it is limited to a playbook with no kept chat id. Option 1 now says the owner's page passes over a remembered chat she did not start, and task:owner-never-stores-a-chat-they-did-not-start covers the mount and the save, waiting on q.obj-lb-playbook-admin-first-chat-kept. Status stays open until that task is built and its proof passes.
- rv2.04: finding written: F-2026-11-24-704664 in findings:part-2-playbooks.md (privacy; every Legal Admin can read and send in every owner's kept playbook chat; the platform everyone role already gives VIEW and EDIT, F-2026-11-17-chat-role-view). Step 8 names it.
- rv2.05: step 3 now says the action's who_may names the Legal Admin.
- rv2.06: stale own-chat words re-worded in cases.md, today.md and hard-parts.md; the own-chat words stay only for a playbook with no kept chat.
- rv2.07: open, not blocking. No QA count of playbooks without a chat id yet; step 2 says the read is owed.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.03 | Option 1's promise and step 10's Then ("becomes a chat Ana started, never Priya's") need the owner, on the shared browser, to start her own chat. The only task, task:owner-never-stores-a-chat-they-did-not-start, changes the save ("the owner's save stores only a chat the owner started"). It does not change the mount: for Ana, useLatestCase tries `chatsToTry(stored ?? undefined, known)` with `known` = Priya's remembered chat; its runtimeContext names the playbook, so pickPlaybookChat picks it; Ana holds no grant (adminGrant is for non-owners), so CaseChatHeader "if (denied) navigate('/', { replace: true })" sends her home on every press from that browser. Ana never reaches a chat she started there, and the proof fails even with the task built. Change: the task (and option 1's words) must also say the owner's page passes over a remembered chat she did not start (or the browser key is per user), so her own first chat can start and be kept. | Needs the PM's pick on q.obj-lb-playbook-admin-first-chat-kept first: the owner's page passing over a remembered chat she did not start is option 1's task (task:owner-never-stores-a-chat-they-did-not-start), unbuilt until the PM answers; after f23562db it is limited to a playbook with no kept chat id. |
