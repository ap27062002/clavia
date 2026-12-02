---
id: dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws
kind: decision
title: Improve Prompt and Cmd+J are in New Chat, a conversation and Build with AI
status: agreed
---

# Improve Prompt and Cmd+J are in New Chat, a conversation and Build with AI

## 1. Question
The composer draws New Chat, a conversation, Build with AI, the Projects ask box, and two boxes a requester writes in (Submit with AI and a request's Ask Clavia), and Improve Prompt shows in all of them. In Build with AI's box it wraps a playbook description in a chat ask's five parts. Which boxes get Improve Prompt and Cmd+J? Which people get it is a one-way call this page leaves to the PM.

## 2. Choice

```decision
id: dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws
slice: slice.chat-thread-improve-an-ask
question: Which boxes get Improve Prompt and Cmd+J?
options: [New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box | only New Chat and a conversation, and Build with AI draws no Improve Prompt]
chosen: New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
reason: the PM decided one composer replaces the old box everywhere, and its bar is one list of controls; the three boxes are the ones the action page's who_may people write in, and the same box list as dec.2026-11-29.the-decided-bar-reaches-every-box; a requester's box is a permission the PM decides
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-improve-an-ask-which-boxes]
cases: [chat-thread.improve-an-ask.k.which-boxes, hp.which-boxes]
changes: []
keeps_today: the build already draws Improve Prompt in New Chat, a conversation and Build with AI, and screen.composer.improve puts it third in the control row and on the docked line, so nothing in the book or the code changes for these three boxes; this page decides nothing about any other box or about which people get the control: whether Submit with AI, a request's Ask Clavia chat or the Projects ask box draws it is left wholly to q.chat-composer-who-may-use-the-bar-controls (its card is owned by slice.chat-thread-attach-context) and q.chat-thread-attach-context-projects-box
row_answer: keep
reference: pm:answers.md "the new composer replaces the old one"
reference_option: New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
door_tests:
- stored data: no, nothing is stored; the word "rewrite" means the box's own unsent words, and in Build with AI those words are only sent to the playbook builder when the person presses Send, as today
- people part way: no, a box holds one person's unsent words; nothing anybody has started changes
- deletes data: no, nothing is removed
- sends to real people: no, Improve Prompt sends nothing out of the box
- money: no, the rewrite is rule-based and calls nothing
- law or privacy: no, the rewrite reads only the words in the person's own box
- permissions: no, no permission is decided here: the page names three boxes and decides only that the control is drawn in them for the people chat-thread.improve-an-ask's who_may names, a lawyer and a legal admin; a requester also writes in New Chat and a conversation (chat-thread.ask's who_may names actor.requester), and whether a requester gets the control there, or in Submit with AI and a request's Ask Clavia, is the permission q.chat-composer-who-may-use-the-bar-controls asks the PM; this page neither widens nor narrows it, and that point is handed to the person as rv1.01
may_change_if: the PM wants Build with AI's rewrite shaped for a playbook description (its own slice), or answers q.chat-composer-who-may-use-the-bar-controls or q.chat-thread-attach-context-projects-box, which adds a requester's box or the Projects box to the list or keeps it out
```

## 3. Why

### 1. Restate the case
Priya opens Playbooks, Build with AI, and types "NDA playbook for EU suppliers" in the "Describe the playbook" box. The pencil is in its bar, as in New Chat and a conversation. She presses it and the description comes back in a chat ask's five parts, ending "Give the answer first, then the reasoning behind it." Row chat-thread.improve-an-ask.k.which-boxes (other end screen.composer.improve); hard part hp.which-boxes.

### 2. Who is hurt, and how many
This page lists New Chat, a conversation and Build with AI. Of these, Build with AI's box, gets a rewrite shaped for a different job. Requesters in Submit with AI or Ask Clavia, and the Projects box, are counted in their own questions. Count: unknown: count Build with AI starts on the tenant.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "the new composer replaces the old one" (q.chat-composer-replaces-the-model-picker-and-apps): one composer, one bar. The PRD lists the bar once for all boxes: pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil)". Neither says a box drops a control. So the reference's way is every box.

### 4. What our code does today
fe:clavia/chat/Composer.tsx "className={`iconbtn ask-improve${improving" draws the control in the shared composer with no gate. fe:clavia/playbooks/PlaybookCreateScreen.tsx "import Composer from '@/clavia/chat/Composer'" and fe:clavia/chat/CopilotDock.tsx "import Composer from '@/clavia/chat/Composer'" mount the shared composer that draws it.

### 5. Options
1. New Chat, a conversation and Build with AI, the rewrite left as it is in Build with AI; requester boxes and the Projects box wait on their questions. Priya can tidy a rough description; the result is chat-shaped. The reference's way.
2. Only New Chat and a conversation. Priya's box draws no pencil and its bar differs from the other two.

### 6. Cost to people part way through
A box holds one person's unsent words; nobody is part way through anything this reaches. Under option 2 a person with the pencil in Build with AI loses it on the next load; their words stay.

### 7. Data shape and undo
Nothing is stored under either option. Taking the pencil out of a box later is a code change with no loss. Two-way.

### 8. Law and privacy
GDPR: n/a, the rewrite reads only the words in the person's own box and stores nothing.

### 9. Pick and why
Option 1, the reference's, and what is built: one bar in the three boxes, the same list dec.2026-11-29.the-decided-bar-reaches-every-box and the tag slice pick. Pre-mortem: three months later playbooks are built from descriptions padded with chat instructions ("cite each one you rely on"), and the builder reads them as clauses. Guard: Cmd+Z puts back what Priya wrote, and a playbook-shaped rewrite is a change for the PM, named in may_change_if, not a reason to take the pencil away.

### 10. Proof that it works
Given Grace, a lawyer, has three composer boxes open in turn: New Chat, a conversation she started and Build with AI's "Describe the playbook" box, each holding "check the acme nda"
When the pencil is looked for in each, and Cmd+J is pressed in each with the focus in the box
Then every box shows Improve Prompt third in its control row (or on the docked line in a conversation), and Cmd+J rewrites the words in each of the three
