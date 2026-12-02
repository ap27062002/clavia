---
id: book.answer-legal-request-answer-update-ask
kind: generated
title: What happens when someone does this: Answer an ask for an update in the joined thread with who has the request and its status
status: generated
---

# What happens when: Answer an ask for an update in the joined thread with who has the request and its status

Action `legal-request.answer-update-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/answer-update-ask.md](../part-4-requests/legal-request/answer-update-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Who has it and its status kind on The situations Clavia writes an email for from legal's shared address; the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal; the action Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to.
- **Its own rules:** 18 (18 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). In the thread joined to their request, the person who asked
wants to know how it stands. Clavia replies in the thread with who has the request and its status.
Nothing is added to the request: the ask is not brought in as a reply line
(legal-activity.take-channel-reply). Section 7 of the 2026-11-21 request asks for this.

Since 2026-11-24 the same holds for a request raised from a mail: the requester replies in the mail
thread asking how it stands, and Clavia answers with one email, a plain email in its own words since
2026-12-01 (pm:request-2026-11-24-intake-by-email.md, section 6; dec.2026-12-01.emails-are-plain-and-written-freely).

Since 2026-12-01 a person who asks for their requests, by email, in Slack or in Teams, gets them
listed where they asked (dec.2026-12-01.all-my-requests-is-listed-where-asked,
legal-request.answer-update-ask.r.lists-a-persons-requests). The email that points to Clavia keeps its link,
which opens the request in Clavia and not the requester view (dec.2026-11-24.the-view-in-clavia-email-keeps-its-link,
legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link).

(from [part-4-requests/legal-request/answer-update-ask.md](../part-4-requests/legal-request/answer-update-ask.md))

## 2. Rules it follows

#### legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status · An ask for an update is answered with who has the request and its status
**When** the person who asked wants to know how their request stands, in its joined thread, **the system shall** answer there with who has the request and its status.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies in one plain sentence that Sam has it and it is in negotiation, with no request number; for example: Sam has it, and it's in negotiation.; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.adds-nothing · An ask for an update adds nothing to the request
**When** the person who asked asks for an update in a joined thread, **the system shall** write nothing on the request, and **shall not** bring the ask in as a reply line.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies in one plain sentence that Sam has it and it is in negotiation, with no request number; for example: Sam has it, and it's in negotiation.; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.reads-only-the-joined-request · It reads only the request joined to that thread
**When** an ask for an update is answered, **the system shall** read only the one request whose thread map names that thread, and **shall** say nothing of any other request.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies in one plain sentence that Sam has it and it is in negotiation, with no request number; for example: Sam has it, and it's in negotiation.; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update · An ask for an update is told from an answer for legal by Clavia's reading
**When** the person who asked writes in a joined thread, **the system shall** let Clavia's reading decide whether the line is an ask for an update, which it answers, or an answer for legal, which it passes on to legal-activity.take-channel-reply.
- Status: decided; answered: q.legal-request-channel-what-counts-as-an-ask-for-an-update.
- Example legal-request.answer-update-ask.x.an-answer-and-a-question: Given Sam asked Priya for Acme's draft on RQ-2140. When Priya writes "attached - and where are we on this?" with the Word file of Acme's draft. Then the line is passed on to legal-activity.take-channel-reply, so Sam sees it with the file; read back: RQ-2140's Activity tab holds Priya's line.

#### legal-request.answer-update-ask.r.who-has-it-when-nobody-does · Who has it is the lawyer's first name, or that nobody has picked it up yet, with the status in plain words
**When** Clavia answers an ask for an update, **the system shall** say, in Clavia's own words, who has the request by the lawyer's first name, or, when no lawyer has it, that it is with legal but nobody has picked it up yet, and give its status in plain words from the word legal's list uses. For example: Sam has it, and it's in progress.; It's with legal, but nobody has picked it up yet.
- Status: decided; answered: q.legal-request-channel-who-has-it-when-nobody-does.
- Example legal-request.answer-update-ask.x.nobody-has-it-yet: Given RQ-2160 has no assignee and is New. When Priya asks "any news?" in her direct message with Clavia. Then Clavia replies, naming RQ-2160, that it is with legal but nobody has picked it up yet; read back: RQ-2160's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered · Anybody who asks in the request's thread gets the same status line
**When** an ask for an update in a joined Slack thread, in the replies to a request's Teams post, or in a request's mail thread, comes from anybody but its requester, **the system shall** give them the same one status line as the requester gets, on the deal team or not; no pop-up offers them to the deal team any more (legal-activity.take-channel-reply.r.someone-else-is-always-added).
- Status: decided; answered: q.legal-request-channel-who-else-writes-in-the-thread, q.legal-request-channel-someone-else-asks-for-an-update.
- Example legal-request.answer-update-ask.x.ken-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme. When Ken, who did not ask and is not on RQ-2140's deal team, writes "status?" in the thread. Then Clavia replies with the same kind of sentence, that Sam has it and it is in progress; read back: RQ-2140's Activity tab gains no line from Ken's ask.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies in one plain sentence that Sam has it and it is in negotiation, with no request number; for example: Sam has it, and it's in negotiation.; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.
- Example legal-request.answer-update-ask.x.joe-asks-how-it-stands-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Joe is not on its deal team; Sam has it and it is in Drafting. When Joe replies to everyone "where is this at?". Then one plain email goes reply-all to Kim and Joe, naming RQ-2190 with its status and who has it, and View Request ↗; read back: RQ-2190's Activity tab holds no new line, and Joe is still not on its deal team.

#### legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request · About a request, Clavia says in Slack only what its requester view shows
**When** Clavia replies in Slack, in a channel or in a direct message with Clavia, about an intake request, **the system shall** say only what that request's requester view shows, and **shall** keep everything else about the request inside the app.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-what-legal-noted: Given RQ-2140 came from Priya's thread in #deal-acme; Sam wrote an internal note "their cap is too low, push back". When Priya writes "what does legal think of Acme's cap?" in the thread. Then Clavia replies that it cannot share that in the channel, as not everyone there may see it, with a link to view RQ-2140 in Clavia, and no word of Sam's note; read back: #deal-acme holds nothing of the note, and RQ-2140's Activity holds no new line.

#### legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia · An ask for what the requester view does not show gets a message to view it in Clavia
**If** an ask in Slack wants something of a request that is not on its requester view, **then the system shall** give none of it, and **shall** reply with a message to view it in Clavia instead.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-what-legal-noted: Given RQ-2140 came from Priya's thread in #deal-acme; Sam wrote an internal note "their cap is too low, push back". When Priya writes "what does legal think of Acme's cap?" in the thread. Then Clavia replies that it cannot share that in the channel, as not everyone there may see it, with a link to view RQ-2140 in Clavia, and no word of Sam's note; read back: #deal-acme holds nothing of the note, and RQ-2140's Activity holds no new line.

#### legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says · What the message to view it in Clavia says, and where its link goes
**When** Clavia replies with the message to view it in Clavia, in Slack or Teams, **the system shall** say, in Clavia's own words, that it cannot share that there, giving as the reason, in a channel or a chat with others, that not everyone in it may see it, and that it can be viewed in Clavia, with the words for viewing it in Clavia as the link; for example: I can't share that here, as not everyone in this chat can see it. You can view it in Clavia., or in a direct message or 1:1 chat with Clavia, I can't share that here. You can view it in Clavia.; to the request in Clavia, where the person sees only what their permissions allow, and **shall** give the same link to an asker with no account, who signs in to see whatever they are permitted.
- Status: decided; answered: q.legal-request-channel-what-the-view-in-clavia-message-says, q.legal-request-channel-the-view-in-clavia-link-for-a-sender-with-no-account.
- Example legal-request.answer-update-ask.x.priya-asks-what-legal-noted: Given RQ-2140 came from Priya's thread in #deal-acme; Sam wrote an internal note "their cap is too low, push back". When Priya writes "what does legal think of Acme's cap?" in the thread. Then Clavia replies that it cannot share that in the channel, as not everyone there may see it, with a link to view RQ-2140 in Clavia, and no word of Sam's note; read back: #deal-acme holds nothing of the note, and RQ-2140's Activity holds no new line.
- Example legal-request.answer-update-ask.x.omar-with-no-account-asks-what-legal-noted: Given RQ-2171's requester Omar has no account in the app. When Omar asks in the request's thread what legal wrote about the start date. Then Clavia replies with the message to view it in Clavia and its link to RQ-2171; Omar, with no account, is asked to sign in when he opens it, and then sees only what he is permitted; read back: the thread holds the link and nothing of legal's notes.

#### legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one · How Clavia tells an ask about a request from a general question
**When** an ask in Slack could be about an intake request or a general question — a question about a playbook or a signed contract that names a request, or one asked in a request's joined thread — **the system shall** give none of a request's internal information, such as legal's internal comments or the request's documents as attachments, and reply with the message to view it in Clavia instead; and **shall** answer everything else, a general question about a playbook or a signed contract among it, wherever it is asked.
- Status: decided; answered: q.legal-request-channel-a-request-ask-or-a-general-one.
- Example legal-request.answer-update-ask.x.priya-asks-the-cap-in-rq-2140s-thread: Given RQ-2140 came from Priya's thread in #deal-acme; the signed Acme MSA caps liability at 1x fees. When Priya writes in RQ-2140's thread "what is the liability cap in our signed Acme MSA?". Then Clavia answers that the signed Acme MSA caps liability at 1x fees, since a question about a signed contract is no internal information of RQ-2140; read back: the reply holds no internal comment of legal's and no document of RQ-2140.

#### legal-request.answer-update-ask.r.the-same-in-teams-and-mail · The rule holds in Teams and in mail too
**When** Clavia replies about an intake request in Teams, or in a mail reply from Outlook or Gmail, **the system shall** hold to legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request as in Slack, with the same message to view it in Clavia.
- Status: decided; answered: q.legal-request-channel-which-channels-the-sharing-rule-covers.
- Example legal-request.answer-update-ask.x.kim-asks-by-mail: Given RQ-2175 came from Kim's mail to legal's Gmail mailbox. When Kim replies on the thread "what did legal say about the notice address?". Then Clavia's reply holds only what RQ-2175's requester view shows, and gives the message to view it in Clavia for the rest; read back: the mail thread holds no internal note of legal's.

#### legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email · An ask for an update by mail is answered with one plain email
**When** anybody on the mail, the person who asked or anybody else on it, asks for an update in the mail thread of a request, **the system shall** reply in that thread, to everyone on the mail, with one plain email Clavia writes, naming the request number in its body, with **Status:** and **Assigned to:** bullets, Not assigned yet when nobody has it, and View Request ↗, and **shall** send no passed-on email for it.
- Status: decided.
- Example legal-request.answer-update-ask.x.kim-asks-how-it-stands-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Sam has it and it is in Drafting. When Kim replies in the thread "any news on this?". Then one plain email goes reply-all to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel, naming RQ-2190 and giving **Status:** Drafting and **Assigned to:** Sam, then View Request ↗; no passed-on email is sent; read back: RQ-2190's Activity tab holds no new line, and the mail thread holds the one answer.
- Example legal-request.answer-update-ask.x.joe-asks-how-it-stands-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Joe is not on its deal team; Sam has it and it is in Drafting. When Joe replies to everyone "where is this at?". Then one plain email goes reply-all to Kim and Joe, naming RQ-2190 with its status and who has it, and View Request ↗; read back: RQ-2190's Activity tab holds no new line, and Joe is still not on its deal team.

#### legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link · The email that points to Clavia keeps its link to the request in Clavia
**If** an ask by mail wants something of a request that is not on its requester view, **then the system shall** reply with one plain email, in Clavia's own words, saying it cannot share that by email and that it can be seen in Clavia, with View Request ↗ linking to the request in Clavia, which opens the request in Clavia and not the requester view.
- Status: decided; answered: q.legal-request-mail-the-view-in-clavia-link-in-a-mail.
- Example legal-request.answer-update-ask.x.kim-asks-what-legal-noted-by-mail: Given RQ-2190 was raised from Kim's mail to legal's Gmail mailbox; Sam wrote an internal note on it. When Kim replies "what did legal say about the cap?". Then one plain email says, in Clavia's words, that it cannot share that by email and it can be seen in Clavia, with View Request ↗ linking to RQ-2190 in Clavia, and none of Sam's note; read back: the mail thread holds no words of Sam's note, and RQ-2190's Activity tab holds no new line.
- Example legal-request.answer-update-ask.x.kim-asks-how-it-stands-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Sam has it and it is in Drafting. When Kim replies in the thread "any news on this?". Then one plain email goes reply-all to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel, naming RQ-2190 and giving **Status:** Drafting and **Assigned to:** Sam, then View Request ↗; no passed-on email is sent; read back: RQ-2190's Activity tab holds no new line, and the mail thread holds the one answer.

#### legal-request.answer-update-ask.r.lists-a-persons-requests · A person who asks for their requests gets them listed, each with what the requester view shows
**When** a person asks Clavia for their requests, by email, in Slack or in Teams, **the system shall** list the requests they submitted, each with its number and title and, as its requester view shows them, its status, who has it (Not assigned yet when nobody does) and its due date (Not given when there is none), and nothing the requester view does not show.
- Status: decided.
- Example legal-request.answer-update-ask.x.kim-asks-for-all-her-requests: Given Kim submitted 13 requests, 9 open and 4 done, 2 of them with no due date. When Kim mails legal's mailbox "what are all my requests?". Then one plain email says she has 13 requests and that these are the 10 due soonest, then lists those 10, soonest due first, each under its own bold heading with its number and title, **Status:**, **Assigned to:** and **Due:** bullets and View Request ↗, then View All Requests ↗; had she written "my open requests", only the 9 open ones would be listed, all of them; read back: the list holds no internal note, and no request of anybody else.
- Example legal-request.answer-update-ask.x.omar-has-none: Given Omar has submitted no request. When Omar asks Clavia in his direct message "what are my requests?". Then Clavia replies with one plain message saying he has no requests with legal yet; read back: the Intake list is unchanged.

#### legal-request.answer-update-ask.r.which-requests-are-listed · Which requests go in the list is read from the person's words
**When** a person asks for their requests, **the system shall** read from their words and the context which ones they mean: all of them when they say all, only the open ones when they say open, and so on, as Clavia judges from the message.
- Status: decided.
- Example legal-request.answer-update-ask.x.kim-asks-for-all-her-requests: Given Kim submitted 13 requests, 9 open and 4 done, 2 of them with no due date. When Kim mails legal's mailbox "what are all my requests?". Then one plain email says she has 13 requests and that these are the 10 due soonest, then lists those 10, soonest due first, each under its own bold heading with its number and title, **Status:**, **Assigned to:** and **Due:** bullets and View Request ↗, then View All Requests ↗; had she written "my open requests", only the 9 open ones would be listed, all of them; read back: the list holds no internal note, and no request of anybody else.

#### legal-request.answer-update-ask.r.the-list-is-sorted-and-capped · The list runs soonest due first, shows at most 10, says how many there are and which 10 these are, and ends with View All Requests ↗
**When** Clavia lists a person's requests, **the system shall** sort them by due date, soonest first, with those that have no due date last, and show the first 10; and, when there are more than 10, **shall** say before the list how many there are in all and that these are the 10 due soonest, and end with View All Requests ↗, which opens the Intake list showing the requests they raised, Submitted by them: a link in an email, a button in Slack and Teams.
- Status: decided; answered: q.legal-request-channel-which-page-view-all-requests-opens.
- Example legal-request.answer-update-ask.x.kim-asks-for-all-her-requests: Given Kim submitted 13 requests, 9 open and 4 done, 2 of them with no due date. When Kim mails legal's mailbox "what are all my requests?". Then one plain email says she has 13 requests and that these are the 10 due soonest, then lists those 10, soonest due first, each under its own bold heading with its number and title, **Status:**, **Assigned to:** and **Due:** bullets and View Request ↗, then View All Requests ↗; had she written "my open requests", only the 9 open ones would be listed, all of them; read back: the list holds no internal note, and no request of anybody else.

#### legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked · The list goes where it was asked, even in a Slack or Teams channel
**When** a person asks for their requests, **the system shall** reply where they asked: in the mail thread, in the direct message or 1:1 chat, or in the Slack or Teams channel or thread, where everybody there reads it; in an email each request has its own bold heading, details and View Request ↗; in Slack and Teams several requests go in a box titled Your requests, one in a box titled Your request, each line with its View button, and none in a plain message.
- Status: decided.
- Example legal-request.answer-update-ask.x.kim-asks-for-all-her-requests: Given Kim submitted 13 requests, 9 open and 4 done, 2 of them with no due date. When Kim mails legal's mailbox "what are all my requests?". Then one plain email says she has 13 requests and that these are the 10 due soonest, then lists those 10, soonest due first, each under its own bold heading with its number and title, **Status:**, **Assigned to:** and **Due:** bullets and View Request ↗, then View All Requests ↗; had she written "my open requests", only the 9 open ones would be listed, all of them; read back: the list holds no internal note, and no request of anybody else.
- Example legal-request.answer-update-ask.x.priya-asks-in-deal-acme: Given Priya submitted RQ-2140 and RQ-2133, both open. When Priya writes "@Clavia what are my open requests?" in #deal-acme. Then Clavia replies in #deal-acme with a box titled Your requests, one line for each request with its status, lawyer and due date and a View button; read back: everybody in #deal-acme can read the box.

#### legal-request.answer-update-ask.r.where-the-answer-goes-in-teams · In Teams, the answer goes as a reply to the request's post, or in the 1:1 chat naming the request
**When** the requester asks for an update on a request raised from Teams, by replying to the request's post in a channel or by Teams' Reply on one of Clavia's messages about it in a 1:1 chat (legal-request.route-teams-chat-reply), **the system shall** reply there with who has the request and its status, naming the request in a 1:1 chat, and add nothing to the request.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-in-her-teams-chat: Given RQ-2302 came from Priya's 1:1 chat with Clavia; Sam has it, In progress. When Priya uses Teams' Reply on RQ-2302's card and writes "any update?". Then Clavia replies in the chat, naming RQ-2302, that Sam has it and it is in progress; read back: RQ-2302's Activity holds no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Who has it and its status (kind.intake-mail-template.update-answer): the Who has it and its status kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.update-answer](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is written, so nothing can be copied.
- **deleted-link**: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- **empty-input**: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) · Who has it is the lawyer's first name, or that nobody has picked it up yet, with the status in plain words (decided; answered: q.legal-request-channel-who-has-it-when-nobody-does).
- **outside**: [legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status](../part-4-requests/legal-request/answer-update-ask.md) · An ask for an update is answered with who has the request and its status (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) · Who has it is the lawyer's first name, or that nobody has picked it up yet, with the status in plain words (decided; answered: q.legal-request-channel-who-has-it-when-nobody-does).
- **read-cap**: [legal-request.answer-update-ask.r.the-list-is-sorted-and-capped](../part-4-requests/legal-request/answer-update-ask.md) · The list runs soonest due first, shows at most 10, says how many there are and which 10 these are, and ends with View All Requests ↗ (decided; answered: q.legal-request-channel-which-page-view-all-requests-opens).
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **scope**: [legal-request.answer-update-ask.r.reads-only-the-joined-request](../part-4-requests/legal-request/answer-update-ask.md) · It reads only the request joined to that thread (decided).
- **server-check**: n/a, started only inside the channel connection; nobody calls it from a browser.
- **time**: n/a, it answers with the request as it stands when asked.
- **who-may**: [legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered](../part-4-requests/legal-request/answer-update-ask.md) · Anybody who asks in the request's thread gets the same status line (decided; answered: q.legal-request-channel-who-else-writes-in-the-thread, q.legal-request-channel-someone-else-asks-for-an-update).
- **who-receives**: [legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email](../part-4-requests/legal-request/answer-update-ask.md) · An ask for an update by mail is answered with one plain email (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).

## 10. Open questions on the way

- [q.legal-request-channel-a-request-ask-or-a-general-one](../part-4-requests/legal-request/answer-update-ask.md) (one-way door, answered): Your revised words keep general questions about playbooks and signed contracts unchecked, and hold questions about an intake request to what its requester view shows. How does Clavia tell them apart when a general question names a request, or is asked in a request's joined thread? If no answer: wait.
- [q.legal-request-channel-a-thread-whose-request-is-gone](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The asker writes in a thread whose request was deleted. What happens? If no answer: wait.
- [q.legal-request-channel-someone-else-asks-for-an-update](../part-4-requests/legal-request/answer-update-ask.md) (one-way door, answered): Since 2026-11-28 a reply from somebody other than the requester is always added to the request, and the deal-team pop-up is gone. Before, somebody off the deal team who asked for an update in the thread was not answered unless legal added them. Now, when somebody other than the requester asks "any update?" in the request's thread, are they told who has it and its status? The thread is in a channel they can already read. If no answer: wait.
- [q.legal-request-channel-the-view-in-clavia-link-for-a-sender-with-no-account](../part-4-requests/legal-request/answer-update-ask.md) (one-way door, answered): A sender with no account in the app cannot open a link into Clavia. On 2026-11-21 you chose that such a sender gets the request-created message with no link. What does that sender get with the message to view it in Clavia? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-which-channels-the-sharing-rule-covers](../part-4-requests/legal-request/answer-update-ask.md) (one-way door, answered): Your heading is "What Clavia shares in Slack", and your words say confidential information for an intake request "never leaves the app". Does the same rule hold when Clavia replies about a request in Teams, and in a mail reply from Outlook or Gmail, where a reply-all can reach people outside the company? If no answer: wait.
- [q.legal-request-channel-who-else-writes-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): A joined thread is in a channel, and other people write in it too. Whose lines come into the request? If no answer: wait.
- [q.legal-request-mail-the-view-in-clavia-link-in-a-mail](../part-4-requests/legal-request/answer-update-ask.md) (one-way door, answered): An ask by mail for something the requester view does not show gets the message to view it in Clavia, with a link to the request in Clavia for every asker (Nishtha Sharma, 2026-11-23). Aashima Chopra's 2026-11-24 request says the request-created email is the only email in the thread with a link to the requester view, and that every email is made from one of its templates. Does the email keep its link, and which template is it made from? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-what-counts-as-an-ask-for-an-update](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): The person who asked writes in their joined thread. How is an ask for an update told from an answer for legal, which comes into the request? If no answer: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply.
- [q.legal-request-channel-what-the-view-in-clavia-message-says](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): When somebody asks in Slack for something about a request that its requester view does not show, they get "a message to view in clavia". What does it say, word for word, and what does its link open? If no answer: This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow (your first version's words).
- [q.legal-request-channel-which-page-view-all-requests-opens](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): View All Requests ↗ opens a person's list of their requests in Clavia. The book has no page that lists a requester's own requests: the Intake list is legal's, and the requester view shows one request. Which page does the link open? If no answer: the Intake list with Submitted by: the person, for somebody who may open it, and their requester view list once one exists.
- [q.legal-request-channel-who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): Clavia answers an ask for an update with who has the request and its status. What does it say when nobody in legal has it, or Clavia has it, and in which words is the status given? If no answer: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
