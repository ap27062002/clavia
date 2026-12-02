---
id: book.answer-legal-request-raise-from-channel
kind: generated
title: What happens when someone does this: Raise a request from a channel ask, and reply in the thread with its number and link
status: generated
---

# What happens when: Raise a request from a channel ask, and reply in the thread with its number and link

Action `legal-request.raise-from-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/raise-from-channel.md](../part-4-requests/legal-request/raise-from-channel.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Read a channel ask, say what it is, and wait for the person to let it stand; the action Answer a general ask in the thread, and ask whether it did; the action Ask in the thread for what a contract request is missing, before the confirm.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 16 (12 decided, 4 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-request.l.submitter → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). The raising. It starts when the person who asked lets an
agreement reading stand, or says a general answer did not do. A confirmed mail ask is raised by
legal-request.raise-from-mail since the request of 2026-11-24, with the same rules as here. It calls the
run every request is made by, legal-intake-settings.legal-intake-create-request, as actor.channel,
so the request is an ordinary one: a number, a type, routing, a due date and a thread. It says where
the ask came from. Then it replies in the thread with the request's number and a link, and the
thread stays joined to the request.

When the same person asked the same thing a short while ago, it joins that request instead
(legal-request.join-channel-ask).

(from [part-4-requests/legal-request/raise-from-channel.md](../part-4-requests/legal-request/raise-from-channel.md))

## 2. Rules it follows

#### legal-request.raise-from-channel.r.raises-once-the-person-lets-it-stand · A request is made only after the person lets the reading stand, or says the answer did not do
**When** the person who asked lets an agreement reading stand, or says a general answer did not do within the few days, **the system shall** raise the request, unless legal-request.join-channel-ask joins it to an earlier one; **the system shall not** raise one from a reading nobody let stand.
- Status: decided.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.

#### legal-request.raise-from-channel.r.who-may-let-it-stand · Only the person who asked may let the reading stand
**When** somebody in a channel thread answers yes to "Raise it as a request?", **the system shall** raise it only when that somebody is the person who asked, and **shall** reply to anybody else that only the person who asked can raise it.
- Status: decided.
- Example legal-request.raise-from-channel.x.omar-says-yes-for-priya: Given Clavia asked "Raise it as a request?" under Priya's tag in #deal-acme. When Omar, who did not ask, replies "yes". Then nothing is raised; Clavia replies "Only Priya can raise this."; read back: the Intake list shows no request for that thread.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.

#### legal-request.raise-from-channel.r.goes-through-the-one-create-run · The request is made by the one create run, called as the channel, so it is an ordinary request
**When** a channel ask is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, so it takes a number, a type, a pipeline, a due date, routing and an opening thread like any request.
- Status: unknown; open: q.legal-request-channel-which-run-makes-the-request.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.

#### legal-request.raise-from-channel.r.says-where-it-came-from · The request says which channel it came on, and which channel, mailbox and thread inside it
**When** a channel ask is raised, **the system shall** send the create run the source (slack, teams, outlook or gmail), the channel or mailbox as `where`, and the thread handles as `thread`.
- Status: decided.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.

#### legal-request.raise-from-channel.r.replies-with-the-number-and-a-link · The thread gets a reply with the request's number and a link, and stays joined
**When** the request is made, **the system shall** reply in the thread the ask came from with the request's number and a link to it, and **shall** keep the thread joined to the request.
- Status: decided.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.

#### legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other · A request from a sender with no user routes on the rest of the ask
**When** the sender has no platform user, **the system shall** raise the request with the sender kept as a name and an address only, route it on everything else about the ask, and reach the sender through the joined thread.
- Status: decided.
- Example legal-request.raise-from-channel.x.dan-has-no-user: Given Dan (dan@partner.example) has no platform user; the routing rule "NDAs to Sam" is on. When Dan lets the reading "an NDA with Globex" stand. Then RQ-2141 is made with Submitted by Dan, dan@partner.example and no user key, and is routed to Sam; read back: RQ-2141's page shows Sam as the assignee and Dan as the submitter.

#### legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more · A second yes in the same thread raises nothing more
**When** the person says yes again in a thread that already raised a request, **the system shall** raise nothing and reply with the number of the request already made.
- Status: unknown; open: q.legal-request-channel-two-yeses.
- Example legal-request.raise-from-channel.x.yes-twice: Given Priya's "yes" raised RQ-2140 from her thread. When Priya writes "yes" again in the same thread. Then nothing more is raised; Clavia replies "Already raised as RQ-2140"; read back: the Intake list shows one request from that thread.

#### legal-request.raise-from-channel.r.a-failed-raise-says-so · A raise that fails says so in the thread and leaves nothing
**When** the create run fails or does not answer, **the system shall** leave no request, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says, and **shall** reply in the thread that it could not raise the request and the person may say yes again.
- Status: unknown; open: q.legal-request-channel-a-raise-that-fails.
- Example legal-request.raise-from-channel.x.the-create-run-times-out: Given Priya let the reading stand, and the create run times out. When the raise ends with no answer from the run. Then Clavia replies "Sorry, something went wrong and I couldn't raise this. Reply yes and I'll try again." (dec.2026-11-28.plain-chat-messages-read-like-a-person; whether a failed raise is handled this way waits on q.legal-request-channel-a-raise-that-fails); read back: the Intake list shows no half-made request, and Priya's next yes raises one.

#### legal-request.raise-from-channel.r.what-the-request-holds · The request holds the ask's words, the type the reading found, and the message's files
**When** a channel ask is raised, **the system shall** send the create run the words of the ask as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents, except that for an agreement or a negotiation a file goes only when the person said yes to Clavia's ask whether to add it (dec.2026-11-27.a-file-before-the-raise-is-asked-about); and, for an agreement or a negotiation, what the person gave in the ask or told Clavia when it asked (legal-request.ask-for-missing-details): the counterparty's name, our template or their paper, and the due date when there is one.
- Status: decided; answered: q.legal-request-channel-what-the-raised-request-holds.
- Example legal-request.raise-from-channel.x.priya-says-yes: Given Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?". When Priya replies "yes". Then the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread; Clavia replies in the thread "Raised as RQ-2140" with a link to it; read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya.
- Example legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised: Given Priya tagged the app in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper". When Clavia asks her to confirm. Then the thread shows one plain message, with no box and no button, saying Clavia will raise an NDA with Acme, type NDA, on their paper, due Friday, with the details a mutual NDA with Acme before Friday's call, and asking her to reply yes or no; Priya replies yes, and RQ-2140 is made with that title, type and details; read back: RQ-2140's page shows the title NDA with Acme, the type NDA and those details.

#### legal-request.raise-from-channel.r.a-made-request-whose-reply-fails · A request is made, and the reply with its number fails
**When** the request is made and the reply with its number cannot be sent, **the system shall** keep the request, and say its number the next time the person writes in that thread.
- Status: unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out.
- Example legal-request.raise-from-channel.x.the-reply-fails: Given Priya let the reading stand, and RQ-2140 was made. When Slack refuses the reply "Raised as RQ-2140". Then RQ-2140 stays; when Priya next writes in the thread, Clavia says "This is RQ-2140"; read back: the Intake list shows RQ-2140 once.

#### legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details · The confirm shows the title, the type and the details it read, and the request is raised with them
**When** Clavia asks the person who asked to confirm a channel ask, **the system shall** show the title, the type and the details it read, and, for an agreement or a negotiation, what it was told of the counterparty, our template or their paper and the due date (legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told), and **shall** raise the request with those values when the person confirms.
- Status: decided.
- Example legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised: Given Priya tagged the app in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper". When Clavia asks her to confirm. Then the thread shows one plain message, with no box and no button, saying Clavia will raise an NDA with Acme, type NDA, on their paper, due Friday, with the details a mutual NDA with Acme before Friday's call, and asking her to reply yes or no; Priya replies yes, and RQ-2140 is made with that title, type and details; read back: RQ-2140's page shows the title NDA with Acme, the type NDA and those details.

#### legal-request.raise-from-channel.r.a-no-raises-nothing · A person who declines raises nothing
**If** the person who asked declines the confirm, **then the system shall** raise nothing.
- Status: decided.
- Example legal-request.raise-from-channel.x.priya-declines: Given Clavia showed Priya what it will raise in #deal-acme. When Priya replies "no". Then nothing is raised, and Clavia replies "No problem, I won't raise it. Just say so here if you change your mind."; read back: the Intake list shows no request for that thread.
- Example legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised: Given Priya tagged the app in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper". When Clavia asks her to confirm. Then the thread shows one plain message, with no box and no button, saying Clavia will raise an NDA with Acme, type NDA, on their paper, due Friday, with the details a mutual NDA with Acme before Friday's call, and asking her to reply yes or no; Priya replies yes, and RQ-2140 is made with that title, type and details; read back: RQ-2140's page shows the title NDA with Acme, the type NDA and those details.

#### legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no · In Slack and Teams, the person confirms by typing yes or no
**When** Clavia asks the person who asked to confirm in Slack or Teams, **the system shall** ask for a yes or a no that the person types in the thread, the post's replies or the 1:1 chat, with no button; **shall** raise the request on a yes from the person who asked, and raise nothing on their no, with the replies the book gives for each.
- Status: decided.
- Example legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised: Given Priya tagged the app in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper". When Clavia asks her to confirm. Then the thread shows one plain message, with no box and no button, saying Clavia will raise an NDA with Acme, type NDA, on their paper, due Friday, with the details a mutual NDA with Acme before Friday's call, and asking her to reply yes or no; Priya replies yes, and RQ-2140 is made with that title, type and details; read back: RQ-2140's page shows the title NDA with Acme, the type NDA and those details.
- Example legal-request.raise-from-channel.x.priya-declines: Given Clavia showed Priya what it will raise in #deal-acme. When Priya replies "no". Then nothing is raised, and Clavia replies "No problem, I won't raise it. Just say so here if you change your mind."; read back: the Intake list shows no request for that thread.
- Example legal-request.raise-from-channel.x.omar-presses-not-now-in-teams: Given Omar tagged Clavia in the Teams channel Partnerships with "Review the Halcyon NDA, it is theirs, no due date". When Clavia replies to his post with its plain confirm, saying what it will raise and asking yes or no, and Omar replies no. Then nothing is raised, and Clavia says in one plain line that it won't raise it and he can ask again; read back: the Intake list shows no Halcyon request.
- Example legal-request.raise-from-channel.x.priya-raises-in-teams: Given Priya wrote "Can legal look at the Northwind order form? It is their paper, need it by Friday" in her 1:1 chat with Clavia, with the order form attached. When Clavia answers in the chat with its plain confirm, with no card and no button, and Priya replies yes. Then RQ-2302 is raised with the title, type and details the confirm named, Source Teams; read back: the Intake list shows RQ-2302 with Source Teams, and Priya's chat holds its request-created card.

#### legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no · A reply to the confirm that is neither a clear yes nor a clear no
**When** the person who asked replies to Clavia's confirm in Slack or Teams, or by mail to its reading, with something that is neither a clear yes nor a clear no, such as a change to the details or an unrelated line, **the system shall** take a change to the details into what it will raise and ask yes or no again, and **shall** ask once more for a yes or a no on anything else, raising nothing until a yes.
- Status: decided; answered: q.legal-request-channel-a-reply-that-is-neither-yes-nor-no.
- Example legal-request.raise-from-channel.x.priya-changes-the-due-date: Given Clavia's plain confirm in #deal-acme says it will raise an NDA with Acme, needed by Friday, and asks Priya to reply yes or no. When Priya replies "make it Monday". Then Clavia says it will raise the NDA with Acme needed by Monday and asks yes or no again; read back: the Intake list shows no Acme request until Priya replies yes.
- Example legal-request.raise-from-channel.x.kim-changes-the-date-by-mail: Given Clavia's reading of Kim's mail says it will raise an NDA with Kestrel, their paper, needed by Friday, and asks her to reply yes. When Kim replies "make it the 20th instead". Then Clavia emails the reading again with the new date and asks yes or no again; nothing is raised; read back: the Intake list shows no Kestrel request until Kim replies yes.

#### legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm · A question Clavia cannot answer is raised only after the person confirms
**When** Clavia cannot answer a general ask and offers to raise it as a request, **the system shall** raise it only after the person who asked confirms, showing the title, type and details as for any confirm.
- Status: decided.
- Example legal-request.raise-from-channel.x.a-question-nothing-covers: Given Omar asked in #ask-legal whether a Brazilian supplier needs a local data addendum, and no playbook, clause or signed contract covers it. When Clavia says it found nothing and offers to raise a request. Then nothing is raised until Omar confirms the title, type and details Clavia shows; read back: the Intake list shows the request only after Omar's confirm.

#### legal-request.raise-from-channel.r.the-teams-confirm-card · In Teams, a message ask is confirmed by one plain message the person answers with a typed yes or no
**When** a person gives the details of an ask in a Teams message, in a channel or a chat, **the system shall** answer, as a reply to the post or in the 1:1 chat, with one plain message, with no card, title, fields or buttons, saying in Clavia's own words what it will raise, the title, the type and the details it read, and asking for a typed yes or no, as legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no says; a yes from the person who asked raises it as legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details says, and a no raises nothing. A request from the Teams form gets no confirm (legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way).
- Status: decided.
- Example legal-request.raise-from-channel.x.omar-presses-not-now-in-teams: Given Omar tagged Clavia in the Teams channel Partnerships with "Review the Halcyon NDA, it is theirs, no due date". When Clavia replies to his post with its plain confirm, saying what it will raise and asking yes or no, and Omar replies no. Then nothing is raised, and Clavia says in one plain line that it won't raise it and he can ask again; read back: the Intake list shows no Halcyon request.
- Example legal-request.raise-from-channel.x.priya-raises-in-teams: Given Priya wrote "Can legal look at the Northwind order form? It is their paper, need it by Friday" in her 1:1 chat with Clavia, with the order form attached. When Clavia answers in the chat with its plain confirm, with no card and no button, and Priya replies yes. Then RQ-2302 is raised with the title, type and details the confirm named, Source Teams; read back: the Intake list shows RQ-2302 with Source Teams, and Priya's chat holds its request-created card.

## 3. What happens to linked things

### Links this action changes

- **legal-request.l.submitter** (legal-request → unknown): **keep**. A matched sender's platform user is pointed at and never written; an unmatched sender has no user key at all, only a name and an address.
  - Rule [legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other](../part-4-requests/legal-request/raise-from-channel.md) · A request from a sender with no user routes on the rest of the ask (its words are above).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. A template named in the thread, or the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the person named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written, and its last published version becomes the first draft (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way).
  - Rule [legal-request.raise-from-channel.r.what-the-request-holds](../part-4-requests/legal-request/raise-from-channel.md) · The request holds the ask's words, the type the reading found, and the message's files (its words are above).
  - Rule [legal-request.ask-for-missing-details.r.which-template](../part-4-requests/legal-request/ask-for-missing-details.md) (decided; answered: q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book): **When** the person says it is to be on our template and names none, **the system shall** work out from the ask and the replies its contract type, which side we are, its jurisdiction and its language, as Submit with AI does (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits); **shall** pick, among the Published templates only, the one that fits on all four, with no map of request types to template keys; **shall** name it on the confirm; and **shall** take it as the template the first draft comes from, from its last published version, as the form does; it asks no question for it.
  - Rule [legal-request.ask-for-missing-details.r.no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) (decided; answered: q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book): **When** the person says it is to be on our template, names none, and more than one Published template fits the ask's type, side, jurisdiction and language, or none does, **the system shall** name the ones that fit, or every Published template when none fits, in the thread and ask which one, and **shall** take the one named as the template the first draft comes from, from its last published version.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Submitted (kind.legal-activity-ev.submit). Triggers that listen: none.
- Clavia (kind.legal-activity-ev.clavia). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Submitted (kind.legal-activity-ev.submit); see [kind.legal-activity-ev.submit](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Clavia (kind.legal-activity-ev.clavia); see [kind.legal-activity-ev.clavia](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- **copy**: n/a, a request is never copied; a second ask is joined or raised on its own.
- **declined**: [legal-request.raise-from-channel.r.a-no-raises-nothing](../part-4-requests/legal-request/raise-from-channel.md) · A person who declines raises nothing (decided).
- **deleted-link**: [legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other](../part-4-requests/legal-request/raise-from-channel.md) · A request from a sender with no user routes on the rest of the ask (decided).
- **empty-input**: [legal-request.raise-from-channel.r.what-the-request-holds](../part-4-requests/legal-request/raise-from-channel.md) · The request holds the ask's words, the type the reading found, and the message's files (decided; answered: q.legal-request-channel-what-the-raised-request-holds).
- **lands-where**: n/a, a request is filed in no folder; it lands in the Intake list and routing picks its owner.
- **outside**: [legal-request.raise-from-channel.r.replies-with-the-number-and-a-link](../part-4-requests/legal-request/raise-from-channel.md) · The thread gets a reply with the request's number and a link, and stays joined (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.raise-from-channel.r.says-where-it-came-from](../part-4-requests/legal-request/raise-from-channel.md) · The request says which channel it came on, and which channel, mailbox and thread inside it (decided).
- **part-done**: [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails](../part-4-requests/legal-request/raise-from-channel.md) · A request is made, and the reply with its number fails (unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out).
- **read-cap**: n/a, it reads the one settings row, through the create run.
- **same-time**: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- **server-check**: [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md). Open question: The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter?
- **time**: [legal-request.answer-channel-ask.r.a-few-days-then-cold](../part-4-requests/legal-request/answer-channel-ask.md) · A no after seven days starts a fresh ask, not the old one (decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered).
- **who-may**: [legal-request.raise-from-channel.r.who-may-let-it-stand](../part-4-requests/legal-request/raise-from-channel.md) · Only the person who asked may let the reading stand (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.ask-for-missing-details.r.which-template](../part-4-requests/legal-request/ask-for-missing-details.md) · Our template: Clavia picks the Published template that fits the ask, and names it on the confirm (decided; answered: q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book).
- [legal-request.ask-for-missing-details.r.no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) · Our template, and several Published templates fit the ask or none does (decided; answered: q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.answer-channel-ask.r.a-few-days-then-cold](../part-4-requests/legal-request/answer-channel-ask.md) · A no after seven days starts a fresh ask, not the old one (decided; answered: q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered).

## 10. Open questions on the way

- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-a-reply-that-is-neither-yes-nor-no](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, answered): Since 2026-11-28 the Slack confirm is a typed yes or no. What happens when the person who asked replies with something else, such as "make it Monday" (a change to the details) or a line about something unrelated? If no answer: wait.
- [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, open): The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter? If no answer: wait.
- [q.legal-request-channel-missing-details-template-pick-after-the-templates-book](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): Two decided texts now disagree. This page says that in a Slack, Teams or mail thread Clavia picks the one template whose type matches the ask, from the create run's map of request types to template keys, and when none or several match it names the matching ones, or every template the form offers, and asks which. The Templates book (dec.2026-11-26.clavia-offers-the-template-that-fits, Hitansh Chandra) says the map goes, a template carries no request type, and Clavia offers the Published template that fits by type, side, jurisdiction and language, asking with a card when more than one could fit and saying so when none fits. Which holds for a typed thread? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked? If no answer: wait.
- [q.legal-request-channel-who-may-let-it-stand](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, answered): In a channel, somebody other than the person who asked answers yes to "Raise it as a request?". Is the request raised? If no answer: wait.
- [q.intake-channels-how-many-days-is-a-few](../part-4-requests/feature-intake-channels.md) (two-way door, answered): An answered ask can be rejected for a few days and not after. How many days? If no answer: seven, so a working week covers somebody who asked on a Friday and read it on the Monday.
- [q.legal-request-channel-a-raise-that-fails](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The create run fails or times out while raising a channel ask. What does the person see? If no answer: a reply in the thread that it could not be raised, and saying yes again tries again.
- [q.legal-request-channel-missing-details-no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says "ours" and names no template, and Clavia picks the template whose type matches the ask (your answer of 2026-11-27). What does Clavia do when no template the form offers matches the ask's type, or more than one does? If no answer: it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft.
- [q.legal-request-channel-missing-details-which-template](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says the agreement is to be on our template. In a typed thread, how does Clavia learn which template? If no answer: it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.
- [q.legal-request-channel-what-the-raised-request-holds](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, answered): What does a raised channel ask hold? The PM said it is an ordinary request; she did not say its type or its words. If no answer: the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents.
- [q.legal-request-channel-which-run-makes-the-request](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): Which run makes a request from a channel ask? The book has one create run, legal-intake-settings.legal-intake-create-request, whose who_may already holds actor.channel. If no answer: the one create run, called as actor.channel, so the request is made like any other.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
