---
id: dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto
kind: decision
title: The model choice is kept per person in that browser, falls back to Auto without a word, and the button hides when there is nothing to pick
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# The model choice is kept per person in that browser, falls back to Auto without a word, and the button hides when there is nothing to pick

## 1. Question
dec.2026-12-01.a-model-choice-comes-back-under-the-box brings the model button back and sends the choice with each message. Harshal Kotti's answer does not say where the choice is kept, what happens when a kept model is no longer turned on, or what the button does when the workspace has no models or the list cannot be read.

## 2. Choice

```decision
id: dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto
slice: slice.chat-thread-model-picker-prompts-for-all
question: Where is the model choice kept, what happens to a kept model that is no longer turned on, and what does the button do when there is nothing to pick?
options: [kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one | the same, but a stale kept model is left in the browser and comes back if the workspace turns it on again | the same, but open tabs follow a pick at once | kept on the server per person, so it follows them to every device | not kept: every page load starts at Auto]
chosen: kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one
reason: the answer asks for a picker that works like the prototype's; keeping the pick in the browser stores nothing new on the server, which no person decided, and Auto is the one choice that always works; clearing a stale pick stops a model coming back unasked; reading the pick at load keeps every tab simple; what an open page does when the workspace turns a model off was a one-way door, decided by Harshal Kotti (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads)
door: two-way
decided_by: make-decisions agent
date: 2026-12-01
answers: [q.chat-thread-pick-a-model-where-the-choice-is-kept]
cases: [chat-thread.pick-a-model.k.where-the-choice-is-kept, hp.stale-kept-model]
changes: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser, chat-thread.pick-a-model.r.no-models-hides-the-button]
row_answer: keep
rule_text:
- chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser: **When** the person picks a model, **the system shall** keep the choice for that signed-in person in that browser, **and shall** show it again each time a page with the box loads there; picking Auto **shall** clear it. **When** a page loads and reads the model list, and the kept model is not in it, **the system shall** use Auto **and shall** clear the kept choice, so the model does not come back if the workspace turns it on again, **and shall not** say anything about it. **While** the list is still being read, or **when** it cannot be read, **the system shall** keep the kept choice in the browser untouched. **The system shall not** store the choice on the server. A page **shall** check the choice against the model list it read when it loaded, so a model the workspace turns off while the page is open still goes with messages until that page loads again. Each open tab **shall** read the kept choice only when it loads, so a pick in one tab reaches another tab at that tab's next load and not before.
- chat-thread.pick-a-model.r.no-models-hides-the-button: **When** the workspace has no model turned on, or the model list cannot be read, **the system shall not** draw the model button, **and shall** send every message with no model, as Auto does. **While** the model list is still being read, **the system shall not** draw the button **and shall** send a message with no model, even when a choice is kept. **When** the workspace has one model turned on, **the system shall** list Auto and that one.
reference: silent: Harshal Kotti's answer names the list and the send, not where the choice is kept or what a stale choice does
searched: [model, Auto, remembered, kept, browser, enabled models]
read:
- pm:answers.md
- pm:request-2026-11-28-chat-composer-and-prompts.md
reference_option: none
differs_from_reference: the reference is silent; the pick stores nothing new on the server and keeps Auto as the safe choice
door_tests:
- stored data: no, the choice is a key in the person's own browser; no record or field on the platform changes
- people part way: no for this decision, a page open before the release starts at Auto on its next load, and a running reply keeps the model its message went with; what a page left open does when an admin turns its model off is a one-way door a person decided (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads), and the rule's open-page sentence is that decision's
- deletes data: no, nothing is removed; picking Auto only clears the browser key
- sends to real people: no, nothing is sent to anyone; the model id goes to the platform's own agent with the person's own message
- money: no, nothing is charged by where the pick is kept
- law or privacy: no for this decision, a model id is not a personal value and never leaves the browser except inside the message the person sends; legal text reaching a model an admin turned off is the person's decision dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads
- permissions: no for this decision, everyone who may chat sees the button, as the one-way decision says; an admin's turn-off reaching an open page only at its next load is dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads
may_change_if: people ask for their choice on a second device, which would store a new field on the server and is a one-way door for a person; or a firm needs a turned-off model refused on the server, not only in the browser
```

## 3. Why

