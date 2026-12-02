---
id: dec.2026-12-01.the-new-chat-box-opens-two-lines-tall
kind: decision
title: The empty New Chat box is 113 pixels tall with a two-line text floor, as the chat input prototype draws it
status: agreed
---

# The empty New Chat box is 113 pixels tall with a two-line text floor, as the chat input prototype draws it

## 1. Question
How tall is the empty New Chat box? dec.2026-11-29.new-chat-box-holds-one-line made it one text line with the buttons row under it, which draws 91 pixels. The chat input prototype's empty New Chat box (.ask) is 113 pixels tall at 1280 by 800, and its text area is never shorter than two 22 pixel lines with 4 pixels under them, 52 pixels in all.

## 2. Choice

```decision
id: dec.2026-12-01.the-new-chat-box-opens-two-lines-tall
question: How tall is the empty New Chat box?
options: [113 pixels empty, with a two-line (52 pixel) floor for the text, growing with the text to the same 168 pixel cap; the docked conversation box is unchanged | one text line, as dec.2026-11-29.new-chat-box-holds-one-line has it]
chosen: 113 pixels empty, with a two-line (52 pixel) floor for the text, growing with the text to the same 168 pixel cap; the docked conversation box is unchanged
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "Match the height exactly to the cloud artifact and if needed update the PRD I think it is 113 pixel in prototype while it is just 91 in our case so please make it same as the prototype"
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-home-box-two-lines-tall]
replaces: [dec.2026-11-29.new-chat-box-holds-one-line]
changes: [screen.composer.box, chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall]
may_change_if: the prototype's New Chat box changes height again
```

## 3. Why
Harshal Kotti measured the two side by side: the prototype's empty New Chat box is 113 pixels and the build's is 91. He asked for the prototype's height. Measured on proto:chat-input-v1/chat-input.html at 1280 by 800, the empty box is 113 pixels, and its text area keeps a two-line floor of 52 pixels. The cap stays the PM's 168 pixels (pm:answers.md "let it be kept similar to as PM."). The box docked under a conversation keeps its one-line start.

It replaces dec.2026-11-29.new-chat-box-holds-one-line, which engineering made on Atlas LB-1409 when the book said one line and the build drew two. It also changes proof.new-chat-composer-stays-one-row-at-two-widths, whose "one row" lines now say two text lines.

It is a two-way door: one box's starting height, nothing stored, and it can be swapped back by a code change with no loss. Apoorva Ankit is told in prd-work/findings/part-1-chat.md, with the two one-way doors decided the same day.
