---
id: tasks-review.obj-lb-playbook-admin-edit-with-chat
kind: tasks-review
slice: slice.obj-lb-playbook-admin-edit-with-chat
reviewed_by: size-checker-lb1020 (fresh, wrote no task, not the planner task-planner-lb997)
verdict: send-back
goes_to: none
cost: 0 reader runs, about 80k tokens, about 20 minutes
task_count: 27
range: 16 to 32
judged: de137a72f5ac3bcbeff5523e04c863751c5892e8fdf19b811f5b7f38b7d749f4
---

# Size check: slice.obj-lb-playbook-admin-edit-with-chat

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen for feat.playbooks-build (dec.2026-11-02.playbooks-depth), cap 3 rows per build task | yes |
| c.rows | rows to cover | 12 | 10 rows in cases.md (section 3: 2, section 4: 1, sections 5 and 6: none, section 7: 7) plus 2 changed rules in chg.md, 0 decisions: 12 | yes |
| c.no-build | rows that need no build | 4 | 4: l.playbook ripple, s.running part-way, k.admin-opens-an-archived-playbooks-chat, k.admin-follows-an-address-naming-another-chat | yes |
| c.build-rows | rows to build | 8 | 12 minus 4: 8, cut 3 + 3 + 2 rows to cover across the 3 build tasks (each also names one proof-proved rule, so 3 cells each, at the cap) | yes |
| c.items | build items | 1 | 1: code-app Legal Brain app (PlaybookAgentThread.tsx, playbookChat.ts, ImportAgentPlaybook.tsx). No automation, object or data move under the recommended option | yes |
| c.layers | layers | 1 | 1: page | yes |
| c.moves | data moves | 0 | 0: no stored row is rewritten (hard-parts.md prompt "Old data" agrees) | yes |
| c.proofs | proofs | 13 | 13 agreed rows proving a touched id; 11 have a stored or api part plus a screen part (two test agents), 2 are screen only (list-row-menu, edit-with-chat-goes-to-the-playbooks-address) | yes |
| c.range | range | 16 to 32 | build max(1, ceil(8/3)=3)=3 to max(1, 8x1)=8; proofs 13 to 13+11=24; 16 to 32. Same as size-first.json, no moves | yes |
| c.count | tasks | 27 | 3 build + 24 test = 27, inside 16 to 32 | yes |
| c.per-row | tasks per row to build | 3 build tasks for 8 rows | 2.7 rows per build task, the lowest cut the cap allows | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | chat-thread.playbook-thread.k.admin-opens-an-archived-playbooks-chat (no build) | task:test-playbook-archive-only-a-legal-admin-archives-matrix-stored | yes: LB playbook.edit v29 sends a non-owner to the chat step with `archived` set, and that step refuses after the Legal Admin check with the archived words, so an Admin's import into an archived playbook is refused | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "This playbook is archived. Restore it to drafts first to change it." |
| s.2 | chat-thread.playbook-thread~chat-thread.l.playbook (no build) | task:test-edit-with-chat-goes-to-the-playbooks-address-screen | yes: source is a book rule with status today, and the list's Edit with Chat goes to the key-only address for anyone | see chat-thread.playbook-thread.r.the-address-names-the-playbook (status: today) · fe:clavia/playbooks/PlaybooksListScreen.tsx "navigate(`/chat/${pbThreadId(row.playbook_key)}`)" |
| s.3 | chat-thread.playbook-thread.k.admin-follows-an-address-naming-another-chat (no build) | task:test-edit-with-chat-goes-to-the-playbooks-address-screen | yes: `?case=` is mounted as is, before any Admin branch, so the kept answer holds at the highest version | fe:clavia/playbooks/PlaybookAgentThread.tsx "const [mounted, setMounted] = useState(() => asked)" |
| s.4 | chat-thread.playbook-thread~chat-turn.s.running (no build) | task:test-the-canvas-writes-a-conversation-nothing-draws-screen | yes: the thread page only mounts a copilot and saves `chat_id`; nothing writes to the owner's conversation | fe:clavia/playbooks/PlaybookAgentThread.tsx "Nothing of the conversation is drawn here" |
| s.5 | k.admin-browser-remembers-another-chat, k.admin-first-chat-on-a-playbook-with-no-chat-id (waits on q.) | task:admin-passes-over-a-remembered-chat-they-cannot-edit | at the committed code, yes once picked: the three places the task names are the three that open the remembered chat (`useState` with `knownCase`, `chatsToTry` in the look-up, the 5 s fallback `stored \|\| knownCase(playbookKey)`), and adminOwnChat nulls only `stored` today. The owner's save goes through `chatIdToSave`, which the task changes. The second screen writer of `chat_id`, `keepChat` in ImportAgentPlaybook.tsx, runs only on the New Chat, Assistant and Ask pages for a playbook just made (playbookKey NEW), so the Admin's remembered chat never reaches it. The callers part matches my grep (ThreadScreen.tsx, CopilotWarm.tsx, usePlaybookChatAccess.ts, data/chatShare.ts, plus tests) | fe:clavia/playbooks/PlaybookAgentThread.tsx "const first = chatsToTry(stored ?? undefined, known)" · fe:clavia/playbooks/playbookChat.ts "if (!id \|\| id === 'new' \|\| !row \|\| !isOwner) return undefined" |
| s.6 | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, ~obj-lb-playbook.l.chat, k.owner-and-admin-edit-at-once (waits on q.) | task:edit-with-chat-opens-the-chat-the-pm-picked | at the committed code only (see section 3: the worktree copy drops adminOwnChat): under the recommended option adminOwnChat (274b9388, refined 9535bc9e for a Commenter share) already gives the Admin their own chat with `stored` null, so the kept chat id is untouched; the other options switch the same expression | fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminOwnChat =" |
| s.7 | k.admin-chat-after-a-hand-over, k.admin-chat-found-again-on-another-device (waits on q.) | task:admin-chat-after-a-hand-over-and-on-another-device | yes under the recommended option (the question says the Admin's chat is not reset after a hand-over, and is found among the newest 20 by its tag: no code change, scale named). See section 4 note on what a "stops editing" pick would need | fe:clavia/playbooks/PlaybookAgentThread.tsx "useRecentCases(20, { newChat: false })" |
| s.8 | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook (the 8 gate proofs, waits on q.) | task:test-playbook-archive-only-...-stored and its 15 siblings | yes: each re-runs an agreed proof of the rule whose sentence the open question may change; the wait holds because the question's `blocks` list names this rule | cases.md question block "obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook]" |
| s.9 | limit 20 in the look-up (not in limits.md) | task:admin-chat-after-a-hand-over-and-on-another-device | yes: its scale cell names the 20 and why it stays under the recommended option | fe:clavia/playbooks/PlaybookAgentThread.tsx "useRecentCases(20, { newChat: false })" |

## 3. Send back
- build items, code-app: Legal Brain app, and task:edit-with-chat-opens-the-chat-the-pm-picked: the source quote no longer resolves (check.py P06 blocks). The worktree copy of app/src/clavia/playbooks/PlaybookAgentThread.tsx has uncommitted edits, made after this plan, that remove adminOwnChat and instead let a Legal Admin into the kept chat with a send grant (fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminGrant ="). That is the PM option "the Admin works in the owner's kept chat", while q.obj-lb-playbook-admin-chat-own-or-kept is still open. So the planner's line "under the recommended option this task is already done by the committed screens" and my opened rows on the build tasks hold only at the committed code. Change: once the working copy is settled (committed or dropped), re-quote the build item from the code as it then stands, restate task:edit-with-chat-opens-the-chat-the-pm-picked and task:admin-passes-over-a-remembered-chat-they-cannot-edit for that code (under the kept-chat way the remembered-chat pass-over and the owner-only save change meaning), run weigh.py and check.py again, and ask for a fresh review. If the uncommitted change is meant to ship, the slice first needs the PM answer: it is a one-way door (privacy, who may read a chat).
- Kept in view, not a fault: a PM pick that an Admin's chat stops editing after a hand-over cannot be done on the screen alone, because LB playbook.edit lets a Legal Admin edit every playbook with no chat check (LB playbook.edit, quoted "if (!allowed && !isAdmin)"); such a pick adds an automation item and a layer, and the plan must be weighed again.
- Kept in view, not a fault: the Admin-chat proofs listed in the notes for the person in tasks.md are owed by the proofs step after the answer; until then the Admin rows of the build tasks are re-checked only by proofs written for the owner and other editors.

## 4. Skill problems
- decide-cases find_limits.py: limits.md lists 29 limits from CSS, intake and automation files but none from PlaybookAgentThread.tsx, the file every build task changes; it missed `useRecentCases(20, ...)` and `.slice(0, 12)` there (the planner found the 20 by hand). Smallest fix: scan the files cited in cases.md `source` cells and hard-parts.md, and match a number passed as the first argument of a list or page hook and in `.slice(0, n)`.
- plan-tasks size sum: 13 of 24 test tasks re-run gate proofs (archive, delete, restore, publish, change owner, empty access, row menu) that this change does not touch, only because they also prove the broad Admin rule; they push the count to 27 while the build is 3 tasks. Smallest fix: let a proof whose other proved rules are not touched by the slice count as one re-run task in the low and high end, or mark such tasks `re-run only` so `R03` does not show them as waiting on the slice's question.
