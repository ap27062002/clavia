---
slice: slice.lb-1753-prompt-row-buttons-match-prototype
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.prompt-row-acts-not-on-the-keyboard-row | S1 | The Prompts menu row showed its edit, delete and pin on hover or keyboard focus inside the row only, never on the row the keyboard has moved to, which the prototype draws (Atlas LB-1753) | fe:clavia/chat/prompts/prompts.css ".prl-row:hover .prl-acts, .prl-row:focus-within .prl-acts { visibility: visible; }" | code | book is right: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | n/a | n/a |
| bug.pinned-prompt-pin-hides-again | S1 | A pinned prompt's pin went out of sight with the other two as soon as the pointer left its row, and no room was held for it, which the prototype draws (Atlas LB-1753) | fe:clavia/chat/prompts/prompts.css ".prl-acts { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: inline-flex; gap: 2px; visibility: hidden; }" | code | book is right: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | n/a | n/a |
