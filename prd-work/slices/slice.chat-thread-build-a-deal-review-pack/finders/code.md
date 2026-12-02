---
finder: code
slice: slice.chat-thread-build-a-deal-review-pack
status: done
---

# Hard parts found by reading: code

A book-only change: the pack is `ours: no-code-yet`, so this slice changes no `app/` or `backend/`
file. The hard parts are in naming the empty case faithfully and in not drifting into building any
part of the pack.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the reply must draw no card, and a card is drawn only from the turn's own artifact list — `BotTurn` renders `m.artifact` and `m.more`, so a turn with none is already the shape the book asks for | a change that "proves" the empty case by making a card appear would build a pack surface nobody asked for; the pack has no surface at all | fe:clavia/chat/types.ts "artifact?: ChatArtifact" · fe:clavia/chat/types.ts "more?: ChatArtifact[]" |
| code.2 | the canvas holds six artifact kinds and none of them is an issues table, a deck, an email or a memo, so the reply's four cards cannot open anywhere today | naming a surface the app does not have would push this slice into building the pack instead of the book row for its empty case | fe:clavia/artifact/types.ts "export const CanvasType = {" |
| code.3 | the words are the agent's, not the app's: the reply's prose is `BotMessage.text`, drawn by the turn, so "There's nothing to build a pack from yet. Run a review or comparison first." is a sentence the run writes | putting it in the app as a constant would be building a pack path; the book must say the reply's words and the agent's own instructions will carry them | fe:clavia/chat/ThreadScreen.tsx "<BotTurn m={m} onAsk={onAsk}" |
| code.4 | the six case rows that deferred to this question belong to four different action pages outside this one, and they keep their own text: a change that rewrote them would answer four rules of the pack's jobs as well | the question's `blocks` is what links them; K57 and K50 track that they name the answer, and this slice touches only the pack's own page and the question | prd/part-1-chat/chat-turn/build-a-table.md "chat-turn.build-a-table.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |" |
