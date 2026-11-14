---
id: tasks.lb-621-commenter-chat
kind: tasks
slice: slice.lb-621-commenter-chat
change: chg.2026-11-14.lb-621-commenter-chat
planned_by: planner-lb621
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.lb-621-commenter-chat

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-ask | features.md row whose part holds the touched action: chat-thread.ask's rows (chat-thread.ask.k.*) are part-1-chat; legal-comment's rows here are part-4-requests, which has no full-depth feature of its own for the playbook's comments gate, so feat.chat-ask (part-1-chat, full, chosen) is the home |
| depth | full | features.md |
| rows to cover | 6 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 6 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 4 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 7 | weigh.py, the size sum in SKILL.md |
| first range | 4 to 7 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
None: nothing needs to change. The build is already done in this worktree (app/src/data/chatShare.ts,
app/src/clavia/chat/CaseChatHeader.tsx, app/src/clavia/assistant/AssistantScreen.tsx, ClaviaCopilot.tsx
and AskAboutRequest.tsx, and the deployed QA automation Legal Playbook \| Comments v5) already does what
every row of section 4 answers; see each row's source there.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     chat-thread.ask.k.commenter-other-send-controls  (cases.md)
     chat-thread.ask.k.rights-not-yet-read  (cases.md)
     chat-thread.ask.k.role-changed-while-open  (cases.md)
     legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies  (cases.md)
     legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments  (cases.md)
     legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id  (cases.md)
     PROOFS. Each one goes in exactly one test task.
     proof.playbook-chat-contributor-edits-commenter-reads  proves: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see
     proof.playbook-chat-admin-and-link-roles-decide-who-edits  proves: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit
     proof.playbook-a-chat-named-in-the-address-gives-no-edit  proves: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit
     proof.playbook-chat-commenter-edit-is-refused-by-the-server  proves: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-playbook-chat-contributor-edits-commenter-reads-screen | On screen, Cara (Contributor on the chat) edits a clause, sees it hold after a reload, and is offered Rename; Ben (Commenter on the chat) finds no composer, no Add Clause and no field to type in anywhere the chat appears, yet still reads and posts a comment that survives a reload | test | test: Cara and Ben's screens on the shared chat and Vendor MSA | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see, chat-thread.ask.k.commenter-other-send-controls, chat-thread.ask.k.rights-not-yet-read, legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies | proof.playbook-chat-contributor-edits-commenter-reads | none | test | ua:test-author-agent | none: one playbook, one chat, two invited people | q.lb-621-controls-while-the-grant-is-not-current, q.lb-621-commenter-comment-ops |
