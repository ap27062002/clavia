---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stalled-tool-answered-after-a-remount
finder: finder-c
angle: by step kind
kind_of_miss: "per-mount in-memory state (a pending-call map, a pinned copilot id) is made fresh inside a function a React effect starts, and thrown away on that effect's own cleanup, so a value still waiting when the effect tears down is lost or misdirected once the effect starts again"
---

| place | why it may be the same miss |
|---|---|
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | The "start a window-wide listener pair for one protocol, stop it on unmount" step kind is exactly what `clientToolWatchdog.ts` (fixed) and `clientTools.ts`'s `startClientTools` (not fixed) both do, for two different client-tool protocols. The step kind, not the specific tool, is what repeats: `clientTools.ts`'s own `onInvoke`/`onResult` pair, and its `pinned`/`answered` state, are rebuilt on every call the same way the watchdog's used to be. |
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | `ask/AskScreen.tsx`'s own `useEffect(() => watchSkillTooltipKeyboard(), [])` runs the same "start on mount, stop on unmount" step kind, but `watchSkillTooltipKeyboard` holds no cross-call state to lose (it is stateless between calls), so this step kind is checked here and found not to be a miss for it. |
