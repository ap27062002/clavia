---
id: dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources
kind: decision
title: Wherever the bar is drawn Tag is in it, and a box with no conversation lists only resources
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# Wherever the bar is drawn Tag is in it, and a box with no conversation lists only resources

## 1. Question
Tag and the @ menu sit in the one composer that five boxes draw, but only New Chat's box knows its conversation. Which boxes get Tag, and what does a box with no conversation list?

## 2. Choice

```decision
id: dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources
slice: slice.chat-thread-tag-in-an-ask
question: Which boxes get Tag and the @ menu, and what does a box with no conversation list?
options: [wherever the composer draws its bar, Tag is drawn in it, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; which people the bar is drawn for is left to q.chat-composer-who-may-use-the-bar-controls | only New Chat and a conversation get Tag, and the other boxes' bars draw none]
chosen: wherever the composer draws its bar, Tag is drawn in it, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; which people the bar is drawn for is left to q.chat-composer-who-may-use-the-bar-controls
reason: the PM's bar names Tag second in one row with no box left out, and the new composer replaced the old one everywhere; a box with no conversation has no thread, so it has no people to list. Who may use the bar, and so whether a requester's box (Submit with AI) draws it, is the open one-way q.chat-composer-who-may-use-the-bar-controls, whose card slice.chat-thread-attach-context owns; this page waits on it for that box and decides only the layout of a bar that is drawn
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-tag-in-an-ask-which-boxes]
cases: [chat-thread.tag-in-an-ask.k.which-boxes, hp.which-boxes]
changes: [screen.composer.tag, chat-thread.tag-in-an-ask.k.which-boxes]
row_answer: keep
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send."
reference_option: wherever the composer draws its bar, Tag is drawn in it, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; which people the bar is drawn for is left to q.chat-composer-who-may-use-the-bar-controls
door_tests:
- stored data: no, a tag in any box becomes words as if typed (chat-thread.ask.r.pills-are-flattened-into-the-text); in Build with AI those words start a playbook draft exactly as typed words do, so no field or shape is added
- people part way: no, a reply already running is untouched in every box (chat-thread.tag-in-an-ask~chat-turn.s.running)
- deletes data: no, nothing is removed
- sends to real people: no, a tag tells nobody in any box
- money: no, nothing is charged
- law or privacy: no, a box with no conversation lists no people at all, so no name reaches Build with AI or a project page from the menu; a conversation's box lists the people its own share list already holds, which q.chat-thread-tag-in-an-ask-who-the-people-are asks
- permissions: no, the pick says only that a bar, once drawn, holds Tag and what its menu lists by box; it gives no role a control it lacks today and takes none away. Who may use Tag, the Assistant screen's requesters included, is left whole to q.chat-composer-who-may-use-the-bar-controls (one-way, open, card owned by slice.chat-thread-attach-context), and until it is answered the requester's box is built as it is today and nothing new is built for it
may_change_if: the PM answers q.chat-composer-who-may-use-the-bar-controls; either answer sits beside this page unchanged, since this page leaves who gets the bar to that question
```

## 3. Why

### 1. Restate the case
Trigger: Grace presses Tag in four boxes: New Chat with a saved chat, a conversation's own box, a project page, and Build with AI. Actor: Grace. Result: Tag is drawn in all four; the two with a conversation list Priya and Tom under People, and the project page and Build with AI list only Playbooks. Row: chat-thread.tag-in-an-ask.k.which-boxes. Hard part: hp.which-boxes.

New row text for chat-thread.tag-in-an-ask.k.which-boxes (written into chg.md section 3 by hand): wherever the composer draws its bar, Tag and the @ menu are in it (who the bar is drawn for is q.chat-composer-who-may-use-the-bar-controls); a box with a conversation (New Chat once saved, and a conversation's own box) lists that conversation's people, and a box with none (a new chat, Build with AI, a project page) lists only the resources. New where cell for screen.composer.tag: second in the control row wherever the composer draws its bar; typing @ in the box opens the same menu at the cursor.

### 2. Who is hurt, and how many
Everyone who writes in a composer box whose bar is drawn: New Chat, a conversation, a project page and Build with AI, which lawyers and legal admins use. The Assistant screen (Submit with AI) is a requester's box; whether its bar is drawn for a requester is q.chat-composer-who-may-use-the-bar-controls, so it is out of this count. As built, a person in a conversation's own box gets no People heading though the thread has people: every shared conversation not drawn through the agent dock.

### 3. What the reference product does
pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send." It names one bar, not a bar per box. pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it" makes it the one composer everywhere. The PRD's "People in the current thread come first" has nothing to list where there is no thread. The sibling slices choose the same: the attach and improve slices give the bar to every box the composer draws.

### 4. What our code does today
fe:clavia/chat/tagSources.ts "`caseId` undefined is a new chat" reads people only when a caseId is passed, and only fe:clavia/chat/CopilotDock.tsx "caseId={chatId && chatId !== 'new' ? chatId : undefined}" passes one; the conversation's own box in ThreadScreen, the Assistant screen, a project page and Build with AI pass none. Tag is drawn in every box: fe:clavia/chat/Composer.tsx "const startTag = () => {".

### 5. Options
1. Every box gets Tag; a box with a conversation lists its people, a box with none lists only the resources. 2. Only New Chat and a conversation get Tag; the other boxes draw none.

### 6. Cost to people part way through
None: the menu is read when it opens, and a running reply is untouched under both options.

### 7. Data shape and undo
Nothing stored under either option. A tag's label lands in the box's words, as typed words do. Undo is a redeploy. Two-way.

### 8. Law and privacy
n/a: no box with no conversation lists a person, and a conversation's people are the subject of q.chat-thread-tag-in-an-ask-who-the-people-are. Switching sharing off for the workspace (prd-work/findings/part-1-chat.md F-2026-11-29-185904) does not empty the People heading: it lists the owner and every by-name share the conversation still holds, with no sharing check (fe:clavia/chat/tagSources.ts "[access.ownerId, ...peopleGrants(grants.mappings)"), so a conversation shared by name before sharing was switched off still lists those people; who counts, whether such shares should, and whether the typer is left out, is that same question.

### 9. Pick and why
Option 1, the PM's one bar. The pick differs from what is built in one place: a conversation's own box must hand the composer its conversation so the People heading fills; that build task stays open. Pre-mortem: three months on, a person in Build with AI tags a playbook, the draft's description reads "Mutual NDA — …", and nobody expected a tag to become part of a playbook. Guard: it is the same words the person could type, and the proof checks the box with no conversation lists no People heading. Second pre-mortem: the PM rules the bar Legal-only and a requester in Submit with AI still has Tag because this page put it there. Guard: this page names no box by its people and no role; the requester's box waits on q.chat-composer-who-may-use-the-bar-controls, and the proof uses only Grace, a lawyer.

### 10. Proof that it works
Given Grace owns a chat shared by name with Priya and Tom, and one live playbook "Mutual NDA" she may see
When she presses Tag in that conversation's own box, then on a project page, then in Build with AI
Then the conversation's menu lists Priya and Tom under People above Playbooks, and the project page and Build with AI menus show Tag and list Mutual NDA under Playbooks with no People heading
