---
id: dec.2026-11-29.tag-moves-to-the-docked-line-with-add
kind: decision
title: In the docked bar Tag moves to the line underneath with Add, Improve Prompt and the prompt library
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# In the docked bar Tag moves to the line underneath with Add, Improve Prompt and the prompt library

## 1. Question
When a conversation has started, the bar docks and three of its controls go to a line under the box, while the box holds the words, the mic and Send. Tag is in neither list, and the build hides it. Where does Tag go?

## 2. Choice

```decision
id: dec.2026-11-29.tag-moves-to-the-docked-line-with-add
slice: slice.chat-thread-attach-context
question: Once a conversation starts the bar docks and Add, Improve Prompt and the prompt library move to a line underneath. Where does Tag go?
options: [Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes | Tag stays hidden in the docked box and typing @ still opens the menu, as built | Tag stays in the box beside the mic]
chosen: Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes
reason: the PM's bar has Tag as its second control and its docked line never says Tag goes; the box the PM describes keeps only the text, the mic and Send, so Tag's place is the line, beside Add as in the bar's order
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-attach-context-tag-in-the-docked-bar]
cases: [chat-thread.attach-context.k.tag-in-the-docked-bar, hp.tag-in-the-docked-bar]
changes: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.k.tag-in-the-docked-bar]
row_answer: keep
rule_text:
- chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves: **Where** the composer is drawn in New Chat, a conversation or Build with AI, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. **Until** dictation is decided (feat.chat-composer.scope.dictation), **the system shall** draw Dictate in no box, and the gap runs to Send. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Tag, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text and Send, with the mic beside Send once dictation is drawn.
reference: silent: where Tag goes once the bar docks
searched: [dock, docks, line underneath, Tag (@), @, conversation starts]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
reference_option: none
differs_from_reference: the PM is silent on Tag in the docked bar; the pick keeps the PM's six controls whole and keeps their order on the docked line, which is the question's own recommended option
door_tests:
- stored data: no, where a control is drawn is screen layout; nothing is stored or saved differently
- people part way: no, a person in a conversation sees the Tag control on the line under the box the next time the page is drawn; nothing they wrote or sent changes
- deletes data: no, nothing is removed; the build's hidden Tag comes back
- sends to real people: no, Tag only puts a tag in the person's own unsent box; nothing leaves the app until Send, as today
- money: no, nothing is charged
- law or privacy: no, the @ menu shows the same things it shows in the undocked box; no new personal data is read or shown
- permissions: no, who may use Tag is q.chat-composer-who-may-use-the-bar-controls, untouched here; the same people see the same menu
may_change_if: the PM wants the docked line to hold only the three controls their request names, with @ typed as the only way to tag in a conversation
```

## 3. Why

### 1. Restate the case
Grace sends her first question from New Chat. The bar docks. She wants to tag the Acme MSA in her next ask and looks for the @ control. Today it is gone; only typing @ opens the menu. Rows: chat-thread.attach-context.k.tag-in-the-docked-bar; hard part hp.tag-in-the-docked-bar.

### 2. Who is hurt, and how many
Every person writing in a conversation's box, Submit with AI's box and the agent dock, which are all drawn docked (fe:clavia/chat/ThreadScreen.tsx and fe:clavia/assistant/AssistantScreen.tsx pass `mini`): unknown, count on the tenant. A person who does not know @ is a key has no way to tag once docked.

### 3. What the reference product does
silent. The PM's bar is pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send." The docked line is pm:request-2026-11-28-chat-composer-and-prompts.md "Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." Neither line, nor any line of pm:answers.md, says where Tag goes or that it goes away. I searched both files for dock, line underneath, Tag and @; the @ section of the request covers the menu that typing @ opens, not where the control sits when docked.

### 4. What our code does today
When this was decided, the docked box hid Tag and sent only Add and Improve Prompt to the line. The change it asked for is now built: fe:clavia/chat/composer-plus.css ".ask.ask-mini .plus, .ask.ask-mini .ask-tag, .ask.ask-mini .ask-improve { order: 1; }". Book rule chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves (decided) names only Add, Improve Prompt and the library on the docked line.

### 5. Options
- Tag moves to the line underneath with Add, Improve Prompt and the library: the docked line reads Add, Tag, Improve Prompt, library; all six controls stay.
- Tag stays hidden, typing @ still opens the menu (as built): the line has three controls; tagging is a key only.
- Tag stays in the box beside the mic: the box holds text, Tag, mic and Send.

### 6. Cost to people part way through
A person in the middle of a conversation: under the first option the next draw shows Tag on the line; under the second nothing changes; under the third the box gets one more control beside the mic. No option touches what they typed, attached or sent, and a reply still running is untouched.

### 7. Data shape and undo
Nothing is stored under any option; it is layout in the browser. Any option can be swapped for another by a code change with no loss. Two-way.

### 8. Law and privacy
n/a: the change moves a control on the screen; no personal data is kept, sent or shown that was not before, so GDPR and the sending laws do not apply.

### 9. Pick and why
Tag moves to the line underneath. The PM made Tag one of six bar controls and the decided bar is the whole bar (dec.2026-11-28.the-new-composer-replaces-the-old-one); hiding it in every docked box drops a control the PM chose. The box keeps exactly the text, the mic and Send as the PM wrote, so the line is the only place left, and Add, Tag keeps the bar's own order. This differs from the build, which hides Tag, so the build task stays open.
Pre-mortem: it is 3 months later and this failed because the docked line grew crowded and people pressed Tag when they meant Add. Guard: the two are the bar's own neighbours already in the undocked box, with a tooltip on each. The rule text also carries the box list from dec.2026-11-29.the-decided-bar-reaches-every-box, word for word, so both pages write the same sentence.

### 10. Proof that it works
Given Grace has sent her first question from New Chat, so the bar is docked
When she looks at the line under the box and presses the second control on it
Then the line shows Add, Tag, Improve Prompt and Prompts in that order, the second control is the Tag (@) control, and pressing it opens the @ menu in the box
