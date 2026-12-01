---
id: legal-request.raise-from-channel
kind: action
thing: legal-request
verb: domain
title: Raise a request from a channel ask, and reply in the thread with its number and link
feature: feat.intake-channels.scope.an-ordinary-request
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.read-channel-ask, legal-request.answer-channel-ask, legal-request.ask-for-missing-details]
touches: [legal-request.l.submitter, legal-request.l.templates]
writes_fields: [legal-request.f.source, legal-request.f.where, legal-request.f.thread, legal-request.f.submitter, legal-request.f.detail, legal-request.f.type, legal-request.f.title, legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.submit, kind.legal-activity-ev.clavia]
edits_kinds: []
reads: [legal-intake-settings]
ours: no-code-yet
status: draft
old_ids: []
---

# Raise a request from a channel ask, and reply in the thread with its number and link

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-raise-from-channel.md](../../answers/legal-request-raise-from-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-request.raise-from-channel.r.raises-once-the-person-lets-it-stand · A request is made only after the person lets the reading stand, or says the answer did not do
**When** the person who asked lets an agreement reading stand, or says a general answer did not do within the few days, **the system shall** raise the request, unless legal-request.join-channel-ask joins it to an earlier one; **the system shall not** raise one from a reading nobody let stand.

```rule
id: legal-request.raise-from-channel.r.raises-once-the-person-lets-it-stand
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-channel.x.priya-says-yes]
proofs: []
sources:
  - pm:answers.md "a negotiation is still never answered first, but the request now waits on the person seeing the reading and letting it stand"
  - pm:answers.md "the person has to say in the thread that the answer did not do it"
```

#### legal-request.raise-from-channel.r.who-may-let-it-stand · Only the person who asked may let the reading stand
**When** somebody in a channel thread answers yes to "Raise it as a request?", **the system shall** raise it only when that somebody is the person who asked, and **shall** reply to anybody else that only the person who asked can raise it.

```rule
id: legal-request.raise-from-channel.r.who-may-let-it-stand
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-channel.x.omar-says-yes-for-priya, legal-request.raise-from-channel.x.priya-says-yes]
proofs: []
sources:
  - pm:answers.md "the request now waits on the person seeing the reading and letting it stand"
  - pm:answers.md "a yes from somebody other than the person who asked does not raise the request. Only the asker may let a reading stand"
```

In legal's own channel the first question, "was this for legal?", needs only "somebody" to say yes
(pm:answers.md "nothing is raised until somebody says yes"). This rule is about the later question.
Somebody who picked one of Clavia's two options for another person's ask is the asker from then on
(legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker), so their yes is the one that
counts.

#### legal-request.raise-from-channel.r.goes-through-the-one-create-run · The request is made by the one create run, called as the channel, so it is an ordinary request
**When** a channel ask is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, so it takes a number, a type, a pipeline, a due date, routing and an opening thread like any request.

```rule
id: legal-request.raise-from-channel.r.goes-through-the-one-create-run
ears: event
uses: [legal-request.f.source, legal-request.f.type, legal-activity.f.ev, legal-activity.f.request-id, legal-activity.f.who]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-which-run-makes-the-request]
examples: [legal-request.raise-from-channel.x.priya-says-yes]
proofs: []
sources:
  - pm:answers.md "it routes on everything else about the ask"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "teams: 'Microsoft Teams'"
```

The two opening lines are the create run's own (legal-intake-settings.legal-intake-create-request.r.writes-two-lines), with the channel sender as the submitter.

#### legal-request.raise-from-channel.r.says-where-it-came-from · The request says which channel it came on, and which channel, mailbox and thread inside it
**When** a channel ask is raised, **the system shall** send the create run the source (slack, teams, outlook or gmail), the channel or mailbox as `where`, and the thread handles as `thread`.

```rule
id: legal-request.raise-from-channel.r.says-where-it-came-from
ears: event
uses: [legal-request.f.source, legal-request.f.where, legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-channel.x.priya-says-yes]
proofs: []
sources:
  - pm:answers.md "The record already keeps where an ask came from and which thread it was on, so both fields finally have a use"
```

#### legal-request.raise-from-channel.r.replies-with-the-number-and-a-link · The thread gets a reply with the request's number and a link, and stays joined
**When** the request is made, **the system shall** reply in the thread the ask came from with the request's number and a link to it, and **shall** keep the thread joined to the request.

```rule
id: legal-request.raise-from-channel.r.replies-with-the-number-and-a-link
ears: event
uses: [legal-request.f.number, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-channel.x.priya-says-yes]
proofs: []
sources:
  - pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined"
```

#### legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other · A request from a sender with no user routes on the rest of the ask
**When** the sender has no platform user, **the system shall** raise the request with the sender kept as a name and an address only, route it on everything else about the ask, and reach the sender through the joined thread.

```rule
id: legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other
ears: event
uses: [legal-request.f.submitter]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-channel.x.dan-has-no-user]
proofs: []
sources:
  - pm:answers.md "it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app"
  - pm:answers.md "keeping the sender as a name and an address only"
```

#### legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more · A second yes in the same thread raises nothing more
**When** the person says yes again in a thread that already raised a request, **the system shall** raise nothing and reply with the number of the request already made.

```rule
id: legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-two-yeses]
level: edge
remembers: the request's own thread map, which names the thread, until the request is deleted
examples: [legal-request.raise-from-channel.x.yes-twice]
proofs: []
sources:
  - pm:answers.md "the thread stays joined"
```

#### legal-request.raise-from-channel.r.a-failed-raise-says-so · A raise that fails says so in the thread and leaves nothing
**When** the create run fails or does not answer, **the system shall** leave no request, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says, and **shall** reply in the thread that it could not raise the request and the person may say yes again.

```rule
id: legal-request.raise-from-channel.r.a-failed-raise-says-so
ears: event
uses: [legal-request.f.thread]
cases: [call-fails, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-raise-that-fails]
level: edge
examples: [legal-request.raise-from-channel.x.the-create-run-times-out]
proofs: []
sources:
  - pm:answers.md "a reply in the thread with the request number and a link"
```

#### legal-request.raise-from-channel.r.what-the-request-holds · The request holds the ask's words, the type the reading found, and the message's files
**When** a channel ask is raised, **the system shall** send the create run the words of the ask as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents, except that for an agreement or a negotiation a file goes only when the person said yes to Clavia's ask whether to add it (dec.2026-11-27.a-file-before-the-raise-is-asked-about); and, for an agreement or a negotiation, what the person gave in the ask or told Clavia when it asked (legal-request.ask-for-missing-details): the counterparty's name, our template or their paper, and the due date when there is one.

```rule
id: legal-request.raise-from-channel.r.what-the-request-holds
ears: event
uses: [legal-request.f.detail, legal-request.f.type, legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-27.a-file-before-the-raise-is-asked-about
questions: [q.legal-request-channel-what-the-raised-request-holds]
examples: [legal-request.raise-from-channel.x.priya-says-yes, legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised]
proofs: []
sources:
  - pm:answers.md "an agreement negotiation"
  - pm:answers.md "the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents"
  - pm:request-2026-11-25-ask-for-missing-details.md "Once it has them, it shows the confirm (title, type, details) with what it was told filled in,"
  - pm:answers.md "Just ask if they want to add document to the request. it might not necessarily their paper"
```

The three parts of this that were open were settled on 2026-11-27: see
legal-request.ask-for-missing-details.r.which-template,
legal-request.ask-for-missing-details.r.a-file-is-asked-about and
legal-request.ask-for-missing-details.r.no-due-date-given.

#### legal-request.raise-from-channel.r.a-made-request-whose-reply-fails · A request is made, and the reply with its number fails
**When** the request is made and the reply with its number cannot be sent, **the system shall** keep the request, and say its number the next time the person writes in that thread.

```rule
id: legal-request.raise-from-channel.r.a-made-request-whose-reply-fails
ears: event
uses: [legal-request.f.thread, legal-request.f.number]
cases: [part-done]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-reply-that-did-not-go-out]
level: edge
examples: [legal-request.raise-from-channel.x.the-reply-fails]
proofs: []
sources:
  - pm:answers.md "a reply in the thread with the request number and a link"
```

#### legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details · The confirm shows the title, the type and the details it read, and the request is raised with them
**When** Clavia asks the person who asked to confirm a channel ask, **the system shall** show the title, the type and the details it read, and, for an agreement or a negotiation, what it was told of the counterparty, our template or their paper and the due date (legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told), and **shall** raise the request with those values when the person confirms.

```rule
id: legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details
ears: event
uses: [legal-request.f.title, legal-request.f.type, legal-request.f.detail, legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.the-confirm-shows-what-will-be-raised
examples: [legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Before raising, Clavia shows what it will raise: the title, type and the details it read."
  - pm:request-2026-11-21-slack-form-and-updates.md "A request that comes from a conversation is only raised after the person confirms it."
  - pm:request-2026-11-25-ask-for-missing-details.md "Once it has them, it shows the confirm (title, type, details) with what it was told filled in,"
  - pm:request-2026-11-28-slack-message-formats.md "Confirm before raising a request and a question both"
```

How it looks in Slack since 2026-11-28, and in Teams since 2026-11-30: one plain message in the thread or chat, with no box, no title, no
fields and no buttons, written like a person replying. It says in its sentences what Clavia will
raise, the title, the type and the details, and for an agreement the counterparty, our template or
their paper and the due date when there is one, and asks the person to reply yes or no
(dec.2026-11-28.four-slack-messages-are-plain, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no).
An example only: I'll raise an NDA with Acme for legal, on their paper, needed by Friday. Shall I
send it? Reply yes or no. Until then it was a message with labelled fields and the Raise request and
Not now buttons, from the prototype; those are gone in Slack and, since 2026-11-30, in Teams
(legal-request.raise-from-channel.r.the-teams-confirm-card, dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no).

#### legal-request.raise-from-channel.r.a-no-raises-nothing · A person who declines raises nothing
**If** the person who asked declines the confirm, **then the system shall** raise nothing.

```rule
id: legal-request.raise-from-channel.r.a-no-raises-nothing
ears: unwanted
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: []
feature: feat.intake-channels.scope.the-confirm-shows-what-will-be-raised
examples: [legal-request.raise-from-channel.x.priya-declines, legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If they decline, nothing is raised."
  - pm:request-2026-11-28-slack-message-formats.md "No problem, I won't raise it. Just say so here if you change your mind."
```

How it looks: in Slack and Teams Clavia answers a no with one plain line, No problem, I won't raise it. Just
say so here if you change your mind. (dec.2026-11-28.plain-chat-messages-read-like-a-person); until
2026-11-28 it read Okay, I haven’t raised it. Ask again here any time.
(proto:slack-v2/slack.html "Okay, I haven’t raised it. Ask again here any time."). Teams,
whose confirm card had Not now until 2026-11-30, does the same (dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no).

#### legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no · In Slack and Teams, the person confirms by typing yes or no
**When** Clavia asks the person who asked to confirm in Slack or Teams, **the system shall** ask for a yes or a no that the person types in the thread, the post's replies or the 1:1 chat, with no button; **shall** raise the request on a yes from the person who asked, and raise nothing on their no, with the replies the book gives for each.

```rule
id: legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no
ears: event
uses: [legal-request.f.thread, legal-request.f.submitter]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no
questions: []
feature: feat.intake-channels.scope.the-confirm-shows-what-will-be-raised
examples: [legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised, legal-request.raise-from-channel.x.priya-declines, legal-request.raise-from-channel.x.omar-presses-not-now-in-teams, legal-request.raise-from-channel.x.priya-raises-in-teams]
proofs: [proof.the-slack-confirm-is-a-plain-typed-yes-or-no, proof.the-teams-confirm-is-a-plain-typed-yes-or-no]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "For other things like confirmation just ask for yes or no which a user can type."
  - pm:request-2026-11-21-slack-form-and-updates.md "Only the person who asked can confirm."
  - pm:request-2026-11-30-teams-message-boxes.md "We only want to the box for the messages like be defined in slack"
```

Who may say yes is legal-request.raise-from-channel.r.who-may-let-it-stand; a second yes raises
nothing more (legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more). A reply that is
neither is legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no.

#### legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no · A reply to the confirm that is neither a clear yes nor a clear no
**When** the person who asked replies to Clavia's confirm in Slack or Teams, or by mail to its reading, with something that is neither a clear yes nor a clear no, such as a change to the details or an unrelated line, **the system shall** take a change to the details into what it will raise and ask yes or no again, and **shall** ask once more for a yes or a no on anything else, raising nothing until a yes.

```rule
id: legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no
ears: event
uses: [legal-request.f.detail, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again
questions: [q.legal-request-channel-a-reply-that-is-neither-yes-nor-no]
level: edge
feature: feat.intake-channels.scope.the-confirm-shows-what-will-be-raised
examples: [legal-request.raise-from-channel.x.priya-changes-the-due-date, legal-request.raise-from-channel.x.kim-changes-the-date-by-mail]
proofs: [proof.a-reply-that-is-neither-yes-nor-no-is-asked-again, proof.an-unclear-mail-reply-is-asked-again]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "For other things like confirmation just ask for yes or no which a user can type."
  - pm:answers.md "a change to the details is taken into what Clavia will raise, and it asks yes or no again; anything else gets one more ask for a yes or a no; nothing is raised until a yes"
  - pm:request-2026-11-30-teams-message-boxes.md "We only want to the box for the messages like be defined in slack"
  - pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"
```

Nishtha Sharma settled it on 2026-11-28 (dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again).
A change of the kind of ask is legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind.

#### legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm · A question Clavia cannot answer is raised only after the person confirms
**When** Clavia cannot answer a general ask and offers to raise it as a request, **the system shall** raise it only after the person who asked confirms, showing the title, type and details as for any confirm.

```rule
id: legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm
ears: event
uses: [legal-request.f.detail]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.the-confirm-shows-what-will-be-raised
examples: [legal-request.raise-from-channel.x.a-question-nothing-covers]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "A question Clavia can't answer is also only raised after the person confirms."
```

The message posted once the request is made is legal-request.post-request-created-message.

### Added on 2026-11-25: the confirm card in Teams

#### legal-request.raise-from-channel.r.the-teams-confirm-card · In Teams, a message ask is confirmed by one plain message the person answers with a typed yes or no
**When** a person gives the details of an ask in a Teams message, in a channel or a chat, **the system shall** answer, as a reply to the post or in the 1:1 chat, with one plain message, with no card, title, fields or buttons, saying in Clavia's own words what it will raise, the title, the type and the details it read, and asking for a typed yes or no, as legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no says; a yes from the person who asked raises it as legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details says, and a no raises nothing. A request from the Teams form gets no confirm (legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way).

```rule
id: legal-request.raise-from-channel.r.the-teams-confirm-card
ears: event
uses: [legal-request.f.title, legal-request.f.type, legal-request.f.detail, legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no
questions: []
feature: feat.intake-channels.scope.teams-confirm-card
examples: [legal-request.raise-from-channel.x.omar-presses-not-now-in-teams, legal-request.raise-from-channel.x.priya-raises-in-teams]
proofs: [proof.the-teams-confirm-is-a-plain-typed-yes-or-no]
sources:
  - pm:request-2026-11-25-teams-intake.md "only when the person gives the details in a message, in a channel or a chat."
  - pm:request-2026-11-25-teams-intake.md "what it will raise: the title, the type and the details it read;"
  - pm:request-2026-11-25-teams-intake.md "nothing is raised."
  - pm:request-2026-11-25-teams-intake.md "A question Clavia can't answer is also raised only after the person confirms."
  - pm:request-2026-11-30-teams-message-boxes.md "apply that box thing to teams too. We only want to the box for the messages like be defined in slack"
```

How it looks since 2026-11-30: the same plain confirm as in Slack
(legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details), for a request and for
a question Clavia cannot answer. The id keeps its old word, card. Until then it was a card with
labelled fields and two buttons, Raise request and Not now, from her Teams request and the Teams
prototype (proto:teams-v1/teams.html "Raise request and Not now are the requester's: everyone else sees who can confirm it.");
those are gone (dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no). The rules on who may answer,
on a second yes, on a reply that is not a clear yes or no, and on the reply to a no are Slack's too.

## 3. Examples

```example
id: legal-request.raise-from-channel.x.the-confirm-shows-what-will-be-raised
rules: [legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.raise-from-channel.r.what-the-request-holds, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no]
case: outside
states: []
given:
  - Priya tagged the app in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper"
when: Clavia asks her to confirm
then:
  - the thread shows one plain message, with no box and no button, saying Clavia will raise an NDA with Acme, type NDA, on their paper, due Friday, with the details a mutual NDA with Acme before Friday's call, and asking her to reply yes or no
  - Priya replies yes, and RQ-2140 is made with that title, type and details
  - read back: RQ-2140's page shows the title NDA with Acme, the type NDA and those details
proof: none
```

```example
id: legal-request.raise-from-channel.x.priya-declines
rules: [legal-request.raise-from-channel.r.a-no-raises-nothing, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no]
case: outside
states: []
given:
  - Clavia showed Priya what it will raise in #deal-acme
when: Priya replies "no"
then:
  - nothing is raised, and Clavia replies "No problem, I won't raise it. Just say so here if you change your mind."
  - read back: the Intake list shows no request for that thread
proof: none
```

```example
id: legal-request.raise-from-channel.x.a-question-nothing-covers
rules: [legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm]
case: outside
states: []
given:
  - Omar asked in #ask-legal whether a Brazilian supplier needs a local data addendum, and no playbook, clause or signed contract covers it
when: Clavia says it found nothing and offers to raise a request
then:
  - nothing is raised until Omar confirms the title, type and details Clavia shows
  - read back: the Intake list shows the request only after Omar's confirm
proof: none
```

```example
id: legal-request.raise-from-channel.x.priya-says-yes
rules: [legal-request.raise-from-channel.r.raises-once-the-person-lets-it-stand, legal-request.raise-from-channel.r.goes-through-the-one-create-run, legal-request.raise-from-channel.r.says-where-it-came-from, legal-request.raise-from-channel.r.replies-with-the-number-and-a-link, legal-request.raise-from-channel.r.who-may-let-it-stand, legal-request.raise-from-channel.r.what-the-request-holds]
case: outside
states: []
given:
  - Priya (priya@acme.example, a platform user) tagged the app in #deal-acme with "we need an NDA with Acme, their paper, no due date"; Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?"
when: Priya replies "yes"
then:
  - the create run makes RQ-2140 with source slack, where #deal-acme, Priya as the submitter, and the thread handles in thread
  - Clavia replies in the thread "Raised as RQ-2140" with a link to it
  - read back: the Intake list shows RQ-2140 with Source Slack, and its page shows Submitted by Priya
proof: none
```

```example
id: legal-request.raise-from-channel.x.omar-says-yes-for-priya
rules: [legal-request.raise-from-channel.r.who-may-let-it-stand]
case: who-may
states: []
given:
  - Clavia asked "Raise it as a request?" under Priya's tag in #deal-acme
when: Omar, who did not ask, replies "yes"
then:
  - nothing is raised; Clavia replies "Only Priya can raise this."
  - read back: the Intake list shows no request for that thread
proof: none
```

```example
id: legal-request.raise-from-channel.x.dan-has-no-user
rules: [legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other]
case: deleted-link
states: []
given:
  - Dan (dan@partner.example) has no platform user; the routing rule "NDAs to Sam" is on
when: Dan lets the reading "an NDA with Globex" stand
then:
  - RQ-2141 is made with Submitted by Dan, dan@partner.example and no user key, and is routed to Sam
  - read back: RQ-2141's page shows Sam as the assignee and Dan as the submitter
proof: none
```

```example
id: legal-request.raise-from-channel.x.yes-twice
rules: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more]
case: same-time
states: []
given:
  - Priya's "yes" raised RQ-2140 from her thread
when: Priya writes "yes" again in the same thread
then:
  - nothing more is raised; Clavia replies "Already raised as RQ-2140"
  - read back: the Intake list shows one request from that thread
proof: none
```

```example
id: legal-request.raise-from-channel.x.the-create-run-times-out
rules: [legal-request.raise-from-channel.r.a-failed-raise-says-so]
case: call-fails
states: []
given:
  - Priya let the reading stand, and the create run times out
when: the raise ends with no answer from the run
then:
  - Clavia replies "Sorry, something went wrong and I couldn't raise this. Reply yes and I'll try again." (dec.2026-11-28.plain-chat-messages-read-like-a-person; whether a failed raise is handled this way waits on q.legal-request-channel-a-raise-that-fails)
  - read back: the Intake list shows no half-made request, and Priya's next yes raises one
proof: none
```

```example
id: legal-request.raise-from-channel.x.the-reply-fails
rules: [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails]
case: part-done
states: []
given:
  - Priya let the reading stand, and RQ-2140 was made
when: Slack refuses the reply "Raised as RQ-2140"
then:
  - RQ-2140 stays
  - when Priya next writes in the thread, Clavia says "This is RQ-2140"
  - read back: the Intake list shows RQ-2140 once
proof: none
```

```example
id: legal-request.raise-from-channel.x.priya-changes-the-due-date
rules: [legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no]
case: outside
states: []
given:
  - Clavia's plain confirm in #deal-acme says it will raise an NDA with Acme, needed by Friday, and asks Priya to reply yes or no
when: Priya replies "make it Monday"
then:
  - Clavia says it will raise the NDA with Acme needed by Monday and asks yes or no again
  - read back: the Intake list shows no Acme request until Priya replies yes
proof: none
```

```example
id: legal-request.raise-from-channel.x.omar-presses-not-now-in-teams
rules: [legal-request.raise-from-channel.r.the-teams-confirm-card, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no]
case: outside
states: []
given:
  - Omar tagged Clavia in the Teams channel Partnerships with "Review the Halcyon NDA, it is theirs, no due date"
when: Clavia replies to his post with its plain confirm, saying what it will raise and asking yes or no, and Omar replies no
then:
  - nothing is raised, and Clavia says in one plain line that it won't raise it and he can ask again
  - read back: the Intake list shows no Halcyon request
proof: none
```

```example
id: legal-request.raise-from-channel.x.priya-raises-in-teams
rules: [legal-request.raise-from-channel.r.the-teams-confirm-card, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no]
case: outside
states: []
given:
  - Priya wrote "Can legal look at the Northwind order form? It is their paper, need it by Friday" in her 1:1 chat with Clavia, with the order form attached
when: Clavia answers in the chat with its plain confirm, with no card and no button, and Priya replies yes
then:
  - RQ-2302 is raised with the title, type and details the confirm named, Source Teams
  - read back: the Intake list shows RQ-2302 with Source Teams, and Priya's chat holds its request-created card
proof: none
```

```example
id: legal-request.raise-from-channel.x.kim-changes-the-date-by-mail
rules: [legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no]
case: outside
states: []
given:
  - Clavia's reading of Kim's mail says it will raise an NDA with Kestrel, their paper, needed by Friday, and asks her to reply yes
when: Kim replies "make it the 20th instead"
then:
  - Clavia emails the reading again with the new date and asks yes or no again; nothing is raised
  - read back: the Intake list shows no Kestrel request until Kim replies yes
proof: proof.an-unclear-mail-reply-is-asked-again
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.raise-from-channel~legal-request.l.templates | legal-request.l.templates | keep | a template named in the thread, or the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the person named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written, and its last published version becomes the first draft (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way) | legal-request.raise-from-channel.r.what-the-request-holds | decided | see legal-request.raise-from-channel.r.what-the-request-holds |
| legal-request.raise-from-channel~legal-request.l.submitter | legal-request.l.submitter | keep | a matched sender's platform user is pointed at and never written; an unmatched sender has no user key at all, only a name and an address | legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other | decided | see legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other |

## 5. People part way through
None: a request is made here, so nobody is yet part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.raise-from-channel.k.same-time | same-time | legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more |
| legal-request.raise-from-channel.k.copy | copy | n/a: a request is never copied; a second ask is joined or raised on its own |
| legal-request.raise-from-channel.k.outside | outside | legal-request.raise-from-channel.r.replies-with-the-number-and-a-link |
| legal-request.raise-from-channel.k.who-may | who-may | legal-request.raise-from-channel.r.who-may-let-it-stand |
| legal-request.raise-from-channel.k.server-check | server-check | q.legal-request-channel-how-the-run-knows-the-channel-called |
| legal-request.raise-from-channel.k.time | time | legal-request.answer-channel-ask.r.a-few-days-then-cold |
| legal-request.raise-from-channel.k.empty-input | empty-input | legal-request.raise-from-channel.r.what-the-request-holds |
| legal-request.raise-from-channel.k.deleted-link | deleted-link | legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other |
| legal-request.raise-from-channel.k.read-cap | read-cap | n/a: it reads the one settings row, through the create run |
| legal-request.raise-from-channel.k.outside-value | outside-value | legal-request.raise-from-channel.r.says-where-it-came-from |
| legal-request.raise-from-channel.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.raise-from-channel.k.part-done | part-done | legal-request.raise-from-channel.r.a-made-request-whose-reply-fails |
| legal-request.raise-from-channel.k.call-fails | call-fails | legal-request.raise-from-channel.r.a-failed-raise-says-so |
| legal-request.raise-from-channel.k.declined | declined | legal-request.raise-from-channel.r.a-no-raises-nothing |
| legal-request.raise-from-channel.k.lands-where | lands-where | n/a: a request is filed in no folder; it lands in the Intake list and routing picks its owner |

## 7. Screen text that must match
None: this run draws nothing in the app. The request it makes shows its source as Slack, Teams, Outlook or Gmail, as kinds-legal-request-source.md says.

## 8. Open questions

```question
id: q.legal-request-channel-who-may-let-it-stand
blocks: [legal-request.raise-from-channel.r.who-may-let-it-stand]
ask: In a channel, somebody other than the person who asked answers yes to "Raise it as a request?". Is the request raised?
options: [no: only the person who asked may let the reading stand, and anybody else is told so; yes: anybody in the thread may, and the person who asked stays the submitter; yes, and whoever said yes becomes the submitter]
recommended: no: only the person who asked may let the reading stand, and anybody else is told so
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: no - pm:answers.md "a yes from somebody other than the person who asked does not raise the request. Only the asker may let a reading stand". She answered it on Atlas LB-938 with one word
answer: none
```

```question
id: q.legal-request-channel-two-yeses
blocks: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more]
ask: The person says yes twice, or presses twice. How is the second yes known?
options: [the run looks for a request whose thread map names this thread, and replies with its number; the second yes raises a second request; the second yes is passed by with no reply]
recommended: the run looks for a request whose thread map names this thread, and replies with its number
default_if_no_answer: the run looks for a request whose thread map names this thread, and replies with its number
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-raise-that-fails
blocks: [legal-request.raise-from-channel.r.a-failed-raise-says-so]
ask: The create run fails or times out while raising a channel ask. What does the person see?
options: [a reply in the thread that it could not be raised, and saying yes again tries again; nothing, and the run tries again by itself; a reply, and legal is told in the app]
recommended: a reply in the thread that it could not be raised, and saying yes again tries again
default_if_no_answer: a reply in the thread that it could not be raised, and saying yes again tries again
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-how-the-run-knows-the-channel-called
blocks: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender]
ask: The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter?
options: [the channel calls the create run from a backend automation of this solution with its own service identity, and the gate takes a named submitter only from that caller; a shared secret on each call; the gate takes any call with a channel source]
recommended: the channel calls the create run from a backend automation of this solution with its own service identity, and the gate takes a named submitter only from that caller
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-which-run-makes-the-request
blocks: [legal-request.raise-from-channel.r.goes-through-the-one-create-run]
ask: Which run makes a request from a channel ask? The book has one create run, legal-intake-settings.legal-intake-create-request, whose who_may already holds actor.channel.
options: [the one create run, called as actor.channel, so the request is made like any other; a run of its own for channel asks; the agent writes the request row itself]
recommended: the one create run, called as actor.channel, so the request is made like any other
default_if_no_answer: the one create run, called as actor.channel, so the request is made like any other
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-what-the-raised-request-holds
blocks: [legal-request.raise-from-channel.r.what-the-request-holds]
ask: What does a raised channel ask hold? The PM said it is an ordinary request; she did not say its type or its words.
options: [the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents | the words only, and the type picked by legal at triage | the whole thread up to the yes, as the detail]
recommended: the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents
default_if_no_answer: the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
seen: pm:request-2026-11-21-slack-form-and-updates.md "Before raising, Clavia shows what it will raise: the title, type and the details it read."
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the ask's words as the detail, the type the reading found as one of the request types (Other when none fits), and the message's files as documents"
```

```question
id: q.legal-request-channel-a-reply-that-is-neither-yes-nor-no
blocks: [legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no]
ask: Since 2026-11-28 the Slack confirm is a typed yes or no. What happens when the person who asked replies with something else, such as "make it Monday" (a change to the details) or a line about something unrelated?
options: [a change to the details is taken into what Clavia will raise, and it asks yes or no again; anything else gets one more ask for a yes or a no; nothing is raised until a yes | anything that is not a clear yes is a no, and nothing is raised | Clavia reads the reply as a new ask, and the old confirm lapses]
recommended: a change to the details is taken into what Clavia will raise, and it asks yes or no again; anything else gets one more ask for a yes or a no; nothing is raised until a yes
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "a change to the details is taken into what Clavia will raise, and it asks yes or no again; anything else gets one more ask for a yes or a no; nothing is raised until a yes". Carried by dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again
```
