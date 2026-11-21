---
id: book.answer-legal-request-answer-channel-ask
kind: generated
title: What happens when someone does this: Answer a general ask in the thread, and ask whether it did
status: generated
---

# What happens when: Answer a general ask in the thread, and ask whether it did

Action `legal-request.answer-channel-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/answer-channel-ask.md](../part-4-requests/legal-request/answer-channel-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Read a channel ask, say what it is, and wait for the person to let it stand.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). When the reading finds a general ask, Clavia answers it in the
thread it was asked in. It answers from the company's playbooks, its standard clauses and the signed
repository, and from nothing else. Then it asks whether the answer did what the person needed. Only
the person saying no, within seven days, turns it into a request. The ask and its answer are kept as
a record on the backend that no screen in the app shows
(legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen).

(from [part-4-requests/legal-request/answer-channel-ask.md](../part-4-requests/legal-request/answer-channel-ask.md))

## 2. Rules it follows

#### legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did · A general ask is answered in the thread, and the person is asked whether that did
**When** the reading finds a general ask, **the system shall** answer it in the thread it was asked in, and **shall** end the answer by asking whether it did what the person needed, with a button under the answer for saying it did not (legal-request.answer-channel-ask.r.what-counts-as-a-no).
- Status: decided.
- Example legal-request.answer-channel-ask.x.payment-terms: Given the playbook "Sales MSA" says our standard payment term is 30 days. When Priya tags the app with "what is our standard payment term?". Then Clavia answers in the thread "Our standard is 30 days (Sales MSA playbook). Did this do what you needed?"; read back: no record of the app holds the question or the answer, and the Intake list is unchanged.

#### legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers · An answer rests on the playbooks, the standard clauses and the signed repository only
**When** Clavia answers a general ask, **the system shall** draw the answer only from the company's playbooks, its standard clauses and its signed contracts, and from nothing else.
- Status: decided.
- Example legal-request.answer-channel-ask.x.what-the-acme-contract-says: Given the signed Acme MSA caps liability at 1x fees; Dan is a Slack guest with no platform user, in #deal-acme with 14 others. When Dan tags the app with "what is the liability cap in our Acme contract?". Then Clavia answers in #deal-acme "The signed Acme MSA caps liability at 1x fees."; nobody is asked whether Dan may see that contract; read back: the 14 others in #deal-acme can read the answer in the thread.
- Example legal-request.answer-channel-ask.x.not-in-our-papers: Given no playbook, standard clause or signed contract talks about export controls. When Priya asks "do export rules apply to our Brazil deal?". Then Clavia says "I can't answer this from our playbooks or contracts. Raise it as a request?"; read back: the Intake list shows no request until Priya says yes.

#### legal-request.answer-channel-ask.r.when-nothing-covers-the-ask · When no paper of the company covers the ask, Clavia says so and offers a request
**When** none of the playbooks, standard clauses or signed contracts covers a general ask, **the system shall** say in the thread that it cannot answer from the company's papers, and ask whether to raise it as a request.
- Status: decided; answered: q.legal-request-channel-when-nothing-covers-the-ask.
- Example legal-request.answer-channel-ask.x.not-in-our-papers: Given no playbook, standard clause or signed contract talks about export controls. When Priya asks "do export rules apply to our Brazil deal?". Then Clavia says "I can't answer this from our playbooks or contracts. Raise it as a request?"; read back: the Intake list shows no request until Priya says yes.

#### legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source · An archived playbook or a deleted contract is never a source
**When** Clavia answers a general ask, **the system shall** never draw on a playbook that is archived or a document that was deleted from the repository.
- Status: decided; answered: q.legal-request-channel-a-paper-that-is-gone.
- Example legal-request.answer-channel-ask.x.an-archived-playbook: Given the playbook "Old Sales MSA" says payment is 60 days and is archived; no live playbook or signed contract talks about payment terms. When Priya asks "what is our standard payment term?". Then Clavia does not quote the archived playbook, and says it cannot answer from the company's papers and asks whether to raise it as a request; read back: no answer in the thread names Old Sales MSA.

#### legal-request.answer-channel-ask.r.no-check-on-who-hears · Nothing is checked before an answer says what a signed contract says
**When** an answer draws on a signed contract, **the system shall** give it in the thread it was asked in, whoever asked and whoever else is in the channel, with no check of who may open that contract in the app.
- Status: decided.
- Example legal-request.answer-channel-ask.x.what-the-acme-contract-says: Given the signed Acme MSA caps liability at 1x fees; Dan is a Slack guest with no platform user, in #deal-acme with 14 others. When Dan tags the app with "what is the liability cap in our Acme contract?". Then Clavia answers in #deal-acme "The signed Acme MSA caps liability at 1x fees."; nobody is asked whether Dan may see that contract; read back: the 14 others in #deal-acme can read the answer in the thread.

#### legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen · An answered ask is kept on the backend and shown nowhere
**When** a general ask has been answered, **the system shall** keep the ask and its answer as a record on the backend, and **shall not** show that record anywhere in the app, so nobody in legal learns the exchange happened from any screen.
- Status: decided.
- Example legal-request.answer-channel-ask.x.payment-terms: Given the playbook "Sales MSA" says our standard payment term is 30 days. When Priya tags the app with "what is our standard payment term?". Then Clavia answers in the thread "Our standard is 30 days (Sales MSA playbook). Did this do what you needed?"; read back: no record of the app holds the question or the answer, and the Intake list is unchanged.

#### legal-request.answer-channel-ask.r.silence-closes-it · Silence leaves the ask closed, and saying it did not do raises a request
**When** the person says in the thread that the answer did not do, **the system shall** start legal-request.raise-from-channel, unless the seven days of legal-request.answer-channel-ask.r.a-few-days-then-cold have passed; and **while** nobody says so, **the system shall** raise nothing.
- Status: decided.
- Example legal-request.answer-channel-ask.x.nobody-replies: Given Clavia answered Priya and asked "Did this do what you needed?". When nobody replies for two weeks. Then nothing is raised; read back: the Intake list shows no request from that thread.
- Example legal-request.answer-channel-ask.x.it-did-not-do: Given Clavia answered Priya on Monday and asked "Did this do what you needed?". When Priya replies "no, I need someone to look at their version" on Tuesday. Then legal-request.raise-from-channel starts for Priya's ask; read back: the Intake list shows a new request from Slack with Priya as the submitter.

#### legal-request.answer-channel-ask.r.what-counts-as-a-no · Saying it did not do is a plain no, or a press of the button under the answer, from the person who asked
**When** the person who asked writes in the thread a plain no to "did this do?", read by Clavia, or presses the button under the answer, **the system shall** count it as the answer not having done; a line or a press from anybody else **shall** not count.
- Status: decided; answered: q.legal-request-channel-what-counts-as-a-no.
- Example legal-request.answer-channel-ask.x.somebody-else-says-no: Given Clavia answered Priya's ask in #deal-acme. When Omar, who did not ask, replies "no, that is wrong" and presses the button under the answer. Then nothing is raised; read back: the Intake list shows no request from that thread.

#### legal-request.answer-channel-ask.r.a-few-days-then-cold · A no after seven days starts a fresh ask, not the old one
**When** the person says the answer did not do more than seven days after Clavia asked, **the system shall** treat it as a fresh ask and read it again, and **shall not** raise the old one.
- Status: decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered.
- Example legal-request.answer-channel-ask.x.a-no-ten-days-later: Given Clavia answered Priya on 1 March and asked "Did this do?"; the window is seven days. When Priya replies "no" on 11 March. Then the old answer is not raised; Clavia reads Priya's line as a fresh ask; read back: no request is made until Priya lets the new reading stand.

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
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source](../part-4-requests/legal-request/answer-channel-ask.md) · An archived playbook or a deleted contract is never a source (decided; answered: q.legal-request-channel-a-paper-that-is-gone).
- **empty-input**: [legal-request.answer-channel-ask.r.when-nothing-covers-the-ask](../part-4-requests/legal-request/answer-channel-ask.md) · When no paper of the company covers the ask, Clavia says so and offers a request (decided; answered: q.legal-request-channel-when-nothing-covers-the-ask).
- **outside**: [legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did](../part-4-requests/legal-request/answer-channel-ask.md) · A general ask is answered in the thread, and the person is asked whether that did (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: n/a, every value it sends is read from the company's own papers at the time of the answer; nothing is fixed.
- **part-done**: n/a, it writes nothing in the app; a run that stops leaves only what it already wrote in the thread.
- **read-cap**: [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md). Open question: How much does one answer read? The repository may hold thousands of contracts.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **scope**: [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md). Open question: How much does one answer read? The repository may hold thousands of contracts.
- **server-check**: n/a, the PM ruled that nothing is checked before an answer, so there is no refusal to make on the server.
- **time**: [legal-request.answer-channel-ask.r.a-few-days-then-cold](../part-4-requests/legal-request/answer-channel-ask.md) · A no after seven days starts a fresh ask, not the old one (decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered).
- **who-may**: [legal-request.answer-channel-ask.r.no-check-on-who-hears](../part-4-requests/legal-request/answer-channel-ask.md) · Nothing is checked before an answer says what a signed contract says (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).

## 10. Open questions on the way

- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-when-nothing-covers-the-ask](../part-4-requests/legal-request/answer-channel-ask.md) (one-way door, answered): A general ask is not covered by any playbook, standard clause or signed contract. What does Clavia say? If no answer: wait.
- [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked? If no answer: wait.
- [q.intake-channels-how-many-days-is-a-few](../part-4-requests/feature-intake-channels.md) (two-way door, answered): An answered ask can be rejected for a few days and not after. How many days? If no answer: seven, so a working week covers somebody who asked on a Friday and read it on the Monday.
- [q.legal-request-channel-a-paper-that-is-gone](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, answered): An answer would rest on a playbook that is archived or a contract that was deleted from the repository. Is it used? If no answer: only published playbooks and documents still in the repository are read; archived and deleted ones are never a source.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: it tries again up to 3 times over a few minutes, then gives up and keeps nothing.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, open): How much does one answer read? The repository may hold thousands of contracts. If no answer: a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full.
- [q.legal-request-channel-what-counts-as-a-no](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, answered): What counts as saying the answer did not do, and from whom? If no answer: any plain no from the person who asked, read by Clavia, and nobody else's line counts.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
