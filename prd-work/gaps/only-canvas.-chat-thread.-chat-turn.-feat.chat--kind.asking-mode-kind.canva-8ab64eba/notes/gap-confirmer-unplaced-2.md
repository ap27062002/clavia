# Notes: gap-confirmer-unplaced-2

## Book work (part 1)

- `chat-thread.r.history-lists-only-the-agents-conversations` (today): the rail lists the chat store again (`fe:clavia/Shell.tsx "{threads.map((t) => ("`), on purpose (`templateChat.ts` "so History lists it"). The PM answer to q.chat-history-leaves-out-the-chat-store says list only the agent's conversations, so this row is confirmed as a code gap. Close f.chat-history-hides-the-chat-store, and refresh the rule's sources.
- `chat-thread.r.a-row-menu-pins-renames-and-deletes` (today) says a second write "shall do nothing". The code now shows a toast ("Another change to a chat is still being saved. Try again in a moment."). Rewrite the rule.
- `chat-thread.r.the-history-page-says-what-it-is-waiting-for` (today) shows the failure line only when both reads fail. When only one read fails, the page shows half the list and says nothing. Ask the PM whether a partial failure must be said.
- `chat-thread.r.newest-first`: the book says the Pinned section's order is not under this rule. The code sorts it by created time (`cTm`) and calls that "newest pin", which is not true. The order of the Pinned section needs a PM question.
- `chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone` is `unknown`. A template draft's handle is `tpl-ses-draft-` plus 5 random base-36 characters (`fe:clavia/data/pbFormat.ts "export const pbUid"`). If two handles collide, the second Create draft quietly opens the first draft's conversation. The rule needs an answer, for example a counted handle or one derived from the draft.
- `chat-thread.start` / `chat-thread.start.r.the-handle-counts-up-and-starts-again`: nothing calls the store's `start` any more, because New Chat is the agent copilot. `feature-chat-ask.md` (`feat.chat-ask.step.ask-from-home`) and `feature-chat-flows.md` (`feat.chat-flows.step.start-anywhere`) still route New Chat to it, and no page describes the agent's New Chat conversation.
- `feature-chat-flows.md` still cites the `_1` export of the intake agent workflow, which is now `_2`. This is K24 on feat.chat-flows.scope.four-stored-things-unused.
- `chat-thread.playbook-thread`: its two written turns are never drawn, because a pb-ses- address is the agent's screen (`fe:clavia/chat/ThreadScreen.tsx "if (pbId)"`). The page needs a rewrite from the agent's code.
- `canvas.r.who-may` (today) lets a non-editor pick any version. The agreed `dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat` says anyone else "sees the published version, read-only". This is a privacy door, so the PM must pick one and the other must be rewritten. Confirmed as a privacy code gap against the decision (book_id `canvas.set-version`).
- Playbook versions (f.playbook-versions-come-from-publish): no rule says whether each agent render should add a version. This is a PM question about history shape and law.
- `chat-turn.show-tracked-changes-on-a-document`: what a person may do about a playbook position that was "not found" (for example, insert our clause) is not written anywhere.
- `canvas.tag-a-document-to-a-request`: no rule says what a row of the request picker shows. Two requests with the same title cannot be told apart.
- `chat-turn.make-a-template` / `canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording`: is one redline enough to build a template from? The PM's run made 1 tracked change where the precedents route made 9.
- `feat.chat-threads.scope.pin-unread-archive` is `unknown`, but `chat-thread.r.pin-unread-and-archive-are-real` is decided. The feature row should become `in`. For now the confirmed row uses `feat.chat-threads.scope.the-list`.
- includeAllChats (`chat-thread.r.the-history-page-lists-every-conversation`): the finding asks for one two-user check before release, to show the History page lists no conversation another person started.

## Other parts

- Part 4: `OBJ_lb_request.thread_ref.message_id` points at `service_hub_message`, and obj-lb-request has no link row for it (INV3). Part 4's owner owes the row.

## Small leftovers in the code (no row)

- `fe:clavia/chat/Composer.tsx "File upload comes with the Vault, in a later phase."`: the Vault is gone, so this toast points to a screen that no longer exists. `conventions/not-built-yet.md` still lists it.
