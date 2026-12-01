---
id: dec.2026-11-29.the-decided-bar-reaches-every-box
kind: decision
title: The decided bar reaches New Chat, a conversation and Build with AI, with no Dictate yet
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# The decided bar reaches New Chat, a conversation and Build with AI, with no Dictate yet

## 1. Question
One composer draws New Chat's box, a conversation's box, Build with AI's box, the Projects ask box, and two boxes a requester writes in: Submit with AI and a request's Ask Clavia chat. The attach page names no box. Which of them get the decided bar and the Add menu? Which people get the controls, and what the Projects box's bar holds, are one-way calls this page leaves to the PM.

## 2. Choice

```decision
id: dec.2026-11-29.the-decided-bar-reaches-every-box
slice: slice.chat-thread-attach-context
question: One composer draws New Chat, a conversation, Build with AI, the Projects ask box, Submit with AI and a request's Ask Clavia. Which of them get the decided bar and the Add menu?
options: [the decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI, the boxes a lawyer or legal admin writes in; Dictate is drawn in no box until dictation is decided; whether a requester's box (Submit with AI, a request's Ask Clavia) draws Add, Tag and Improve Prompt waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box | only New Chat and a conversation get the new bar and Add menu, and Build with AI keeps the old one]
chosen: the decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI, the boxes a lawyer or legal admin writes in; Dictate is drawn in no box until dictation is decided; whether a requester's box (Submit with AI, a request's Ask Clavia) draws Add, Tag and Improve Prompt waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
reason: the PM ruled that the new composer replaces the old one, with no box kept back, and the three boxes are one composer used by the people the action pages name; keeping the old bar in Build with AI would keep the model picker and Apps menu the PM took out. A requester's box is a permission and the Projects box's Add would store files on a project, so both go to the PM
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-attach-context-which-boxes]
cases: [chat-thread.attach-context.k.which-boxes, hp.which-boxes]
changes: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.k.which-boxes]
row_answer: keep
rule_text:
- chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves: **Where** the composer is drawn in New Chat, a conversation or Build with AI, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. **Until** dictation is decided (feat.chat-composer.scope.dictation), **the system shall** draw Dictate in no box, and the gap runs to Send. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Tag, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text and Send, with the mic beside Send once dictation is drawn.
reference: pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it"
reference_option: the decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI, the boxes a lawyer or legal admin writes in; Dictate is drawn in no box until dictation is decided; whether a requester's box (Submit with AI, a request's Ask Clavia) draws Add, Tag and Improve Prompt waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
door_tests:
- stored data: no, the bar is screen layout in three boxes that already share one component; nothing is stored or saved differently, and the Projects box, where an Add would store a file on a project, is left to q.chat-thread-attach-context-projects-box
- people part way: no, a person with one of the three boxes open gets the same bar the next time it is drawn; nothing they wrote, attached or sent changes, and a reply still running is untouched
- deletes data: no, nothing is removed; the old bar's model picker and Apps menu already came out by dec.2026-11-28.the-new-composer-replaces-the-old-one
- sends to real people: no, the bar sends nothing until Send, as in every box today, and Dictate is drawn in no box, so no audio goes to any speech engine; where the audio may go is the open finding F-2026-11-29-268427 for the PM
- money: no, nothing is charged
- law or privacy: no, the same controls show the same things in each of the three boxes, and with no Dictate no audio is heard; which Add rows a requester sees and who may use the controls stay with q.chat-thread-attach-context-repository-row-for-non-legal and q.chat-composer-who-may-use-the-bar-controls, which this pick does not answer
- permissions: no, no permission, right or role is given or taken here; the three boxes are ones a lawyer or legal admin writes in, the people the action pages' who_may already names, so the pick widens no who_may; the permission call for a requester's boxes and who may use Add, Tag and Improve Prompt is the open one-way q.chat-composer-who-may-use-the-bar-controls, which this pick does not answer
may_change_if: the PM answers q.chat-composer-who-may-use-the-bar-controls or q.chat-thread-attach-context-projects-box, which adds the requester boxes or the Projects box to the list or keeps them out; or dictation is decided and Dictate is drawn
```

## 3. Why

