---
id: tasks.send-to-clavia-open-chat
kind: tasks
slice: slice.send-to-clavia-open-chat
change: chg.2026-11-20.send-to-clavia-open-chat
planned_by: main-planner
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Tasks: slice.send-to-clavia-open-chat

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-build | features.md row whose part holds the touched action: feat.playbooks-build.scope.comments ("comment on a playbook or one of its clauses in a side panel, reply, resolve, edit and delete") is Send to Clavia's home scope row, and Send to Clavia's own chat tie-in lives on the same feature (feat.playbooks-build.scope.save-chat-id, feat.playbooks-build.work.first-turn) |
| depth | full | features.md |
| rows to cover | 5 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 5 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 2 to 3 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 3 | size-first.json |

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
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
None: the main rule is already built and merged (commit 818a7482), so nothing needs building for it; the 4 `.k.` rows are each blocked on an open one-way PM question and build nothing until it is answered (section 4, section 6).

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived  (cases.md)
     obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement  (cases.md)
     obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click  (cases.md)
     obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time  (cases.md)
     obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat  (chg.md added)
     PROOFS. Each one goes in exactly one test task.
     proof.send-to-clavia-sends-into-the-chat-already-open  proves: obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat
     proof.send-to-clavia-reload-does-not-resend  proves: obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-send-to-clavia-opens-already-open-chat | a screen test proves Send to Clavia sends a comment thread into the playbook's own chat already open on the screen, as the person who picked it, with no new chat and no route change, and that a Commenter is never offered the control; the same screen session also re-checks three of the open one-way cases, all screen-observable with no build behind them: an owner or chat Admin/Contributor on an archived playbook's newest version still sees and can use the control (no archived block exists today); reopening the "⋯" menu and picking Send to Clavia again on the same thread sends it a second time (no busy/disabled gate exists); and, on a playbook with no chat yet, clicking Send to Clavia on a second, different thread before the first click's chat is saved drops the first thread's words with no error shown | test | test: Send to Clavia lands in the open chat, and three open cases re-checked on screen | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time | proof.send-to-clavia-sends-into-the-chat-already-open | none | test | ua:test-author-agent | none: the proof's own setup, one playbook with one chat and two comment threads | q.obj-lb-playbook-send-to-clavia-archived, q.obj-lb-playbook-send-to-clavia-repeat-click, q.obj-lb-playbook-send-to-clavia-same-time |
