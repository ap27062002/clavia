---
id: book.answer-chat-thread-ask
kind: generated
title: What happens when someone does this: Send a message in a conversation, and get the turn it runs
status: generated
---

# What happens when: Send a message in a conversation, and get the turn it runs

Action `chat-thread.ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/ask.md](../part-1-chat/chat-thread/ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "the suggested question, in its own words, under the heading Suggestions" on One reply (under the reply, until one of them is taken); "1 to 9 answer on the row of that number" on The question card of the chat flows (ours: not built yet. Keys pressed while the card is up and nobody is typing (chat-turn.ask-one-question.r.keys-one-to-nine-answer)); "the option's label, its number key and one line of what follows from it" on The question card of the chat flows (ours: not built yet. Two to nine rows under the question; the first is Clavia's own guess and says so (chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so). Pressing one answers the question the running journey asked, and the card becomes its receipt); "Enter, without Shift" on The ask box (the box); "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the counting button, in the words of the job: Use 5 values, Run 6 documents, Use 13 passages" on The list card (ours: not built yet. Right-aligned in the pale footer band stuck to the bottom of the card, and off while nothing is ticked (chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero). Pressing it applies the ticked rows and nothing else, and the card becomes its receipt); "1 to 4 pick an option, Enter moves on" on The question card (ours: not built yet. Keys pressed on the keyboard, while the card is up and nobody is typing (chat-turn.r.question-card-keys)); "Next, or on the last question the flow's own word: Draft It in Describe, Next in Upload and Extract (conv.template-drafting.r.the-last-button-says-draft-it-or-next)" on The question card (ours: not built yet. The footer's main button; on the review-table offer card (Add a <name> column?) it also starts the column offer); "Skip" on The question card (ours: not built yet. The footer, left of the main button, only on a question that can be skipped); "Submit Request, or Open <request key> once it is sent" on Request preview in chat (the bottom of the preview panel. It sends the literal words Submit the request into the conversation, and the chat turn that follows is what reaches the automation. The action belongs to part-1-chat); "the whose-paper line of a document's step" on The work log of the chat flows (ours: not built yet. On the step that read it, and on that document's row in a batch. One tap corrects what was read rather than asked, which is why whose paper is no longer its own question).
- **Where the code starts it:** `screen.composer.send`, `screen.bot-turn.suggestion`, `screen.request-artifact.submit`, `screen.question-card.next`, `screen.question-card.skip`, `screen.question-card.key`.
- **Its own rules:** 22 (9 decided, 3 removed, 2 today, 8 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Somebody sends a message into a conversation that is already open: it goes on the end of the turns,
an empty reply goes on after it, and that reply is filled in over the next few seconds. **This is
the one action in the book that chooses between the three AI flows**, and it chooses from the
conversation's handle and nothing else (chat-thread.ask.r.dispatch-is-by-prefix). Two of the three
flows write records that belong to other parts of this book; the third writes nothing but the reply
it is drawing.

Three controls start it. One is the box docked under the conversation. Another is a suggestion under
a reply. The third is the Submit button on the request sitting in the canvas, which sends the words
`Submit the request` as though somebody had typed them
(`fe:clavia/intake/RequestArtifact.tsx "ask(threadId, 'Submit the request')"`).

**No person reaches any of the three this phase** (2026-11-20). All three are drawn only in a conversation of the chat store, and no shown control makes one: see q.chat-ask-no-screen-reaches-the-chat-store-flows. The Submit button sits on the request canvas, which only an `rq-ses-` conversation opens, and nothing hands one out since LB-99, when Submit with AI began to open the agent. The three stay in `started_from` because the code still starts this action from them. The book has no way to mark a control as not reachable this phase.

Where the flows go. The playbook flow bumps a version on the prototype's playbook store and marks a
clause in the canvas; what a playbook, a version and a clause change are belongs to part-2-playbooks,
which is not written. The intake flow reads what was said into a request draft, looks the company
up, asks for what is missing and in the end adds a request; the request itself and the action that
creates it are part-4-requests' (obj-lb-request.lb-intake-create-request), and this page does not
restate them. Neither flow's writes land in a record this book has a link row for, which is why
section 4 has no rows.

(from [part-1-chat/chat-thread/ask.md](../part-1-chat/chat-thread/ask.md))

## 2. Rules it follows

#### chat-thread.ask.r.appends-and-runs · The message goes on the end, and a reply is started under it
**When** somebody sends a message into an open conversation, **the system shall** add it to the end of that conversation's turns, add an empty reply after it marked as running, and begin filling that reply in.
- Status: today.
- Example chat-thread.ask.x.appends-and-runs: Given Ana has a conversation with four turns in it. When Ana sends "and what about termination?". Then her message is the fifth turn; an empty reply is the sixth, marked as running, with its trace open; the conversation scrolls to the bottom; read back: once the reply lands, Ana opens another screen and comes back through History, and the conversation holds six turns, the fifth being her message.

#### chat-thread.ask.r.dispatch-is-by-prefix · Which flow answers is decided by the first letters of the handle
**When** a turn runs, **the system shall** choose the flow that answers it from the conversation's handle alone: a handle beginning `pb-ses-` runs the playbook flow, a handle beginning `rq-ses-` runs the intake flow, and every other handle is answered by the written planner — and **shall** test nothing else, not what was asked, not what screen the conversation was started from, and not what the conversation already holds. (This is the superseded behaviour; see below.)
- Status: removed.
- Example chat-thread.ask.x.dispatch-is-by-prefix: Given Ana has three conversations open in turn: one handled pb-ses-dpa, one handled rq-ses-request-draft-k31, and one handled live-2. When Ana sends the words "what is our position on audits?" into each of the three. Then the first is answered by the playbook flow, which looks for a change to make to the DPA playbook; the second is answered by the intake flow, which reads the words into the draft and asks for the next thing; the third is answered by the written planner, which matches the word audit and gives its written DPA answer; the same words got three different answers, and the only thing that differed was the handle; read back: each conversation opened again from History holds the words as its newest turn of Ana's, with the reply its own flow gave under it.

#### chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever · A playbook turn whose editor is closed says so
**If** a turn runs in a playbook conversation and there is no live playbook editor to write through, **then the system shall** land the reply with a message saying the playbook is closed, so the turn ends spoken rather than spinning.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever: Given Ana is in a playbook conversation whose playbook is not in the seeded store the flow searches. When Ana sends "drop the audit clause" and waits, then types something else and presses send. Then an empty reply appears under her message, marked as running, and stays that way for as long as the tab is open; no step is ever drawn and no answer ever lands, and nothing says anything went wrong; her second message is refused, because the box refuses while that reply is running; the only way she can send anything else into that conversation is a suggestion under an earlier reply.

#### chat-thread.ask.r.a-project-or-template-conversation-has-no-flow · A project's chat and a template's draft look like flows and are not
**When** a turn runs in a conversation opened from a project or from a template, **the system shall** answer it with the written planner, which reads nothing of that project and nothing of that template — because only two prefixes are tested, and neither of those two conversations carries one of them.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.a-project-or-template-conversation-has-no-flow: Given Ana opens a chat inside the Northwind project, which arrives with an opening exchange about the project. When Ana asks "which of these documents is the riskiest?". Then the answer comes from the written planner, which matched none of its plans and used the fallback; the reply says nothing in the playbooks or vaults answers that directly; nothing of the Northwind project was read, and the project's own documents were never looked at; read back: the Northwind project's page shows the same documents it showed before she asked.

#### chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches · The written planner picks the first plan whose pattern matches
**When** the written planner answers a turn, **the system shall** put the message into lower case, take the first of eight written plans whose pattern it matches, and use a ninth written answer when it matches none.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.the-plan-is-the-first-written-one-that-matches: Given Ana is in a conversation with no flow prefix. When Ana sends "write back to Dana about the cap", and then, separately, "what does Acme's cap say?". Then the first gets the drafted-reply answer, because it names writing back and names the cap; the second gets the four-changes answer, because it names Acme but not writing back; neither question was read: each matched a pattern, and the pattern decided the whole reply; read back: the conversation opened again from History holds both replies, each under the question it matched.

#### chat-thread.ask.r.the-trace-is-written-into-the-code · Every step, result and citation in a planned reply is a sentence somebody typed
**When** the written planner answers a turn, **the system shall** show a trace whose every step, every result row, every count, every citation and every suggestion is a value written into the code beside that plan, and **shall** make no call of any kind — nothing is searched, nothing is read, and no system named in the trace is reached.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.the-trace-is-written-into-the-code: Given the company has no connector to iManage set up anywhere, and the browser is offline. When Ana asks about Brightline's renewal. Then the trace shows a step that searched iManage, with its logo, and lists three documents and their dates; the reply names a notice deadline of 16 October 2026; no request left the browser, so none of it came from iManage, and being offline changed nothing; read back: the conversation opened again from History shows the same iManage step and the same three documents.

#### chat-thread.ask.r.the-fallback-says-it-found-nothing · An unmatched message is answered by an answer that admits it found nothing
**When** a message matches none of the written plans, **the system shall** answer it with the written fallback, which says that nothing in the company's own playbooks or vaults answers the question directly, names the one playbook it always names, and asks for a contract or a counterparty.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.the-fallback-says-it-found-nothing: Given Ana is in a conversation with no flow prefix. When Ana asks "what is our policy on employee share options?". Then the reply says nothing in the playbooks or vaults answers that directly, and names the SaaS playbook; it asks her to name the contract or the counterparty; the trace above it still claims a search of the company's paper and a search of the web; read back: the conversation opened again from History holds that fallback reply under her question.

#### chat-thread.ask.r.review-table-paths-join-home-for-legal-people · On Home, a Legal person's message can take a review-table path as well as a Home job
**While** the person sending on Home is a Legal person, **when** they send a message, **the system shall** try it against Home's own chat jobs (kind.chat-job) and the review-table paths of kind.review-home-message alike, run whichever fits, never let a review-table path keep a Home job from running, and answer with the review-table can't-help line, the last row of that list, only when neither fits, in place of chat-thread.ask.r.the-fallback-says-it-found-nothing.
- Status: decided.
- Example chat-thread.ask.x.grace-on-home-gets-both: Given Grace is a Legal Senior on Home; the Repository holds 233 contracts that end or renew in the next 90 days. When Grace sends Which contracts renew in the next 90 days?, then in a new chat Build a renewal calendar for all our contracts, then in a third Write me a poem about autumn. Then the first is a search: Clavia says it found 233 contracts and asks with the card Put these documents in a review table?; the second runs the renewal calendar job, and no review table is offered; the third gets the line I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say., not the fallback that names a playbook; read back: History lists the three chats, and only the first holds the question card.

#### chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit · When a Home job and a review-table path both fit, Clavia takes the clear one or asks
**If** a Legal person's message on Home fits one of Home's own chat jobs and also a review-table path (a summary of one contract, a draft to one counterparty), **then the system shall** have Clavia take the path that clearly fits the words and run only that one; **when** both fit and Clavia is unsure which the person wants, it asks on the question card which one, offering the Home job and the review-table path, and runs only the one picked.
- Status: decided.
- Example chat-thread.ask.x.a-summary-both-could-answer: Given Grace is a Legal Senior on Home, and the Repository holds the Kestrel MSA. When Grace sends Summarise the Kestrel agreement. Then the words name one agreement, which clearly fits Home's summary job: it runs, and Clavia does not answer with the review-table summary of up to 3 documents; read back: the chat holds one reply, the Home job's summary.
- Example chat-thread.ask.x.both-fit-and-clavia-asks: Given Grace is a Legal Senior on Home, and the Repository holds the Kestrel MSA and two Kestrel order forms. When Grace sends Kestrel renewal terms. Then the words fit both a Home job and a review-table path, and Clavia is unsure, so it asks on the question card which one she wants; nothing else runs until she picks; then only the picked one runs.

#### chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box · In a template's chat, a typed message waits in the box with send off until the reply ends
**While** Clavia is still working on a reply in a chat a template flow runs in (Describe, Upload, Extract, or a template's conversation), **when** somebody types a message, **the system shall** not send it: the words stay in the box, and the send button stays off until the reply ends, when it comes on again with the words still there.
- Status: decided.
- Example chat-thread.ask.x.a-template-chat-keeps-a-typed-message-in-the-box: Given Grace has asked Clavia to describe a consulting agreement template, and its reply is still on its research step. When Grace types "also add a non-solicit clause" in the box. Then the send button stays off, and Enter sends nothing; her words stay in the box, and nothing is added to the conversation; no message such as One moment is posted.
- Example chat-thread.ask.x.send-comes-back-when-the-reply-ends: Given the same box still holds "also add a non-solicit clause". When Clavia's reply lands, with its card for the Consulting agreement, and Grace presses send. Then the send button came on when the reply ended, and the words go as her next message; read back: the conversation shows her message under Clavia's reply, and Clavia's next reply answers it.

#### chat-thread.ask.r.one-typed-message-at-a-time · A chat's box refuses a typed message while the reply runs, and says so
**While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.
- Status: decided.
- Example chat-thread.ask.x.one-typed-message-at-a-time: Given Ana has just sent a message in a conversation of the chat store and the reply is three seconds into its run. When Ana types a second message and presses send. Then nothing is added to the conversation; her words are still in the box, so she does not have to type them again; a message says Clavia is still answering.

#### chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs · Only the newest reply shows follow-ups, and they go when the next message is sent
**While** a reply in the open conversation is still running, **when** somebody looks at an earlier reply, **then the system shall** show no follow-ups under it, since only the newest reply shows its own set and that set goes when the next message is sent, so no press under an older reply can start a second reply.
- Status: decided.
- Example chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs: Given Ana's conversation has an earlier reply that once offered two suggestions; she has just sent a new message, and its reply is running. When Ana looks at the earlier reply. Then it shows no Suggestions list, so there is nothing under it to press; the newest reply is the only one with a set of its own, and that set goes when the next message is sent; one reply is running, and no second one can be started from an older reply; read back: the conversation opened again from History shows the same turns, with no follow-ups under the earlier reply.

#### chat-thread.ask.r.the-pace-is-a-display-decision · The reply is spread out on a clock that starts nothing
**When** the written planner answers a turn, **the system shall** space the reply out on four fixed waits — before the first step goes out, while it is out, after it lands, and before the answer — and **shall** do nothing at each wait but draw the next line, since there is nothing running for it to wait on.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.the-pace-is-a-display-decision: Given Ana asks something that matches a plan with three steps. When Ana presses send and watches. Then the first step appears after about a second and a half and sits there as if it were working; each step takes about four and a half seconds in all, and the answer lands about fifteen and a half seconds after she pressed send; nothing was waiting on anything: every one of those waits was only a wait before the next line was drawn; read back: the conversation opened again from History shows the finished answer at once, with every step already drawn and no wait.

#### chat-thread.ask.r.pills-are-flattened-into-the-text · The pills above the box become words in front of the message, except a skill, and the two tools also turn themselves on
**When** a message is sent with pills set above the box, **the system shall** join the labels of every pill except a skill, in a fixed order, into one line, put that line in front of the typed words, send the two as a single message, and keep no record of what any of those pills was; a skill does not join this line: it rides as its own "/name" chip, whose id is sent with the message instead (chat-thread.ask.r.a-picked-skill-is-loaded). Ticking Web search or Deep research does one thing besides joining that line: **the system shall** turn that tool on for that message as the platform's own `defaultTools`, which the platform reads as that tool being wanted for the message; **the system shall not** carry `defaultTools` on a message the box had no tick for. **The system shall** keep a tick on after the message has gone, so the next message carries the tool again, until the person unticks it in the + menu or takes its chip off.
- Status: decided.
- Example chat-thread.ask.x.pills-are-flattened-into-the-text: Given Ana has set an agent pill reading NDA Reviewer and ticked Web search. When Ana types "the Kestrel cap" and presses send. Then her turn reads as the two pill names, then a dash, then the words she typed; the request that send made carries web search on for that message, and no record anywhere says one of the two was an agent and the other a source tick; the box is emptied of the agent pill, while the Web search tick stays on with its chip above the box; she types "and the notice period?" and presses send; that second request carries web search on too; read back: the conversation opened again from History shows her turn as that one line of text, with no pill on it.

#### chat-thread.ask.r.slash-opens-the-skill-library · A "/" in the New Chat message box opens the skill library
**When** a lawyer or legal admin starts a word with "/" in the box — docked under a conversation, or the one on the home screen — **the system shall** draw the skill library below it, the same 14 legal skills offered on Clavia's agent that the Word add-in's Ask Clavia tab lists, Clavia's own 5 working skills left out, each by name and narrowing as more letters go in. Hovering a row, or stepping onto it with the up and down arrows, **shall** show a small card beside that row with the start of its description, drawn over the rest of the menu rather than beneath it. Choosing a row **shall** pull the "/" and whatever was typed after it back out, leaving a single "/name" chip in their place — its own description still on hover — and that chip never joins the other pills when the line is put together (chat-thread.ask.r.pills-are-flattened-into-the-text). The "/" is now the only door in, since the "+" menu's Skills row is gone. An agent offering no skills draws an empty list with that said plainly, a list the server cannot fetch draws its own line about that, and either way the box still lets the message go.
- Status: decided.
- Example chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat: Given Ana, a lawyer, is in a New Chat conversation with the box docked under it; Clavia's agent has legal-nda-triage, legal-contract-summary and legal-dpa-review offered to people. When Ana types "/" in the empty box, then "nda". Then on "/", a menu opens under the box listing the offered skills by name; on "nda", the menu narrows to legal-nda-triage, marked as the one highlighted row, with the start of its description in a card beside it; Ana presses Enter; the box holds one "/legal-nda-triage" chip, and the "/nda" she typed is gone; read back: Ana hovers the chip; its description shows, and the menu is shut.
- Example chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read: Given Ana is in a New Chat conversation, and the list of skills attached to Clavia's agent cannot be read. When Ana types "/". Then the menu under the box says the skills could not be loaded, and lists none; read back: Ana deletes the "/", types "what is Northwind's cap?" and sends it; the written planner answers as usual.

#### chat-thread.ask.r.a-picked-skill-is-loaded · A skill picked in the New Chat message box is the one Clavia works with on that turn
**When** a message goes out of New Chat's box with a skill chip sitting in it, **the system shall** hand that skill's id along with the words, so Clavia reads it in before answering, and the turn that lands **shall** still show the chip itself, "/name"; whatever is typed after carries no skill of its own until another chip is set.
- Status: decided.
- Example chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill: Given Ana has a "/legal-nda-triage" chip in the New Chat box, with no other pill set. When Ana types "can we sign this?" after the chip and sends it. Then her turn shows "/legal-nda-triage can we sign this?", with the skill drawn as a chip, not joined into the line the way an agent or source pill would be; the skill's id rides with the message, so Clavia loads legal-nda-triage before it answers; read back: Ana sends "and the term?" with no chip; that turn carries no skill of her picking.

#### chat-thread.ask.r.pills-with-an-empty-box-still-send · Pills alone are a message, with nothing after the dash
**If** the box holds no words but at least one pill is set, **then the system shall** send the message anyway, as the pill line followed by a dash and nothing else, and **shall** pass that to the flow as the whole of what was asked.
- Status: today.
- Example chat-thread.ask.x.pills-with-an-empty-box-still-send: Given Ana picks NDA Reviewer from the plus menu, so one pill sits above an empty box. When Ana presses send without typing anything. Then the message is taken, and her turn reads NDA Reviewer followed by a dash and nothing; that whole string is what the written planner matches its patterns against; the send button was enabled the moment the pill was added, so nothing warned her.

#### chat-thread.ask.r.the-model-choice-never-reaches-the-turn · Removed 2026-11-28: the model picker comes out with the old composer
**When** somebody picks one of the six models offered beside the box, **the system shall** change the words on the button and **shall** carry the choice no further, because the code that sends a message does not read it and no turn records which model answered.
- Status: removed; answered: q.chat-model-picker-does-nothing.
- Example chat-thread.ask.x.the-model-choice-never-reaches-the-turn: Given Ana picks Qwen 3 in the box, which the menu describes as staying inside her own network. When Ana sends a message, reads the reply, and opens a different conversation. Then the reply is the same written one she would have got on any other choice; nothing on the turn says which model answered; the button in the other conversation reads Auto again, because the choice went with the box; read back: back on the first conversation from History, the reply under her message is the written one, and nothing on it names Qwen 3.

#### chat-thread.ask.r.the-apps-menu-connects-nothing · Removed 2026-11-28: the Apps menu comes out with the old composer
**When** somebody ticks or unticks one of the five apps in the box's Apps menu, **the system shall** change the tick and the count of connected apps beside it and nothing else — the tick is read by nothing outside that menu, it reaches no message, and it is forgotten when the box is thrown away.
- Status: removed; answered: q.chat-apps-toggles-connect-nothing.
- Example chat-thread.ask.x.the-apps-menu-connects-nothing: Given the Apps menu shows four of its five apps ticked and reads 4 connected. When Ana unticks SharePoint, sends a message, and opens the menu again in another conversation. Then the menu read 3 connected while she was there; her message and its reply are the same as they would have been with SharePoint ticked; the menu in the other conversation reads 4 connected again; nothing in Settings changed, and no system was ever connected or disconnected; read back: Settings lists the same connections it listed before she touched the menu.

#### chat-thread.ask.r.a-create-pill-only-changes-the-words · Choosing something to create adds words and a prompt, and makes nothing
**When** somebody chooses Document, Presentation, Sheet, App or Routine from the Projects ask box, **the system shall** add a pill saying what is to be made and change the box's prompt to ask for the detail it would need, and **shall** make nothing and reserve nothing — that box's choice reaches the turn only as the words in front of the message. **In** the box where Clavia's agent answers, the Create section's Document, Presentation and Sheet go further: the kind rides with the message as messageContext.create.type, which the platform turns into one instruction for the agent (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section).
- Status: decided.
- Example chat-thread.ask.x.a-create-pill-only-changes-the-words: Given Ana chooses Document from the Projects ask box's Create list. When Ana reads the box, types "a side letter for Kestrel" and sends it. Then the box had asked her what the document was about and who reads it; her turn reads as the words Create document, then a dash, then what she typed; the message carries no create kind with it, so nothing is made; no document exists anywhere afterwards, and the reply is whichever written plan her words matched; read back: Ana opens the conversation again from History, and her turn still reads Create document, a dash, and what she typed.

#### chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead · A suggestion that says Open and a request number leaves the conversation
**If** a suggestion reads the word open followed by a request number, **then the system shall** go to that request's page instead of sending the suggestion as a message, so no turn is added and no reply runs.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.a-suggestion-that-names-a-request-opens-it-instead: Given Ana has submitted a request in a chat and the reply offers a suggestion reading Open RQ-1053. When Ana presses it. Then the conversation is left for that request's page, and nothing is added to the conversation; after a reload the same press lands on a page for a request that is not there.

#### chat-thread.ask.r.the-intake-flow-renames-the-conversation · The intake flow writes the draft's own title over the conversation's name
**When** a turn in a request conversation works out a title for the draft, **the system shall** write that title over the conversation's name, so the name in the header and in the rail changes part way through the conversation without anybody renaming it.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example chat-thread.ask.x.the-intake-flow-renames-the-conversation: Given Roger is in a request conversation, so it is called New request; no control opens one today (feat.chat-flows.scope.the-intake-flow-has-no-door). When Roger describes an NDA with Northwind and the turn works out a title for the draft. Then the conversation is called by the draft's title in the header and in the rail; Roger did not rename it and was not told it had been renamed; a name he had typed himself earlier would have been written over in the same way; read back: the conversation's row in the rail's History reads the draft's own title.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. In a template's chat, somebody who types while the reply is still running keeps their words in the box, with send off until the reply ends. In a chat of the store a typed message is refused and they are told to wait (chat-thread.ask.r.one-typed-message-at-a-time), and only the newest reply shows follow-ups, so no press under an older reply starts a second run (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs).
  - Rule [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box](../part-1-chat/chat-thread/ask.md) · In a template's chat, a typed message waits in the box with send off until the reply ends (its words are above).
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (its words are above).
  - Rule [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs](../part-1-chat/chat-thread/ask.md) · Only the newest reply shows follow-ups, and they go when the next message is sent (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [chat-thread.ask.r.slash-opens-the-skill-library](../part-1-chat/chat-thread/ask.md) · A "/" in the New Chat message box opens the skill library (decided).
- **changed-while-open**: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs](../part-1-chat/chat-thread/ask.md) · Only the newest reply shows follow-ups, and they go when the next message is sent (decided).
- **copy**: n/a, nothing copies a turn or a conversation, so there is nothing for a copy to carry.
- **empty-input**: [chat-thread.ask.r.slash-opens-the-skill-library](../part-1-chat/chat-thread/ask.md) · A "/" in the New Chat message box opens the skill library (decided).
- **input-while-busy**: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs](../part-1-chat/chat-thread/ask.md) · Only the newest reply shows follow-ups, and they go when the next message is sent (decided).
- **outside**: [chat-thread.ask.x.the-trace-is-written-into-the-code](../part-1-chat/chat-thread/ask.md). Given the company has no connector to iManage set up anywhere, and the browser is offline. When Ana asks about Brightline's renewal. Then the trace shows a step that searched iManage, with its logo, and lists three documents and their dates; the reply names a notice deadline of 16 October 2026; no request left the browser, so none of it came from iManage, and being offline changed nothing; read back: the conversation opened again from History shows the same iManage step and the same three documents.
- **part-done**: [chat-thread.ask.r.the-intake-flow-renames-the-conversation](../part-1-chat/chat-thread/ask.md) · The intake flow writes the draft's own title over the conversation's name (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **same-time**: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs](../part-1-chat/chat-thread/ask.md) · Only the newest reply shows follow-ups, and they go when the next message is sent (decided).
- **time**: [chat-thread.ask.r.the-pace-is-a-display-decision](../part-1-chat/chat-thread/ask.md) · The reply is spread out on a clock that starts nothing (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **who-may**: [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 8. Where the screen says something else

- screen.composer.apps shows: {n} connected. What really happens: a count of ticks in one menu in one box, which is forgotten when the box is thrown away. Nothing is connected, and four of the five arrive ticked Both the menu and this count go with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, so nothing will claim a connection at all. (rule [chat-thread.ask.r.the-apps-menu-connects-nothing](../part-1-chat/chat-thread/ask.md)).
- screen.composer.send shows: Submitted. {id} is with legal now. What really happens: the request is added to a store in the page. No record is written anywhere, nothing reaches legal, and after a reload neither the request nor the conversation that claimed it exists. It is filed for the developers as the finding that Submit with AI reports a success it did not have. No person reaches this text this phase (rule [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md)).
- screen.composer.model shows: Claude Sonnet 5. What really happens: the name of whichever of the six models was last picked, which nothing reads. The description beside each one — hardest thinking, stays inside your own network, fastest at high volume — describes a choice that reaches nothing The picker goes with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, so no name will be shown and no choice offered. (rule [chat-thread.ask.r.the-model-choice-never-reaches-the-turn](../part-1-chat/chat-thread/ask.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 10. Open questions on the way

- [q.chat-apps-toggles-connect-nothing](../part-1-chat/chat-thread/ask.md) (two-way door, answered): The box's Apps menu lists five apps, arrives with four of them ticked, and reads "{n} connected". Nothing outside that menu reads the ticks, they reach no message, and they are forgotten when the box is thrown away — while the same five names appear in replies as systems that were searched. What should a tick mean? If no answer: the menu reads the workspace's own connectors and shows them, and connecting or disconnecting happens in Settings.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 11 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box behaves while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-model-picker-does-nothing](../part-1-chat/chat-thread/ask.md) (two-way door, answered): Six models are offered beside the box, each with a sentence about what it is for, and the one chosen is never used: the code that sends a message does not read the choice, no turn records which model answered, and the choice is forgotten when a different conversation is opened. Worse than inert, it is confirmable: one of the two tiers the price chip prices a reply at carries the name of one of the six, so somebody who picks that model, asks something short and sees the cheaper figure has every reason to conclude their pick did it — and the tier was decided by whether the reply produced a card or claimed more than four result rows. Should the choice reach the turn, or should the picker go? If no answer: take the picker out until a model really answers.
- [q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit](../part-1-chat/chat-thread/ask.md) (two-way door, answered): On Home, Home keeps its own chat jobs and the review-table paths are added. Some words fit both, such as a summary of one contract or a draft to one counterparty, which are Home jobs and also rows 5 to 7 of the review-table list. Which one answers? If no answer: the Home job runs, since Home keeps its jobs.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
