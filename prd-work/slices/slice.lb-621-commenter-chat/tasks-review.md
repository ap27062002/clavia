---
id: tasks-review.lb-621-commenter-chat
kind: tasks-review
slice: slice.lb-621-commenter-chat
reviewed_by: size-checker-lb621 (fresh agent, wrote no task in this slice)
verdict: pass
goes_to: none
cost: 1 reader run (this session); read 12 slice/book files, 1 QA entity export, 1 UAT entity export, 4 app source files; no scripts hung; about 25 minutes
task_count: 7
range: 4 to 7
judged: 4d34c2bedac10bdd9581b8629c7573a63777311267011413e466dbbbde5e5dd6
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.lb-621-commenter-chat

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full, chosen | full, chosen in features.md under q.chat-depth (2026-10-29) | yes |
| c.feature | feature | feat.chat-ask (part-1-chat) | feat.chat-ask is full depth, chosen; it holds a reasoned stand-in for the 3 part-4-requests `legal-comment.*` rows too, since no part-4-requests feature covers the playbook's comments gate; the planner's own note flags this for a later slice | yes, with the planner's own caveat noted |
| c.rows | rows to cover | 6 | 6: I counted cases.md section 7 (6 rows; sections 3-6 are empty) and chg.md's added/changed/removed lists (all empty, so chg.md contributes 0 extra rows) | yes |
| c.no-build | rows that need no build | 6 | 6: section 4 lists exactly the same 6 ids as cases.md section 7, one row each, no row missing and none doubled | yes |
| c.build | rows to build | 0 | 0 (6 to cover minus 6 no-build) | yes |
| c.proofs | proofs | 4 | 4: I grep'd prd/proofs.md and found all 4 (`proof.playbook-chat-contributor-edits-commenter-reads`, `proof.playbook-chat-admin-and-link-roles-decide-who-edits`, `proof.playbook-a-chat-named-in-the-address-gives-no-edit`, `proof.playbook-chat-commenter-edit-is-refused-by-the-server`), each status `agreed` with a hash | yes |
| c.build-items | build items | 0 | 0: section 2 names none | yes |
| c.data-moves | data moves | 0 | 0: section 2 names none | yes |
| c.range | range (cap 3, full depth) | 4 to 7 | build tasks: max(0, ceil(0/3)) to max(0, 0) = 0 to 0. data moves: 0. proofs: one test task each (low 4) to two when the oracle needs both agents (high: 3 proofs need screen+stored = 2 each, 1 needs only stored/api = 1; high = 3×2+1 = 7). Sum: 4 to 7. Matches `weigh.py`'s range and `size-first.json` | yes |
| c.count | tasks | 7 | 7: I counted the rows of section 3's table | yes, at the top of the range |
| c.per-proof | test tasks per proof | 7 tasks / 4 proofs | 3 proofs get a `-screen` + `-stored`/`-screen`+backend pair (2 tasks each = 6), 1 proof (`proof.playbook-chat-commenter-edit-is-refused-by-the-server`, oracle `api, stored`) gets 1 automation-agent task. 6 + 1 = 7 | yes, not padding (see section 3) |

Being at the top of the range is not itself a fault (SKILL.md, the padded-plan example): I checked for twin tasks, re-check tasks of one row each, and tasks smaller than one row on one item — see section 3. Here every task is one test task per proof's required oracle, split only along "Which agent runs a test" (SKILL.md): no task repeats another's row/proof pair, and there are no "verify" twins. The count is high because 3 of 4 proofs genuinely carry a `screen` and a `stored`/`api` oracle part, not because tasks were cut smaller than a row.

