---
finder: code
slice: slice.lb-1733-quill-greet-plays-once
status: done
---

# Hard parts found by reading: code

The change in one sentence: the home quill's greet must play once and settle to idle, not restart
when the dock re-renders.

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The quill draws its whole mark through `dangerouslySetInnerHTML`, and React compares that prop by identity. | A fresh `{ __html }` object on every render makes React re-set innerHTML, replacing the svg the greet's CSS animation runs on and restarting it from the top. | fe:clavia/Quill.tsx "`dangerouslySetInnerHTML` by identity, so a fresh" | closed: one object built once, `QUILL_HTML` |
| code.2 | `ClaviaQuill` is shared by many surfaces, several of them a one-off greet (`state="greet" then="idle"` or `then="static"`). | The fix is in the shared component, so it must not change how any of them looks; it only stops the svg being replaced. | fe:clavia/Shell.tsx "<ClaviaQuill tone=\"rail\" className=\"brand-symbol\" state=\"greet\" then=\"static\"" | closed: identity fixed for every caller; the states and the settle timer are untouched |
| code.3 | The home quill is drawn only while `opening`, which CopilotDock's `useChatBox` observer turns on and off from the copilot's own empty-state report. | A node removed part way through the greet shows "half", and a fresh node replays it whole — the reported twice-played greeting. | fe:clavia/Quill.tsx "const ms = QUILL_ONCE[state]" | closed: with the svg kept, the dock's re-renders no longer restart the greet; the timer still settles it to idle |
