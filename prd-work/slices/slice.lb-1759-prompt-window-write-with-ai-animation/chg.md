---
id: chg.2026-12-01.lb-1759-prompt-window-write-with-ai-animation
kind: change
title: The prompt window shows the chat box's working look while Write with AI works
slice: slice.lb-1759-prompt-window-write-with-ai-animation
status: open
---

# The prompt window shows the chat box's working look while Write with AI works

## 1. Why
Atlas LB-1759 (Harshal Kotti, 2026-12-01, for engineering): in the New prompt / Edit prompt window a press
on Write with AI made the AI think and the prompt box showed nothing happening. The chat box answers the
same wait with the prototype's ink, its shimmer and its one wash, and the book already asks for that
answer for Improve Prompt (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why). The
book's own rule for this window named the box and its Write with AI foot and never said how it looks while
it works, so engineering wrote that sentence here, carried by
dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation. The code now follows it, and the one
animation is reused rather than copied.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the box shows the chat box's working look while the AI works and one wash when the written prompt lands, with none of it under reduced motion; the rule names dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation and quotes the prototype; why: rule-differs:chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing.lb-1759, d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1759-prompt-window-write-with-ai-animation
why: LB-1759 — the prompt window's box showed nothing while Write with AI worked; engineering wrote the working look into the rule the box is governed by, and the code reuses the chat box's one animation
bug: bug.prompt-window-shows-nothing-while-the-ai-works
decisions: [dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation]
added: []
changed: [chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing]
removed: []
```

### part-1-chat/chat-thread/use-the-prompt-library.md, 2. Rules

#### chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing · One prompt window creates and edits, its share control turns the same window over, and Escape steps back
**When** the prompt window opens, **the system shall** title it New prompt or Edit prompt, with a borderless Name, the prompt in a box with Write with AI (empty body) or Edit with AI (body with text) at its foot, and a foot holding the share control (the scope, Only me to begin with, and a chevron), Cancel and Create or Save. **While** Write with AI or Edit with AI works, **the system shall** show that box the same working look the chat box shows (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why): a thin blue line with a soft glow sweeping along the foot of the prompt box and the prompt's words shimmering, and **when** the written prompt lands **the system shall** wash over the words once; under reduced motion it **shall** show none of the three (dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation). **When** the person presses the share control, **the system shall** turn the same window to Who can use this prompt? with Only me, Restricted and Everyone at <the workspace>; **when** they pick Restricted, **the system shall** turn it to the people screen, with Add people by name or email, a Who has access list that starts with the owner's row, and, while nobody is added, Only you can use this prompt for now. Add the people who should have it. **When** the person presses Escape, **the system shall** step back one screen at a time before it closes the window, and Cmd+Return **shall** save from the first screen.
