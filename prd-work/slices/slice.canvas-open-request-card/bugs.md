---
id: bugs.canvas-open-request-card
slice: slice.canvas-open-request-card
---

# Bugs found during slice.canvas-open-request-card

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.request-card-not-the-design | S1 | the request card under a Submit with AI reply used the generic chat artifact card (60px, grey thumbnail box, document glyph), not the prototype's request artifact card | fe:clavia/clavia.css "padding: 11px 11px 11px 15px;" | code | book is right: canvas.open-request.t.card | n/a | n/a |
