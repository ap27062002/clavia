---
finder: code
slice: slice.chat-canvas-narrow-widths
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | dragSplit is shared by the chat's canvas and the request page's document pane. | Taking 7px off every drag would move the request page's line too. | fe:clavia/intake/RequestPage.tsx "dragSplit(e, grid, {" | closed: the gutter is an option, passed only by ArtifactPanel; a test proves a drag with no gutter still leaves 360 |
| code.2 | The book quotes clampPaneWidth's line as its source. | Changing the line would break the quote. | fe:clavia/shared/splitDrag.ts "Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))" | closed: the line is kept; dragSplit passes the host width less the gutter |
| code.3 | The Comments pane's rules set four tracks on .main beside the canvas. | A narrow-window change could break the Comments layout. | fe:clavia/clavia.css ".main[data-comments=\"open\"][data-artifact=\"open\"] {" | closed: those rules are more specific and come later; the media rule change does not reach them, and they already take 367px off for the conversation and split |
