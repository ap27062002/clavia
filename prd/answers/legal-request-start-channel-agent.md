---
id: book.answer-legal-request-start-channel-agent
kind: generated
title: What happens when someone does this: Start the channel agent, with its tools and its instructions
status: generated
---

# What happens when: Start the channel agent, with its tools and its instructions

Action `legal-request.start-channel-agent`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/start-channel-agent.md](../part-4-requests/legal-request/start-channel-agent.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal.
- **Its own rules:** 2 (2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Each message that came through a doorway starts one run of the channel agent. This page says which agent it is, which tools it may use, and what its instructions hold. The reading (legal-request.read-channel-ask) and the answer (legal-request.answer-channel-ask) are what the run does.

(from [part-4-requests/legal-request/start-channel-agent.md](../part-4-requests/legal-request/start-channel-agent.md))

## 2. Rules it follows

#### legal-request.start-channel-agent.r.which-agent-reads · The reading is done by the Clavia agent, with its tools named
**The system shall** do the reading, the answer and the replies with one agent, deployed to each connected channel, whose instructions hold the rules of this page and of legal-request.answer-channel-ask.
- Status: unknown; open: q.legal-request-channel-which-agent-reads-and-answers.
- Example legal-request.start-channel-agent.x.one-run-per-ask: Given Slack is connected. When Priya tags the app with "@Clavia we need an NDA with Acme". Then one run of the channel agent starts, with the tools to search the playbooks, the standard clauses and the signed repository, to call the raising, and to reply in the thread; read back: the run's trace lists those tools and no other.

#### legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread · The agent may search the company's papers, reply in the thread and start the raising, and nothing else
**When** a run of the channel agent starts, **the system shall** give it only these tools: search the published playbooks, the standard clauses and the signed repository; reply in the thread it was started from; and start legal-request.raise-from-channel.
- Status: unknown; open: q.legal-request-channel-which-agent-reads-and-answers.
- Example legal-request.start-channel-agent.x.one-run-per-ask: Given Slack is connected. When Priya tags the app with "@Clavia we need an NDA with Acme". Then one run of the channel agent starts, with the tools to search the playbooks, the standard clauses and the signed repository, to call the raising, and to reply in the thread; read back: the run's trace lists those tools and no other.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's reply into a channel or a mail fails or times out. What happens?
- **copy**: n/a, nothing is stored.
- **deleted-link**: [legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source](../part-4-requests/legal-request/answer-channel-ask.md) · An archived playbook or a deleted contract is never a source (decided; answered: q.legal-request-channel-a-paper-that-is-gone).
- **empty-input**: [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs](../part-4-requests/legal-request/read-channel-ask.md) · A tag with no words, only a file or only the tag, is asked what the person needs (decided; answered: q.legal-request-channel-an-ask-with-no-words).
- **outside**: [legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread](../part-4-requests/legal-request/start-channel-agent.md) · The agent may search the company's papers, reply in the thread and start the raising, and nothing else (unknown; open: q.legal-request-channel-which-agent-reads-and-answers).
- **outside-must-not-hold**: [legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread](../part-4-requests/legal-request/start-channel-agent.md) · The agent may search the company's papers, reply in the thread and start the raising, and nothing else (unknown; open: q.legal-request-channel-which-agent-reads-and-answers).
- **outside-value**: [legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread](../part-4-requests/legal-request/start-channel-agent.md) · The agent may search the company's papers, reply in the thread and start the raising, and nothing else (unknown; open: q.legal-request-channel-which-agent-reads-and-answers).
- **part-done**: n/a, it writes nothing in the app.
- **read-cap**: [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md). Open question: How much does one answer read? The repository may hold thousands of contracts.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **time**: [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md). Answered question: A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked?
- **who-may**: n/a, started only by the doorway test, never by a person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source](../part-4-requests/legal-request/answer-channel-ask.md) · An archived playbook or a deleted contract is never a source (decided; answered: q.legal-request-channel-a-paper-that-is-gone).
- [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs](../part-4-requests/legal-request/read-channel-ask.md) · A tag with no words, only a file or only the tag, is asked what the person needs (decided; answered: q.legal-request-channel-an-ask-with-no-words).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).

## 10. Open questions on the way

- [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked? If no answer: wait.
- [q.legal-request-channel-a-paper-that-is-gone](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, answered): An answer would rest on a playbook that is archived or a contract that was deleted from the repository. Is it used? If no answer: only published playbooks and documents still in the repository are read; archived and deleted ones are never a source.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: it tries again up to 3 times over a few minutes, then gives up and keeps nothing.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-an-ask-with-no-words](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, answered): A tag arrives with no words, only a file, or only the tag. What does Clavia say? If no answer: it asks what the person needs from legal, and reads their next line.
- [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, open): How much does one answer read? The repository may hold thousands of contracts. If no answer: a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full.
- [q.legal-request-channel-which-agent-reads-and-answers](../part-4-requests/legal-request/start-channel-agent.md) (two-way door, open): Which agent reads and answers in the channels, and with which tools? The app already has the Clavia agent. The platform can deploy an agent to Slack, to Teams through a bot, and to an Outlook or Gmail mailbox, and the deployed agent replies to every message it gets. If no answer: the Clavia agent, deployed to each channel, given tools to search the playbooks, the standard clauses and the signed repository and to call the request run, and instructions holding the rules of the reading and the answer.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
