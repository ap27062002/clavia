---
id: book.answer-legal-request-read-channel-ask
kind: generated
title: What happens when someone does this: Read a channel ask, say what it is, and wait for the person to let it stand
status: generated
---

# What happens when: Read a channel ask, say what it is, and wait for the person to let it stand

Action `legal-request.read-channel-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/read-channel-ask.md](../part-4-requests/legal-request/read-channel-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). The reading. legal-request.notice-channel-ask hands it a message
that came through a doorway. It has the sender matched to a user (legal-request.match-channel-sender), and in legal's own channel it first asks
whether the message was for legal. Then it reads which kind of ask it is: an agreement or a
negotiation, or a general ask. It says in the thread what it read, and waits. Nothing is raised here.

- An agreement or a negotiation that leaves out what a contract request needs is first asked for it
  in the thread (legal-request.ask-for-missing-details).
- An agreement or a negotiation that the person lets stand goes to legal-request.raise-from-channel.
- A general ask goes to legal-request.answer-channel-ask.
- A reading the words do not plainly pick asks the person which it is.

**What a reply may hold may narrow further.** Nishtha Sharma's 2026-11-23 request keeps out of Slack
anything about an intake request that its requester view does not show, with a message to view it in
Clavia instead (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).
legal-request.read-channel-ask.r.what-a-reply-must-not-hold stands beside it unchanged.

(from [part-4-requests/legal-request/read-channel-ask.md](../part-4-requests/legal-request/read-channel-ask.md))

## 2. Rules it follows

#### legal-request.read-channel-ask.r.legals-own-channel-asks-first · In legal's own channel, the first reply asks only whether the message was for legal
**When** a message arrives in legal's own channel, in Slack or in legal's own Teams channel, named by a Legal Admin, **the system shall** reply in a thread under it asking only whether the message was for legal, and **shall** read which kind of ask it is once somebody in that thread says yes.
- Status: decided.
- Example legal-request.read-channel-ask.x.chatter-in-ask-legal: Given #ask-legal is legal's own channel. When Omar writes "thanks all" in #ask-legal. Then Clavia replies in a thread under it "Was this for legal?"; nobody answers, so nothing else happens; read back: the Intake list shows no new request, and the thread holds one reply.
- Example legal-request.read-channel-ask.x.yes-it-was-for-legal: Given #ask-legal is legal's own channel; Clavia asked "Was this for legal?" under Omar's message "need the Globex MSA reviewed". When Omar replies "yes". Then Clavia reads it as an agreement to review, the Globex MSA, and before this goes to legal asks whether it is our paper or Globex's and whether there is a due date (legal-request.ask-for-missing-details); read back: the thread now holds the question and that ask, and still no request.

#### legal-request.read-channel-ask.r.reads-which-kind-of-ask · The first step is to tell an agreement or a negotiation from a general ask
**When** an ask is read, **the system shall** decide first whether it is an agreement or a negotiation, or a general ask, and **shall** let that one reading decide what happens next.
- Status: decided.
- Example legal-request.read-channel-ask.x.an-nda-is-read-as-an-agreement: Given Slack is connected. When Priya tags the app with "@Clavia we need an NDA with Acme". Then Clavia replies with what it read, an NDA with Acme, and before this goes to legal asks whether it is our paper or Acme's and whether there is a due date (legal-request.ask-for-missing-details); nothing is raised, and nothing is answered; read back: the Intake list shows no request for Acme until Priya says yes.
- Example legal-request.read-channel-ask.x.a-question-is-read-as-general: Given Slack is connected. When Priya tags the app with "@Clavia what is our standard payment term?". Then Clavia says it read a general ask, and the answer follows (legal-request.answer-channel-ask); read back: the Intake list shows no new request.

#### legal-request.read-channel-ask.r.an-unsure-reading-asks · When the words do not plainly pick one, Clavia asks which it is
**When** the words of an ask do not plainly pick an agreement or a general ask, **the system shall** ask the person which it is and do neither until they say, the same way a chat turn asks when a typed ask does not plainly pick a flow.
- Status: decided.
- Example legal-request.read-channel-ask.x.legal-will-have-to-look: Given Slack is connected. When Priya writes "@Clavia legal will have to look at this". Then Clavia asks "Is this an agreement for legal to work on, or a question?"; nothing is raised and nothing is answered; read back: the thread holds the question and no answer.

#### legal-request.read-channel-ask.r.says-what-it-read-and-waits · On every doorway, Clavia says what it read and waits
**When** Clavia has read an ask, on any doorway, **the system shall** say in the thread what it read and wait, and **shall** make no request until the person has seen the reading and let it stand, or changed it.
- Status: decided.
- Example legal-request.read-channel-ask.x.an-nda-is-read-as-an-agreement: Given Slack is connected. When Priya tags the app with "@Clavia we need an NDA with Acme". Then Clavia replies with what it read, an NDA with Acme, and before this goes to legal asks whether it is our paper or Acme's and whether there is a due date (legal-request.ask-for-missing-details); nothing is raised, and nothing is answered; read back: the Intake list shows no request for Acme until Priya says yes.
- Example legal-request.read-channel-ask.x.the-person-changes-the-reading: Given Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?" in Lena's direct message. When Lena replies "no, it is just a question about NDAs". Then the reading changes to a general ask, and Clavia answers it; read back: the Intake list shows no request for Acme.

#### legal-request.read-channel-ask.r.where-the-waiting-is-remembered · What the reading is waiting on is read back from the thread itself
**While** a reading waits on the person, **the system shall** keep what it is waiting on as a record on the backend — the channel thread, Clavia's own last reply in it and that reply's time — and **shall not** show that record anywhere in the app.
- Status: decided.
- Example legal-request.read-channel-ask.x.the-person-answers-the-next-day: Given Clavia asked Priya "Raise it as a request?" on Monday at 10:00. When Priya replies "yes" on Tuesday at 09:00. Then the run reads Clavia's Monday reply from the thread and knows what the yes is for; read back: the request is raised, and no row of the app held the Monday reply.

#### legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind · A reading the person changes goes on as the kind they named
**When** the person says in words that the reading is wrong and names the other kind, **the system shall** go on as that kind: answer it when they say it is a question, and ask "Raise it as a request?" when they say it is an agreement.
- Status: decided; answered: q.legal-request-channel-how-a-reading-is-changed.
- Example legal-request.read-channel-ask.x.the-person-changes-the-reading: Given Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?" in Lena's direct message. When Lena replies "no, it is just a question about NDAs". Then the reading changes to a general ask, and Clavia answers it; read back: the Intake list shows no request for Acme.

#### legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs · A tag with no words, only a file or only the tag, is asked what the person needs
**When** a message tags Clavia with no words, with only a file or with nothing else at all, **the system shall** offer no options, ask what the person needs from legal, and **shall** read their next line as the ask.
- Status: decided; answered: q.legal-request-channel-an-ask-with-no-words.
- Example legal-request.read-channel-ask.x.only-a-file: Given Slack is connected, and the app is in #deal-acme. When Priya tags Clavia with acme-nda.docx and no words. Then Clavia asks what Priya needs from legal, and reads her next line as the ask; read back: the Intake list shows no new request.

#### legal-request.read-channel-ask.r.what-a-reply-must-not-hold · What a reply Clavia posts must never hold
**When** Clavia posts a reply into a channel thread or a mail, **the system shall** put in it no internal link other than the request's own link, no other request's number or words, and no note written inside legal, and **shall** give a reading as no more than the reading, in one short message.
- Status: decided; answered: q.legal-request-channel-what-a-reply-must-not-hold.
- Example legal-request.read-channel-ask.x.a-reply-holds-only-the-reading: Given Priya already has RQ-2133 open with Acme, and Sam wrote an internal note on it. When Priya tags Clavia in #deal-acme with "Acme sent their NDA, can legal review it?". Then Clavia replies with its reading only, in one short message, naming no other request and quoting no note; read back: the thread's reply holds no RQ-2133 and no link but the one a raised request gets.

#### legal-request.read-channel-ask.r.which-replies-go-in-a-box · In Slack, a reply goes in a box only when it has something to act on or scan
**When** Clavia posts a message in Slack, **the system shall** put it in a box only when it has buttons, fields listed one per line as Field: value, a table, a header or an input, and **shall** post every other message, sentences only, as a plain message with no box, even with a bold first line or a source line.
- Status: decided.
- Example legal-request.read-channel-ask.x.a-box-and-a-plain-line: Given RQ-2140 was raised from Priya's thread in #deal-acme and is assigned to Sam. When Clavia posts RQ-2140's request-created message, and later Sam moves RQ-2140 to In progress. Then the request-created message is a box titled RQ-2140 created, with its fields one per line and View in Clavia; the status change is one plain line, "RQ-2140 is now in progress with Sam.", with no box and no bold; read back: Priya's thread shows the box once and the plain line once, and no box title ends in an ellipsis.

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
- **deleted-link**: [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md). Answered question: A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked?
- **empty-input**: [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs](../part-4-requests/legal-request/read-channel-ask.md) · A tag with no words, only a file or only the tag, is asked what the person needs (decided; answered: q.legal-request-channel-an-ask-with-no-words).
- **input-while-busy**: [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md). Answered question: A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked?
- **outside**: [legal-request.read-channel-ask.r.says-what-it-read-and-waits](../part-4-requests/legal-request/read-channel-ask.md) · On every doorway, Clavia says what it read and waits (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.match-channel-sender.r.how-the-address-is-found](../part-4-requests/legal-request/match-channel-sender.md) · The address is asked of the channel for the sender (unknown; open: q.legal-request-channel-how-the-sender-is-matched).
- **part-done**: n/a, it writes nothing in the app; a run that stops leaves only the replies already in the thread.
- **read-cap**: n/a, it reads one thread, and only Clavia's own last reply in it.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **server-check**: n/a, no one is refused; the PM ruled that an ask from any sender is taken, and the run is started only by the channel connector.
- **time**: [legal-request.read-channel-ask.r.where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) · What the reading is waiting on is read back from the thread itself (decided).
- **who-may**: [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.match-channel-sender.r.how-the-address-is-found](../part-4-requests/legal-request/match-channel-sender.md) · The address is asked of the channel for the sender (unknown; open: q.legal-request-channel-how-the-sender-is-matched).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).

## 10. Open questions on the way

- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked? If no answer: wait.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: it tries again up to 3 times over a few minutes, then gives up and keeps nothing.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-an-ask-with-no-words](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, answered): A tag arrives with no words, only a file, or only the tag. What does Clavia say? If no answer: it asks what the person needs from legal, and reads their next line.
- [q.legal-request-channel-how-a-reading-is-changed](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, answered): The person may change what Clavia read. How do they change it, and what happens next? If no answer: they say the other kind in words, and Clavia goes on as that kind.
- [q.legal-request-channel-how-the-sender-is-matched](../part-4-requests/legal-request/match-channel-sender.md) (two-way door, open): The channel gives a handle, not an address. How is the address found? The platform can look up a Slack user's profile and a Teams channel member's email. If no answer: ask the channel for the handle's profile email each time an ask is read, and keep a name only when it gives none.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
