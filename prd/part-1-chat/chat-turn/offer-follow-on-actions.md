---
id: chat-turn.offer-follow-on-actions
kind: action
thing: chat-turn
verb: domain
title: Offer what the person might do next, as pills nothing runs on its own
feature: feat.chat-how-it-asks.scope.follow-on-actions
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# Offer what the person might do next, as pills nothing runs on its own

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-offer-follow-on-actions.md](../../answers/chat-turn-offer-follow-on-actions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**This page is the prototype's record, and none of its rules is this phase's product.** Apoorva Ankit
settled on 2026-12-02 that the pills are only for the prototype, all of them, and
dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase carries that answer with the
cost she was shown: every rule below keeps its sentence, its id and its sources with
`status: removed`, so what the demonstration offered stays readable and nobody builds it. The page is
kept for exactly that reason. What follows is written in the present tense because it describes what
the prototype did, not what the product will do.

After a result, Clavia offers one row of pills saying what the person might do next: file it on a
request, make something else from the same analysis, write a covering note, keep the ladder or the
template that arrived as a file, publish a template, turn an answer into a page. Each is a
suggestion, each is one tap to accept, and each can be ignored. None of them runs on its own.

They are drawn from what the enterprise brain knows and can do for this matter, so a suggestion
appears only where it can actually be carried out here. Nothing is offered that Clavia could not
do if it were pressed.

**Nothing of this is built.** What each pill then does belongs to the action it starts:
chat-thread.make-something-else-from-this for the eleven outputs,
chat-thread.update-a-request-from-chat for filing it on a request, chat-thread.make-a-template for
publishing a template. This page is the offer.

## 2. Rules

#### chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own · A pill is a suggestion the person presses, and nothing runs on its own
**The system shall** offer every follow-on action as a button the person presses, and **shall not** carry any of them out unasked.

```rule
id: chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own
ears: ubiquitous
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait]
sources:
  - pm:request-2026-12-02-chat-flows.md "One row of hairline pills (28px, 12.5px). Every one is a button the person presses; none runs on its own (D4)."
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
```

**Removed this phase.** dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase settles that no follow-on pill is this phase's product, so there is no pill for this rule to hold over. The sentence is kept word for word, because it is the principle the prototype demonstrated and the one a later phase would have to start from.

**This is her first principle on this surface.** The pill is where the whole journey's rule that a
person presses everything is most easily broken, because the next step is obvious and Clavia could
just do it. Filing a redline back on a request as its next version is exactly that, and it is a
pill.

#### chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here · Nothing is offered that the brain cannot carry out here
**If** the brain cannot carry an action out for this matter, **then the system shall** show no pill for it.

```rule
id: chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here
ears: unwanted
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-pills-what-the-brain-is-asked]
examples: [chat-turn.offer-follow-on-actions.x.a-pill-the-brain-cannot-do-is-not-offered, chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait]
sources:
  - pm:request-2026-12-02-chat-flows.md "Needs: the action list from the brain for this matter; nothing is shown for an action the brain cannot carry out."
  - pm:request-2026-12-02-chat-flows.md "Suggestions only, drawn from what the UnifyApps native enterprise brain knows and can do here; never done on their own, ignorable, one tap to accept."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Nothing asks the brain which actions it can carry out here, because no row of pills is drawn at all. What the brain would be asked is still an open question below.

#### chat-turn.offer-follow-on-actions.r.the-pills-are-one-row-after-the-result · The pills are one row, after the result
**When** a result has been shown, **the system shall** put its follow-on actions in one row of hairline pills under it.

```rule
id: chat-turn.offer-follow-on-actions.r.the-pills-are-one-row-after-the-result
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait]
sources:
  - pm:request-2026-12-02-chat-flows.md "One row of hairline pills (28px, 12.5px). Every one is a button the person presses; none runs on its own (D4)."
  - pm:request-2026-12-02-chat-flows.md "For: what the person might do next, offered after a result."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. The row of pills itself is what went, so the shape it would have taken under a result is a record of the prototype's layout.

#### chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result · Which pill is offered turns on what the result was
**When** the pills are drawn, **the system shall** offer each one only after the kind of result it belongs to: filing on a request and making something else after a redline or a draft, a covering note after a draft or a summary, keeping a playbook or a template where the ladder or the template arrived as a file, publishing after a template is made, and a page after a status or the day.

