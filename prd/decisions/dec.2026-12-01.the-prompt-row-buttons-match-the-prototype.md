---
id: dec.2026-12-01.the-prompt-row-buttons-match-the-prototype
kind: decision
title: A prompt row's edit, delete and pin buttons are drawn as the prototype draws them
status: agreed
---

# A prompt row's edit, delete and pin buttons are drawn as the prototype draws them

## 1. Question
The Prompts menu's row carries Edit, Delete and Pin at its right. The prototype this book reads as its
screens source draws them a certain way — how they look, and on which row they show — and the book's rule
and screen row named only a part of it. Which is it?

## 2. Choice

```decision
id: dec.2026-12-01.the-prompt-row-buttons-match-the-prototype
question: How are a prompt row's edit, delete and pin buttons drawn, and on which row do they show?
options: [as the prototype draws them: the three show on the row the pointer is on, on the row the keyboard is inside, and on the row the keyboard has moved to, and a pinned prompt keeps its pin in sight while its row is not hovered | on hover or keyboard focus inside the row only, and a pinned prompt's pin hides again when the pointer leaves its row]
chosen: as the prototype draws them: the three show on the row the pointer is on, on the row the keyboard is inside, and on the row the keyboard has moved to, and a pinned prompt keeps its pin in sight while its row is not hovered
reason: Harshal Kotti decided it for engineering on 2026-12-01 (Atlas LB-1753): the prototype is this control's design, and where the book said otherwise the book rows change in the same change. The prototype draws `.pr:hover .acts,.pr.k .acts{visibility:visible}`, `[data-a=pin].pinned{visibility:visible}` and `.pr:has(.pinned) .t1{padding-right:30px}`
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: []
changes: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, screen.composer.prompt-row]
may_change_if: the PM wants the three buttons kept to hover and keyboard focus inside the row, or wants a pinned prompt's pin to go out of sight with the rest
```

## 3. Why
The row is one line with a mark and a name, and the three buttons sit over its right end, so nothing about
them is stored and nothing they do changes here: what a press runs is the library's own rules, unchanged.

**Why the prototype decides this.** A prompt row's buttons are a control on a screen — which controls exist,
what they look like and what starts them is exactly what `proto:` may say (dec.2026-10-27.pm-is-the-reference).
The prototype also draws them on the row the keyboard has moved to, and keeps a pinned prompt's pin in sight
while its row is not hovered; the book's rule and screen row named only hover, so the book was behind its own
screens source. Harshal Kotti settled it for engineering on 2026-12-01 (Atlas LB-1753) and asked that the
book rows be brought in line in the same change.

**The look is unchanged.** Three buttons at the row's right, 26 by 26, a 7 pixel corner, 2 pixels apart, the
pencil, the bin and the pin from the prototype's own set at its own strokes, each carrying its words (Edit
&lt;name&gt;, Delete &lt;name&gt;, Pin or Unpin &lt;name&gt;), the pin of a pinned prompt drawn filled. Only where
they show, and the room held for a pinned prompt's pin, are new to the book's words.

**Nothing outside these two rows is decided here.** The rest of the library — using a prompt, keeping one,
sharing one and deleting one — is untouched.
