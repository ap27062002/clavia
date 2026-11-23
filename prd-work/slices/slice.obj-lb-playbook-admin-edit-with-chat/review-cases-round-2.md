---
slice: slice.obj-lb-playbook-admin-edit-with-chat
round: 2
status: done
checked: [chat-thread.playbook-thread~obj-lb-playbook.l.chat, chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id, chat-thread.playbook-thread.k.admin-chat-after-a-hand-over, chat-thread.playbook-thread.k.admin-browser-remembers-another-chat, chat-thread.playbook-thread.k.owner-and-admin-edit-at-once, chat-thread.playbook-thread.k.admin-chat-found-again-on-another-device, chat-thread.playbook-thread~chat-thread.l.playbook]
skill_version: git:746d10f0 files:882d9a07
---

# Case review: slice.obj-lb-playbook-admin-edit-with-chat

Rows checked: 7 (round 1's `checked:` list, all still in cases.md). One-way rows checked: 6 of 6. Rows the decider changed: 2 (k.admin-first-chat-on-a-playbook-with-no-chat-id, k.admin-browser-remembers-another-chat), both in the list. No `no one is part way through` line in section 1.

What held:
- k.admin-first-chat-on-a-playbook-with-no-chat-id (r1.01, r1.03): the reason now says the shared-browser case, and the code bears it out. The memory key has no user in it (fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`"); the owner's page opens it first (fe:clavia/playbooks/PlaybookAgentThread.tsx "isNew || asked || brief ? undefined : knownCase(playbookKey)"); a failed read of a tried chat is kept (fe:clavia/playbooks/playbookChat.ts "if (i < kept) return ids[i]!"); the owner's save stores whatever the copilot reports (fe:clavia/playbooks/PlaybookAgentThread.tsx "const id = chatIdToSave(reported, row, !!row && isOwner(row, me))"). The reason now says the screen saves for the owner only and v17 would also take a Legal Admin (be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json "def isAdmin = LEGAL_ADMIN_Z"). One-way, names the question. Holds.
- k.admin-browser-remembers-another-chat (r1.02): the reason now names the three places: the first open (fe:clavia/playbooks/PlaybookAgentThread.tsx "isNew || asked || brief ? undefined : knownCase(playbookKey)"), the look-up (fe:clavia/playbooks/PlaybookAgentThread.tsx "const first = chatsToTry(stored ?? undefined, known)") and the 5 second fallback (fe:clavia/playbooks/PlaybookAgentThread.tsx "setFound((f) => (f === undefined ? (stored || knownCase(playbookKey) || null) : f))"). Holds.
- Question q.obj-lb-playbook-admin-chat-own-or-kept: the ask now names the shared-browser store, the hand-over and the 20-chat limit. Options, default, door and who are set. Holds.
- hp.admin-first-chat-is-never-kept: now says v17 "would also take a Legal Admin" and adds the shared-browser case with a proof that the owner never stores the Admin's chat. Holds (one wording left, r2.01).
- chat-thread.playbook-thread~obj-lb-playbook.l.chat: unchanged; on a playbook that keeps a chat id the save returns nothing (fe:clavia/playbooks/playbookChat.ts "if (row.chat_id?.trim()) return undefined"), so "never replaces it" holds for a kept id. Holds.
- k.admin-chat-after-a-hand-over, k.owner-and-admin-edit-at-once, k.admin-chat-found-again-on-another-device, chat-thread.playbook-thread~chat-thread.l.playbook: unchanged since round 1, code quotes found again (fe:clavia/playbooks/PlaybookAgentThread.tsx "useRecentCases(20, { newChat: false })"). Hold.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id | wrong-fact | slice:cases.md "the owner's save stores a chat the owner cannot read, so every editor is sent home" (fixed: the reason and the question's ask now name the shared-browser case) | yes | fixed |
| r1.02 | chat-thread.playbook-thread.k.admin-browser-remembers-another-chat | unclear | slice:cases.md "the remembered chat is opened in three places that all must pass it over" (fixed) | no | fixed |
| r1.03 | chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id | unclear | slice:hard-parts.md "LB playbook.save_chat_id v17 would also take a Legal Admin" (fixed in the row and the hard part) | no | fixed |
| r2.01 | chat-thread.playbook-thread.k.admin-first-chat-on-a-playbook-with-no-chat-id | unclear | Two lines in hard-parts.md still say the Admin's chat is never stored, which r1.01 showed is not so on a shared browser: the prompt list says slice:hard-parts.md "the kept chat id stays the owner's and the Admin's chat is never stored", and the why cell of hp.admin-first-chat-is-never-kept says slice:hard-parts.md "the owner's next first chat becomes the kept one while the Admin keeps a separate one" with no "on a fresh browser". Change: add "unless the owner's browser remembers the Admin's chat (hp.admin-first-chat-is-never-kept)" to the first and "on a fresh browser" to the second. The row itself is right. | no | fixed |
