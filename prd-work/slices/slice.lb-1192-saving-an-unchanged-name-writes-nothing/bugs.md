---
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
kind: bugs
---

# Bugs: slice.lb-1192-saving-an-unchanged-name-writes-nothing

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-rename-an-unchanged-name-never-said | S1 | The Rename Chat dialog closes, writes nothing and shows no message when the name typed is the name the conversation already has, and the book's rule said only that the name becomes what was typed: its prose beside it said the very name the conversation already had was written again. Atlas LB-1192 was filed as an open question on that alone. | fe:clavia/chat/RenameChatDialog.tsx "if (next === name.trim()) return onClose()" | book | write-prd action-page-writer: it wrote what a save writes (the typed name, trimmed) and never wrote the one case a save can find — the value the record already holds — so whether that save writes and what it says were left to the reader, and the prose beside the rule guessed the opposite | chg.2026-11-30.lb-1192-saving-an-unchanged-name-writes-nothing | todo.877518 |

Kind of miss: a rule about saving a typed value says what the save writes, and never says what a save
of the value the record already holds does — whether it writes, and whether it says anything.
