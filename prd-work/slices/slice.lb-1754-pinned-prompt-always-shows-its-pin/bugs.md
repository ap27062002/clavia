---
slice: slice.lb-1754-pinned-prompt-always-shows-its-pin
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.pinned-prompt-shows-its-pin-only-on-hover | S1 | a pinned prompt's row hides its whole control group — the pin with edit and delete — until the row is hovered or the keyboard is inside it, so a pinned prompt shows no pin at rest, where the prototype draws it filled and always there (Atlas LB-1754) | fe:clavia/chat/prompts/prompts.css ".prl-row:hover .prl-acts, .prl-row:focus-within .prl-acts { visibility: visible; }" | code | book is right: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | n/a | n/a |