```rule
id: chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait, chat-turn.offer-follow-on-actions.x.the-keep-it-pill-is-offered-once]
sources:
  - pm:request-2026-12-02-chat-flows.md "Used by: the end of the redline, draft and note flows."
  - pm:request-2026-12-02-chat-flows.md "Files it on a request, as the next version. Offered, never automatic."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Which pill followed which kind of result was the whole of her Follow-on actions table, and every one of the six pills named in it goes out together.

#### chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work · Keeping a ladder or a template that arrived as a file is offered once, after the work
**When** the playbook or the template used in a run arrived as a file rather than from the shelf, **the system shall** offer once, after the work is done, to keep it, as a button.

```rule
id: chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.the-keep-it-pill-is-offered-once]
sources:
  - pm:request-2026-12-02-chat-flows.md "Offered once, after the work. A button, never automatic."
  - pm:request-2026-12-02-chat-flows.md "Use it for this run, and offer once afterwards, as a button, to add it to Playbooks (D4). Prototype does this."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Keep this as a playbook and Keep this as a template are both pills, so a ladder or a template that arrived as a file is used for the run and nothing offers to keep it.

#### chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act · Publishing a template is the person's own act, and is never done for them
**If** the result is a template Clavia made, **then the system shall** offer publishing it as a button and **shall not** publish it, nor make it live for other people, itself.

```rule
id: chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act
ears: unwanted
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.publishing-waits-for-the-person, chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never publish a template or make one live for other people."
  - pm:request-2026-12-02-chat-flows.md "Nothing goes live on its own."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase, which takes Publish for everyone out with the rest. That publishing is the person's own act is not weakened by this: nothing publishes, because nothing offers to.

What publishing then does, and who may use the draft before anybody publishes it, is
chat-thread.make-a-template.

#### chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send · A pill that offers a note offers a draft, never a send
**If** a pill offers an email or a note, **then the system shall** draft it with no recipient on it and **shall not** send it.

```rule
id: chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send
ears: unwanted
uses: []
cases: [outside, who-receives]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.offer-follow-on-actions.x.a-covering-note-is-a-draft-with-no-recipient, chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never send a note. Never put a recipient on one."
  - pm:request-2026-12-02-chat-flows.md "It has no recipient and none of our playbook in it."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase, since An email to send it with is a pill. A note asked for by typing a message is untouched, and chat-turn.draft-an-email still drafts it with nobody on it.

#### chat-turn.offer-follow-on-actions.r.the-pills-stay-after-one-is-taken · The pills stay after one is taken
**When** a pill is pressed, **the system shall** leave the result and the rest of the row in place.

```rule
id: chat-turn.offer-follow-on-actions.r.the-pills-stay-after-one-is-taken
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.offer-follow-on-actions.x.the-row-survives-one-press]
sources:
  - pm:request-2026-12-02-chat-flows.md "All eleven leave the redlined agreement and the follow-on pills in place."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. With no row of pills there is none left standing after a press.

## 3. Examples

```example
id: chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait
rules: [chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own, chat-turn.offer-follow-on-actions.r.the-pills-are-one-row-after-the-result, chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result, chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here, chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act, chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send]
case: outside
states: []
given:
  - a redline just finished, on a document that came from a request
when: the reply is drawn
then:
  - one row of pills sits under the result, offering to file it on the request and to make something else from it
  - the redline is not filed anywhere, nothing is tagged on the request, and no note is written
  - the person leaves the conversation without pressing any of them and nothing has happened
proof: none
```

```example
id: chat-turn.offer-follow-on-actions.x.a-pill-the-brain-cannot-do-is-not-offered
rules: [chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here]
case: who-may
states: []
given:
  - a redline on a document that belongs to no request, in a workspace whose mail is not connected
when: the reply is drawn
then:
  - no pill offers to file it on a request, because there is none to file it on
  - no pill offers an email, because the brain cannot send or draft one here
  - the pills that are offered are the ones that can be carried out
proof: none
```

```example
id: chat-turn.offer-follow-on-actions.x.the-keep-it-pill-is-offered-once
rules: [chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work, chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result]
case: time
states: []
given:
  - a redline read against a ladder the person attached as a spreadsheet
when: the work is done
then:
  - one pill offers to keep that ladder as a playbook
  - it is offered after the work and not before it, and only once
  - nothing is added to the playbooks until it is pressed
proof: none
```

```example
id: chat-turn.offer-follow-on-actions.x.publishing-waits-for-the-person
rules: [chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act]
case: who-may
states: []
given:
  - a template Clavia has just made from three signed agreements
when: the reply is drawn
then:
  - a pill offers to publish it for everyone
  - the template is a draft until that is pressed, and nobody outside the chat can draft from it
  - pressing nothing leaves it a draft
proof: none
```

```example
id: chat-turn.offer-follow-on-actions.x.a-covering-note-is-a-draft-with-no-recipient
rules: [chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send]
case: who-receives
states: []
given:
  - a draft just made, and a pill offering an email to send it with
when: the person presses that pill
then:
  - a covering note is drafted with no recipient on it
  - nothing is sent, and nobody is told
  - the note holds none of our playbook
proof: none
```

```example
id: chat-turn.offer-follow-on-actions.x.the-row-survives-one-press
rules: [chat-turn.offer-follow-on-actions.r.the-pills-stay-after-one-is-taken]
case: copy
states: []
given:
  - a redline with its row of pills, one of them making something else from the analysis
