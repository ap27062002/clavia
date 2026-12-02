---
id: dec.2026-12-01.the-docked-line-drops-add-context
kind: decision
title: Once a conversation starts, the box holds only the words and Send, and the line under it has no Add context
status: agreed
---

# Once a conversation starts, the box holds only the words and Send, and the line under it has no Add context

## 1. Question
What sits in the docked box and on the line under it once a conversation starts in New Chat?

## 2. Choice

```decision
id: dec.2026-12-01.the-docked-line-drops-add-context
question: What sits in the docked box and on the line under it once a conversation starts in New Chat?
options: [the docked box holds only the words, with Send at its bottom-right; the line under it holds Add files (+), Improve Prompt and Prompts at the left and the model button at the right; no Add context button there, while typing @ still tags; no mic | Add context stays on the docked line]
chosen: the docked box holds only the words, with Send at its bottom-right; the line under it holds Add files (+), Improve Prompt and Prompts at the left and the model button at the right; no Add context button there, while typing @ still tags; no mic
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "no Add context button there, while typing @ still tags", as the chat input prototype draws the docked line
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-docked-box-holds-only-the-words-and-send]
changes: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
may_change_if: the prototype puts Add context back on its docked line
```

## 3. Why
The chat input prototype hides its Add context control once the box docks (proto:chat-input-v1/chat-input.html ".chdock #plus,.chdock #atb,.chdock #pen,.chdock #mdl{display:none!important}"), and its docked line holds Add, Improve prompt, Prompts and the model button only. Harshal Kotti asked for the same. Tagging is not lost: an @ typed in the words still opens the @ menu (chat-thread.tag-in-an-ask). It is a two-way door: one control drawn or not, nothing stored. Apoorva Ankit is told in prd-work/findings/part-1-chat.md.
