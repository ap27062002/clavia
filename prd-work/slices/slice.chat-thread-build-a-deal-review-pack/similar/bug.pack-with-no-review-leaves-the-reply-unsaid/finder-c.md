---
slice: slice.chat-thread-build-a-deal-review-pack
bug: bug.pack-with-no-review-leaves-the-reply-unsaid
finder: finder-code-lb1186
angle: by code
kind_of_miss: an action page's empty-input case is left to an open question, so what the screen shows is unstated
---

# Places where the same miss can hide — by code

Walked the chat's own code roots (`app/src/clavia/chat/`, `app/src/clavia/artifact/`) looking for a
reply or a surface that can come out with nothing to show: each place the code has a branch for
"nothing to work on" and the book's row for it names an open question is the same miss.

| place | why it may be the same miss |
|---|---|
| chat-turn.draw-a-reply | a reply whose turn made nothing is a branch the code draws every day — `BotTurn` renders `m.text` and the cards the turn listed, and a turn with none is an ordinary reply — while its own no-result row waits on the open question q.chat-turn-draw-a-reply-with-no-result, so what the reply shows says nothing: fe:clavia/chat/types.ts "artifact?: ChatArtifact" |
| chat-turn.press-a-suggestion | a reply with no result offering no suggestion is the code's own empty case — a reply whose `suggest` list is empty — and its book row answers with the open question q.chat-turn-every-reply-offers-follow-ups, so nothing says what the person sees: fe:clavia/chat/types.ts "suggest?: string[]" |
| chat-turn.build-a-deck | the deck tool's empty case is left to the open question q.chat-thread-build-a-deal-review-pack-always-five-slides, so a deck asked for with nothing to present says nothing in the book, and the deck tool is one of the pack's own four: be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json "legal_template" |
| canvas.export-a-document | the canvas's own export with nothing settled is left to the open question q.canvas-a-clean-export-takes-open-changes-as-proposed, so what the person sees says nothing, while the canvas is a surface the code already draws: fe:clavia/artifact/types.ts "export type CanvasType = (typeof CanvasType)[keyof typeof CanvasType]" |
