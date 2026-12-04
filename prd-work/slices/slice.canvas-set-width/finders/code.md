---
finder: code
slice: slice.canvas-set-width
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | dragSplit is shared by the canvas's line and a request's document pane | a key handler written inside the shared drag helper would answer keys on the request page's line too, where the book keeps the request page's own 380/360 pixel floors instead of the chat's 50%–70% shares, so the keys must be wired in ArtifactPanel, not in splitDrag | fe:clavia/intake/RequestPage.tsx "onPointerDown={dragDoc}" |
| code.2 | The two limits are shares of the room beside the 7px split, not a pixel number | a key step written in pixels drifts from what a drag reaches; the step and the limits both come from the room clampCanvasWidth already measures, so a key must be turned into a pointer position under that same clamp | fe:clavia/shared/splitDrag.ts "const room = () => host.clientWidth - (on.gutter ?? 0) - trail" |
| code.3 | The width kept must go through canvasWidthStyle, the same string the drag writes | writing a bare pixel width from the keyboard would leave a value a later window resize could escape the shares | fe:clavia/artifact/ArtifactPanel.tsx "move: (w) => main.style.setProperty('--artifact-w', canvasWidthStyle(w))," |
