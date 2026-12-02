---
id: book.answer-chat-thread-pick-a-model
kind: generated
title: What happens when someone does this: Pick the model a message goes with, from the model button under the box
status: generated
---

# What happens when: Pick the model a message goes with, from the model button under the box

Action `chat-thread.pick-a-model`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/pick-a-model.md](../part-1-chat/chat-thread/pick-a-model.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Auto with Picks the right one for each request, then each model the workspace has turned on, with its name and description; a tick on the current one" on The ask box (the model menu, opened upward from screen.composer.model-chooser); "the current choice's name, Auto to begin with, and a chevron (proto:chat-input-v1/chat-input.html "mdl2n")" on The ask box (under the box at the right, opposite Prompts ⌄, in New Chat's greeting box and in the box docked under its conversation; not drawn when the workspace has no model turned on or the list cannot be read).
- **Where the code starts it:** `screen.composer.model-chooser`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Pressing the model button under the box and picking Auto or one of the models the workspace has turned on, so the messages that follow go with that model.

Why it is here: see dec.2026-12-01.a-model-choice-comes-back-under-the-box (Atlas LB-1562). It is a new control, not the old picker brought back: screen.composer.model, screen.composer.model-pick and chat-thread.ask.r.the-model-choice-never-reaches-the-turn stay removed, and their six written-in models with them.

(from [part-1-chat/chat-thread/pick-a-model.md](../part-1-chat/chat-thread/pick-a-model.md))

## 2. Rules it follows

#### chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone · The model button sits under the box at the right, opposite Prompts, in New Chat and its docked box, for every signed-in person
**Where** the box is the one Clavia's agent answers in — New Chat's greeting box and the box docked under its conversation — **the system shall** draw the model button under the box at the right, opposite Prompts ⌄, reading the current choice's name and a chevron, for every signed-in person, **and shall** open its menu upward from the button when the person presses it. **The system shall not** draw it in any other box.
- Status: decided; answered: q.chat-composer-model-picker-comes-back.
- Example chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it: Given the workspace has two models turned on, Model A and then Model B, each with a description; Priya (actor.requester, Non-Legal Juniors) opens New Chat; she has never picked a model. When she sends "Summarise this NDA", and while its reply is still running presses the button under the box, picks Model B, and once the reply ends sends "Now list the parties". Then under the box Prompts sits at the left and the button at the right reads Auto; the first message went with no model, so the agent's own default answered; the menu listed Auto (Picks the right one for each request), Model A and Model B, in that order, each with its description, and Auto was ticked; after the pick the button reads Model B and the menu is closed; the reply that was running when she picked went on with no model, as its message was sent; the second message went with Model B; the first message and its reply are as they were.

#### chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models · The menu lists Auto first, then the workspace's enabled models, each with its name and description, the current one ticked
**When** the person opens the model menu, **the system shall** list Auto first, described as Picks the right one for each request, then each model the workspace has turned on, in the order the workspace lists them, each with its name and its description, **and shall** tick the current choice. The models turned on are the enterprise search global config's enabled model ids, each named and described from the platform's AI model list. **When** the person picks a row, **the system shall** make it the current choice, show its name on the button and close the menu.
- Status: decided; answered: q.chat-composer-model-picker-comes-back.
- Example chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it: Given the workspace has two models turned on, Model A and then Model B, each with a description; Priya (actor.requester, Non-Legal Juniors) opens New Chat; she has never picked a model. When she sends "Summarise this NDA", and while its reply is still running presses the button under the box, picks Model B, and once the reply ends sends "Now list the parties". Then under the box Prompts sits at the left and the button at the right reads Auto; the first message went with no model, so the agent's own default answered; the menu listed Auto (Picks the right one for each request), Model A and Model B, in that order, each with its description, and Auto was ticked; after the pick the button reads Model B and the menu is closed; the reply that was running when she picked went on with no model, as its message was sent; the second message went with Model B; the first message and its reply are as they were.

#### chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message · Auto is the default and sends no model; a picked model goes with every message from the next one on
**While** the choice is Auto, **the system shall** send each message with no model, so the agent's own default answers. **While** a model is picked, **the system shall** send that model with every message the person sends from that box, from the next message on, **and shall not** change any message already sent or a reply already running. Auto **shall** be the choice when nothing else is.
- Status: decided; answered: q.chat-composer-model-picker-comes-back.
- Example chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it: Given the workspace has two models turned on, Model A and then Model B, each with a description; Priya (actor.requester, Non-Legal Juniors) opens New Chat; she has never picked a model. When she sends "Summarise this NDA", and while its reply is still running presses the button under the box, picks Model B, and once the reply ends sends "Now list the parties". Then under the box Prompts sits at the left and the button at the right reads Auto; the first message went with no model, so the agent's own default answered; the menu listed Auto (Picks the right one for each request), Model A and Model B, in that order, each with its description, and Auto was ticked; after the pick the button reads Model B and the menu is closed; the reply that was running when she picked went on with no model, as its message was sent; the second message went with Model B; the first message and its reply are as they were.

#### chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser · The choice is kept per person in that browser, and a kept model no longer turned on falls back to Auto without a word
**When** the person picks a model, **the system shall** keep the choice for that signed-in person in that browser, **and shall** show it again each time a page with the box loads there; picking Auto **shall** clear it. **When** a page loads and reads the model list, and the kept model is not in it, **the system shall** use Auto **and shall** clear the kept choice, so the model does not come back if the workspace turns it on again, **and shall not** say anything about it. **While** the list is still being read, or **when** it cannot be read, **the system shall** keep the kept choice in the browser untouched. **The system shall not** store the choice on the server. A page **shall** check the choice against the model list it read when it loaded, so a model the workspace turns off while the page is open still goes with messages until that page loads again. Each open tab **shall** read the kept choice only when it loads, so a pick in one tab reaches another tab at that tab's next load and not before.
- Status: decided; answered: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model.
- Example chat-thread.pick-a-model.x.a-model-the-workspace-turned-off-falls-back-to-auto: Given Ana (actor.lawyer) picked Model B in New Chat yesterday, in this browser; the workspace has since turned Model B off and left only Model A on. When she opens New Chat today in the same browser, then the workspace turns Model B on again and she reloads, then the workspace turns every model off and she opens New Chat again. Then the first time, the button reads Auto, with no message about Model B, and the menu lists Auto and Model A; after Model B is turned on again, the button still reads Auto, because the stale pick was cleared; the last time, no model button is drawn under the box, Prompts still is, and a message she sends goes with no model.

#### chat-thread.pick-a-model.r.no-models-hides-the-button · With no models turned on, or a list that cannot be read, the button is not drawn and messages go as Auto
**When** the workspace has no model turned on, or the model list cannot be read, **the system shall not** draw the model button, **and shall** send every message with no model, as Auto does. **While** the model list is still being read, **the system shall not** draw the button **and shall** send a message with no model, even when a choice is kept. **When** the workspace has one model turned on, **the system shall** list Auto and that one.
- Status: decided.
- Example chat-thread.pick-a-model.x.a-model-the-workspace-turned-off-falls-back-to-auto: Given Ana (actor.lawyer) picked Model B in New Chat yesterday, in this browser; the workspace has since turned Model B off and left only Model A on. When she opens New Chat today in the same browser, then the workspace turns Model B on again and she reloads, then the workspace turns every model off and she opens New Chat again. Then the first time, the button reads Auto, with no message about Model B, and the menu lists Auto and Model A; after Model B is turned on again, the button still reads Auto, because the stale pick was cleared; the last time, no model button is drawn under the box, Prompts still is, and a message she sends goes with no model.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running keeps the model its message went with. A pick made while it runs applies from the next message on.
  - Rule [chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message](../part-1-chat/chat-thread/pick-a-model.md) · Auto is the default and sends no model; a picked model goes with every message from the next one on (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, picking a model makes no record, so there is nothing to copy.
- **deleted-link**: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser](../part-1-chat/chat-thread/pick-a-model.md) · The choice is kept per person in that browser, and a kept model no longer turned on falls back to Auto without a word (decided; answered: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model).
- **empty-input**: [chat-thread.pick-a-model.r.no-models-hides-the-button](../part-1-chat/chat-thread/pick-a-model.md) · With no models turned on, or a list that cannot be read, the button is not drawn and messages go as Auto (decided).
- **outside**: n/a, nothing leaves the workspace; the model id goes to the platform's own agent with the person's message.
- **same-time**: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser](../part-1-chat/chat-thread/pick-a-model.md) · The choice is kept per person in that browser, and a kept model no longer turned on falls back to Auto without a word (decided; answered: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model).
- **server-check**: n/a, no one is refused; every signed-in person may pick, and the send is checked by the agent as any message is.
- **time**: [chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message](../part-1-chat/chat-thread/pick-a-model.md) · Auto is the default and sends no model; a picked model goes with every message from the next one on (decided; answered: q.chat-composer-model-picker-comes-back).
- **who-may**: [chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone](../part-1-chat/chat-thread/pick-a-model.md) · The model button sits under the box at the right, opposite Prompts, in New Chat and its docked box, for every signed-in person (decided; answered: q.chat-composer-model-picker-comes-back).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-model-picker-comes-back](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Does a model choice come back under the box? dec.2026-11-28.the-new-composer-replaces-the-old-one took the old picker out, and q.chat-composer-dictate-and-model-picker kept the prototype's Auto picker off the bar on 2026-11-30. The chat input prototype draws an Auto button under the box at the right, opposite Prompts. If no answer: wait.
- [q.chat-thread-pick-a-model-open-page-and-a-turned-off-model](../part-1-chat/feature-chat-composer.md) (one-way door, answered): When the workspace turns a model off, what happens to a person who has New Chat open with that model picked? Today their page keeps the list it read at load, so their messages, legal text included, still go to that model until they reload. If no answer: wait.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
