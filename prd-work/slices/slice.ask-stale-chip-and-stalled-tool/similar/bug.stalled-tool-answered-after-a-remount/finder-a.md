---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stalled-tool-answered-after-a-remount
finder: finder-a
angle: by code
kind_of_miss: "per-mount in-memory state (a pending-call map, a pinned copilot id) is made fresh inside a function a React effect starts, and thrown away on that effect's own cleanup, so a value still waiting when the effect tears down is lost or misdirected once the effect starts again"
---

| place | why it may be the same miss |
|---|---|
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | `documentHost/web/clientTools.ts "void reply.then((result) => send(CLIENT_TOOL_EVENTS.result, pinned, result))"` — `startClientTools`'s `pinned` and `answered` are local to one call, made fresh by `DocAsk.tsx`'s `useEffect` (deps `[callDoc, webDoc, pageRef]`) and never module-level; a tool call still in flight when that effect re-runs (any of those three change) is answered, once it resolves, against the OLD `pinned` copilot id — the exact shape `clientToolWatchdog.ts` just stopped doing for the Word pane's own watchdog. |
| legal-document.apply-suggestion | `ask/clauseCard/cardStore.ts "The cards are portalled into the copilot's thread, and the copilot remounts its messages freely"` — `states`/`listeners` are already module-level, not per-call, and are keyed by the card's own message id; the comment shows the author already knew this shape and built around it. Checked here because it is the same risk, already fixed correctly, not a new place. |
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | `ask/skillTooltipKeyboard.ts`'s `watchSkillTooltipKeyboard` attaches its listeners directly to the DOM node it is given on every call, with no module-level map of its own to lose; it holds no "still waiting" value across a call, so a remount just re-attaches fresh listeners with nothing left over to misdirect. |
