---
id: book.answer-chat-turn-hand-the-playbook-to-the-agent
kind: generated
title: What happens when someone does this: Hand the agent the chosen playbook's positions and fallbacks
status: generated
---

# What happens when: Hand the agent the chosen playbook's positions and fallbacks

Action `chat-turn.hand-the-playbook-to-the-agent`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md](../part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Show a document with tracked changes beside the chat, for the person to accept or reject one by one; the action Summarise a contract in a Word document; the action Pull the issues out of a document into a table; the action Write a memo on a document, in the house format.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). When a job works on a document against a playbook, Clavia is given
the positions of that playbook, each with its fallback, and the playbook's version. Then each change card
shows the playbook's own words, not what the agent remembers of them. A marked-up document starts it, whichever job
made it. The summary, memo and issues list jobs start it too, because each checks a
document against a playbook. The summary's rule chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract
hands the contract; the playbook part of every hand-over is built here, once.

Which playbook the summary, memo and issues list jobs use is q.chat-thread-which-playbook-a-summary-memo-or-list-uses.

(from [part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md](../part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md))

## 2. Rules it follows

#### chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook · The agent is handed the chosen playbook's positions and fallbacks, so each card shows them
**When** a job marks up a document against a playbook, **the system shall** hand the Clavia agent each position of the playbook the person chose, with its fallback and the playbook's version, and only a playbook the person may see (obj-lb-playbook.c.may-see), so each change card shows that position and fallback.
- Status: decided; open: q.chat-turn-mark-up-a-document-which-playbook-version, q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words.
- Uses the test [obj-lb-playbook.c.may-see](../part-2-playbooks/obj-lb-playbook/00-about.md) (may see this playbook): the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams); or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. A Legal Admin may edit every playbook too, so the Admin case adds an editor and never a reader (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). The server checks it (decided). Today the screens check it with the Admin case, and the server checks nothing
- Example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract: Given a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions; nine of the positions are off in the contract and two already match. When the redline job runs. Then the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see; the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook; the contract holds nine tracked changes, and every other word reads as it was sent; the card of each change shows the playbook's position and fallback for its clause; the list of positions shows nine Redlined and two Matches; read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list.
- Example chat-turn.hand-the-playbook-to-the-agent.x.the-card-shows-the-playbooks-words: Given the NDA playbook, version 3, whose position on the term is "two years", with the fallback "three years"; Ana may see the NDA playbook. When Ana sends an NDA with that playbook and asks for a redline. Then the agent is handed the playbook's positions, each with its fallback, and its version 3; the card for the term change shows "two years" and the fallback "three years"; read back: the redline's note under its title names the NDA playbook, version 3.

#### chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook · A summary, a memo and an issues list are handed their playbook in the same way
**When** a summary, a memo or an issues list is asked for, **the system shall** hand the Clavia agent the positions of the playbook the document is set against, each with its fallback and the playbook's version, in the same way as a marked-up document, and only a playbook the person may see (obj-lb-playbook.c.may-see).
- Status: unknown; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list.
- Uses the test [obj-lb-playbook.c.may-see](../part-2-playbooks/obj-lb-playbook/00-about.md) (may see this playbook): the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams); or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. A Legal Admin may edit every playbook too, so the Admin case adds an editor and never a reader (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). The server checks it (decided). Today the screens check it with the Admin case, and the server checks nothing
- Example chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook: Given Ana's NDA playbook, version 3, whose position on the term is "two years". When Ana sends an NDA with a three-year term and that playbook, and asks for a summary. Then the agent is handed the playbook's positions and its version 3; the summary's last part says the term differs from the playbook's two years; read back: the summary names the NDA playbook, version 3.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing is copied.
- **deleted-link**: [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md). Open question: A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then?
- **empty-input**: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- **outside**: n/a, the playbook goes to the app's own agent and to nothing outside the app.
- **read-cap**: n/a, it hands every position of one playbook, and no position is left out.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [q.chat-turn-mark-up-a-document-which-playbook-version](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md). Open question: A playbook can have a published version and a newer draft its owner is still writing. Anyone but the owner reads the published version (canvas.s.older-version). When a job marks up a document against a playbook, which version is the agent handed, and named under the title?
- **who-may**: [chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook](../part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md) · The agent is handed the chosen playbook's positions and fallbacks, so each card shows them (decided; open: q.chat-turn-mark-up-a-document-which-playbook-version, q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list](../part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md) (one-way door, open): A summary, a memo or an issues list is set against a playbook. The PRD says "the current playbook" (R-7.1). Is it the playbook's latest published version, or the version a redline in the same conversation was built on? (Left open by the book review, finding r3.02.) If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-redline-against-a-playbook-no-contract-sent](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a message that asks for a review but sends no contract gets "Attach the contract and I'll check each clause against the" playbook, "then open the redline beside this chat." Is that what the person sees? If no answer: a reply asking for the contract, which names the playbook, as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-the-playbook-chip](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a playbook picked for the review shows as a chip in the composer, with its name, version and number of positions, and a cross that takes it off. The sent message's file chip then names the playbook too. Is that how a chosen playbook shows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.
- [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md) (two-way door, open): A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then? If no answer: the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone.
- [q.chat-turn-mark-up-a-document-which-playbook-version](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md) (two-way door, open): A playbook can have a published version and a newer draft its owner is still writing. Anyone but the owner reads the published version (canvas.s.older-version). When a job marks up a document against a playbook, which version is the agent handed, and named under the title? If no answer: the published version, for everyone, the owner too.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
