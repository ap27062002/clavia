---
id: cases.chat-thread-model-picker-prompts-for-all
kind: cases
slice: slice.chat-thread-model-picker-prompts-for-all
change: chg.2026-12-01.chat-thread-model-picker-prompts-for-all
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.chat-thread-model-picker-prompts-for-all

## 1. What changes
the code follows Harshal Kotti's four 2026-12-01 decisions for the New Chat box and the prompt library (Atlas LB-1562)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.attach-context | chat-thread | domain | chg names chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | yes |
| chat-thread.pick-a-model | chat-thread | domain | chg names chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone | yes |
| chat-thread.tag-in-an-ask | chat-thread | domain | chg names chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window (its sentence kept; its proof row reads the title-less Add context window) | yes |
| chat-thread.use-the-prompt-library | chat-thread | domain | chg names chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.attach-context~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | a reply still running is untouched: the box's height and the bar's controls are drawn below it and reach no turn | none | two-way | see chat-thread.attach-context~chat-turn.s.running |
| chat-thread.pick-a-model~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | a reply still running keeps the model its message went with; a pick made while it runs applies from the next message (chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message) | none | two-way | fe:clavia/chat/Composer.tsx "modelId: modelIdForSend(models.pick) ?? null" |
| chat-thread.tag-in-an-ask~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | the Add context window losing its title changes only what it draws; it opens over the chat, below or beside a running reply, and reaches no turn | none | two-way | see chat-thread.tag-in-an-ask~chat-turn.s.running |
| chat-thread.use-the-prompt-library~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | opening the library to everyone changes who sees Prompts, not a running reply; a person already in a conversation sees Prompts on the docked line at their next load | none | two-way | see chat-thread.use-the-prompt-library~chat-turn.s.running |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.pick-a-model.k.where-the-choice-is-kept | other | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | n/a: the answer of 2026-12-01 names the list and the send, not where the pick is kept or what a stale pick does | keep | the pick is kept per person in that browser, a kept model no longer turned on falls back to Auto without a word and is cleared, and no models or a list still loading hides the button (hp.stale-kept-model). Decided: dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto. | q.chat-thread-pick-a-model-where-the-choice-is-kept | two-way | fe:data/modelPick.ts "return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO" |
| chat-thread.use-the-prompt-library.k.prompts-shared-to-everyone-before | other | chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | n/a: the book does not say what happens to a prompt shared to Everyone at the workspace while the library was the legal side's | keep | a prompt already shared to Everyone at the workspace now reaches requesters too, and a Restricted share that already names someone off the legal side starts reaching that person, with no change to any stored share: the decision gives the library to every signed-in person, and a share to Everyone means everyone; its reader still reads with their own rights (chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach). Decided by a person: dec.2026-12-01.prompts-are-for-every-signed-in-person. | q.chat-composer-prompts-for-every-signed-in-person | one-way | see chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library |
| chat-thread.pick-a-model.k.open-page-and-a-turned-off-model | other | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | n/a: the book did not say what a page already open does when the workspace turns its picked model off | keep | a page keeps the list it read at load until it reloads, so its messages still go with a model turned off under it; on the next load the kept model is cleared and Auto is used. Decided by a person: dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads. | q.chat-thread-pick-a-model-open-page-and-a-turned-off-model | one-way | see chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser |

## 8. Questions

```question
id: q.chat-thread-pick-a-model-where-the-choice-is-kept
blocks: [chat-thread.pick-a-model.k.where-the-choice-is-kept]
ask: Where is the model choice kept, what happens to a kept model the workspace no longer turns on, and what does the button do when there is nothing to pick?
options: [kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one | the same, but a stale kept model is left in the browser and comes back if the workspace turns it on again | the same, but open tabs follow a pick at once | kept on the server per person, so it follows them to every device | not kept: every page load starts at Auto]
recommended: kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one
default_if_no_answer: kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one
door: two-way
who: make-decisions
status: answered
answer: kept per person in that browser; a kept model missing from a list that was read falls back to Auto without a message and is cleared, while a list still loading or not read leaves it kept; other tabs read the pick at their next load; no models, a failed read or a list still loading hides the button and messages go with no model; one model shows Auto and that one (dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto)
```

```question
id: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model
blocks: [chat-thread.pick-a-model.k.open-page-and-a-turned-off-model]
ask: When the workspace turns a model off, what happens to a person who has a page open with that model picked?
options: [a page keeps the list it read at load, so a model turned off while it is open still goes with messages until it reloads | each send checks the pick against the workspace's list first, so a model turned off never gets another message | a page re-reads the list when the workspace changes it, and drops a turned-off pick to Auto at once]
recommended: each send checks the pick against the workspace's list first, so a model turned off never gets another message
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: a page keeps the list it read at load, until it reloads (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads)
```
