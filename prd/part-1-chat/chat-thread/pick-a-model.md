---
id: chat-thread.pick-a-model
kind: action
thing: chat-thread
verb: domain
title: Pick the model a message goes with, from the model button under the box
feature: feat.chat-composer.scope.model-picker
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.model-chooser]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
ours: no-code-yet
---

# Pick the model a message goes with, from the model button under the box

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-pick-a-model.md](../../answers/chat-thread-pick-a-model.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Pressing the model button under the box and picking Auto or one of the models the workspace has turned on, so the messages that follow go with that model.

Why it is here: see dec.2026-12-01.a-model-choice-comes-back-under-the-box (Atlas LB-1562). It is a new control, not the old picker brought back: screen.composer.model, screen.composer.model-pick and chat-thread.ask.r.the-model-choice-never-reaches-the-turn stay removed, and their six written-in models with them.

## 2. Rules

#### chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone · The model button sits under the box at the right, opposite Prompts, in New Chat and its docked box, for every signed-in person
**Where** the box is the one Clavia's agent answers in — New Chat's greeting box and the box docked under its conversation — **the system shall** draw the model button under the box at the right, opposite Prompts ⌄, reading the current choice's name and a chevron, for every signed-in person, **and shall** open its menu upward from the button when the person presses it. **The system shall not** draw it in any other box.

```rule
id: chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone
ears: complex
uses: [screen.composer.model-chooser]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-12-01.a-model-choice-comes-back-under-the-box
questions: [q.chat-composer-model-picker-comes-back]
examples: [chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it]
proofs: []
sources:
  - pm:answers.md "picker under the box like the prototype (Auto + tenant's enabled models)"
  - pm:answers.md "I have support for prompts and model selector at the bottom why are they missing I want them please implement quickly"
  - proto:chat-input-v1/chat-input.html "mdl2n"
```

**Where and what it reads are the prototype's; that it shows for everyone is the answer's.** The prototype draws the button at the right of the line under the box, opposite Prompts, in both the greeting box and the docked one. Who sees it is not a prototype fact: Harshal Kotti asked for a working picker in the box everybody uses, and nothing in his answer narrows it to one side.

#### chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models · The menu lists Auto first, then the workspace's enabled models, each with its name and description, the current one ticked
**When** the person opens the model menu, **the system shall** list Auto first, described as Picks the right one for each request, then each model the workspace has turned on, in the order the workspace lists them, each with its name and its description, **and shall** tick the current choice. The models turned on are the enterprise search global config's enabled model ids, each named and described from the platform's AI model list. **When** the person picks a row, **the system shall** make it the current choice, show its name on the button and close the menu.

```rule
id: chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models
ears: event
uses: [screen.composer.model-choice]
cases: []
states: []
level: main
status: decided
decision: dec.2026-12-01.a-model-choice-comes-back-under-the-box
questions: [q.chat-composer-model-picker-comes-back]
examples: [chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it]
proofs: []
sources:
  - pm:answers.md "(Auto + tenant's enabled models)"
  - proto:chat-input-v1/chat-input.html "Picks the right one for each request"
```

**The list is the workspace's, never written in.** The old picker offered six models typed into the screen, some of which the workspace had never turned on. This menu offers only what the workspace has turned on, read each time the screen loads.

#### chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message · Auto is the default and sends no model; a picked model goes with every message from the next one on
**While** the choice is Auto, **the system shall** send each message with no model, so the agent's own default answers. **While** a model is picked, **the system shall** send that model with every message the person sends from that box, from the next message on, **and shall not** change any message already sent or a reply already running. Auto **shall** be the choice when nothing else is.

```rule
id: chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message
ears: state
uses: []
cases: [time]
states: []
level: main
status: decided
decision: dec.2026-12-01.a-model-choice-comes-back-under-the-box
questions: [q.chat-composer-model-picker-comes-back]
examples: [chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it]
proofs: []
sources:
  - pm:answers.md "and the choice is sent with each message"
  - proto:chat-input-v1/chat-input.html "Picks the right one for each request"
```

**What the turn records is the platform's, not ours.** This rule says what the message carries. It adds nothing to the turn or the conversation's stored record: whichever model answered is recorded only as the platform already records it for any message.

#### chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser · The choice is kept per person in that browser, and a kept model no longer turned on falls back to Auto without a word
**When** the person picks a model, **the system shall** keep the choice for that signed-in person in that browser, **and shall** show it again each time a page with the box loads there; picking Auto **shall** clear it. **When** a page loads and reads the model list, and the kept model is not in it, **the system shall** use Auto **and shall** clear the kept choice, so the model does not come back if the workspace turns it on again, **and shall not** say anything about it. **While** the list is still being read, or **when** it cannot be read, **the system shall** keep the kept choice in the browser untouched. **The system shall not** store the choice on the server. A page **shall** check the choice against the model list it read when it loaded, so a model the workspace turns off while the page is open still goes with messages until that page loads again. Each open tab **shall** read the kept choice only when it loads, so a pick in one tab reaches another tab at that tab's next load and not before.

```rule
id: chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser
ears: event
uses: []
cases: [same-time, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto
questions: [q.chat-thread-pick-a-model-open-page-and-a-turned-off-model]
examples: [chat-thread.pick-a-model.x.a-model-the-workspace-turned-off-falls-back-to-auto]
proofs: []
sources:
  - pm:answers.md "Build it working: picker under the box like the prototype"
  - pm:answers.md "admin will set all of them at starting itself once and then will not change it"
```

#### chat-thread.pick-a-model.r.no-models-hides-the-button · With no models turned on, or a list that cannot be read, the button is not drawn and messages go as Auto
**When** the workspace has no model turned on, or the model list cannot be read, **the system shall not** draw the model button, **and shall** send every message with no model, as Auto does. **While** the model list is still being read, **the system shall not** draw the button **and shall** send a message with no model, even when a choice is kept. **When** the workspace has one model turned on, **the system shall** list Auto and that one.

```rule
id: chat-thread.pick-a-model.r.no-models-hides-the-button
ears: event
uses: [screen.composer.model-chooser]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto
questions: []
examples: [chat-thread.pick-a-model.x.a-model-the-workspace-turned-off-falls-back-to-auto]
proofs: []
sources:
  - pm:answers.md "(Auto + tenant's enabled models)"
```

## 3. Examples

```example
id: chat-thread.pick-a-model.x.a-requester-picks-a-model-and-the-next-message-carries-it
rules: [chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone, chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models, chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message]
case: none
states: [chat-turn.s.running]
given:
  - the workspace has two models turned on, Model A and then Model B, each with a description
  - Priya (actor.requester, Non-Legal Juniors) opens New Chat; she has never picked a model
when: she sends "Summarise this NDA", and while its reply is still running presses the button under the box, picks Model B, and once the reply ends sends "Now list the parties"
then:
  - under the box Prompts sits at the left and the button at the right reads Auto
  - the first message went with no model, so the agent's own default answered
  - the menu listed Auto (Picks the right one for each request), Model A and Model B, in that order, each with its description, and Auto was ticked
  - after the pick the button reads Model B and the menu is closed
  - the reply that was running when she picked went on with no model, as its message was sent; the second message went with Model B; the first message and its reply are as they were
proof: none
```

```example
id: chat-thread.pick-a-model.x.a-model-the-workspace-turned-off-falls-back-to-auto
rules: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser, chat-thread.pick-a-model.r.no-models-hides-the-button]
case: deleted-link
states: []
given:
  - Ana (actor.lawyer) picked Model B in New Chat yesterday, in this browser
  - the workspace has since turned Model B off and left only Model A on
when: she opens New Chat today in the same browser, then the workspace turns Model B on again and she reloads, then the workspace turns every model off and she opens New Chat again
then:
  - the first time, the button reads Auto, with no message about Model B, and the menu lists Auto and Model A
  - after Model B is turned on again, the button still reads Auto, because the stale pick was cleared
  - the last time, no model button is drawn under the box, Prompts still is, and a message she sends goes with no model
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record. The choice lives in the person's own browser, and the model it names is read from the workspace's list each time.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.pick-a-model~chat-turn.s.running | chat-turn.s.running | keep | a reply still running keeps the model its message went with. A pick made while it runs applies from the next message on | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | decided | pm:answers.md "and the choice is sent with each message" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.pick-a-model.k.same-time | same-time | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser |
| chat-thread.pick-a-model.k.copy | copy | n/a: picking a model makes no record, so there is nothing to copy |
| chat-thread.pick-a-model.k.outside | outside | n/a: nothing leaves the workspace; the model id goes to the platform's own agent with the person's message |
| chat-thread.pick-a-model.k.who-may | who-may | chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone |
| chat-thread.pick-a-model.k.server-check | server-check | n/a: no one is refused; every signed-in person may pick, and the send is checked by the agent as any message is |
| chat-thread.pick-a-model.k.time | time | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message |
| chat-thread.pick-a-model.k.empty-input | empty-input | chat-thread.pick-a-model.r.no-models-hides-the-button |
| chat-thread.pick-a-model.k.deleted-link | deleted-link | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.pick-a-model.t.auto | screen.composer.model-choice | Auto, with Picks the right one for each request under it | right: Auto sends no model, so the agent picks with its own default | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | yes |
| chat-thread.pick-a-model.t.model-name | screen.composer.model-chooser | the current choice's name, Auto to begin with, and a chevron | right: the name is the model the next message goes with | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | yes |

## 8. Open questions
None open. Its question, q.chat-composer-model-picker-comes-back, is on [feature-chat-composer.md](../feature-chat-composer.md), answered.
