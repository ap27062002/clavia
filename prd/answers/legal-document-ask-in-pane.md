---
id: book.answer-legal-document-ask-in-pane
kind: generated
title: What happens when someone does this: Ask Clavia about a request's document in its side pane
status: generated
---

# What happens when: Ask Clavia about a request's document in its side pane

Action `legal-document.ask-in-pane`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/ask-in-pane.md](../part-4-requests/legal-document/ask-in-pane.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the composer, sent with Send or Enter" on Ask Clavia tab of a request document's side pane (target, no code yet: the foot of the Ask Clavia tab).
- **Where the code starts it:** `screen.request-doc-ask.send`.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In the Ask Clavia tab of a request document's side pane, a person asks Clavia about the document in their own words. Clavia reads the document with its document tools, answers quoting it, and, when an edit is wanted, answers with clause cards that the person applies (legal-document.apply-suggestion). It is the Word add-in's Ask tab, drawn on the request page (fe:ask/clauseCard/ClauseCard.tsx "The Ask Clavia clause card: the clause, what is wrong with it, and three wordings to put in its").

It is not the same as legal-document.propose-edits-by-chat, where Clavia, asked from the request page's Ask chat or New Chat, writes its own tracked changes into the document for legal to accept or reject. Here Clavia writes nothing into the document: the person applies a card, and the change is theirs. The code does not do this yet; today the pane draws the Ask Clavia tab turned off (fe:clavia/intake/CommentsPane.tsx "The tabs under a document's side pane: Playbook, Ask Clavia, Comments"). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that this tab is the real `clavia_agent` with document tools, its edits only as clause cards the person applies (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that only the legal side asks, checked on the server (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and that a chat from a document is kept and reopens only in that document's Ask Clavia tab, never in History (dec.2026-11-10.document-ask-chats-stay-out-of-history). His answer that the pane shows Ask Clavia and Comments to a person who is not legal (dec.2026-11-10.no-playbook-tab-for-non-legal) meets that rule in the Ask Clavia tab, which Sujal Aggarwal settled on 2026-11-10: it is drawn turned off for them (dec.2026-11-10.ask-tab-disabled-for-non-legal).

(from [part-4-requests/legal-document/ask-in-pane.md](../part-4-requests/legal-document/ask-in-pane.md))

## 2. Rules it follows

#### legal-document.ask-in-pane.r.clavia-answers-from-the-document · Clavia reads the document and answers quoting it
**When** a person who may ask sends a question in the Ask Clavia tab of a request document's side pane, **the system shall** send it to Clavia, the `clavia_agent` agent, with tools that read the version of this document on show (the newest, or an older one the person went back to, dec.2026-11-10.the-side-pane-works-on-the-version-on-show; reading an older one is not built yet) and nothing else; Clavia **shall** answer quoting the document's words.
- Status: decided; answered: q.legal-document-ask-in-pane-is-the-agent.
- Example legal-document.ask-in-pane.x.ana-asks-about-the-term: Given RQ-1750's Northwind NDA says "two years" in its term clause; Ana has the Legal app role. When Ana opens the NDA's Ask Clavia tab and asks "how long does confidentiality last?". Then Clavia answers that it lasts two years, quoting the term clause's words; read back: the answer is still in the tab when Ana goes to Comments and back.

#### legal-document.ask-in-pane.r.edits-come-as-clause-cards · Clavia's edits come as clause cards the person applies
**When** Clavia, asked in the Ask Clavia tab, proposes a change to the document, **the system shall** show it as a clause card in the chat, as the Word add-in's Ask tab draws one, with the clause, what is wrong with it and the wordings on offer, and Apply; Clavia **shall not** write into the document itself.
- Status: decided; answered: q.legal-document-ask-in-pane-is-the-agent.
- Example legal-document.ask-in-pane.x.ana-asks-for-three-years: Given the same NDA. When Ana asks in the Ask Clavia tab "make the term three years". Then Clavia answers with a clause card for the term clause, offering wordings, with Apply; the NDA is unchanged until Ana presses Apply (legal-document.apply-suggestion); read back: Show changes on the NDA lists no change of Clavia's.

#### legal-document.ask-in-pane.r.who-may-ask · Who may ask Clavia in a document's side pane
**If** a person without the Legal or Admin app role sends a question in the Ask Clavia tab of a request document's side pane, or calls the server straight, **then the system shall** refuse it on the server for every call, and Clavia **shall** read nothing of the document.
- Status: decided; answered: q.legal-document-ask-in-pane-who-may.
- Example legal-document.ask-in-pane.x.priya-asks: Given Priya created RQ-1750 and is not legal. When Priya sends a question in the Northwind NDA's Ask Clavia tab, or calls the server straight. Then it is refused on the server, and Clavia reads nothing of the Northwind NDA.

#### legal-document.ask-in-pane.r.where-the-chat-is-kept · Where a chat from a document is kept, and whether History lists it
**When** a chat in a document's Ask Clavia tab has a turn, **the system shall** keep it for the person who had it, reopen it only in that document's Ask Clavia tab, and **shall not** list it in the app's History.
- Status: decided; answered: q.legal-document-ask-in-pane-in-history.
- Example legal-document.ask-in-pane.x.ana-opens-history: Given Ana asked Clavia about the Northwind NDA in its Ask Clavia tab yesterday. When Ana opens the app's History. Then History does not list the chat about the Northwind NDA; read back: Ana opens the NDA's Ask Clavia tab on RQ-1750 and yesterday's chat is there.

#### legal-document.ask-in-pane.r.the-tab-for-non-legal · What the Ask Clavia tab does for a person who is not legal
**While** a person without the Legal or Admin app role has a request document's side pane open, **the system shall** draw its Ask Clavia tab turned off, with a line saying only the legal team asks Clavia about a document, and **shall** let them ask nothing.
- Status: decided; answered: q.legal-document-ask-in-pane-tab-for-non-legal.
- Example legal-document.ask-in-pane.x.priya-opens-the-ask-tab: Given Priya created RQ-1750 and is not legal. When Priya opens the Northwind NDA's side pane on RQ-1750's Documents tab. Then the pane shows Ask Clavia and Comments, with no Playbook tab, and the Ask Clavia tab is turned off, with a line saying only the legal team asks Clavia about a document; Priya can ask nothing.

#### legal-document.ask-in-pane.r.the-selection-rides-as-a-chip · The words selected in the document ride on the next question as a chip
**While** a person has words selected in the request document, **the system shall** show them as a chip in the Ask Clavia composer and send them with the next question, the way the Word add-in shows Word's selection; the chip **shall** stay while they type in the composer, and **shall** go once nothing in the document is selected: a click in the document, or anywhere outside it that is not the composer.
- Status: decided; answered: q.legal-document-ask-in-pane-selection-chip.
- Example legal-document.ask-in-pane.x.ana-clicks-away-from-the-words: Given Ana selects the Obligations paragraph of the Mutual NDA on RQ-2048, and the Ask Clavia composer shows it as a chip. When Ana clicks the grey margin beside the page. Then the chip leaves the composer; read back: Ana selects the paragraph again and types a question in the composer; the chip stays while she types.

#### legal-document.ask-in-pane.r.a-named-clause-is-a-chip · A clause Clavia names in its answer is a chip that selects it in the document
**When** Clavia's answer in the Ask Clavia tab names a clause of the open document that it redrafted, analysed or flagged in that turn, **the system shall** draw the clause's heading as a small blue chip with an arrow ("Indemnification ↗"), and a click on the chip **shall** select that clause in the document; a chip whose clause is no longer in the document **shall** say so when clicked and select nothing.
- Status: decided; answered: q.legal-document-ask-in-pane-clause-chip.
- Example legal-document.ask-in-pane.x.ana-clicks-the-term-chip: Given the Mutual NDA on RQ-2048 is open, and Ana asks Clavia to flag the risks in its Term and Remedies clauses. When Clavia answers, and Ana clicks the "5. Term ↗" chip in the answer. Then the Term clause, "This Agreement starts on the date above and continues for ten (10) years…", is selected in the document; read back: Ana clicks "7. Remedies ↗"; the Remedies clause is selected instead, and the page does not move away from the chat.

#### legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in · Clavia's steps fold under one line that says how long it thought and what it did
**When** Clavia answers in the Ask Clavia tab, **the system shall** head the reply's steps with one line that says how long it thought and what it did, the way the UnifyApps Word add-in shows it, for example "Thought for 59s, ran a tool" or "Thought for 45s, read a skill, ran 3 tools"; while Clavia is still working the line **shall** count the seconds ("Thinking… 5s"), and the steps **shall** stay folded under that one line until the person opens it.
- Status: decided; answered: q.legal-document-ask-in-pane-thoughts-summary.
- Example legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought: Given Ana has the Term clause of the Mutual NDA on RQ-2048 selected, with its chip in the Ask Clavia composer. When Ana sends "explain this text", and Clavia reads the document once before it answers. Then while Clavia works, the line over its steps counts up: "Thinking… 5s"; once the answer is in, the same line reads "Thought for 59s, ran a tool", folded, with the answer under it; read back: Ana opens the line; the step "Get doc overview" shows under it, and no second line of steps shows anywhere in the reply.

#### legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the Ask Clavia tab fails or does not answer within a fixed wait, **then the system shall** ask it once more; if it still fails or does not answer, **the system shall** answer the person's question from whatever Clavia already read, or say plainly that the tool failed, and **shall not** leave the turn waiting with no answer.
- Status: decided.
- Example legal-document.ask-in-pane.x.a-document-tool-never-answers: Given Ana has the Tyson NDA open and asks "what does the termination clause say?"; the tool that reads the document ("Get doc overview") never answers. When the fixed wait passes with no answer from the tool. Then Clavia asks the tool once more; the second try also does not answer, within a second fixed wait; Clavia tells Ana plainly that it could not read the document, instead of leaving the reply spinning; read back: Ana can send another message straight away; nothing is still "thinking".

#### legal-document.ask-in-pane.r.slash-opens-the-skill-library · A "/" in the Ask Clavia message box opens the skill library
**When** a person who may ask types "/" at the start of a word in the Ask Clavia message box, **the system shall** open the skill library under the box, opened only by typing "/" with no Skills button: the 14 legal skills attached to Clavia's agent that are offered to people, the same list everywhere, each with its name, narrowed as the person types; Clavia's own 5 working skills stay hidden; a row the person hovers, or moves to with the up and down arrow keys, **shall** show the start of its description in a small card beside that row, inside the pane and over the menu, never under it; picking one **shall** take the "/" and the typed words back out of the box and put the skill in as one "/name" chip, which also shows the description on hover. When no skill is offered it says so, and when the list cannot be read it says that, in the box's own menu, and the message box still sends.
- Status: decided; answered: q.legal-document-ask-in-pane-skill-library-which-skills, q.legal-document-ask-in-pane-skill-library-opens.
- Example legal-document.ask-in-pane.x.ana-opens-the-skill-library: Given Ana, a lawyer, has the Tyson Cority Hosted Software Agreement open in Word with the Ask Clavia tab on show; Clavia's agent has legal-nda-triage, legal-contract-summary and legal-dpa-review offered to people. When Ana types "/" in the empty message box, then "nda". Then on "/", a menu opens under the box listing the offered skills by name; on "nda", the menu narrows to legal-nda-triage; Ana presses Enter; the box holds one "/legal-nda-triage" chip, and the "/nda" she typed is gone; read back: Ana hovers the chip; its description shows, and the menu is shut.
- Example legal-document.ask-in-pane.x.the-skill-library-cannot-be-read: Given Ana has the Ask Clavia tab on show, and the list of skills cannot be read. When Ana types "/". Then the menu under the box says the skills could not be loaded, and lists none; read back: Ana deletes the "/", types "what is the term?" and sends it; Clavia answers as usual.

#### legal-document.ask-in-pane.r.a-picked-skill-is-loaded · A skill picked in the Ask Clavia message box is the one Clavia works with on that turn
**When** a person sends a question in the Ask Clavia tab with a skill chip in it, **the system shall** send the skill's id with the question, so Clavia loads that skill before it answers, and the sent message **shall** show the chip as "/name"; the next question carries no skill unless the person picks one again.
- Status: decided; answered: q.legal-document-ask-in-pane-picked-skill.
- Example legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill: Given Ana has a "/legal-nda-triage" chip in the Ask Clavia message box, on the Tyson Mutual NDA. When Ana types "can we sign this?" after the chip and sends it. Then her message shows "/legal-nda-triage can we sign this?", with the skill drawn as a chip; the line over Clavia's steps names a skill it read, for example "Thought for 40s, read a skill, ran 2 tools"; read back: Ana sends "and the term?" with no chip; that turn carries no skill of her picking.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is copied.
- **deleted-link**: n/a, the side pane belongs to the document on show; a deleted document leaves the list and its pane with it.
- **empty-input**: n/a, Send is off until something is typed, as the app's other composers are.
- **input-while-busy**: n/a, the composer takes the next question after Clavia answers.
- **outside**: n/a, the question goes to the platform's own agent; nothing goes to a person or a system outside the workspace.
- **same-time**: n/a, each person's chat is their own; two people asking about one document get two chats.
- **server-check**: [legal-document.ask-in-pane.r.who-may-ask](../part-4-requests/legal-document/ask-in-pane.md) · Who may ask Clavia in a document's side pane (decided; answered: q.legal-document-ask-in-pane-who-may).
- **time**: [legal-document.ask-in-pane.r.where-the-chat-is-kept](../part-4-requests/legal-document/ask-in-pane.md) · Where a chat from a document is kept, and whether History lists it (decided; answered: q.legal-document-ask-in-pane-in-history).
- **who-may**: [legal-document.ask-in-pane.r.who-may-ask](../part-4-requests/legal-document/ask-in-pane.md) · Who may ask Clavia in a document's side pane (decided; answered: q.legal-document-ask-in-pane-who-may).

## 8. Where the screen says something else

- screen.request-doc-ask.tab shows: Ask Clavia, turned off, with No playbook review of this document yet. What really happens: the tab cannot be opened today, and its reason speaks of a playbook review that an Ask chat does not need; the target is the real clavia_agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent) (rule [legal-document.ask-in-pane.r.clavia-answers-from-the-document](../part-4-requests/legal-document/ask-in-pane.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-ask-in-pane-in-history](../part-4-requests/legal-document/ask-in-pane.md) (one-way door, answered): A chat in a document's Ask Clavia tab is kept by the platform, as the Word add-in's are. Does the app's History list it beside the person's other chats? If no answer: wait.
- [q.legal-document-ask-in-pane-is-the-agent](../part-4-requests/legal-document/ask-in-pane.md) (one-way door, answered): Is the Ask Clavia tab of a request document's side pane the real Clavia agent (clavia_agent) with tools that read the document, answering quoting it and proposing edits as clause cards the person applies, as the Word add-in's Ask tab does? It sends the document's words to the agent, and its cards write nothing until a person applies one. If no answer: wait.
- [q.legal-document-ask-in-pane-who-may](../part-4-requests/legal-document/ask-in-pane.md) (one-way door, answered): Who may ask Clavia in a request document's Ask Clavia tab? Asking only reads the document; applying a card is legal-document.apply-suggestion, whose who-may is q.legal-document-playbook-who-may-run-and-apply. If no answer: wait.
- [q.legal-document-ask-in-pane-clause-chip](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): When Clavia's answer names a clause of the open document it redrafted or analysed, how does the answer show it? If no answer: a small blue chip with the clause's heading, which selects the clause in the document when clicked.
- [q.legal-document-ask-in-pane-picked-skill](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): When a person picks a skill and sends a question in Ask Clavia, what does the pick do? If no answer: Clavia loads that skill and follows it for that answer.
- [q.legal-document-ask-in-pane-selection-chip](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): Words selected in a request document show as a chip in the Ask Clavia composer and go with the next question. When does the chip go? If no answer: once nothing in the document is selected, kept only while the person types in the composer.
- [q.legal-document-ask-in-pane-skill-library-opens](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): How does a person open the skill library in the Ask Clavia message box? If no answer: by typing "/" only, so the box keeps its one row.
- [q.legal-document-ask-in-pane-skill-library-which-skills](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): Which skills does the Ask Clavia skill library offer? If no answer: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered.
- [q.legal-document-ask-in-pane-tab-for-non-legal](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): Two of Apoorva Ankit's LB-542 answers meet here. Only the legal side may ask Clavia in a document's side pane (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and for a person who is not legal the pane shows Ask Clavia and Comments (dec.2026-11-10.no-playbook-tab-for-non-legal). So what does the Ask Clavia tab show a person who is not legal? If no answer: drawn turned off, with a line saying only the legal team asks Clavia about a document.
- [q.legal-document-ask-in-pane-thoughts-summary](../part-4-requests/legal-document/ask-in-pane.md) (two-way door, answered): While Clavia answers in the Ask Clavia tab, what heads the steps it took (reading the document, loading a skill, running a tool)? If no answer: one line, the UnifyApps Word add-in's, "Thought for 59s, read a skill, ran 3 tools", counting "Thinking… 5s" while it works.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
