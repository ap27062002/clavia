---
id: dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation
kind: decision
title: Write with AI in the prompt window shows the Improve Prompt working look
status: agreed
---

# Write with AI in the prompt window shows the Improve Prompt working look

## 1. Question
Pressing the AI button at the foot of the prompt window's box made the AI think and the box showed
nothing happening. The book said nothing about that wait here, and the app drew only the word
"Rewriting". The chat box answers the same wait with the prototype's ink, and the book already asks for
it there (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why). Atlas LB-1759 asks for
that one look in this window too.

## 2. Choice

```decision
id: dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation
question: What does the prompt window's box show while Write with AI works, and when its words land?
options: [the same working look as Improve Prompt: a thin blue line with a soft glow sweeping along the foot of the prompt box, the prompt's words shimmering while it waits, and one wash over them when the written prompt lands, with none of it under reduced motion (recommended); nothing, as today, just the word Rewriting]
chosen: the same working look as Improve Prompt: a thin blue line with a soft glow sweeping along the foot of the prompt box, the prompt's words shimmering while it waits, and one wash over them when the written prompt lands, with none of it under reduced motion
reason: Harshal Kotti decided this for engineering on 2026-12-01, on Atlas LB-1759: Write with AI and Edit with AI do the rewrite Improve Prompt does (chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose), so this box shows the one animation the chat box already has rather than a second copy of it — the same colours, thickness, glow, speed, easing and timing — and a person who has watched Improve Prompt work reads the prompt window without learning a second look. The prototype draws that look on the chat box (proto:chat-input-v1/chat-input.html "cmpshim", "cmpink"), and this window is the same box drawn smaller; the window's own grey wash is replaced by it.
door: two-way
decided_by: engineering
date: 2026-12-01
answers: []
changes: [chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing, chat-thread.use-the-prompt-library.t.who-can-use]
may_change_if: the PM wants other words, or wants the prompt window to show no working look at all
```

## 3. Why
LB-1759 (Harshal Kotti, 2026-12-01): in the New prompt and Edit prompt window a press on Write with AI
left the box dead for a moment. The same wait in the chat box is answered by the prototype's own
animation, and the book already carries that answer for Improve Prompt: a progress line under the box,
the box read-only, and the result landing under a wash. Only this window's share of it was unwritten, so
the book gains the sentence and the app reuses the animation.

Nothing here is a one-way door: how a box looks while it works is screen behaviour. No new store, no
change of rights, nobody part way through is reached, and the sentence can be swapped for another look
by a code change alone.
