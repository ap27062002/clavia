# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 41
- One-way doors (cannot be undone): 2
- Two-way doors (can change later): 39
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

### Part 1: chat

#### chat-thread

1. Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it. (q.chat-conversation-ownership)

   Options:
   - the person who started it owns it, nobody else may reach it, and sharing is a separate grant decided later (recommended)
   - the person who started it owns it, and anybody in the legal team may read but not rename or delete
   - the workspace owns it and anybody with a seat may read any conversation, which is what happens today
   - ownership follows whatever the conversation is about, so a request conversation is reachable by whoever may see that request and a playbook conversation by whoever may see that playbook

   If you say nothing: we wait for your answer
   This decides: Anyone with the app open may read, rename and delete any conversation (chat-thread.r.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-conversation-ownership | <your name> | <yyyy-mm-dd> | <your answer> |`

2. The master chat keeps nothing: reload the page and every conversation held in it is gone, and the five written seeds are back. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. (q.chat-is-not-stored)

   Options:
   - keep it in the browser and nowhere else: the conversation list takes the persistence middleware it does not use today, so a reload no longer loses anything, with no table, no backend and no migration
   - one row for the conversation, with its turns kept as JSON on it
   - a row for the conversation and a row for each turn, every turn with an id of its own (recommended)
   - rebuild the master chat's surface on the platform's own Enterprise Chat runtime, which already has a conversation row (service_hub_case), a turn row (service_hub_message), a record of which agent is answering (e_ai_agent_conversation_state) and a canvas row (e_artifact_detail), with the Legal Intake agent already wired into its turns
   - it stays a prototype and nothing is ever kept

   If you say nothing: we wait for your answer
   This decides: Every conversation lives in the browser and nowhere else; chat-thread.keep.until-the-page-reloads; A turn is found by counting, not by name; chat-turn.keep.with-its-conversation (chat-thread.r.nothing-is-stored, chat-thread.keep.until-the-page-reloads, chat-turn.r.a-turn-has-no-id, chat-turn.keep.with-its-conversation)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-is-not-stored | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 0: front

#### feat

3. How deep should each of the four Chat features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One thing is worth knowing before answering: the conversation itself reaches nothing — no model, no automation, nothing stored — so for three of the four features most of what there is to write is what the surface does not do yet. The fourth is not like that: the canvas frames a panel that does call real automations and does write records, so what is open there is how much of the frame's own behaviour to write down. (q.chat-depth)

   Options:
   - as proposed: full for Every AI flow starts here, medium for the other three (recommended)
   - full for all four
   - medium for all four
   - small for all four, because nothing behind the surface is built yet

   If you say nothing: as proposed: full for Every AI flow starts here, medium for the other three, and every depth stays open
   This decides: feat.chat-ask, feat.chat-threads, feat.chat-flows, feat.chat-canvas
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 1: chat

#### canvas

4. A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? (q.canvas-a-list-canvas-can-never-leave-full-screen)

   Options:
   - it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended)
   - the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together
   - the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control

   If you say nothing: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
   This decides: A playbook opened from a list has no way back to sitting beside anything; canvas.set-expanded.t.missing-on-a-list-canvas (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-a-list-canvas-can-never-leave-full-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

5. Escape leaves full screen and then closes the canvas, but only while a playbook is open: the handler sits inside the playbook half of the panel, so a request canvas does not answer the key at all. Should Escape be a property of the canvas, whatever is in it? (q.canvas-escape-is-playbook-only)

   Options:
   - Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame (recommended)
   - Escape closes nothing, and the Close control is the only way out, so one key never does two things
   - each kind keeps its own answer to the key, and the book says which does what

   If you say nothing: Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame
   This decides: canvas.conflict.escape-closes-only-one-of-the-two-kinds; Escape closes a playbook canvas and does nothing to a request one (canvas.conflict.escape-closes-only-one-of-the-two-kinds, canvas.close.r.escape-closes-only-a-playbook)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-escape-is-playbook-only | <your name> | <yyyy-mm-dd> | <your answer> |`

6. On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? (q.canvas-playbook-panel-and-the-chat-read-two-stores)

   Options:
   - the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show (recommended)
   - the panel reads the seed too while the playbook flow is a prototype, so at least one screen is consistent with itself, and both move to the live records together later
   - the turn stops claiming a version and stops putting the canvas back to the latest, so nothing on screen says a change was made until a real one is
   - leave it, and the book says plainly that a playbook conversation's answers are not about the playbook the canvas is showing

   If you say nothing: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show
   This decides: On a playbook conversation the canvas writes the server and the chat writes a seed; canvas.conflict.playbook-panel-and-chat-read-two-stores; A turn in a playbook's conversation puts the canvas back to the latest, having changed another database (canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not, canvas.conflict.playbook-panel-and-chat-read-two-stores, canvas.set-version.r.the-chat-puts-it-back-to-the-latest)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the playbook flow
   Answer line: `| q.canvas-playbook-panel-and-the-chat-read-two-stores | <your name> | <yyyy-mm-dd> | <your answer> |`

7. The line between the conversation and the canvas is given a focus stop and is announced as a separator for resizing the canvas, and the only handler on it answers a pointer going down. So a person working without a pointer is told the canvas can be resized and has no way to resize it. What should the keyboard do with it? (q.canvas-the-resize-line-answers-no-key)

   Options:
   - the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises (recommended)
   - the line is taken out of the focus order and stops claiming to be a separator, so nothing is promised that cannot be done
   - the full-screen control is the keyboard's answer to reading the canvas wider, and the line keeps its focus stop with a name that says a pointer is needed

   If you say nothing: the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises
   This decides: The line can be tabbed to and cannot be moved from the keyboard; canvas.set-width.t.separator (canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it, canvas.set-width.t.separator)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the design system
   Answer line: `| q.canvas-the-resize-line-answers-no-key | <your name> | <yyyy-mm-dd> | <your answer> |`

8. A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? (q.chat-three-card-kinds-leave-the-chat)

   Options:
   - all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended)
   - the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise
   - the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over
   - as today, and the book says plainly that the canvas follows the flow for two kinds out of five

   If you say nothing: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
   This decides: The canvas shows whatever the running flow is working on; A turn can card five kinds of thing; the canvas takes two of them; canvas.conflict.five-card-kinds-two-canvas-kinds; canvas.f.kind; kind.canvas.playbook; kind.canvas.request (canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-three-card-kinds-leave-the-chat | <your name> | <yyyy-mm-dd> | <your answer> |`

#### chat-thread

9. The box's Apps menu lists five apps, arrives with four of them ticked, and reads "{n} connected". Nothing outside that menu reads the ticks, they reach no message, and they are forgotten when the box is thrown away — while the same five names appear in replies as systems that were searched. What should a tick mean? (q.chat-apps-toggles-connect-nothing)

   Options:
   - the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings (recommended)
   - the menu keeps one ask to the apps chosen, without claiming anything about what is connected
   - take the menu out of the box until there is something behind it

   If you say nothing: the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings
   This decides: Ticking an app in the box connects nothing and scopes nothing; chat-thread.ask.t.apps-connected (chat-thread.ask.r.the-apps-menu-connects-nothing, chat-thread.ask.t.apps-connected)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-apps-toggles-connect-nothing | <your name> | <yyyy-mm-dd> | <your answer> |`

10. Six models are offered beside the box, each with a sentence about what it is for, and the one chosen is never used: the code that sends a message does not read the choice, no turn records which model answered, and the choice is forgotten when a different conversation is opened. Worse than inert, it is confirmable: one of the two tiers the price chip prices a reply at carries the name of one of the six, so somebody who picks that model, asks something short and sees the cheaper figure has every reason to conclude their pick did it — and the tier was decided by whether the reply produced a card or claimed more than four result rows. Should the choice reach the turn, or should the picker go? (q.chat-model-picker-does-nothing)

   Options:
   - carry the chosen model with the message and record it on the turn, so what answered is on the record (recommended)
   - keep the picker, let the automatic choice always win, and say on screen that it does
   - take the picker out until a model really answers

   If you say nothing: take the picker out until a model really answers
   This decides: Picking a model changes the button and nothing else; chat-thread.ask.t.model-name (chat-thread.ask.r.the-model-choice-never-reaches-the-turn, chat-thread.ask.t.model-name)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-model-picker-does-nothing | <your name> | <yyyy-mm-dd> | <your answer> |`

11. Pin, Mark as unread and Archive are offered from two menus on a conversation, and Pin is offered from both in the same word. All four items show a message and change nothing, and the conversation's record has no field any of them could be written to. Which of the three are real? (q.chat-thread-has-no-pin-unread-or-archive)

   Options:
   - all three become fields, and pinning sorts the rail
   - pin only, and the other two items go (recommended)
   - none of the three, and all four menu items go

   If you say nothing: pin only, and the other two items go
   This decides: chat-thread.conflict.the-menus-offer-what-the-record-cannot-hold
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-thread-has-no-pin-unread-or-archive | <your name> | <yyyy-mm-dd> | <your answer> |`

#### chat-turn

12. Every reply carries a figure in dollars to two decimal places, and the conversation carries a running total against a budget of five dollars. The figure is arithmetic over the length of a written answer and the rows a written trace claims, priced at whichever of two written tiers the shape of that reply falls into, and nothing was ever bought. Should a surface where every AI flow begins show a money figure at all? (q.chat-cost-is-invented)

   Options:
   - show nothing until a model really bills a turn, and keep the dial on its own as a measure of use (recommended)
   - show a measure of use rather than money — the dial and a word, with no figure
   - keep the figure and label it an estimate wherever it appears
   - keep it exactly as it is

   If you say nothing: show nothing until a model really bills a turn, and keep the dial on its own as a measure of use
   This decides: The price on a turn is arithmetic over the turn, not a bill; chat-turn.f.cost; chat-thread.f.cost; A sum above zero and under a cent must never read as nothing (chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, chat-turn.f.cost, chat-thread.f.cost, conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-cost-is-invented | <your name> | <yyyy-mm-dd> | <your answer> |`

#### feat

13. Putting a chat into a project is offered from three menus in two different wordings — twice as moving a chat and once as adding one — and one of the three is on a single reply rather than on the conversation. All three show a message and change nothing. Is it one behaviour, and what is it on? (q.chat-move-to-project-says-two-things)

   Options:
   - one behaviour on the conversation, in one wording, and the item on a single reply goes (recommended)
   - two behaviours, a conversation into a project and one reply into a project, each with its own wording
   - drop it everywhere until the Projects part is written

   If you say nothing: one behaviour on the conversation, in one wording, and the item on a single reply goes
   This decides: feat.chat-threads.scope.into-a-project, screen.thread-screen.more-move-to-project, screen.title.add-to-project, screen.bot-turn.more-move-to-project
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-move-to-project-says-two-things | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 4: requests

#### kind

14. A status row is written marked for the requester, and it carries the note the lawyer typed with the move in the same field a message uses. So the person who asked reads every status move and every word typed beside it. Was that meant? Since the PM's answer at `pm:answers.md:24 "say both, as two entries"`, a move that stops a request waiting writes two such rows rather than one, both marked for the requester, so whatever is decided here is decided twice over for that move. Each option moves rows on three pages, which is why they are all in the blocks list above: keeping the note off the row changes what obj-lb-request.history.status-moves says it copies and what obj-lb-request.lb-intake-change-status.r.writes-the-move writes; making a status row internal changes obj-lb-request-activity.f.portal's meaning, the condition obj-lb-request-activity.c.requester-may-see, and obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, which today says the flag comes from the kind and would then have a second writer that ignores the kind. (q.obj-lb-request-activity-status-rows-reach-the-requester)

   Options:
   - yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it (recommended)
   - yes for both: the note beside a status move is written for the requester to read, and the screen that takes it says so
   - no: a status row is internal like a comment, and the requester is told where things stand by the plain-language words on their own view instead
   - the person moving the status chooses, as the composer does for what they say

   If you say nothing: yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it
   This decides: kind.obj-lb-request-activity-kind.status; obj-lb-request.history.status-moves; An allowed move is written and logged; obj-lb-request-activity.f.portal; obj-lb-request-activity.c.requester-may-see; One flag decides who may read it (kind.obj-lb-request-activity-kind.status, obj-lb-request.history.status-moves, obj-lb-request.lb-intake-change-status.r.writes-the-move, obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see, obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-status-rows-reach-the-requester | <your name> | <yyyy-mm-dd> | <your answer> |`

15. Three of the nine kinds — version, email and clavia — are declared on the stored object and written by nothing saved. The timeline the walkthrough describes needs all three: the original email, each new document version, and the line for every step Clavia took. Do they stay in the list? (q.obj-lb-request-activity-three-unwritten-kinds)

   Options:
   - all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia (recommended)
   - version and email stay, and clavia is dropped, because Clavia's own steps are events like anybody else's
   - all three are dropped from the list until something writes them, and added back with the part that needs them

   If you say nothing: all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia
   This decides: kind.obj-lb-request-activity-kind.version, kind.obj-lb-request-activity-kind.email, kind.obj-lb-request-activity-kind.clavia
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-three-unwritten-kinds | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request

16. What do the values in split_ids point at? The field says they are request numbers of asks made from the same message, and nothing in the code reads or writes it, so the target is not shown anywhere. (q.intake-split-ids-target)

   Options:
   - other requests, by their request number, so the row is a link to this same thing (recommended)
   - a separate record for the one incoming message, with the requests hanging off it
   - nothing stored: a list of numbers kept for a person to read

   If you say nothing: other requests, by their request number, so the row is a link to this same thing
   This decides: obj-lb-request.l.split-from
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-split-ids-target | <your name> | <yyyy-mm-dd> | <your answer> |`

17. Are the thread and message ids inside thread_ref handles of an outside system only, or does this app keep a record of the incoming thread they could point at? (q.intake-thread-ref-target)

   Options:
   - outside handles only, so the pair is data and not a link into this app (recommended)
   - a stored record of the incoming message, held by the Channels part of Settings
   - both, with the outside handle kept beside a stored record

   If you say nothing: outside handles only, so the pair is data and not a link into this app
   This decides: obj-lb-request.l.thread, obj-lb-request.l.thread-message
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-thread-ref-target | <your name> | <yyyy-mm-dd> | <your answer> |`

18. The conversation is the way the walkthrough went through, and it stores nothing. Should the conversation call the create automation, and if so at which moment? (q.obj-lb-request-ai-path-reaches-the-automation)

   Options:
   - the conversation calls the create automation when the person submits, and the number it shows is the stored one (recommended)
   - the conversation keeps its draft in the browser and the person is handed to the form to submit it
   - the conversation stores a draft request on the server from the first answer, and submitting only moves it out of draft

   If you say nothing: the conversation calls the create automation when the person submits, and the number it shows is the stored one
   This decides: The conversation does not reach this automation; obj-lb-request.lb-intake-create-request.t.ai-submit (obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-ai-path-reaches-the-automation | <your name> | <yyyy-mm-dd> | <your answer> |`

19. The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one. (q.obj-lb-request-assign-beats-the-rules)

   Options:
   - a hand-picked owner is kept, and running the rules again leaves it alone unless somebody asks for it to be overwritten
   - the rules always win when they are run, and the hand-picked owner is overwritten
   - a hand-picked owner is kept and the rules may still change the handling and the due date (recommended)

   If you say nothing: a hand-picked owner is kept and the rules may still change the handling and the due date
   This decides: Picking a person points the request at them and logs it; The same picker takes a request off somebody; obj-lb-request.assign.k.same-time; obj-lb-request.assign~obj-lb-request.l.assignee; obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee; The first rule in order whose every condition fits decides (obj-lb-request.assign.r.points-it-at-the-person-picked, obj-lb-request.assign.r.unassign-is-the-same-control, obj-lb-request.assign.k.same-time, obj-lb-request.assign~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-beats-the-rules | <your name> | <yyyy-mm-dd> | <your answer> |`

20. Who may a request be given to? The walkthrough says the picker searches the legal team and says nothing about who else might appear in it. The member record carries a side, so the side is testable; nothing tests it today, because nothing picks an owner at all. Who may do the picking is settled by this page's who_may and by obj-lb-request.r.who-may, not here. (q.obj-lb-request-assign-who-may-be-picked)

   Options:
   - any member on the legal side, and the picker offers nobody else (recommended)
   - any member on the legal side, and a legal admin may also pick somebody outside it, recorded as an override
   - any member at all, on the grounds that who may work a request is a matter for the people in it and not for a stored test

   If you say nothing: any member on the legal side, and the picker offers nobody else
   This decides: Only somebody on the legal side may be given a request; obj-lb-request.assign.x.a-requester-cannot-be-given-it (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.assign.x.a-requester-cannot-be-given-it)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-who-may-be-picked | <your name> | <yyyy-mm-dd> | <your answer> |`

21. Four of the five intake automations resolve the acting member and refuse somebody who may not touch the request. This one does not, so anybody signed in can run it on any request and change what it stores. Should it be gated like the others? (q.obj-lb-request-check-details-gate)

   Options:
   - gate it like the others, and refuse a caller who may not touch the request (recommended)
   - leave it ungated, because it only rewrites a list it worked out itself from the request
   - leave it ungated when the create automation calls it, and gate it when a person calls it from a screen

   If you say nothing: gate it like the others, and refuse a caller who may not touch the request
   This decides: This one run never asks who is calling it; obj-lb-request.lb-intake-check-details.k.who-may (obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-check-details.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-check-details-gate | <your name> | <yyyy-mm-dd> | <your answer> |`

22. A due date of zero skips the date test: it is neither refused nor stored, and the request gets the provisional date under a source saying nobody asked. Zero is both a real instant and the usual way a caller says no date. Which should it mean? (q.obj-lb-request-create-due-zero)

   Options:
   - no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch (recommended)
   - a bad date: refuse it, so a caller that meant no date has to leave the field out
   - a date: store it and record the requester as the source, which makes a nonsense due date visible rather than silent

   If you say nothing: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch
   This decides: A payload the object cannot hold is refused before anything is written; A date the caller gives wins over the provisional one; obj-lb-request.lb-intake-create-request.x.due-of-zero (obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload, obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from, obj-lb-request.lb-intake-create-request.x.due-of-zero)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-create-due-zero | <your name> | <yyyy-mm-dd> | <your answer> |`

23. The decided answer is that a failed submission undoes everything it wrote. One run writes four stored things and then calls two further automations, and nothing in the saved definitions rolls a write back. Can the platform undo a run that has already written, and if not, what should stand in for an undo? (q.obj-lb-request-create-undo-is-achievable)

   Options:
   - yes, the platform can roll the whole run back, and the rule is built as decided
   - no: the run deletes what it wrote itself, in reverse order, before it reports the failure (recommended)
   - no: the request is written last, after the documents and the thread entry, so a failure before that point leaves nothing a person can see

   If you say nothing: no: the run deletes what it wrote itself, in reverse order, before it reports the failure
   This decides: A run that cannot finish leaves nothing stored; obj-lb-request.lb-intake-create-request.k.part-done (obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind, obj-lb-request.lb-intake-create-request.k.part-done)
   Who should answer: whoever builds the automations, with the PM
   Answer line: `| q.obj-lb-request-create-undo-is-achievable | <your name> | <yyyy-mm-dd> | <your answer> |`

24. Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. (q.obj-lb-request-delete-who-may)

   Options:
   - a legal admin only (recommended)
   - a legal admin, and the lawyer the request is assigned to
   - anybody who may touch the request, which includes the person who asked, for their own request only

   If you say nothing: a legal admin only
   This decides: Only a legal admin may delete a request; obj-lb-request.delete.k.who-may (obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.delete.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-delete-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

25. The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded? (q.obj-lb-request-due-source-hides-the-real-origin)

   Options:
   - a fourth value on the due source, for a date the requester asked for that the floor moved, so the one field still says where the number came from
   - a second field holding the date the person actually asked for, beside the stored one, leaving the source to say who answered (recommended)
   - nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail

   If you say nothing: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail
   This decides: The rule's working days are a floor the requester may exceed and never undercut; obj-lb-request.f.due-source; kind.obj-lb-request-due-source.requester (obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept, obj-lb-request.f.due-source, kind.obj-lb-request-due-source.requester)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-due-source-hides-the-real-origin | <your name> | <yyyy-mm-dd> | <your answer> |`

26. What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. (q.obj-lb-request-follow-what-arrives)

   Options:
   - the same updates the person who asked gets: picked up, waiting on you, and done (recommended)
   - every activity entry that is not an internal note
   - only a status move, and nothing about documents or messages

   If you say nothing: the same updates the person who asked gets: picked up, waiting on you, and done
   This decides: The same item takes the mark off again; obj-lb-request.follow.k.outside (obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.k.outside)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-follow-what-arrives | <your name> | <yyyy-mm-dd> | <your answer> |`

27. A member's name is kept for ever and nothing erases it. The name a status row holds sits in a field of its own, and the name composed into the routing sentence sits inside free words where no field marks it, so a former employee's name is in every request they ever touched and no operation in the book or the code takes it out. Staff have erasure rights of their own, and the only erasure that exists is a legal admin deleting the whole request. How does a member's name leave the record when that member must be erased? This got harder on 2026-10-29, and the recommended option below no longer answers it. People are now copied into the rows rather than pointed at: the request carries the submitter as a map of platform user id, name, email address and team, and every activity row carries who acted as a map of id and name. Building a name at read time from the member record reaches none of that — there is no reference left to build from, the copies are the record, and an email address on every request row is a second kind of personal value the option was never framed against. q.obj-lb-request-embedded-people-kept-for-ever settled that all of it is kept and that the exposure is accepted; it left this question open, and an option that erases anything at all now has to reach a map on a request row, a map on every thread entry and a name inside a sentence. (q.obj-lb-request-member-name-erasure)

   Options:
   - an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence
   - stop storing the name and build it at read time from the member record, so erasing the member erases the name everywhere at once (recommended)
   - nothing is built: a member who must be erased is met by deleting every request they touched, which takes those requests away from everybody else too

   If you say nothing: an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence
   This decides: A history row keeps every name for ever, and masks its free text once the request is done; obj-lb-request.keep.for-ever; obj-lb-request.history.status-moves; obj-lb-request.history.routed (obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.history.status-moves, obj-lb-request.history.routed)
   Who should answer: the PM, Apoorva Ankit, with whoever owns records in legal
   Answer line: `| q.obj-lb-request-member-name-erasure | <your name> | <yyyy-mm-dd> | <your answer> |`

28. The run reads at most two hundred routing rules that are switched on. Past that a rule can never fit, and the request reads as though no rule existed for it. Is two hundred a product limit or a read cap to be removed? (q.obj-lb-request-route-rule-read-cap)

   Options:
   - a read cap to remove: page through every rule that is switched on (recommended)
   - a product limit to state and enforce, refusing a two hundred and first rule from being switched on
   - leave the cap and warn on the Routing rules page when more than two hundred are switched on

   If you say nothing: a read cap to remove: page through every rule that is switched on
   This decides: Only the first two hundred rules that are switched on are ever read; obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule (obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules, obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-route-rule-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

29. A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one? (q.obj-lb-request-stakeholder-boundary-first)

   Options:
   - yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it (recommended)
   - yes, and further: a stakeholder takes part on the request page rather than the requester view, so no new person is sent to an ungated page
   - no: give stakeholders a seat now and fix the boundary as its own piece of work

   If you say nothing: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it
   This decides: A stakeholder takes part on the requester's side of the thread and sees nothing else (obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-stakeholder-boundary-first | <your name> | <yyyy-mm-dd> | <your answer> |`

30. The masking is the free text only, named as the words a requester typed and the bodies of messages. The request carries four more personal values the answer does not reach: the address typed over the counterparty's own, the AI summary and its bullets, which name the people the request is about in Clavia's words rather than the requester's, the people copied on a signature request, and the seeded source state, which holds a whole request's people and activity verbatim. Which of those does the masking reach? (q.obj-lb-request-what-else-is-masked-at-completion)

   Options:
   - all of them: anything personal on the request is masked once it is done, and the named two were examples rather than the list (recommended)
   - the typed address and the seeded source state as well, because both hold words a person typed, and not the AI summary, which is the record of what Clavia decided
   - only the two named, and the other four stay for ever like a member's name

   If you say nothing: only the two named, and the other four stay for ever like a member's name
   This decides: A history row keeps every name for ever, and masks its free text once the request is done; obj-lb-request.keep.for-ever; obj-lb-request.f.source-json; obj-lb-request.f.ai-summary-intro; obj-lb-request.f.address (obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.f.source-json, obj-lb-request.f.ai-summary-intro, obj-lb-request.f.address)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-what-else-is-masked-at-completion | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request-activity

31. The run writes the activity row first and then stamps the request as updated. If it stops between the two, the timeline has the post and the request's updated moment is behind it. What should a half-finished run leave? (q.obj-lb-request-activity-half-written)

   Options:
   - the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters (recommended)
   - the two writes go together, so a failed stamp takes the row back out
   - the stamp is dropped from this action, and the request's updated moment is worked out from the newest row on its timeline

   If you say nothing: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters
   This decides: obj-lb-request-activity.lb-intake-post-activity.k.part-done
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-half-written | <your name> | <yyyy-mm-dd> | <your answer> |`

32. Seven automations write activity rows and build the primary key three ways. Two of them add the clock and can never collide; the routing run builds the request key and the order number alone, so two runs at once compute the same key and one row cannot be stored. What shape should the key be? Two other questions can each decide this same mechanism and should be answered together with it, not apart from it: q.obj-lb-request-activity-seq-collides, whose recommended answer is a unique index on the request and the order number, which only works if no writer puts the clock in the key; and q.obj-lb-request-route-same-time, one of whose options puts the clock in the key in its own words. Answering any one of the three alone can leave the other two saying something different. (q.obj-lb-request-activity-key-shape)

   Options:
   - one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide (recommended)
   - one shape with no clock, and a retry on the write when the key is taken, so the key stays the short readable handle the store's help text declares
   - the store hands out the key, and no automation builds one
   - leave the three shapes as they are, and let the routing run lose a row when two people route at once

   If you say nothing: one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide
   This decides: One primary key, three constructions, and only one of them was safe against two runs at once — superseded; obj-lb-request-activity.conflict.key-shape; obj-lb-request-activity.f.activity-key (obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.conflict.key-shape, obj-lb-request-activity.f.activity-key)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-key-shape | <your name> | <yyyy-mm-dd> | <your answer> |`

33. The `links` field is titled "Linked requests" and holds a list of plain strings. Which records do those strings name, and by which handle? Nothing in the app fills the field today, and the inventory gives it no target. (q.obj-lb-request-activity-links-target)

   Options:
   - request keys of obj-lb-request, the same handle people say out loud (recommended)
   - stored row ids of obj-lb-request
   - activity keys of other rows in this same table
   - anything the caller passes, with no target promised

   If you say nothing: request keys of obj-lb-request, the same handle people say out loud
   This decides: obj-lb-request-activity.l.links, obj-lb-request-activity.f.links
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-links-target | <your name> | <yyyy-mm-dd> | <your answer> |`

34. The walkthrough's comment box lets you name a colleague with an at sign while writing an internal note. The live box is a plain text area with nothing of the kind. What should naming a colleague do? (q.obj-lb-request-activity-mentions)

   Options:
   - the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does (recommended)
   - the box offers names to pick from and stores them, and nobody is told, so the name is only something to read
   - nothing: the box stays plain text and an at sign is just a character

   If you say nothing: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does
   This decides: Naming a colleague in a note is not settled (obj-lb-request-activity.lb-intake-post-activity.r.mentions)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-mentions | <your name> | <yyyy-mm-dd> | <your answer> |`

35. "Internal notes are never sent" rests on one boolean on one row, and the requester view reads every row of the request and drops the unmarked ones in the browser. If that flag is ever written wrong, or the browser filter is ever skipped, a note reaches the person who asked. Should the boundary be moved to the read? (q.obj-lb-request-activity-portal-is-the-only-boundary)

   Options:
   - the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server (recommended)
   - the flag stays the only test, and a proof is written that posts one note and checks it is not in the read
   - the requester view is served by its own call that returns only the fields and rows a requester may have
   - nothing changes: the flag and the browser filter are enough

   If you say nothing: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server
   This decides: One flag decides who may read it; The requester view reads the whole timeline and hides most of it in the browser; obj-lb-request-activity.c.requester-may-see (obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row, obj-lb-request-activity.c.requester-may-see)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the app's reads
   Answer line: `| q.obj-lb-request-activity-portal-is-the-only-boundary | <your name> | <yyyy-mm-dd> | <your answer> |`

36. A timeline read returns the 200 oldest rows and no more. On a long request the newest entries — including a reply the person who asked is waiting on — reach no screen, and nothing says they are missing. What should a read promise? (q.obj-lb-request-activity-read-cap)

   Options:
   - page through the whole timeline, newest page first, so nothing is ever out of reach (recommended)
   - keep one read but take the 200 newest rows instead of the oldest, and say on screen that older entries are not shown
   - raise the cap to a number no real request reaches and warn in the logs when one gets near it
   - leave the cap as it is, and say nothing: a request with 200 entries is not a case the product serves

   If you say nothing: page through the whole timeline, newest page first, so nothing is ever out of reach
   This decides: A timeline read stops at the 200 oldest rows (obj-lb-request-activity.r.read-caps-at-200)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

37. The walkthrough says the person who asked hears back where they asked, and that internal notes never do. Posting a reply today writes a row and sends nothing. Should posting a reply send it to the channel the ask arrived on? (q.obj-lb-request-activity-reply-goes-back-to-the-thread)

   Options:
   - yes: a reply is sent back to the original thread, and a comment and a note never are (recommended)
   - yes, but only the three moments the walkthrough names: when legal picks it up, when legal is waiting on the requester, and when it is done
   - no: the requester view is the only place a reply is read, and the acknowledgement already carries its link
   - the person posting chooses, with sending back as what the box does unless they say otherwise

   If you say nothing: yes: a reply is sent back to the original thread, and a comment and a note never are
   This decides: A reply is written, not sent (obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-reply-goes-back-to-the-thread | <your name> | <yyyy-mm-dd> | <your answer> |`

38. Two posts landing together are given the same order number, because the number is the highest one read plus one. A comment in the screen code names ticket LB-52 as the open fix; nothing that runs names it, and the book could not confirm from the code that the ticket exists, so read the ticket as the comment's word and not as a commitment. What should the order number promise? Two things to weigh first. A unique index only works if no writer puts the clock in the key, and two of the seven writers do, so this question, q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time decide one mechanism between them and should be answered together. And making the number unique would leave the second and third tiebreaks of obj-lb-request-activity.r.ordered-by-seq, the clock and the row id, as dead letter. (q.obj-lb-request-activity-seq-collides)

   Options:
   - a unique index on request and order number, so the second write is refused and tried again with the next number (recommended; this is what the code comment says LB-52 covers, unconfirmed) (recommended)
   - the number is taken from a counter the store keeps, so two writes can never share one
   - the number stops being a promise, and the timeline is ordered by the clock alone, with the number kept only for reading
   - nothing changes: two rows may share a number and the clock breaks the tie, which is what the two writers that put the clock in the key already rely on

   If you say nothing: a unique index on request and order number, so the second write is refused and tried again with the next number
   This decides: The order number was read and then added to, so two posts could collide — superseded; The order was `seq`, then `at`, then the row id — superseded (obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one, obj-lb-request-activity.r.ordered-by-seq)
   Who should answer: the PM, Apoorva Ankit, with whoever owns LB-52
   Answer line: `| q.obj-lb-request-activity-seq-collides | <your name> | <yyyy-mm-dd> | <your answer> |`

39. May the `what` line of a timeline row name a person, as the walkthrough's entries do ("wrote to Tom")? Today every writer picks `what` from a fixed set of sentences, so the field is marked not personal and is copied into the history row freely. (q.obj-lb-request-activity-what-names-people)

   Options:
   - no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal (recommended)
   - yes: `what` may name a person, and the field is marked personal, which brings it under the same keeping period as the message
   - yes, and the name is filled in by the screen at reading time from to_name, so the stored line still carries none

   If you say nothing: no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal
   This decides: obj-lb-request-activity.conflict.what-names-people, obj-lb-request-activity.f.what
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-what-names-people | <your name> | <yyyy-mm-dd> | <your answer> |`

### conventions

#### conv

40. The conversation's header reserves a slot between the name and the price that holds nothing, has no handler and is given no styling rule, so it draws nothing on screen at all. Who or what is meant to appear in it? (q.chat-presence-is-empty)

   Options:
   - nobody: the slot is removed until a conversation can be shared with anyone (recommended)
   - the people reading this conversation, once sharing exists and a conversation has more than one reader
   - the agent that is answering, which is a thing the platform already stores for its own chats

   If you say nothing: nobody: the slot is removed until a conversation can be shared with anyone
   This decides: An element held back for something unbuilt draws nothing, and is not a control (conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-presence-is-empty | <your name> | <yyyy-mm-dd> | <your answer> |`

41. The rail's History fold has a See All button beside it with no handler of any kind, so pressing it does nothing and says nothing. What should it open? Note that the recommendation and the default differ here on purpose: a History screen is the right end state, and removing the button is what should happen if nobody decides, because a control that does nothing is worse for a person than no control. (q.chat-see-all-has-no-screen)

   Options:
   - a History screen of its own, listing every conversation with a search box and the same name menu on each row (recommended)
   - no screen: See All expands the rail's own fold in place and the button goes once the fold holds everything
   - nothing: the button is removed, and the rail's fold is the only way to a past conversation

   If you say nothing: nothing: the button is removed, and the rail's fold is the only way to a past conversation
   This decides: A control with nothing bound to it tells a person nothing at all; screen.rail.history-see-all (conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three, screen.rail.history-see-all)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-see-all-has-no-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

## Answered, not yet carried into the book

None.
