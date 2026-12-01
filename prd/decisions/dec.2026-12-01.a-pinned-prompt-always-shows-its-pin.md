---
id: dec.2026-12-01.a-pinned-prompt-always-shows-its-pin
kind: decision
title: A pinned prompt's row always shows its solid pin on the right, and edit and delete wait for hover
status: agreed
---

# A pinned prompt's row always shows its solid pin on the right, and edit and delete wait for hover

## 1. Question
In the chat input's Prompts menu, what does a prompt's row show on its right, and when? The book's
rule on the prompt library said the row shows edit, delete and pin on hover, while the chat input
prototype draws a pinned row's pin at all times. Atlas LB-1754 was filed on that difference.

## 2. Choice

```decision
id: dec.2026-12-01.a-pinned-prompt-always-shows-its-pin
question: Does a pinned prompt's row show its pin only on hover, or at all times?
options: [a pinned row always shows its solid pin on the right without hover, and on hover the row shows Edit, Delete and Pin as the prototype draws them; the pin shows only while the row is hovered, as the rule read]
chosen: a pinned row always shows its solid pin on the right without hover, and on hover the row shows Edit, Delete and Pin as the prototype draws them
reason: engineering, Harshal Kotti, 2026-12-01, on Atlas LB-1754: match the prototype exactly. A row that is pinned says so at a glance, without the pointer having to find it; the row keeps every other word the library's rule carries. Harshal Kotti (engineering) is the authority here: no stored shape, no message to a real person, no delete, no money, no law, no privacy and no permission is touched, so the door is two-way and no PM answer is owed (pm:engineering-2026-12-01-lb-1754.md "a pinned prompt's row always shows its solid pin on the right, without hover").
door: two-way
decided_by: Harshal Kotti (engineering), 2026-12-01
date: 2026-12-01
answers: []
changes: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected, screen.composer.prompt-row, feat.chat-composer.scope.prompt-library]
may_change_if: the PM wants the pin drawn only while a row is hovered, as the prototype of a later date draws it
```

## 3. Why
The prototype is the design of this row, and it draws the pin in a state the row's other two
controls do not have. Its own sheet keeps the whole group of controls out of sight until the row is
hovered and then brings the pin back on its own when the prompt is pinned, and it gives the name a
narrower right padding in that case so the pin has its room. The book's rule had folded all three
controls into one hover-only group, which is the part this decision takes back.

**What changes.** A prompt that is pinned is drawn with its pin filled and always there, at the right
of its row, whether or not the pointer is on it, and the row's name leaves the pin's own room.
Hovering or putting the keyboard inside the row still brings the other two controls — Edit and
Delete — and the pin of a row that is not pinned.

**What does not change.** Pinned rows still sit above the divider and the rest below it, one line
each; a pin or an unpin is still remembered per person and confirmed with a toast; clicking the row
still fills the box. Nothing is stored differently, and no server call changes.
