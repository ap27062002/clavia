# gap-confirmer-part-1-chat-flows (2026-11-19)

11 rows in. 9 confirmed, 2 dropped, 0 added. No one-way-door, money or law rows. Every id was placed.

## Confirmed (all missing-action, severity normal, feature and slice kept from find.py)
- redline-against-a-playbook, build-a-deal-review-pack, edit-a-document, summarise-a-contract,
  write-a-memo-on-a-document, pull-an-issues-list, compare-two-versions, build-a-renewal-calendar,
  gather-my-actionables. Each page is `ours: no-code-yet` with `decided` rules, so the missing code is a gap.
- Why normal: a missing job sends, charges or deletes nothing. The email, the "tell the owners" send and
  the reply that closes an ask are not built, so nothing goes out wrongly today.

## Dropped
- chat-thread.seed: built in `fe:clavia/chat/chatStore.ts` (`seed: (thread) => {`). Its rules are `today`.
- chat-thread.playbook-thread: built (`PlaybooksListScreen.tsx` editWithChat, `ThreadScreen.tsx`, `chatStore.ts playbookThread`).
- Both were flagged only because the inventory lists automations, not browser-store actions.
  Skill note for find.py: an action whose rules are `today` and cite `fe:` code is not a missing action.

## Book work (not code gaps)
1. **Which chat runs these jobs.** Every job page says it starts from `screen.composer.send`. New Chat
   (`/` and `/chat/c/<id>`) now draws the real Clavia agent (`fe:clavia/home/HomeScreen.tsx "so the home adds nothing around it"`).
   The written-planner chat (`chatStore.ts run` -> `planTurn`) is reached only by seeded threads; `chatStore.start` is called nowhere.
   feat.chat-flows.scope.nothing-behind-it and scope.copilot-surface (out) still describe the planner chat as the surface.
   PM question: do the jobs run in the agent chat or the planner chat? A builder needs this first.
2. **The agent's own rules block the jobs.** The Clavia agent's instructions say outside Word a sent document is a need for
   legal, and judging it against a playbook "is legal's" (`be:entities/ai_agent/clavia_agent_124.json`). The redline, memo,
   issues list, edit and compare jobs all need that rule changed. This is a one-way door on "what Clavia may judge"
   (law/advice), so a PM must decide it, not a builder.
3. **playbook-thread.r.the-playbooks-chat-id-picks-the-chat** (decided) has a note "no screen sends or reads it". That is stale:
   `PlaybookAgentThread.tsx` reads `row?.chat_id?.trim()` and `ImportAgentPlaybook.tsx` calls `saveChatId`. The note, and maybe the
   rule's status, need a fresh look. No gap row was written, because the code looks like it follows the decided rule.
4. find.py notes on redline, renewal calendar and actionables: chat-thread.ask settles rollback on a domain action, and these
   pages never mention it. Each job page should say what happens when a job fails half way (rollback row).
5. edit-a-document overlaps a little with what exists: proposals on a filed request's document from a chat about that request
   (`CanvasType.RequestDocument`, LB-512). The job page could say whether that is the same proposal engine.

## Gaps of other parts
None found.