### 1. Restate the case
Grace, a lawyer, types in New Chat, in a conversation she started and in Build with AI's "Describe the playbook" box. All three are drawn by the same composer. The attach page names no box, so whether they get the decided bar and the Add menu is open. Ravi, a Non-Legal requester, types in Submit with AI and in Ask Clavia on his request, and a project's ask box is drawn by the same composer too; those boxes raise calls this page does not make. Rows: chat-thread.attach-context.k.which-boxes; hard part hp.which-boxes; today.md o.01 and h.01; finding findings.3 of the slice.

### 2. Who is hurt, and how many
Every lawyer and legal admin who types in New Chat, a conversation or Build with AI: unknown, count on the tenant. A wrong bar in one of the three makes its controls sit in another order than the other two boxes. Requesters and the Projects box are counted in their own questions.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it" (q.chat-composer-replaces-the-model-picker-and-apps). The ruling names no box to keep the old one, and the request's own overview calls the composer "the main input surface in Clavia". The ruling does not say who may use the controls, and says nothing of the Projects box's Add.

### 4. What our code does today
New Chat, a conversation and Build with AI mount the same component: fe:clavia/playbooks/PlaybookCreateScreen.tsx "import Composer from '@/clavia/chat/Composer'", and the copilot boxes through fe:clavia/chat/CopilotDock.tsx "import Composer from '@/clavia/chat/Composer'". The model picker is gone from all of them: fe:clavia/chat/Composer.tsx "No longer read: the bar has no model". Dictate was switched off in every box then: clavia/chat/Composer.tsx as it read then "const DICTATION = false", so no box drew a mic. It came back on 2026-12-01 (dec.2026-12-01.dictate-comes-back-and-works): fe:clavia/chat/Composer.tsx "const DICTATION = true". The Projects box mounts the same composer: fe:clavia/projects/ProjectPage.tsx "the ask box: the composer, already holding".

### 5. Options
- The decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI; no box draws Dictate until dictation is decided; requester boxes and the Projects box wait on their questions (the reference's way, narrowed to what an agent may decide).
- Only New Chat and a conversation get the new bar and Add menu; Build with AI keeps the old one.

### 6. Cost to people part way through
A person with New Chat, a conversation or Build with AI open: under the first option the next draw shows the same bar as today, with no mic; under the second Build with AI would get the model picker and Apps menu back, which the PM took out. Nothing anyone wrote, attached or sent changes, and a reply still running is untouched.

### 7. Data shape and undo
Nothing is stored under either option; it is which controls each box draws. Either option can be swapped for the other by a code change with no loss. Two-way.

### 8. Law and privacy
n/a: GDPR and the firm's confidentiality duty are not touched by the pick: the bar adds no new data, store or recipient to any of the three boxes, and with Dictate drawn in no box no audio leaves the browser. Where dictation's audio may go is the open privacy finding F-2026-11-29-268427, for the PM; feat.chat-composer.scope.dictation stays `out` until it is answered. Who sees which Add row is the open one-way question q.chat-thread-attach-context-repository-row-for-non-legal.

### 9. Pick and why
The decided bar reaches the three boxes a lawyer or legal admin writes in. The PM replaced the old composer as one thing, the three boxes are one component, and two bars would mean two sets of rules and proofs for one control. Dictate's place is held, with no mic drawn, until the PM settles where the audio goes. A requester's box is a permission (q.chat-composer-who-may-use-the-bar-controls), and the Projects box, where no agent answers and an Add would keep a file on the project, is its own question (q.chat-thread-attach-context-projects-box); this pick decides neither. It matches the build in the three boxes.
Pre-mortem: it is 3 months later and this failed because a box nobody listed, such as a new screen that mounts the composer, drew the bar without anyone deciding who uses it there. Guard: the rule names the three boxes, and any other box is a new case for its own slice.

### 10. Proof that it works
Given Grace, a lawyer, can open New Chat, Build with AI and a conversation she started
When she looks at the controls of each box before typing
Then New Chat and Build with AI each show Add, Tag, Improve Prompt and a gap, then Send at the far right, in that order and with no mic; the conversation's box keeps only Send beside the text, with Add, Tag, Improve Prompt and Prompts on the line underneath; and no box shows a model picker, an Apps menu or a mic
