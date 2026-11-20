---
id: tasks-review.send-to-clavia-open-chat
kind: tasks-review
slice: slice.send-to-clavia-open-chat
reviewed_by: size-checker-fresh
verdict: pass
goes_to: none
cost: 1 reader run, ~45k tokens, about 20 minutes
task_count: 3
range: 2 to 3
judged: c4359d11995b0eeddd781875167f20c6a15324d38af64c772989de0bcab8c051
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.send-to-clavia-open-chat

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (feat.playbooks-build row, part-2-playbooks), not a `(default ...)` proposed marker | yes |
| c.rows | rows to cover | 5 | cases.md section 7 has 4 rows (k.archived, k.server-enforcement, k.repeat-click, k.same-time); sections 3-6 are all "None"; chg.md `added` has one row of a counted kind (the rule itself) — the two examples and two questions in chg.md are not a counted kind (rule, ripple, part-way, field, link, state, condition, history, keep, case, screen-text). 4 + 1 = 5 | yes |
| c.no-build | rows that need no build | 5 | section 4 lists exactly 5: the main rule plus the same 4 `.k.` rows | yes |
| c.build | rows to build | 0 | 5 - 5 = 0 | yes |
| c.proofs | proofs | 2 | prd/proofs.md has 2 agreed rows whose `proves` names obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat: proof.send-to-clavia-sends-into-the-chat-already-open (oracle: screen) and proof.send-to-clavia-reload-does-not-resend (oracle: screen, stored) | yes |
| c.build-items | build items | 0 | section 2 names none | yes |
| c.range | range | 2 to 3 | size sum: build tasks = max(0, ceil(0/3)) to max(0, 0) = 0 to 0; data moves = 0; proofs low = 2 (one test task each); proofs high = 1 (proof1, screen-only, one agent) + 2 (proof2, screen+stored, both agents) = 3. Range = 0+0+2 to 0+0+3 = 2 to 3. Matches size-first.json's first range, unmoved | yes |
| c.count | tasks | 3 | 3 task rows in section 3, inside 2 to 3, at the top of the range | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat (no-build) | task:test-send-to-clavia-opens-already-open-chat | yes: `git show 818a7482 -- app/src/clavia/playbooks/PlaybookAgentThread.tsx` confirms the shipped fix — `briefKey={navKey}`, `wasSent(navKey)`/`markSent` keyed per navigation, `brief={brief}` no longer dropped when `chatId` is set. today.md's t.01/t.02 both agree, and nothing on this branch since 818a7482 touches this file again | app/src/clavia/playbooks/PlaybookAgentThread.tsx (diff of 818a7482) |
| s.2 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived (no-build, waits on q.obj-lb-playbook-send-to-clavia-archived) | task:test-send-to-clavia-opens-already-open-chat | yes, the no-build reason holds at the highest version: `sendToClavia` (PlaybookArtifact.tsx line 311) is `if (!canOpenChat) return`, no `archived` term, while `editWithChat` two lines below is `if (!canOpenChat || archived) return` — the asymmetry cases.md and hard-parts.md describe is real in the code today, not stale | app/src/clavia/artifact/viewers/PlaybookArtifact.tsx lines 311-312 and 355 |
| s.3 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement (no-build, waits on q.obj-lb-playbook-send-to-clavia-server-enforcement) | task:test-send-to-clavia-reload-stored | yes: grepping every caller of `sendToClavia`/`onSendToClavia` in `app/src/clavia/` finds only the UI wiring (`PlaybookComments.tsx` line 252's `canComment && isOwner` screen gate, `PlaybookArtifact.tsx`'s `sendToClavia` function itself); no object-level or automation check sits behind either. The no-build reason (UI-only gate, no server enforcement) holds | app/src/clavia/playbooks/PlaybookComments.tsx:151-252, app/src/clavia/artifact/viewers/PlaybookArtifact.tsx:311,739 |
| s.4 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click (no-build, waits on q.obj-lb-playbook-send-to-clavia-repeat-click) | task:test-send-to-clavia-opens-already-open-chat | yes: the 818a7482 diff shows `wasSent`/`markSent` keyed on `navKey` (React Router's `location.key`), which is fresh on every `navigate()` call even to the same route, and no `useOneAtATime()` or disabled-state gate wraps `sendToClavia`/the menu item — a second, independent pick is indistinguishable from a first one to this guard | app/src/clavia/playbooks/PlaybookAgentThread.tsx (diff of 818a7482, `wasSent`/`markSent`) |
| s.5 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time (no-build, waits on q.obj-lb-playbook-send-to-clavia-same-time) | task:test-send-to-clavia-opens-already-open-chat | yes: the diff's `key={chatId ?? 'new'}` stays `'new'` for both clicks while no `chat_id` is saved, so `<PlaybookCopilot>` does not remount, but `<SendOnce key={briefKey}>` does on the second click's fresh `navKey`, and its cleanup (`clearInterval(t)`) cancels the first thread's pending send before it fires — a real, silent drop, not a stale finding | app/src/clavia/playbooks/PlaybookAgentThread.tsx (diff of 818a7482, `SendOnce`, `key={chatId ?? 'new'}`) |
| s.6 | proof.send-to-clavia-reload-does-not-resend, oracle "screen, stored" (P05 split) | task:test-send-to-clavia-reload-screen + task:test-send-to-clavia-reload-stored | yes, the two-task split is real, not padding: the screen part asserts what renders after a reload (the playbook's chat opens as itself, in order, with no new chat) — behaviour an automation-agent reading the stored turn list cannot observe (a UI bug could duplicate on screen with the stored count still right, or silently route to a different chat). SKILL.md's single-task exception ("when the screen part only reads a value the API also returns") does not apply here, so one task per test agent is the right cut, matching "Which agent runs a test" | prd/proofs.md line 449 (oracle cell); SKILL.md "Which agent runs a test" |
| s.7 | hp.sent-briefs-cache-eviction, hp.recency-window-misses-the-real-chat | none (correctly out of this slice) | checked: `grep -n "sent-briefs-cache-eviction\|recency-window-misses" prd/proofs.md` finds nothing — neither hard-part's `becomes: proof: ...` target has been written into prd/proofs.md as an agreed row. By P20, only agreed proof rows count as this slice's rows to cover, so these two scale findings are correctly left out of tasks.md; they need their own write-proofs pass (a new rule/proof row) before a future slice can plan a build task against them. limits.md's "None: limits.md and the covered rules name no read limit" is accurate on its own narrow terms (no limit in the 3 cited files' touched-action lines, none in the covered rule's own sentence) and is not contradicted by these two findings, which sit one level up in hard-parts.md, not in limits.md or the rule text | prd/proofs.md (grep, no match); hard-parts.md hp.sent-briefs-cache-eviction, hp.recency-window-misses-the-real-chat |

## 3. Send back
None: the count matches what I found independently, the task count sits inside the range, and no sample row failed. The plan is not padded — the tasks are one-task-per-oracle-part per SKILL.md's "Which agent runs a test", not a build/check twin or a re-check split finer than one row. The blocked `.k.` rows are folded onto test tasks as re-checks the way section 4 says, split by what each case needs to observe (screen-observable cases onto the opens-already-open-chat task, the one bypass-the-UI case onto the reload-stored task), which is a defensible split, not an even or arbitrary one. One correction to how the task was framed to me: not every test task waits on a `q.` id — the reload-screen task's own `waits on` cell is `none`, since it carries only the already-built main rule and the reload proof's screen part, with no blocked row folded onto it; the other two test tasks carry all four blocked rows between them. That does not change the verdict.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
