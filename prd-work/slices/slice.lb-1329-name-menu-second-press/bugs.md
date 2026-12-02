---
slice: slice.lb-1329-name-menu-second-press
kind: bugs
---

# Bugs: slice.lb-1329-name-menu-second-press

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.name-menu-never-closes-on-a-second-press | check-today | A second press on the conversation's name, on a chat the agent answers, and on a playbook's own name in the canvas left its name menu open: each title handler set the menu on every press, and because each one stops the click from propagating, the menu's own document click listener never heard the press either | gap | code | book is right: chat-thread.r.the-name-menu-closes-on-a-second-press | n/a | n/a |

The book was silent on how the name menu closes, so the rule was written through write-prd in this
slice from engineering's own words (pm:engineering-2026-11-30-lb-1329.md, carried by
dec.2026-11-30.the-name-menu-closes-on-a-second-press), and the code follows it. The book is right
now, so this is a code error.
