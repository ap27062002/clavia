---
slice: slice.lb-1733-quill-greet-plays-once
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.home-quill-greet-plays-twice | S1 | On New Chat the quill greeting ran twice on page load: the greet was cut short when CopilotDock re-rendered, then played again in full from a new svg; the prototype plays one greet then idle (Atlas LB-1733) | fe:clavia/Quill.tsx "dangerouslySetInnerHTML={{ __html: QUILL_SVG }}" | code | book is right: screen.home-screen | n/a | n/a |
