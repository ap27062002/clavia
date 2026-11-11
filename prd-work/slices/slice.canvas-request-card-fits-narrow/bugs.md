---
slice: slice.canvas-request-card-fits-narrow
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.request-card-value-runs-past-the-card | S1 | a long text value on the request card held one line and ran past the card's edge on a narrow canvas (LB-588) | fe:clavia/clavia.css ".mx-st-text { min-width: 0; max-width: 100%; white-space: normal;" | code | book is right: screen.request-artifact.edit-row | n/a | n/a |
| bug.canvas-under-380-beside-chat-comments | S1 | beside the chat's Comments the docked canvas was drawn at 75% of its width, under the 380 pixel floor (LB-588 browser check) | fe:clavia/clavia.css "minmax(0, min(max(380px, calc(var(--artifact-w) * 0.75))" | code | book is right: canvas.set-width.r.neither-side-may-be-squeezed-away | n/a | n/a |