| task:test-send-to-clavia-reload-screen | a screen test proves a reload of the same navigation opens the playbook's chat as it is, with every turn already in it in the same order, and does not resend the thread a second time | test | test: a reload does not resend the brief (screen) | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | proof.send-to-clavia-reload-does-not-resend | task:test-send-to-clavia-opens-already-open-chat | test | ua:test-author-agent | none: the proof's own setup, one playbook, one chat, three turns | none |
| task:test-send-to-clavia-reload-stored | a backend test run reads the playbook's stored chat turns before and after the reload and proves the count does not grow and no turn's words are duplicated; the same test run also re-checks the one open case that is not screen-testable: calling the chat-send path directly, bypassing the hidden Send to Clavia control, is refused by nothing of Send to Clavia's own code today, since its only check is the client-side `canOpenChat` gate before it navigates | test | test: a reload does not resend the brief (stored), and the server-enforcement case re-checked by a direct call | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement | proof.send-to-clavia-reload-does-not-resend | task:test-send-to-clavia-opens-already-open-chat | test | ua:automation-agent | none: the proof's own setup, one playbook, one chat, three turns | q.obj-lb-playbook-send-to-clavia-server-enforcement |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | already built and merged in commit 818a7482 ("Send to Clavia sends into the chat already open, not a dropped brief"), ahead of this slice's own retroactive run through the planning line; the brief now goes into the chat already open on this route and page, as the person who pressed it, once per click, and PlaybookAgentThread's sessionStorage guard keeps a reload of the same navigation from resending it (today.md t.01, t.02, both agree: yes) | fe:clavia/playbooks/PlaybookAgentThread.tsx "whether this navigation's brief has gone already (this tab's session; a reload keeps it)" | Ana, the playbook's owner, with its chat already open beside it, picks Send to Clavia on Cal's comment thread; her words land once in the chat already open, and reloading the same route reopens that same chat without sending the thread a second time | task:test-send-to-clavia-opens-already-open-chat |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived | today's code gates Send to Clavia only on `canOpenChat`, with no `archived` check at all, unlike Edit with chat's `&& archived`; nothing is built for this case now, and the current, unblocked behaviour stands until the PM answers q.obj-lb-playbook-send-to-clavia-archived (open; recommended: block it the same as Edit with chat) | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat) return" | an owner or chat Admin/Contributor opens an archived playbook's newest version, which still offers Send to Clavia on a comment thread, and the chat still opens and takes the message | task:test-send-to-clavia-opens-already-open-chat |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement | the who-may gate is checked only in the UI; `sendToClavia` does nothing but that one client-side `canOpenChat` check before it navigates, so a caller of the chat-send path who bypasses the hidden control is refused by nothing of Send to Clavia's own; nothing is built for this case now, and the UI-only gate stands until the PM answers q.obj-lb-playbook-send-to-clavia-server-enforcement (open; recommended: add a server-side check) | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat) return" | a Commenter, or anyone else, calls the chat-send path directly, bypassing the hidden Send to Clavia control | task:test-send-to-clavia-reload-stored |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click | `wasSent`/`markSent` are keyed on `navKey`, a fresh React Router `location.key` made on every `navigate()` call, and there is no busy or disabled gate on the control; nothing is built for this case now, and a repeat click keeps sending until the PM answers q.obj-lb-playbook-send-to-clavia-repeat-click (open; recommended: debounce or disable the control the way the sibling actions are) | fe:clavia/playbooks/PlaybookAgentThread.tsx "const unsent = useMemo(() => !wasSent(navKey), [navKey])" | a person reopens the "⋯" menu, which closed after the first pick, and picks Send to Clavia again on the same thread, before any visible change on screen | task:test-send-to-clavia-opens-already-open-chat |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time | `SendOnce` remounts under a fresh key for every click (`key={chatId ?? 'new'}`); a second, different thread clicked before the first click's chat is saved remounts the one `SendOnce`, and its cleanup cancels the first thread's pending send before it fires, with no error and no retry shown; nothing is built for this case now, and the silent drop stands until the PM answers q.obj-lb-playbook-send-to-clavia-same-time (open; recommended: queue the second thread's send) | fe:clavia/playbooks/PlaybookAgentThread.tsx "key={chatId ?? 'new'}" | on a playbook with no chat yet, one person clicks Send to Clavia on thread T1, then quickly on a different thread T2, before T1's chat has been saved | task:test-send-to-clavia-opens-already-open-chat |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- This slice builds nothing new: the main rule (obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat)
  was already fixed and merged on this branch in commit 818a7482, ahead of this retroactive planning
  run; its 2 proofs (not yet run) get 3 test tasks between them (section 3), and section 4 documents
  why, with a code quote and the input that makes it run.
- 4 rows are blocked on an open one-way PM question each, and build nothing until the PM answers:
  task:test-send-to-clavia-opens-already-open-chat waits on q.obj-lb-playbook-send-to-clavia-archived
  (today's code has no archived block on Send to Clavia), q.obj-lb-playbook-send-to-clavia-repeat-click
  (no busy/disabled gate, so a repeat click re-sends), and q.obj-lb-playbook-send-to-clavia-same-time
  (a second click before the first's chat is saved silently drops the first thread);
  task:test-send-to-clavia-reload-stored waits on q.obj-lb-playbook-send-to-clavia-server-enforcement
  (the who-may gate is UI-only). Each is re-checked now as today's known behaviour, not as a fix; once
  the PM answers, whichever rows need a build return to this skill for their own build tasks.
- Depth full is the person's choice in features.md (feat.playbooks-build), not only proposed.
- First range 2 to 3 (size-first.json); the plan's 3 tasks sit at the top of that range, and the range
  has not moved since the first weigh.