### 1. Restate the case
A signed-in person picks a model under the New Chat box (chat-thread.pick-a-model). Where is that pick kept until the next page load, and what happens when the kept model is gone or nothing can be picked? Case row chat-thread.pick-a-model.k.where-the-choice-is-kept; hard part hp.stale-kept-model.

### 2. Who is hurt, and how many
Every signed-in person who uses New Chat: lawyers, legal admins and requesters (actor.lawyer, actor.legal-admin, actor.requester). A wrong pick costs each one a reply from a model they did not choose; a stale pick sent to the agent could fail every message they send until they pick again. The count is everyone who has ever picked a model, once the workspace turns that model off.

### 3. What the reference product does
Silent. The reference is the PM team; Harshal Kotti's answer (pm:answers.md "Build it working: picker under the box like the prototype (Auto + tenant's enabled models), and the choice is sent with each message") names the list and the send only. The 2026-11-28 composer request names no model picker. The prototype keeps the pick on the page only.

### 4. What our code does today
The build in this worktree keeps the pick under one browser key per user and resolves a stale one to Auto: fe:data/modelPick.ts "return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO". It clears a stale pick only once a list that was read lacks it: fe:data/modelPick.ts "return !!stored && stored !== AUTO && !o.loading && !o.failed && !enabledIds.includes(stored)". A failed list read offers no models: fe:data/chatModels.ts "a failed read offers nothing, so the picker stays hidden and messages go with Auto".

### 5. Options
- Kept per person in that browser, with a silent fall back to Auto and no button when nothing can be picked: the person sees their last pick on this device, and never a broken one.
- Kept on the server per person: the pick follows them to every device, but it needs a new stored field.
- Not kept: every load starts at Auto, as the prototype does; a person who wants one model picks it every time.
- Kept, but a stale pick left in the browser: when the workspace turns the model on again, the old pick comes back without the person asking.
- Kept, and every open tab follows a pick at once: each tab must listen for changes.

### 6. Cost to people part way through
chat-turn.s.running: under every option a reply already running keeps the model its message went with, and a new pick applies from the next message (chat-thread.pick-a-model~chat-turn.s.running). Nobody is part way through a stored pick, because none exists yet. Two people are part way in another sense. What a page already open does when the workspace turns a model off is a one-way door, and Harshal Kotti decided it (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads): the page keeps the list it read at load until it reloads, because an admin sets the models once at the start. A message sent while the list is still being read goes with no model, even when a pick is kept, so the first message after a load can go as Auto.

### 7. Data shape and undo
The pick is a browser key only; nothing on the platform changes shape. Going to a server copy later adds a field and loses nothing. Going back to "not kept" just stops reading the key. Two-way door.

### 8. Law and privacy
n/a: a model id is not personal data, it stays in the person's browser, and no duty in goals-duties-cost.md covers which model answers.

### 9. Pick and why
Kept per person in that browser, falling back to Auto without a word and clearing the stale pick, read once per page load, and no button when nothing can be picked or the list is still loading. It stores nothing new on the server, Auto always works, and a note about a model the workspace took away would ask the person to act on something they cannot change. Pre-mortem: it failed 3 months later because people moved between a laptop and a desktop and kept finding Auto again; then a server copy is a one-way door for a person.

### 10. Proof that it works
Given Ana (actor.lawyer) picked Model B in New Chat in this browser, and the workspace has Model A and Model B turned on
When she reloads New Chat; then the model list read is made to fail and she reloads and sends a message; then the read works again and she reloads; then on the next load she sends before the list has been read, and reloads once more; then she opens a second tab, and with Model B still picked the workspace turns Model B off and she reloads the first tab; then the workspace turns Model B on again and she reloads; then she picks Model A in the first tab and looks at the second tab before and after reloading it; then she picks Auto and reloads; then the workspace turns every model off and she reloads and sends
Then the button reads Model B after the first reload; with the failed read no button is drawn and the message goes with no model, and after the read works again it reads Model B; the message sent before the list was read goes with no model, and the next load still reads Model B; after Model B is turned off the first tab reads Auto with no message, and after Model B is turned on again it still reads Auto, because the stale pick was cleared; the second tab reads its old choice until it reloads and Model A after; after picking Auto it reads Auto; with every model off no button is drawn and the message goes with no model
