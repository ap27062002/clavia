---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb997
made_at: 2026-11-24T06:00:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: a Legal Admin's Edit with Chat on a playbook they do not own

The code was read on branch lb-1020 at commit f23562db (LB-997, option 2: a Legal Admin works in the playbook's kept chat, built in c10321ab, which replaced the own-chat build of 274b9388; f23562db limits the grant to the kept chat and lets the kept chat win over the remembered one), with the QA automation
LB | playbook.edit at saved v29. The gap row below was written before 274b9388; its `code does` is the
old screen (no Edit with Chat for a bare Legal Admin). This page says what the code does at f23562db.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | rule-differs | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | (before 274b9388) a Legal Admin who is not the owner and holds no share on the playbook's chat is never offered Edit with Chat, and the chat gate refuses them; the server edit already lets an Admin edit |

Seeds given to find_touched.py: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed; the rule says the Admin is let into the stored chat (`chat_id`); c10321ab and f23562db do that, with an app grant for that one chat | t.01, t.02, t.03, t.04, t.05, t.07 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of the seed rule; its `chat_id` field and `l.chat` link say which chat Edit with Chat opens | t.04, t.06 |
| chat-thread.r.only-the-starter-may-read-it | part-1-chat/chat-thread/00-about.md | reads | added by reader: the book's own rule that nobody reads a chat they were not shared on, "no role"; the platform enforces it (t.08), and it is the rule the build follows instead of the seed's "let into the chat" | t.08 |
| chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | part-1-chat/chat-thread/playbook-thread.md | reads | added by reader: "whoever presses it ... gets that same chat"; f23562db keeps it for the Admin also on a browser that remembers another chat | t.04, t.05 |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | added by reader: only the owner's first chat is stored; an Admin's first chat on a playbook with no kept chat is never stored by the Admin | t.06 |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the older editor rule the screens followed before 274b9388; still names only the owner and chat Admins or Contributors as chat users | t.01, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | added by reader: the list row menu; `chatOpener` decides who gets Edit with Chat |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: `mayArchiveOrDeletePlaybook` is `isLegalAdmin`, reused as the Admin test for Edit with Chat |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook panel; `canOpenChat` draws its Edit with chat button and the from-list open |
| fe:clavia/playbooks/PlaybookChatGate.tsx | n/a | n/a | yes | added by reader: the chat page's gate; `opens` lets a person into the chat page |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: picks which conversation the copilot mounts; `adminMayWorkIn` is the kept chat id, and the grant is passed only when the open chat equals it |
| fe:clavia/playbooks/usePlaybookChatAccess.ts | n/a | n/a | yes | added by reader: the one hook for the person's rights on the playbook's chat, shared by the gate, the panel and the thread |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | added by reader: `grant` widens a reader's chat controls and clears `denied` (c10321ab) |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: passes the Admin's grant to the chat controls |
| fe:clavia/playbooks/playbookChat.ts | n/a | n/a | yes | added by reader: `chatIdToSave` stores a chat id only for the owner, and only when none is stored |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | yes | added by reader: LB \| playbook.edit, the server write every chat and panel edit goes through |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The list row menu offers Edit with Chat to the owner, a chat editor, or a Legal Admin, on every playbook that is not archived. | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | fe:clavia/playbooks/playbookListRules.ts "const chatOpener = mine \|\| !!s.chat?.canSend \|\| archiverOrDeleter" · fe:clavia/playbooks/playbookListRules.ts "(chatOpener && !archived ? (['edit-with-chat'] as const) : [])" · fe:data/playbookAccess.ts "return isLegalAdmin(me)" | yes |
| t.02 | The playbook panel's full view draws its Edit with chat button for a Legal Admin on every playbook that is not archived, except on its link page; pressing it on an archived playbook does nothing. | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const canOpenChat = !!row && (isOwner(row, me.userId) \|\| !!chat.rights?.canSend \|\| admin) && !open.published" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const admin = isLegalAdmin(me)" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat \|\| archived) return" | yes |
| t.03 | The chat page's gate lets a Legal Admin in on every playbook, with no share. | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | fe:clavia/playbooks/PlaybookChatGate.tsx "!row \|\| isOwner(row, me.userId) \|\| isLegalAdmin(me)" | yes |
| t.04 | Once in, a Legal Admin who is not the owner opens the chat kept on the playbook (`chat_id`), and the app grants them send and comment in it on top of the chat's own sharing, with no rename, delete or share; any other chat (a `?case=` in the address, one this browser remembers) gets no grant, and a playbook with no kept chat gives none. | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminMayWorkIn = !isNew && !!row && !isOwner(row, viewer.userId) && isLegalAdmin(viewer) ? stored : undefined" · fe:clavia/playbooks/PlaybookAgentThread.tsx "grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}" · fe:clavia/playbooks/PlaybookAgentThread.tsx "const stored = isNew ? null : rowLoading ? undefined : (row?.chat_id?.trim() \|\| null)" · fe:clavia/playbooks/PlaybookAgentThread.tsx "canSend: true, canComment: true, canEdit: false, canDelete: false, canShare: false" | yes |
| t.05 | So the Admin gets the same kept chat as the owner on every device: a chat this browser remembers is shown first and swapped for the kept one once the row names it, unless a new chat started here; a playbook with no kept chat id falls back to this browser's memory and the playbook tag on recent chats. | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!stored \|\| !remembered.current \|\| asked \|\| mounted \|\| found === stored \|\| found !== remembered.current) return" · fe:clavia/playbooks/PlaybookAgentThread.tsx "const stored = isNew ? null : rowLoading ? undefined : (row?.chat_id?.trim() \|\| null)" · fe:clavia/playbooks/PlaybookAgentThread.tsx "const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)" | yes |
| t.06 | A chat a Legal Admin starts on a playbook with no kept chat is never stored by the Admin: only the owner saves `chat_id`, and only when none is stored, so the stored chat stays the owner's. | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | fe:clavia/playbooks/playbookChat.ts "if (!id \|\| id === 'new' \|\| !row \|\| !isOwner) return undefined" · fe:clavia/playbooks/playbookChat.ts "if (row.chat_id?.trim()) return undefined" | yes |
| t.07 | Every edit the Admin's chat makes goes through LB \| playbook.edit, which already lets a Legal Admin write a playbook they neither own nor are shared on. | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "if (!allowed && !isAdmin) {" | yes |
| t.08 | The chat header no longer sends a granted Legal Admin home: it counts a reader as denied only when the chat's own sharing denies them and the app grants nothing; the refusal seen on QA before c10321ab was this app check, since the platform's everyone role answers VIEW on every chat. So a role now gives a route into another person's conversation, which the starter rule forbids. | chat-thread.r.only-the-starter-may-read-it | fe:clavia/chat/caseControls.tsx "denied: (access.denied && !grant) \|\| (missing && !busy)," · fe:clavia/chat/caseControls.tsx "can: grant ? widen(access, grant) : access," · call:calls/admin-opens-owners-chat.md "the platform refused the read of the owner's conversation" · call:calls/admin-opens-owners-chat-with-grant.md "the owner's chat opened with her messages and the composer enabled" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for `runtimeContext` and `playbookId` in fe:clavia/playbooks; the inventory json_id_paths for obj-lb-playbook (touched.json lists none) | 1 |
| used-by | grep for readers of `chat_id` and of `chatIdToSave`; the delete-clears-the-id rule (obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id) reads only the stored id, so a chat an Admin started on a playbook with no kept chat is outside it; no row found that this slice changes | 0 |
| history | grep for history or audit writes in PlaybookAgentThread.tsx and playbook.edit v29; the slice writes no history row of its own | 0 |
| timer | grep for setTimeout and schedules in the thread; LOOKUP_TIMEOUT_MS only gives up the look-up and falls back to the stored or remembered chat, which is null for the Admin | 0 |
| shared-code | grep for usePlaybookChatAccess callers | 1 |
| copy | grep for localStorage in PlaybookAgentThread.tsx | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | chat-thread | obj-lb-playbook | the Admin's conversation `additional.runtimeContext.playbookId` | a chat an Admin started on a playbook with no kept chat (and any chat on a playbook before its `chat_id` is saved) is tied to the playbook only by this tag inside the conversation, never by `chat_id`; a deleted or renamed playbook leaves it pointing at nothing, and no rule names it | obj-lb-playbook.l.chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)" |
| h.02 | copy | obj-lb-playbook | chat-thread | browser local storage `lb.playbookCase.<playbook key>.<user id>` | a playbook's chat is remembered per browser and, since d5c37b62, per person (`lb.playbookCase.<key>.<userId>`), so another person on the same browser never meets it; another device or a cleared browser looks it up again among recent chats and may start a second one | obj-lb-playbook.f.chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "localStorage.setItem(CASE_KEY(memory), caseId)" |
| h.03 | shared-code | obj-lb-playbook | chat-thread | `useCaseControls` `grant` (caseControls.tsx, CaseChatHeader.tsx, PlaybookAgentThread.tsx) | the chat controls every chat screen uses now take an app grant; only the playbook thread passes one, so a second caller that passes a grant would widen another chat the same way | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | fe:clavia/chat/caseControls.tsx "can: grant ? widen(access, grant) : access," |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.08 | chat-thread.r.only-the-starter-may-read-it | nobody may read a conversation they did not start unless shared, "no role, no seat and no membership of the legal team" | a Legal Admin reads and sends in the owner's kept playbook chat by role (only that chat, f23562db), as obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook asks | wrong-fact |

## 7. Already true?
Answer: yes
- After c10321ab the code does what the seed rule says: offered on every playbook (t.01, t.02), let into the chat page (t.03), let into the kept chat without a share (t.04, t.05), and allowed to edit (t.07). What is left is the book: the starter rule must name this exception (d.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The seed rule (decided, PM answer of 2026-11-23) and chat-thread.r.only-the-starter-may-read-it disagree, and the code now follows the seed; the starter rule needs the playbook exception. The row is settled, so this is a book fix through d.01, not a new door. | no | t.04, t.08 |
| o.02 | Every Legal Admin can now read every owner's playbook conversation, files and replies included, and the owner sees the Admin's turns in their chat. The PM's answer took this option, but the question was filed two-way though it is a privacy reach; worth a PM confirmation (finding). | no | t.04, t.08 |
