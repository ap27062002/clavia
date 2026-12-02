---
finder: code
slice: slice.lb-1734-new-chat-box-glow
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the opening's ground is the dock `.thread-dock.lb-copilot-dock.is-opening`, which clavia.css draws as an absolute overlay on `var(--bg)` over the copilot's own greeting | the new `::before`/`::after` patch layers must sit inside that overlay and above its own background but under the quill, heading and box, or the patches cover the words; the z-index of the home head, the box and the row under it must stay above them | fe:clavia/clavia.css ".thread-dock.lb-copilot-dock.is-opening { position: absolute; inset: 0;" |
| code.2 | the box's opening shadow already matches the prototype's (chat-input.css:70), so only the ground layers are missing | adding the prototype's `.main:not(.wide) .ask` shadow again would double it; the fix must add the patch layers and the box's own `z-index` only, and touch no shadow value | fe:clavia/chat/chat-input.css "0 14px 32px -20px rgba(24, 26, 30, .14)" |
| code.3 | the layers are scoped by `.is-opening`, so they must not reach the docked box or any other composer | a bare `.thread-dock.lb-copilot-dock::before` would paint patches behind a running conversation too; every new rule repeats the `.is-opening` ancestor | fe:clavia/chat/chat-input.css ".cv-copilot .thread-dock.lb-copilot-dock.is-opening" |
