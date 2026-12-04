---
who: Vinay Khatri
date: 2026-12-03
kind: request
part: part-1-chat
feature: feat.chat-canvas
source: Atlas LB-2135 "Templates: chat 30% and template 70% at most, 50/50 at least" (parent LB-1587); Vinay Khatri answered "2" (change the book) to the factory's question on the ticket, and gave the rule below in chat on 2026-12-03
authority: Vinay Khatri decided it on 2026-12-03 and asked that the book change where it disagrees, not a PM question. The PM, Apoorva Ankit, confirms it in the review of the pull request
---

# Request: the chat and what it opened split 30/70 at most and 50/50 at least

## His words, word for word

The ticket, LB-2135:

> A lawyer works on a template beside its chat in Edit with Chat, Describe, Upload or Extract. The panel and chat sizes do not follow one rule, so the template is too narrow or the chat too wide.
> What changes: When the panel is expanded to its widest, the chat takes 30% and the template 70%. At its narrowest, the chat and the template take 50% each. The same split applies wherever a chat sits left and what it opened sits right.
> Done when: In Edit with Chat, make the panel as big as it goes: the chat is 30% of the screen, the template 70%. Make it as small as it goes: each side is 50%. The same holds in Describe, Upload and Extract chats and in a playbook chat.

His decision, in chat:

> Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where it disagrees. Not a PM question.

## What he was shown (the book on main before this request)

- canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest: the chat about 38 per cent, never
  below 360 nor above 520 pixels, from pm:request-2026-11-18-chat-prd.md.
- canvas.set-width.r.neither-side-may-be-squeezed-away: a drag stops with the canvas at 380 pixels or the chat at 360.
- canvas.f.width: the canvas opens at 70% of the main area (LB-525), the chat never under 360 pixels.
- q.canvas-playbook-beside-its-chat-width, open: what split a playbook beside its chat takes.

## The plain reading (the coordinator's, from his words)

- "The space" is the main area beside the rail, less the 7-pixel line between the two sides. The rail is not counted.
- At its widest the canvas (the template, the playbook, or whatever a chat opened) takes 70% of that space and the chat 30%.
  At its narrowest each takes 50%. A drag of the line, and the keyboard, stop at these two limits. No pixel floor
  overrides them.
- A canvas opens at its widest, 70/30, as it does today (LB-525). The ticket names no opening width; this keeps the one the
  book already had.
- One rule for every chat with something open on its right: Edit with Chat on a template or a playbook, Describe, Upload
  and Extract, and a request chat.
- Full screen (Expand) still gives the canvas the whole main area, and a narrow window still gives it the whole screen.
  The ticket changes neither.
