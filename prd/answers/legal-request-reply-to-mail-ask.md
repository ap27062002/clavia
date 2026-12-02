---
id: book.answer-legal-request-reply-to-mail-ask
kind: generated
title: What happens when someone does this: Reply to a mail ask first, by its kind, and raise it once the sender confirms
status: generated
---

# What happens when: Reply to a mail ask first, by its kind, and raise it once the sender confirms

Action `legal-request.reply-to-mail-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/reply-to-mail-ask.md](../part-4-requests/legal-request/reply-to-mail-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Mail is the same shape as the channels. A mail to legal's
mailbox is read as in legal-request.read-channel-ask. A reply goes back first, in the same mail
thread, and what it says depends on the kind of ask. The request waits on the sender confirming by
a reply mail. Then legal-request.raise-from-mail raises it with source outlook or gmail, holding
the details of the kind it read.

**Two 2026-11-23 requests touch mail without changing this page's rules.** A tag of the requester by
legal goes out as a reply on this same mail thread, with the people tagged in CC; that send is
legal-activity.send-reply-to-channel, and it is reply-all, as this page's own reply is
(legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to). What Clavia may say about a
request holds in a mail reply as in Slack (legal-request.answer-update-ask.r.the-same-in-teams-and-mail),
so a reply-all about a request holds only what its requester view shows.

**Mail asks first too.** Nishtha Sharma's choice of 2026-11-25 named Slack and Teams; on 2026-11-27
she added mail (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). See
legal-request.ask-for-missing-details.r.mail-asks-too.

**Aashima Chopra's request of 2026-11-24 keeps this page's rules.** It said a mail raises at once,
with no confirm, and that every mail asking for something raises a request. She answered in chat the
same day to keep both as they are here (q.legal-request-mail-raises-with-no-confirm,
q.legal-request-mail-a-question-is-raised-not-answered). What her request adds is what the raised
request holds (legal-request.raise-from-mail), an ask for details when a mail says nothing
(legal-request.ask-for-mail-details), the turn-away of a mail that is not a legal matter
(legal-request.turn-away-mail), and the "request created" mail
(legal-request.post-request-created-message).

(from [part-4-requests/legal-request/reply-to-mail-ask.md](../part-4-requests/legal-request/reply-to-mail-ask.md))

## 2. Rules it follows

#### legal-request.reply-to-mail-ask.r.replies-first-by-kind · A mail ask gets a reply first, and what it says depends on the kind of ask
**When** a mail ask arrives, **the system shall** read it as a channel ask is read, and reply first in the same mail thread, the reply decided by the kind of ask, before anything is raised.
- Status: decided.
- Example legal-request.reply-to-mail-ask.x.a-question-by-mail: Given legal@acme.example is legal's connected mailbox; the Sales MSA playbook says 30 days. When Omar mails legal@acme.example "what is our standard payment term?". Then Omar gets a reply in the same mail thread "Our standard is 30 days (Sales MSA playbook). Did this do? Reply no to raise it as a request."; read back: the Intake list shows no new request.
- Example legal-request.reply-to-mail-ask.x.an-msa-by-mail: Given legal@acme.example is legal's connected mailbox, on Outlook. When Omar mails "please review the attached Globex MSA, it is their paper, no due date", gets the reply "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request.", and replies "yes". Then a request is raised with source outlook, where legal@acme.example, and Omar as the submitter; Omar gets a reply with the request's number and a link; read back: the Intake list shows the request with Source Outlook.

#### legal-request.reply-to-mail-ask.r.what-each-reply-says · A general ask gets the answer; an agreement gets the reading and a question
**When** Clavia replies to a mail ask, **the system shall** send a general ask the answer, leading with it, each of several questions under its own bold heading in the order asked, the source linked or attached when Clavia has it, with "Did this do? Reply no to raise it as a request.", and an agreement or a negotiation the reading, with "Reply yes to raise it as a request.", once it holds what a contract request needs; until then the reply is the ask for what is missing (legal-request.ask-for-missing-details.r.mail-asks-too, dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).
- Status: decided; answered: q.legal-request-mail-a-question-is-raised-not-answered.
- Example legal-request.reply-to-mail-ask.x.a-question-by-mail: Given legal@acme.example is legal's connected mailbox; the Sales MSA playbook says 30 days. When Omar mails legal@acme.example "what is our standard payment term?". Then Omar gets a reply in the same mail thread "Our standard is 30 days (Sales MSA playbook). Did this do? Reply no to raise it as a request."; read back: the Intake list shows no new request.
- Example legal-request.reply-to-mail-ask.x.an-msa-by-mail: Given legal@acme.example is legal's connected mailbox, on Outlook. When Omar mails "please review the attached Globex MSA, it is their paper, no due date", gets the reply "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request.", and replies "yes". Then a request is raised with source outlook, where legal@acme.example, and Omar as the submitter; Omar gets a reply with the request's number and a link; read back: the Intake list shows the request with Source Outlook.

#### legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal · A general question Clavia cannot fully answer, or that needs legal judgement on a case, is offered to legal, not guessed
**When** a general ask by mail asks something the playbooks, standard clauses and signed contracts do not cover, or cover only in part, **the system shall** say so in one line, with no guess, and offer to raise it with legal; and **when** it needs legal judgement on a specific case, such as whether a clause is acceptable, **shall** not answer it and offer to raise a request; in neither case **shall** it raise one unless the person asks.
- Status: decided.
- Example legal-request.reply-to-mail-ask.x.is-this-clause-ok: Given Ken (ken@acme.example) is in the company. When Ken mails legal@acme.example "Is clause 7 of the attached Northwind order form acceptable for us?". Then Clavia does not say whether clause 7 is acceptable; its plain email says this needs a lawyer to look at the case and offers to raise it with legal; read back: the Intake list shows no new request until Ken asks for one.

#### legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply · The request is raised when the sender confirms in a reply mail
**When** the sender replies in the same mail thread confirming the ask, **the system shall** start legal-request.raise-from-mail, with the mail thread's handles as the thread.
- Status: decided; answered: q.legal-request-mail-raises-with-no-confirm.
- Example legal-request.reply-to-mail-ask.x.an-msa-by-mail: Given legal@acme.example is legal's connected mailbox, on Outlook. When Omar mails "please review the attached Globex MSA, it is their paper, no due date", gets the reply "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request.", and replies "yes". Then a request is raised with source outlook, where legal@acme.example, and Omar as the submitter; Omar gets a reply with the request's number and a link; read back: the Intake list shows the request with Source Outlook.

#### legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail · The reply goes to everyone on the mail, as reply-all
**When** Clavia replies to a mail ask, **the system shall** reply to everyone on the mail, as reply-all, so the people on To and Cc get Clavia's reading or answer too.
- Status: decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to.
- Example legal-request.reply-to-mail-ask.x.a-supplier-on-copy: Given Omar mails a supplier and copies legal@acme.example. When Clavia replies to the ask. Then the reply goes to Omar and to the supplier, as reply-all; read back: the supplier's mail thread holds Clavia's reply from legal@acme.example.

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
- **empty-input**: [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs](../part-4-requests/legal-request/read-channel-ask.md) · A tag with no words, only a file or only the tag, is asked what the person needs (decided; answered: q.legal-request-channel-an-ask-with-no-words).
- **outside**: [legal-request.reply-to-mail-ask.r.replies-first-by-kind](../part-4-requests/legal-request/reply-to-mail-ask.md) · A mail ask gets a reply first, and what it says depends on the kind of ask (decided).
- **outside-must-not-hold**: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).
- **outside-value**: n/a, the reply goes to the sender's own address, read from the mail, and its words are read from the company's papers.
- **part-done**: n/a, it writes nothing in the app.
- **read-cap**: [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md). Open question: How much does one answer read? The repository may hold thousands of contracts.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **server-check**: n/a, no one is refused; an ask from any sender is taken, and the run is started only by the mailbox connection.
- **time**: [legal-request.answer-channel-ask.r.a-few-days-then-cold](../part-4-requests/legal-request/answer-channel-ask.md) · A no after seven days starts a fresh ask, not the old one (decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered).
- **who-may**: [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).
- **who-receives**: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source](../part-4-requests/legal-request/answer-channel-ask.md) · An archived playbook or a deleted contract is never a source (decided; answered: q.legal-request-channel-a-paper-that-is-gone).
- [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs](../part-4-requests/legal-request/read-channel-ask.md) · A tag with no words, only a file or only the tag, is asked what the person needs (decided; answered: q.legal-request-channel-an-ask-with-no-words).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- [legal-request.answer-channel-ask.r.a-few-days-then-cold](../part-4-requests/legal-request/answer-channel-ask.md) · A no after seven days starts a fresh ask, not the old one (decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered).
- [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).

## 10. Open questions on the way

- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-what-a-mail-reply-says](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): The PM said a mail reply depends on the request type. What does each reply say? If no answer: wait.
- [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked? If no answer: wait.
- [q.legal-request-channel-who-the-mail-reply-goes-to](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): A mail ask often has other people on To and Cc, some outside the company. Who gets Clavia's reply? If no answer: wait.
- [q.legal-request-mail-a-question-is-raised-not-answered](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): Your request says every mail that asks for something raises a request, so a question by mail would be raised, not answered. Today a general ask by mail is answered first, and raised only when the sender says the answer did not do. Which holds? If no answer: wait.
- [q.legal-request-mail-raises-with-no-confirm](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): Your request of 2026-11-24 says a mail that says what is needed raises the request straight away, and Clavia does not wait for the person to confirm. Today a mail gets a reply first, by the kind of ask, and the request is raised only when the sender confirms by reply (Apoorva Ankit). Which holds? If no answer: wait.
- [q.intake-channels-how-many-days-is-a-few](../part-4-requests/feature-intake-channels.md) (two-way door, answered): An answered ask can be rejected for a few days and not after. How many days? If no answer: seven, so a working week covers somebody who asked on a Friday and read it on the Monday.
- [q.legal-request-channel-a-paper-that-is-gone](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, answered): An answer would rest on a playbook that is archived or a contract that was deleted from the repository. Is it used? If no answer: only published playbooks and documents still in the repository are read; archived and deleted ones are never a source.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-an-ask-with-no-words](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, answered): A tag arrives with no words, only a file, or only the tag. What does Clavia say? If no answer: it asks what the person needs from legal, and reads their next line.
- [q.legal-request-channel-how-much-the-answer-reads](../part-4-requests/legal-request/answer-channel-ask.md) (two-way door, open): How much does one answer read? The repository may hold thousands of contracts. If no answer: a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