| task:test-playbook-chat-contributor-edits-commenter-reads-stored | A backend test run confirms the Term clause row holds Cara's saved value and the comment thread row holds Ben's comment with Ben as its author after both reload; a role changed on the chat mid-session is not re-read until the chat is opened again | test | test: the clause and comment rows after Cara's and Ben's screens | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see, chat-thread.ask.k.role-changed-while-open | proof.playbook-chat-contributor-edits-commenter-reads | none | test | ua:automation-agent | none: reads one clause row and one comment thread row | q.lb-621-controls-while-the-grant-is-not-current |
| task:test-playbook-chat-admin-and-link-roles-decide-who-edits-screen | On screen, Eli (Admin on the chat) and Fay (no row of her own, in by the chat's link set to Contributor) each edit a clause and see it hold after a reload; Gus (Commenter on the chat, even though the link is Contributor) finds no composer, no Add Clause and no field to type in | test | test: Eli, Fay and Gus's screens on the shared chat and Vendor MSA | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments | proof.playbook-chat-admin-and-link-roles-decide-who-edits | none | test | ua:test-author-agent | none: one playbook, one chat, three people plus its link | q.lb-621-link-opens-draft-comments |
| task:test-playbook-chat-admin-and-link-roles-decide-who-edits-stored | A backend test run calls LB \| playbook.edit as Gus (Commenter) and gets the owner/Admin/Contributor-only refusal with nothing written, while the Liability and Term clause rows hold Eli's and Fay's saved values | test | test: Gus's refused API call and the clause rows | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit | proof.playbook-chat-admin-and-link-roles-decide-who-edits | none | test | ua:automation-agent | none: one API call, two clause rows read back | none |
| task:test-playbook-a-chat-named-in-the-address-gives-no-edit-screen | On screen, Dee opens the published Vendor MSA docked beside her own, unrelated chat, by an address naming her own chat's id, and finds it read only, with no field to type in and no Add Clause | test | test: Dee's screen on a playbook named in an address that is not its own chat | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit | proof.playbook-a-chat-named-in-the-address-gives-no-edit | none | test | ua:test-author-agent | none: one playbook, one unrelated chat | none |
| task:test-playbook-a-chat-named-in-the-address-gives-no-edit-stored | A backend test run calls LB \| playbook.edit as Dee with her own chat's id in the body and gets the owner/Admin/Contributor-only refusal, with the Term clause row and the playbook's chat_id unchanged | test | test: Dee's refused API call and the playbook's chat_id | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit | proof.playbook-a-chat-named-in-the-address-gives-no-edit | none | test | ua:automation-agent | none: one API call, one clause row and one playbook row read back | none |
| task:test-playbook-chat-commenter-edit-is-refused-by-the-server | A backend test run calls LB \| playbook.edit as Ben (Commenter) for edit_clause and then for rename, both refused with the owner/Admin/Contributor-only words and nothing written; a draft playbook whose chat_id is empty refuses a chat sharer's comment with the same not-found words | test | test: Ben's two refused API calls and a playbook with no chat_id | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id | proof.playbook-chat-commenter-edit-is-refused-by-the-server | none | test | ua:automation-agent | none: two API calls, the clause and playbook name read back | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| chat-thread.ask.k.commenter-other-send-controls | already built: `canSend` hides the composer, Add Clause and every field a Commenter could type in, on AssistantScreen, ClaviaCopilot, CaseChatHeader and the resumed Ask About Request chat alike, through `CaseSendWatch`/`CaseChatHeader` reading `useCaseAccess` | fe:clavia/assistant/AssistantScreen.tsx "{started && <CopilotDock hidden={!canSend} />}" | a Commenter (no row but the chat's own, role Commenter) opens the playbook's shared chat on any of these screens | task:test-playbook-chat-contributor-edits-commenter-reads-screen |
| chat-thread.ask.k.rights-not-yet-read | already built and kept as chosen: caseAccessOf still returns the record's merged rights alone until both the record and the signed-in person answer, or when the read fails, so nothing flickers for the owner; chatShare.test.ts already proves the loading and the failed case read and comment only | fe:data/chatShare.ts "is unknown, the merged rights stand alone, so nothing flickers for the owner." | a cold open of a shared chat, before useSignedInUser and useChatRoleMappings have answered | task:test-playbook-chat-contributor-edits-commenter-reads-screen |
| chat-thread.ask.k.role-changed-while-open | already built and kept as chosen: the chat's grants are one cached query keyed by the chat id, with no refresh of its own, so a person whose role changes while they hold the chat open keeps the old role's controls until they open it again | fe:data/chatShare.ts "One chat's grants, read when the dialog or the button needs them." | a chat open in one tab while the owner changes that same person's role in Share Chat | task:test-playbook-chat-contributor-edits-commenter-reads-stored |
| legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies | already built and deployed: the QA automation Legal Playbook \| Comments v5 lets anyone with any of the three chat roles through every op (list, add, reply, resolve, reopen) on a draft too, per the decision that opened resolve to anyone who may comment | see dec.2026-11-02.playbook-comments-are-legal-comments | a Commenter's add, reply, resolve or reopen call on a draft playbook's own chat, run against the v5 automation on QA | task:test-playbook-chat-contributor-edits-commenter-reads-screen |
| legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments | already built: both the chat's own controls and the v5 comments gate count the chat's link (`g`) row for anyone signed in, the same way they did before this change | fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')" | a signed-in person with no row of their own on the chat, opening it by its link, then listing or adding a comment on the draft playbook | task:test-playbook-chat-admin-and-link-roles-decide-who-edits-screen |
| legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id | already built, unchanged by this slice: the gate reaches the chat only through the playbook row's `chat_id`, and fails closed with the not-found words when it is empty or the chat is gone, the same as before; a deleted chat already clears the id | see obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | a draft playbook whose `chat_id` is empty, read by someone the owner shared the (now missing) chat with | task:test-playbook-chat-commenter-edit-is-refused-by-the-server |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
The 4 backend test tasks (the `-stored` tasks and task:test-playbook-chat-commenter-edit-is-refused-by-the-server)
run against the QA tenant only. The gate they prove, automation "Legal Playbook | Comments"
6ae85901f6f76639f80ab5ec, is saved and deployed at v5 on QA (export:
/Users/sujal.aggarwal/Desktop/legal-brain-qa/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_5.json);
this repo's `backend/` folder is UAT's copy of the Legal Brain solution and still holds the older gate
at v3 (backend/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json). Per hp.qa-gate-not-on-uat
(hard-parts.md), carrying the v5 gate to UAT is out of this slice (slice.legal-playbook-comments-uat-gate);
this planner did not run sync_items.py or a solution refresh against UAT, and cites both exports as they
stand.

Every task waits only on the 3 open PM questions this slice itself raises
(q.lb-621-controls-while-the-grant-is-not-current, q.lb-621-commenter-comment-ops,
q.lb-621-link-opens-draft-comments); the 2 other open questions on this slice's own questions.md
(q.playbook-sharing-who-else-sees, q.legal-request-where-the-read-boundary-sits) block hard parts
that are out of this slice, not a row this plan covers, so no task here names them.

depth: feat.chat-ask's full depth is chosen (q.chat-depth, 2026-10-29), not merely proposed.
No task builds anything: the whole slice is 6 no-build rows (the code and the deployed QA automation
already answer every one of them), riding on the 7 test tasks that prove the slice's 4 agreed proofs.