## 2. Rows I opened
I opened all 6 rows to cover (6 of 6, above the 1-in-5-and-at-least-5 floor), every section 4 row (all 6, since none cites a book row with status `today` as its only reason — each cites a code quote, a decision, or a book rule it keeps), and all 4 tasks that wait on a `q.` id.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | chat-thread.ask.k.commenter-other-send-controls | task:test-playbook-chat-contributor-edits-commenter-reads-screen | yes: `canSend` gates `CopilotDock`/`hidden` in all 4 cited screens | app:clavia/assistant/AssistantScreen.tsx "{started && <CopilotDock hidden={!canSend} />}"; app:clavia/assistant/ClaviaCopilot.tsx "<CopilotDock placeholder={placeholder} hidden={!canSend} ... />"; app:clavia/chat/CaseChatHeader.tsx "const canSend = chatCase?.can.canSend ?? true" and "export function CaseSendWatch({ onCanSend })"; app:clavia/assistant/AskAboutRequest.tsx "<CaseSendWatch onCanSend={setCanSend} />" then "<CopilotDock hidden={!canSend} />" |
| s.2 | chat-thread.ask.k.rights-not-yet-read | task:test-playbook-chat-contributor-edits-commenter-reads-screen (and -stored) | yes: `caseAccessOf` in the worktree returns the merged rights alone exactly while `!r \|\| !me \|\| !grants \|\| owner`, matching the row's claim | app:data/chatShare.ts "Until the record has been read, or while `me` is unknown, the merged rights stand alone, so nothing flickers for the owner." (doc comment directly above `caseAccessOf`) |
| s.3 | chat-thread.ask.k.role-changed-while-open | task:test-playbook-chat-contributor-edits-commenter-reads-stored | yes: the chat's role-mapping query is cached by `mappingKey(caseId)` with no `refetchOnWindowFocus`/`staleTime`, and no mutation invalidates another person's own client | app:data/chatShare.ts "/** One chat's grants, read when the dialog or the button needs them. */" and "queryKey: mappingKey(caseId)," |
| s.4 | legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies | task:test-playbook-chat-contributor-edits-commenter-reads-screen | yes: the deployed QA automation's Groovy node checks only `CHAT_ROLES` membership (Admin/Contributor/Commenter) for every op, with no owner/live-only gate once a chat role is found | QA export /Users/sujal.aggarwal/Desktop/legal-brain-qa/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_5.json, node n_drvmy: "LB-621: anyone the playbook's own chat (properties.chat_id) is shared with, as Admin, Contributor or Commenter, reads and comments" and `deploymentState.deploymentNotes`: "LB-621: anyone the playbook's own chat is shared with (Admin, Contributor or Commenter) reads and comments on it. Deployed on Sujal's go." |
| s.5 | legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments | task:test-playbook-chat-admin-and-link-roles-decide-who-edits-screen | yes: both the chat gate (`chatRightsOf`'s successor `grantCapabilitiesOf`) and the QA automation node fall back to the link's `g` row the same way | app:data/chatShare.ts "mine = mappings.find((m) => m.principalType === 'u' ...) ?? mappings.find((m) => m.principalType === 'g')"; QA export node n_drvmy: the same `g_` / link-row fallback pattern in its role-mapping scan |
| s.6 | legal-comment.legal-playbook-comments-list.k.playbook-has-no-chat-id | task:test-playbook-chat-commenter-edit-is-refused-by-the-server | yes: the QA node reads the playbook's `chat_id`, and `onChat` only becomes true when `chatId` is non-empty and the found chat is not deleted — an empty or gone id leaves `onChat` false, so the caller falls through to the pre-existing not-found refusal; source cites a book rule (`see obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id`), confirmed present in the book | QA export node n_drvmy: "if (!callerOwns && !visible && chatId) { ... }"; book: prd/part-2-playbooks/obj-lb-playbook/00-about.md row "chat-thread.remove (Delete a conversation) ... clear ... the playbook's chat id is cleared" and prd/generated/points-at-me.md "chat-thread.remove~obj-lb-playbook.l.chat \| clear \| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id" |
| w.1 | task:test-playbook-chat-contributor-edits-commenter-reads-screen waits on q.lb-621-controls-while-the-grant-is-not-current, q.lb-621-commenter-comment-ops | both q. ids exist in cases.md section 8 and questions.md, status `open`, block the exact rows (chat-thread.ask.k.rights-not-yet-read / role-changed-while-open; legal-comment...resolve) this task names | holds | cases.md section 8; prd-work/slices/slice.lb-621-commenter-chat/questions.md |
| w.2 | task:test-playbook-chat-contributor-edits-commenter-reads-stored waits on q.lb-621-controls-while-the-grant-is-not-current | same question blocks `chat-thread.ask.k.role-changed-while-open`, which this task names | holds | cases.md section 8 `blocks: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open]` |
| w.3 | task:test-playbook-chat-admin-and-link-roles-decide-who-edits-screen waits on q.lb-621-link-opens-draft-comments | the question blocks `legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments`, which this task names | holds | cases.md section 8 |
| w.4 | the 4th row's task (`-stored`, proof.playbook-chat-admin-and-link-roles-decide-who-edits) names `waits on: none` | correct: this task's rows are `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit`, which cases.md marks `door: two-way` (not blocked by a q. id) | holds | cases.md section 7, row for `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers` under `legal-comment...` is not present; the admin/contributor edit rule is two-way and carries no `question` cell |

I also independently confirmed the backend-vs-QA split the plan's section 6 states: `backend/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json` (this repo's UAT copy) still has the pre-LB-621 Groovy (`if (!callerOwns && !visible) throw ...`, no chat-role check), and the QA export is `version: 5`, `deployedVersion: 2`, `deploymentState.status: DEPLOYED` — the plan's claim that the build is QA-only and UAT is untouched holds, and `hp.qa-gate-not-on-uat` already sends that gap to its own named slice.

## 3. Send back
None: every row has a task that really builds or re-checks it, no task is padded (section 1), every `waits on` id resolves to a real open question that blocks the row the task names, and the no-build claims hold against the live worktree code and the live QA export, not a stale copy.

## 4. Skill problems
None beyond the one the planner already filed: `notes/planner-lb621.md`'s P13 backtick-stripping gotcha is already recorded via `skills_todo.py` (todo.552767), so I am not re-filing it.
