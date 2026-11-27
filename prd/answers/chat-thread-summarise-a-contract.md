---
id: book.answer-chat-thread-summarise-a-contract
kind: generated
title: What happens when someone does this: Summarise a contract in a Word document
status: generated
---

# What happens when: Summarise a contract in a Word document

Action `chat-thread.summarise-a-contract`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/summarise-a-contract.md](../part-1-chat/chat-thread/summarise-a-contract.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the write a summary of a contract: parties, key terms, dates, obligations, and what differs from the playbook — the document editor kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a contract, picked from the Repository or uploaded, and asks for a summary. Clavia writes the summary as a document beside the chat and puts two cards under the reply, the summary and its source. This is the job kind.chat-job.summarise-a-contract.

Clavia writes the summary as the platform's own document, which is chat-turn.write-a-document
(dec.2026-11-19.chat-outputs-are-platform-artifacts). What the summary holds is a rule of that page,
because it is about the document itself: chat-turn.write-a-document.r.a-contract-summary-has-one-shape, and
what Add to summary puts in it, chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it.
Emailing the summary to a named person is chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named.
This page keeps what is about the job as a whole: what the agent is handed, the two cards, and the
answers in the chat.

Two canvas rules hold for it and stay there: its change column stays silent about any playbook (canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes), and each claim in it carries its clause chip (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

(from [part-1-chat/chat-thread/summarise-a-contract.md](../part-1-chat/chat-thread/summarise-a-contract.md))

## 2. Rules it follows

#### chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract · The agent is handed the contract and the playbook, so the summary and its answers come from them
**When** a summary is asked for, **the system shall** hand the Clavia agent the contract sent with the message and the playbook it is set against, so the summary and every answer about the contract are built from its own clauses and not from what the agent remembers of the conversation.
- Status: decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses.
- Example chat-thread.summarise-a-contract.x.the-agent-is-handed-the-contract: Given an executed NDA picked from the Repository, whose term clause says five years; earlier in the chat the lawyer wrote that she thought the term was three years. When she asks for a summary of the NDA. Then the agent is handed the NDA and the playbook it is set against; the summary's key terms give the term as five years, and name the term clause; read back: the summary's card opens a summary whose term is five years, with a chip to the term clause.

#### chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source · A summary's reply carries two cards, the summary and the contract it was made from
**When** a summary is made, **the system shall** put two cards under the reply — the summary itself and the contract it was made from — so the source is one press away from the thing that claims to describe it, and **shall** offer sending it on to a named person as a follow-up.
- Status: decided; open: q.chat-thread-summarise-a-contract-the-follow-ups.
- Example chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to: Given a contract has been summarised, and the summary is open. When the lawyer asks what notice the other side has to give, and then asks for the answer to go into the summary. Then the reply carries two cards, the summary and the contract it was made from; the answer quotes the few words of the notice clause it rests on, with a chip that opens that clause; the offer to add it to the summary is taken, and the summary gains it; a follow-up offers to send the summary to somebody by name; read back: the summary now holds the notice answer, and the clause chip still opens the clause it came from.

#### chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses · A question about a contract is answered from its own clauses, with the words quoted and the clause one press away
**When** a person asks something about a contract that is open, **the system shall** answer from the contract's own clauses, quoting the few words it rests on and carrying a chip to that clause, and **shall** offer to put the answer into the summary.
- Status: decided; open: q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer, q.chat-thread-summarise-a-contract-adding-an-answer.
- Example chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to: Given a contract has been summarised, and the summary is open. When the lawyer asks what notice the other side has to give, and then asks for the answer to go into the summary. Then the reply carries two cards, the summary and the contract it was made from; the answer quotes the few words of the notice clause it rests on, with a chip that opens that clause; the offer to add it to the summary is taken, and the summary gains it; a follow-up offers to send the summary to somebody by name; read back: the summary now holds the notice answer, and the clause chip still opens the clause it came from.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- write a summary of a contract: parties, key terms, dates, obligations, and what differs from the playbook — the document editor (kind.chat-job.summarise-a-contract): the write a summary of a contract: parties, key terms, dates, obligations, and what differs from the playbook — the document editor kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.summarise-a-contract](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **outside**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **read-cap**: n/a, it reads one contract, the one sent with the message, and never a list.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer; the dates it writes are the contract's own.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype a question the contract does not answer gets "doesn't say anything about that" and the main things it does cover. When a clause is close, it quotes "The closest clause is" that one. What does a question with no answer get? If no answer: as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-a-shorter-summary](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype asking for a shorter summary shows six main terms, the dates and the top three points, and no obligations. Asking for the full one brings it all back. Is a shorter summary offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-adding-an-answer](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype Add to summary puts the question and answer under "Questions answered", once only, opens the summary at that section and says so. Saying "add that to the summary" does the same. With no question asked yet it says "Ask me something about the contract first, then I can add the answer to the summary." Is that how an answer is added? If no answer: as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-the-follow-ups](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype the summary's reply offers three questions (when confidentiality ends, whether the other side can assign it, the biggest risks) and emailing it to a named person. Are those the follow-ups? If no answer: as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-what-each-section-holds](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype the summary's key terms are a table of Term, What it says and Clause, one row for each clause found. Key dates give when it started, ends, and when confidentiality and any non-solicit end. Points to note give up to five differences, high risk first, or "Nothing differs from our current playbook." Obligations and Questions answered show only when they have something. Is that what each section holds? If no answer: as the shared Chat prototype does.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
