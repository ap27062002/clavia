---
id: dec.2026-11-29.new-chat-box-holds-one-line
kind: decision
title: The empty New Chat box draws one text line with the buttons row under it
status: agreed
---

# The empty New Chat box draws one text line with the buttons row under it

## 1. Question
The New Chat greeting box is drawn two text rows tall before anything is typed, and the proof row
proof.new-chat-composer-stays-one-row-at-two-widths expects one row at 1280 px and at 1024 px. The
book's own row says the box starts at one line. Which is it: the box starts at one line and grows as
the person types, as Claude's chat box does, or it keeps two rows empty?

## 2. Choice

```decision
id: dec.2026-11-29.new-chat-box-holds-one-line
slice: slice.lb-920-chat-boxes-grow
question: Does the empty New Chat box draw one text line with the buttons row under it, or two text rows?
options: [one text line with the buttons row under it, growing as text is typed, as Claude's chat box does | two text rows empty, as built]
chosen: one text line with the buttons row under it, growing as text is typed, as Claude's chat box does
reason: the engineering decision of 2026-11-29 (option A) on Atlas LB-1409: the box starts at one line and grows as text is typed, and the proof's own words say one text line plus the buttons row
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-29
date: 2026-11-29
answers: []
changes: [screen.composer.box]
may_change_if: the PM wants the greeting box to open taller than one line again, as it did for a while under Atlas LB-920
```

## 3. Why
The book already said it and the code did not follow. screen.composer.box reads "It starts at one
line, or at the height its host gives it (New Chat's greeting box, Projects, a new playbook), and
grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it", and
prd/proofs.md's agreed row proof.new-chat-composer-stays-one-row-at-two-widths fails a build whose
empty box draws as two rows at either width. The build asked for two rows on a non-mini box and gave
every box a floor of 88 pixels, so a greeting box with nothing typed was two rows against both. The
engineering decision of 2026-11-29 settled it the row's way.

Nothing is stored under either option, and it is one box's starting height; the two can be swapped
by a code change with no loss. Two-way, no one-way door: no permission, no stored shape, no delete,
no money, no law or privacy.

**Replaced on 2026-12-01** by dec.2026-12-01.the-new-chat-box-opens-two-lines-tall: Harshal Kotti asked for the chat input prototype's height, 113 pixels empty with a two-line (52 pixel) text floor (pm:answers.md "so please make it same as the prototype").
