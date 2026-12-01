---
id: legal-request.answer-channel-ask
kind: action
thing: legal-request
verb: domain
title: Answer a general ask in the thread, and ask whether it did
feature: feat.intake-channels.scope.a-general-ask-is-answered-first
who_may: [actor.channel]
started_from: []
started_by: [legal-request.read-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-playbook-clause, legal-template, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Answer a general ask in the thread, and ask whether it did

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-answer-channel-ask.md](../../answers/legal-request-answer-channel-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When the reading finds a general ask, Clavia answers it in the
thread it was asked in. It answers from the company's playbooks, its standard clauses and the signed
repository, and from nothing else. Then it asks whether the answer did what the person needed. Only
the person saying no, within seven days, turns it into a request. The ask and its answer are kept as
a record on the backend that no screen in the app shows
(legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen).

## 2. Rules

#### legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did · A general ask is answered in the thread, and the person is asked whether that did
**When** the reading finds a general ask, **the system shall** answer it in the thread it was asked in, and **shall** end the answer by asking whether it did what the person needed, with a button under the answer for saying it did not (legal-request.answer-channel-ask.r.what-counts-as-a-no).

```rule
id: legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-channel-ask.x.payment-terms]
proofs: []
sources:
  - pm:answers.md "A general ask is answered in the thread and the person is asked whether that did"
  - pm:answers.md "or a button under the answer pressed by the person who asked"
```

The prototype ends an answer with a line saying a lawyer can look if asked, and closes the ask on a
thanks; neither is taken. Her words end it with the question whether it did, and the button.

#### legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers · An answer rests on the playbooks, the standard clauses and the signed repository only
**When** Clavia answers a general ask, **the system shall** draw the answer only from the company's playbooks, its standard clauses and its signed contracts, and from nothing else.

```rule
id: legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-channel-ask.x.what-the-acme-contract-says, legal-request.answer-channel-ask.x.not-in-our-papers]
proofs: []
sources:
  - pm:answers.md "the company's own written positions and the signed repository: the playbooks and the standard clauses, and the executed contracts"
  - pm:answers.md "Not general legal knowledge the company never wrote down"
  - pm:request-2026-12-01-plain-email-format.md "Today's sources for now (Recommended)"
```

What it says when none of them covers the ask is legal-request.answer-channel-ask.r.when-nothing-covers-the-ask.
The same sources answer a question by email (dec.2026-12-01.general-questions-keep-todays-sources);
policies, checklists and FAQs come later (feat.intake-channels.scope.answer-sources-later).

#### legal-request.answer-channel-ask.r.when-nothing-covers-the-ask · When no paper of the company covers the ask, Clavia says so and offers a request
**When** none of the playbooks, standard clauses or signed contracts covers a general ask, **the system shall** say in the thread that it cannot answer from the company's papers, and ask whether to raise it as a request.

```rule
id: legal-request.answer-channel-ask.r.when-nothing-covers-the-ask
ears: event
uses: [legal-request.f.where]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-21.when-nothing-covers-clavia-offers-a-request
questions: [q.legal-request-channel-when-nothing-covers-the-ask]
examples: [legal-request.answer-channel-ask.x.not-in-our-papers]
proofs: []
sources:
  - pm:answers.md "Not general legal knowledge the company never wrote down"
  - pm:answers.md "it says it cannot answer from the company's papers, and asks whether to raise it as a request"
  - proto:slack-v2/slack.html "I don’t have an answer to that in what I know. Want me to raise it with legal?"
```

How it looks: the reply reads I don’t have an answer to that in what I know. Want me to raise it with
legal?, saying in the same plain words what it would raise from the question, and the person replies
yes or no (legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm,
legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no). In Slack and Teams it is one plain
message, with no box and no button (dec.2026-11-28.four-slack-messages-are-plain).

#### legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source · An archived playbook or a deleted contract is never a source
**When** Clavia answers a general ask, **the system shall** never draw on a playbook that is archived or a document that was deleted from the repository.

```rule
id: legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source
ears: event
uses: [legal-request.f.where]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-a-paper-that-is-gone]
level: edge
examples: [legal-request.answer-channel-ask.x.an-archived-playbook]
proofs: []
sources:
  - pm:answers.md "archived and deleted ones are never a source"
```

#### legal-request.answer-channel-ask.r.no-check-on-who-hears · Nothing is checked before an answer says what a signed contract says
**When** an answer draws on a signed contract, **the system shall** give it in the thread it was asked in, whoever asked and whoever else is in the channel, with no check of who may open that contract in the app.

```rule
id: legal-request.answer-channel-ask.r.no-check-on-who-hears
ears: event
uses: [legal-request.f.submitter]
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-channel-ask.x.what-the-acme-contract-says]
proofs: []
sources:
  - pm:answers.md "no check at all: anybody who can reach the app in a channel can be told what any signed contract says"
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "For any general query like playbook and other signed contracts user will get the reply. So nothing will be checked for that ."
```

Nishtha Sharma kept this on 2026-11-23: her rule on what Clavia shares in Slack is about intake
requests only, and a general question about a playbook or a signed contract is answered as before.
What Clavia may say about a request is legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request.

This pulls against canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see,
as the feature page says. Both stand, because both are the PM's.

#### legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen · An answered ask is kept on the backend and shown nowhere
**When** a general ask has been answered, **the system shall** keep the ask and its answer as a record on the backend, and **shall not** show that record anywhere in the app, so nobody in legal learns the exchange happened from any screen.

```rule
id: legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-channel-ask.x.payment-terms]
proofs: []
sources:
  - pm:answers.md "an answered general ask is kept after all, as an intermediate record on the backend with no screen anywhere in the app"
```

#### legal-request.answer-channel-ask.r.silence-closes-it · Silence leaves the ask closed, and saying it did not do raises a request
**When** the person says in the thread that the answer did not do, **the system shall** start legal-request.raise-from-channel, unless the seven days of legal-request.answer-channel-ask.r.a-few-days-then-cold have passed; and **while** nobody says so, **the system shall** raise nothing.

```rule
id: legal-request.answer-channel-ask.r.silence-closes-it
ears: event
uses: [legal-request.f.where]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-channel-ask.x.nobody-replies, legal-request.answer-channel-ask.x.it-did-not-do]
proofs: []
sources:
  - pm:answers.md "the person has to say in the thread that the answer did not do it, and silence leaves the ask closed"
```

What counts as saying no is legal-request.answer-channel-ask.r.what-counts-as-a-no.

#### legal-request.answer-channel-ask.r.what-counts-as-a-no · Saying it did not do is a plain no, or a press of the button under the answer, from the person who asked
**When** the person who asked writes in the thread a plain no to "did this do?", read by Clavia, or presses the button under the answer, **the system shall** count it as the answer not having done; a line or a press from anybody else **shall** not count.

```rule
id: legal-request.answer-channel-ask.r.what-counts-as-a-no
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-counts-as-a-no]
level: edge
examples: [legal-request.answer-channel-ask.x.somebody-else-says-no]
proofs: []
sources:
  - pm:answers.md "the person has to say in the thread that the answer did not do it"
  - pm:answers.md "both: any plain no from the person who asked, read by Clavia, or a button under the answer pressed by the person who asked; nobody else's line or press counts"
```

#### legal-request.answer-channel-ask.r.a-few-days-then-cold · A no after seven days starts a fresh ask, not the old one
**When** the person says the answer did not do more than seven days after Clavia asked, **the system shall** treat it as a fresh ask and read it again, and **shall not** raise the old one.

```rule
id: legal-request.answer-channel-ask.r.a-few-days-then-cold
ears: event
uses: [legal-request.f.received]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.intake-channels-how-many-days-is-a-few, q.legal-request-channel-where-the-waiting-is-remembered]
remembers: the time of Clavia's "did this do?" in the channel thread, until the seven days have passed
examples: [legal-request.answer-channel-ask.x.a-no-ten-days-later]
proofs: []
sources:
  - pm:answers.md "only for a few days: after that the thread is cold, and saying the answer did not do starts a fresh ask rather than reviving the closed one"
  - pm:answers.md "seven, so a working week covers somebody who asked on a Friday and read it on the Monday"
```

## 3. Examples

```example
id: legal-request.answer-channel-ask.x.payment-terms
rules: [legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did, legal-request.answer-channel-ask.r.an-answered-ask-is-kept-off-screen]
case: outside
states: []
given:
  - the playbook "Sales MSA" says our standard payment term is 30 days
when: Priya tags the app with "what is our standard payment term?"
then:
  - Clavia answers in the thread "Our standard is 30 days (Sales MSA playbook). Did this do what you needed?"
  - read back: no record of the app holds the question or the answer, and the Intake list is unchanged
proof: none
```

```example
id: legal-request.answer-channel-ask.x.what-the-acme-contract-says
rules: [legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers, legal-request.answer-channel-ask.r.no-check-on-who-hears]
case: who-may
states: []
given:
  - the signed Acme MSA caps liability at 1x fees; Dan is a Slack guest with no platform user, in #deal-acme with 14 others
when: Dan tags the app with "what is the liability cap in our Acme contract?"
then:
  - Clavia answers in #deal-acme "The signed Acme MSA caps liability at 1x fees."
  - nobody is asked whether Dan may see that contract
  - read back: the 14 others in #deal-acme can read the answer in the thread
proof: none
```

```example
id: legal-request.answer-channel-ask.x.not-in-our-papers
rules: [legal-request.answer-channel-ask.r.when-nothing-covers-the-ask, legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers]
case: empty-input
states: []
given:
  - no playbook, standard clause or signed contract talks about export controls
when: Priya asks "do export rules apply to our Brazil deal?"
then:
  - Clavia says "I can't answer this from our playbooks or contracts. Raise it as a request?"
  - read back: the Intake list shows no request until Priya says yes
proof: none
```

```example
id: legal-request.answer-channel-ask.x.nobody-replies
rules: [legal-request.answer-channel-ask.r.silence-closes-it]
case: time
states: []
given:
  - Clavia answered Priya and asked "Did this do what you needed?"
when: nobody replies for two weeks
then:
  - nothing is raised
  - read back: the Intake list shows no request from that thread
proof: none
```

```example
id: legal-request.answer-channel-ask.x.it-did-not-do
rules: [legal-request.answer-channel-ask.r.silence-closes-it]
case: time
states: []
given:
  - Clavia answered Priya on Monday and asked "Did this do what you needed?"
when: Priya replies "no, I need someone to look at their version" on Tuesday
then:
  - legal-request.raise-from-channel starts for Priya's ask
  - read back: the Intake list shows a new request from Slack with Priya as the submitter
proof: none
```

```example
id: legal-request.answer-channel-ask.x.somebody-else-says-no
rules: [legal-request.answer-channel-ask.r.what-counts-as-a-no]
case: who-may
states: []
given:
  - Clavia answered Priya's ask in #deal-acme
when: Omar, who did not ask, replies "no, that is wrong" and presses the button under the answer
then:
  - nothing is raised
  - read back: the Intake list shows no request from that thread
proof: none
```

```example
id: legal-request.answer-channel-ask.x.a-no-ten-days-later
rules: [legal-request.answer-channel-ask.r.a-few-days-then-cold]
case: time
states: []
given:
  - Clavia answered Priya on 1 March and asked "Did this do?"; the window is seven days
when: Priya replies "no" on 11 March
then:
  - the old answer is not raised; Clavia reads Priya's line as a fresh ask
  - read back: no request is made until Priya lets the new reading stand
proof: none
```

```example
id: legal-request.answer-channel-ask.x.an-archived-playbook
rules: [legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source]
case: deleted-link
states: []
given:
  - the playbook "Old Sales MSA" says payment is 60 days and is archived; no live playbook or signed contract talks about payment terms
when: Priya asks "what is our standard payment term?"
then:
  - Clavia does not quote the archived playbook, and says it cannot answer from the company's papers and asks whether to raise it as a request
  - read back: no answer in the thread names Old Sales MSA
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a person waiting on "did this do?" is held by the channel thread, not by a state of this app.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.answer-channel-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.answer-channel-ask.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.answer-channel-ask.k.outside | outside | legal-request.answer-channel-ask.r.answers-in-the-thread-and-asks-whether-it-did |
| legal-request.answer-channel-ask.k.who-may | who-may | legal-request.answer-channel-ask.r.no-check-on-who-hears |
| legal-request.answer-channel-ask.k.server-check | server-check | n/a: the PM ruled that nothing is checked before an answer, so there is no refusal to make on the server |
| legal-request.answer-channel-ask.k.time | time | legal-request.answer-channel-ask.r.a-few-days-then-cold |
| legal-request.answer-channel-ask.k.empty-input | empty-input | legal-request.answer-channel-ask.r.when-nothing-covers-the-ask |
| legal-request.answer-channel-ask.k.deleted-link | deleted-link | legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source |
| legal-request.answer-channel-ask.k.read-cap | read-cap | q.legal-request-channel-how-much-the-answer-reads |
| legal-request.answer-channel-ask.k.scope | scope | q.legal-request-channel-how-much-the-answer-reads |
| legal-request.answer-channel-ask.k.outside-value | outside-value | n/a: every value it sends is read from the company's own papers at the time of the answer; nothing is fixed |
| legal-request.answer-channel-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.answer-channel-ask.k.part-done | part-done | n/a: it writes nothing in the app; a run that stops leaves only what it already wrote in the thread |
| legal-request.answer-channel-ask.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-when-nothing-covers-the-ask
blocks: [legal-request.answer-channel-ask.r.when-nothing-covers-the-ask]
ask: A general ask is not covered by any playbook, standard clause or signed contract. What does Clavia say?
options: [it says it cannot answer from the company's papers, and asks whether to raise it as a request; it says it cannot answer, and nothing else; it raises a request at once]
recommended: it says it cannot answer from the company's papers, and asks whether to raise it as a request
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "it says it cannot answer from the company's papers, and asks whether to raise it as a request". Carried by dec.2026-11-21.when-nothing-covers-clavia-offers-a-request
```

```question
id: q.legal-request-channel-what-counts-as-a-no
blocks: [legal-request.answer-channel-ask.r.what-counts-as-a-no]
ask: What counts as saying the answer did not do, and from whom?
options: [any plain no from the person who asked, read by Clavia, and nobody else's line counts; a button under the answer, pressed by the person who asked; any no in the thread, from anybody]
recommended: any plain no from the person who asked, read by Clavia, and nobody else's line counts
default_if_no_answer: any plain no from the person who asked, read by Clavia, and nobody else's line counts
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first two options together, Nishtha Sharma on 2026-11-21 - pm:answers.md "both: any plain no from the person who asked, read by Clavia, or a button under the answer pressed by the person who asked; nobody else's line or press counts". The button is on the answer, before any request exists, so it sits beside the request-created message being the only message with an action from then on
```

```question
id: q.legal-request-channel-a-paper-that-is-gone
blocks: [legal-request.answer-channel-ask.k.deleted-link]
ask: An answer would rest on a playbook that is archived or a contract that was deleted from the repository. Is it used?
options: [only published playbooks and documents still in the repository are read; archived and deleted ones are never a source; archived playbooks are read too, with a word that they are archived; anything that was ever saved]
recommended: only published playbooks and documents still in the repository are read; archived and deleted ones are never a source
default_if_no_answer: only published playbooks and documents still in the repository are read; archived and deleted ones are never a source
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: Nishtha Sharma on 2026-11-21 - pm:answers.md "archived and deleted ones are never a source", carried by legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source
```

```question
id: q.legal-request-channel-how-much-the-answer-reads
blocks: [legal-request.answer-channel-ask.k.read-cap]
ask: How much does one answer read? The repository may hold thousands of contracts.
options: [a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full; only the playbooks and clauses, and the repository by the counterparty the ask names; everything, with no cap]
recommended: a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full
default_if_no_answer: a search over all published playbooks, standard clauses and the whole repository, and at most the 10 best matches are read in full
door: two-way
level: edge
who: engineering
status: open
answer: none
```
