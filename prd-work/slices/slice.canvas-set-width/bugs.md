---
slice: slice.canvas-set-width
kind: bugs
---

# Bugs found during slice.canvas-set-width

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.canvas-separator-answers-no-key | S1 | the resize line between the conversation and the canvas takes the focus and is announced as a separator, and its only handler is a pointer press, so arrow keys, Home and End do nothing (Atlas LB-2050) | fe:clavia/artifact/ArtifactPanel.tsx "tabIndex={0} onPointerDown={drag}" | code | book is right: canvas.set-width.r.the-keyboard-moves-the-line | n/a | n/a |
