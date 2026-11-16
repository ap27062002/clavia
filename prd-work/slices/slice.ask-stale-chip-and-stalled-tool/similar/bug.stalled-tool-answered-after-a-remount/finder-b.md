---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stalled-tool-answered-after-a-remount
finder: finder-b
angle: by thing
kind_of_miss: "per-mount in-memory state (a pending-call map, a pinned copilot id) is made fresh inside a function a React effect starts, and thrown away on that effect's own cleanup, so a value still waiting when the effect tears down is lost or misdirected once the effect starts again"
---

| place | why it may be the same miss |
|---|---|
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | The rule's own thing, `legal-document`, has two Ask Clavia tabs that both speak the clientTools protocol: the Word pane (fixed, `clientToolWatchdog.ts`) and the request document's own side pane (`DocAsk.tsx` / `documentHost/web/clientTools.ts`, not fixed). Both mount and unmount on the same kind of event (a pane tab switch, a document version change); only one of the two now keeps a call watched through it. |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | This rule is the one that sends a question to `clavia_agent` with document tools in the first place; it reads only, and calls into `clientTools.ts`'s bridge for the tool protocol rather than keeping any pending-call state of its own, so it carries none of this risk itself — already covered by the place above. |
