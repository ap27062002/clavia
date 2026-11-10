---
id: bugs.canvas-width-default
slice: slice.canvas-width-default
---

# Bugs found during slice.canvas-width-default

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.canvas-default-too-narrow | S1 | the canvas opened at 54% of the main area, narrower than the PM's desired width | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | code | book is right: canvas.f.width | n/a | n/a |