when: the person presses it and the output is made
then:
  - the redline is still there and so is the row of pills
  - the person can press a second one for a second output
proof: none
```

## 4. Ripple
None: it sets no link row of this book. What a pressed pill writes, and what it links to, is the
action that pill starts.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. The pills are drawn once the turn has
finished, so nobody is part way through anything while they wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.offer-follow-on-actions.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.offer-follow-on-actions.k.copy | copy | n/a: a row of pills is never copied; each reply is offered its own |
| chat-turn.offer-follow-on-actions.k.outside | outside | chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own |
| chat-turn.offer-follow-on-actions.k.who-may | who-may | chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here |
| chat-turn.offer-follow-on-actions.k.time | time | chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work |
| chat-turn.offer-follow-on-actions.k.empty-input | empty-input | q.chat-asks-pills-when-there-are-none |
| chat-turn.offer-follow-on-actions.k.deleted-link | deleted-link | q.chat-asks-pills-when-what-they-act-on-is-gone |
| chat-turn.offer-follow-on-actions.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.offer-follow-on-actions.k.outside-value | outside-value | q.chat-asks-pills-what-the-brain-is-asked |
| chat-turn.offer-follow-on-actions.k.outside-must-not-hold | outside-must-not-hold | chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send |
| chat-turn.offer-follow-on-actions.k.who-receives | who-receives | chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send |

The who-receives row is answered by a refusal rather than by a decision: a pill drafts a note with
no recipient, so nothing a pill makes reaches anybody until the person sends it themselves, which
is outside these flows.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.offer-follow-on-actions.t.file-it-on-a-request | screen.bot-turn.follow-up | the pill that files it on a request | it would file the result on a request as the next version, and it does nothing at all until it is pressed. No such pill is drawn this phase: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase took it out, so nothing in the product says these words | chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own | yes |
| chat-turn.offer-follow-on-actions.t.make-something-else | screen.bot-turn.follow-up | the pill that makes something else from this | it opens the eleven readers of the same analysis, each of them a button of its own. dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase keeps the row as the prototype's record, and no such pill is drawn | chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result | yes |
| chat-turn.offer-follow-on-actions.t.keep-this-as-a-playbook | screen.bot-turn.follow-up | the pill that keeps this as a playbook or a template | the ladder or the template that arrived as a file this run would be added to the shelf, once, if it is pressed. Nothing offers it now, by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase | chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work | yes |
| chat-turn.offer-follow-on-actions.t.publish-for-everyone | screen.bot-turn.follow-up | the pill that publishes for everyone | it makes a template Clavia drafted usable by other people, which is the one act her principles will not let Clavia do for them. dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes the pill out, and publishing stays part-3-templates' own act | chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act | yes |

## 8. Open questions

```question
id: q.chat-asks-pills-what-the-brain-is-asked
blocks: [chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here, chat-turn.offer-follow-on-actions.k.outside-value]
ask: The pills are drawn from the action list the enterprise brain holds for this matter, and nothing is shown for an action it cannot carry out. What is the brain actually asked, and what does it answer with: the actions, the connectors, the record and the counterparty?
options: [one read per reply, asking which of a fixed list of follow-on actions can be carried out for this matter | a fixed list is shown and each pill checks for itself when pressed | the brain is asked once per conversation and the answer is reused for every reply in it]
recommended: one read per reply, asking which of a fixed list of follow-on actions can be carried out for this matter
default_if_no_answer: one read per reply, asking which of a fixed list of follow-on actions can be carried out for this matter
door: two-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.chat-asks-pills-when-there-are-none
blocks: [chat-turn.offer-follow-on-actions.k.empty-input]
ask: Every pill of a result turns out to be one the brain cannot carry out here. What is shown then? The book already has a conflict about a reply with nothing to offer (chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions).
options: [no row at all, rather than a row of pills that cannot be carried out | the row is drawn with the pills off and a line saying why | one pill is always offered, to make something else from the analysis]
recommended: no row at all, rather than a row of pills that cannot be carried out
default_if_no_answer: no row at all, rather than a row of pills that cannot be carried out
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-pills-when-what-they-act-on-is-gone
blocks: [chat-turn.offer-follow-on-actions.k.deleted-link]
ask: A pill is drawn to file a result on a request, or to keep a ladder as a playbook. That request is closed or deleted, or that file is gone, before the person presses it. What happens on the press?
options: [the press says the thing is gone and nothing is written, and the pill goes | the pill is checked again when it is pressed and offers the nearest way on, such as another request | the press files it anyway, on what the result was built from]
recommended: the press says the thing is gone and nothing is written, and the pill goes
default_if_no_answer: the press says the thing is gone and nothing is written, and the pill goes
door: two-way
level: edge
who: [product]
status: open
answer: none
```
