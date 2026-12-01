---
id: dec.2026-12-01.a-model-choice-comes-back-under-the-box
kind: decision
title: A model choice comes back as a new control under the box, offering Auto and the workspace's enabled models, and the choice goes with each message
status: agreed
---

# A model choice comes back as a new control under the box, offering Auto and the workspace's enabled models, and the choice goes with each message

## 1. Question
Does a model choice come back under the box? dec.2026-11-28.the-new-composer-replaces-the-old-one took the old picker out, and on 2026-11-30 q.chat-composer-dictate-and-model-picker kept the prototype's Auto picker off the bar.

## 2. Choice

```decision
id: dec.2026-12-01.a-model-choice-comes-back-under-the-box
question: Does a model choice come back under the box, and does the choice reach the message?
options: [a model button under the box like the prototype, listing Auto and the models the workspace has turned on, and the choice is sent with each message | the model picker stays out, as decided on 2026-11-28]
chosen: a model button under the box like the prototype, listing Auto and the models the workspace has turned on, and the choice is sent with each message
reason: Harshal Kotti, acting for the PM team, on 2026-12-01 (Atlas LB-1562), pm:answers.md "Build it working: picker under the box like the prototype (Auto + tenant's enabled models), and the choice is sent with each message"
door: one-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-model-picker-comes-back]
changes: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone, chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models, chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message, feat.chat-composer.scope.model-picker, chat-thread.pick-a-model.t.auto, chat-thread.pick-a-model.t.model-name, chat-thread.pick-a-model~chat-turn.s.running]
may_change_if: Apoorva Ankit, who took the old picker out on 2026-11-28, does not confirm it (prd-work/findings/part-1-chat.md), or the agent stops reading a model sent with the message
```

## 3. Why
Harshal Kotti asked for it twice in chat on 2026-12-01 — "I also want a model selector which was present earlier to be in the design" and "I have support for prompts and model selector at the bottom why are they missing I want them please implement quickly" — and, asked how, chose to build it working rather than as a button that changes only its own label.

**It is the new control the 2026-11-28 decision allowed.** That decision's may_change_if reads "the PM wants a model choice offered again, which would be a new control rather than this one brought back". The removed rows of the old picker keep their ids; the control that comes back is chat-thread.pick-a-model, with the screen rows screen.composer.model-chooser and screen.composer.model-choice.

**It ends only the model-picker half of the 2026-11-28 decision.** The Apps menu stays out, and the new composer still replaces the old ask box. It also ends the model half of q.chat-composer-dictate-and-model-picker; Dictate stays off the bar.

**It is a one-way door,** and a person decided it: it changes what every message carries to the agent, for every signed-in person. Apoorva Ankit took the picker out on 2026-11-28, so she is asked to confirm in prd-work/findings/part-1-chat.md. How the choice is kept and what happens when a model goes away are two-way details, in dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto.
