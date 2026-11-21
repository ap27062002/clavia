---
id: legal-request.offer-two-ways-to-ask
kind: action
thing: legal-request
verb: domain
title: Offer two ways in when somebody asks Clavia to create a request without saying what it is for
feature: feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways
who_may: [actor.channel]
started_from: []
started_by: [legal-request.read-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.offer-two-ways-to-ask.r.only-the-asker-picks -> legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker]
---

# Offer two ways in when somebody asks Clavia to create a request without saying what it is for

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-offer-two-ways-to-ask.md](../../answers/legal-request-offer-two-ways-to-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Somebody in Slack asks Clavia to create a request and says
nothing about what it is for. The reading (legal-request.read-channel-ask) hands it here. Clavia
replies in the thread with two options: type the details in the conversation, or fill in the
request form. Typed details are taken as the ask and go to the reading. The form option opens the
Slack request form (legal-request.open-slack-form). An ask that already says what is needed skips
this step, and a bare tag of Clavia with no words is asked what the person needs instead
(dec.2026-11-21.a-bare-tag-is-asked-what-it-needs). Nothing is written in the app.

Section 1 of the 2026-11-21 request asks for this, in Slack; Teams and mail stay
as feat.intake-channels.scope.the-three-in-teams leaves them.

## 2. Rules

#### legal-request.offer-two-ways-to-ask.r.offers-two-ways · An ask to create a request with no subject gets two options
**When** somebody asks Clavia in Slack to create a request without saying what it is for, **the system shall** reply in the thread with two options: type the details in the conversation, or fill in the request form.

```rule
id: legal-request.offer-two-ways-to-ask.r.offers-two-ways
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.offer-two-ways-to-ask.x.priya-asks-for-a-request]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "When someone asks Clavia to create a request without saying what it's for, Clavia replies with two options:"
  - pm:request-2026-11-21-slack-form-and-updates.md "type the details in the conversation;"
  - pm:request-2026-11-21-slack-form-and-updates.md "fill in the request form."
  - proto:slack-v2/slack.html "What do you need? Tell me about it here, with the counterparty and any document, or fill in the form if that’s easier."
```

How it looks: one reply in the thread, one sentence that names both ways (tell it here, with the
counterparty and any document, or fill in the form), and one button under it. Typing needs no
button: the person just replies. The button reads Fill in the request form, from her words, where
the prototype says only Fill in the form.

#### legal-request.offer-two-ways-to-ask.r.typed-details-are-the-ask · Details typed after the options are taken as the ask
**When** the person answers the two options by typing the details in the thread, **the system shall** take that message as the ask and hand it to legal-request.read-channel-ask.

```rule
id: legal-request.offer-two-ways-to-ask.r.typed-details-are-the-ask
ears: event
uses: [legal-request.f.detail]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.offer-two-ways-to-ask.x.priya-types-the-details]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If they type the details, Clavia takes that message as the request."
```

What happens next is the reading and the confirm of legal-request.raise-from-channel, as for any ask.

#### legal-request.offer-two-ways-to-ask.r.an-ask-that-says-what-it-needs-skips-the-options · An ask that already says what is needed goes straight to the reading
**When** the first message that asks Clavia to create a request already says what is needed, **the system shall** offer no options and go straight to the reading.

```rule
id: legal-request.offer-two-ways-to-ask.r.an-ask-that-says-what-it-needs-skips-the-options
ears: event
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.offer-two-ways-to-ask.x.omar-says-what-he-needs]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the first message already says what they need, Clavia goes straight to reading the request."
```

#### legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form · The form option opens the Slack request form
**When** the person picks the form option, **the system shall** open the Slack request form through legal-request.open-slack-form.

```rule
id: legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.offer-two-ways-to-ask.x.priya-picks-the-form]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1."
```

#### legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create · What counts as asking to create a request with no subject
**When** a message tags Clavia, **the system shall** treat it as an ask to create a request with no subject when it asks for a request and names no counterparty, document or question, so "create a request" or "I need legal" gets the two options, and **shall** read anything else as an ask in the usual way; a tag with no other words gets no options and is asked what the person needs (legal-request.offer-two-ways-to-ask.r.a-bare-tag).

```rule
id: legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create
ears: event
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-counts-as-asking-to-create]
level: edge
examples: [legal-request.offer-two-ways-to-ask.x.priya-asks-for-a-request, legal-request.offer-two-ways-to-ask.x.omar-says-what-he-needs]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "When someone asks Clavia to create a request without saying what it's for, Clavia replies with two options:"
  - pm:answers.md "it asks for a request and names no counterparty, document or question, so "
```

#### legal-request.offer-two-ways-to-ask.r.a-bare-tag · A tag of Clavia with no other words is asked what the person needs
**When** a bare tag of Clavia arrives with no other words, **the system shall not** offer the two options, and **shall** leave it to the reading's question of what the person needs from legal (legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs).

```rule
id: legal-request.offer-two-ways-to-ask.r.a-bare-tag
ears: event
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-21.a-bare-tag-is-asked-what-it-needs
questions: [q.legal-request-channel-a-bare-tag-of-clavia]
level: edge
examples: [legal-request.offer-two-ways-to-ask.x.priya-only-tags-clavia]
proofs: []
sources:
  - pm:answers.md "a question asking what the person needs from legal, and Clavia reads their next line"
  - pm:answers.md "it asks what the person needs from legal, and reads their next line"
```

Her answer of 2026-11-21 to q.legal-request-channel-a-bare-tag-of-clavia overrides the last part of
her answer to q.legal-request-channel-what-counts-as-asking-to-create ("a bare tag of Clavia with no
other words gets the options too"): a bare tag gets the question, not the two options
(dec.2026-11-21.a-bare-tag-is-asked-what-it-needs).

#### legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker · Whoever picks one of the two options becomes the asker
**When** somebody other than the person who asked types details or picks the form under the two options, **the system shall** take their pick, and **shall** make them the asker from then on, so they are the one who may let the reading stand (legal-request.raise-from-channel.r.who-may-let-it-stand) and the form's submitter.

```rule
id: legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-who-may-pick-an-option]
level: edge
examples: [legal-request.offer-two-ways-to-ask.x.ken-picks-for-priya, legal-request.offer-two-ways-to-ask.x.priya-types-the-details]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Only the person who asked can confirm."
  - pm:answers.md "yes, and whoever picks becomes the asker"
```

#### legal-request.offer-two-ways-to-ask.r.options-nobody-picks · Options nobody picks leave nothing raised
**While** nobody has picked one of the two options, **the system shall** raise nothing, and **shall** treat a pick after the seven days of legal-request.answer-channel-ask.r.a-few-days-then-cold as a fresh ask.

```rule
id: legal-request.offer-two-ways-to-ask.r.options-nobody-picks
ears: state
uses: [legal-request.f.thread]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-options-nobody-picks]
level: edge
remembers: Clavia's last reply in the channel thread and its time, as legal-request.read-channel-ask.r.where-the-waiting-is-remembered keeps it, until the channel deletes the thread
examples: [legal-request.offer-two-ways-to-ask.x.priya-comes-back-later]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Clavia replies with two options:"
  - pm:answers.md "the same few days as an answered ask, after which a reply starts a fresh ask"
  - pm:answers.md "seven, so a working week covers somebody who asked on a Friday and read it on the Monday"
```

## 3. Examples

```example
id: legal-request.offer-two-ways-to-ask.x.priya-asks-for-a-request
rules: [legal-request.offer-two-ways-to-ask.r.offers-two-ways, legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create]
case: outside
states: []
given:
  - Slack is connected, and the app is in #deal-acme
when: Priya writes "@Clavia create a request" in #deal-acme
then:
  - Clavia replies in the thread with one message naming both ways, telling it here or filling in the form, and one button, Fill in the request form
  - nothing is raised
  - read back: the Intake list shows no new request, and the thread holds one reply from Clavia
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.priya-types-the-details
rules: [legal-request.offer-two-ways-to-ask.r.typed-details-are-the-ask, legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker]
case: outside
states: []
given:
  - Clavia offered Priya the two options in #deal-acme
when: Priya replies "an NDA with Acme, mutual, by Friday"
then:
  - her message is handed to the reading as her ask
  - Clavia replies with what it read and asks whether to raise it
  - read back: the thread shows the reading, and the Intake list still shows no request until Priya confirms
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.omar-says-what-he-needs
rules: [legal-request.offer-two-ways-to-ask.r.an-ask-that-says-what-it-needs-skips-the-options, legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create]
case: empty-input
states: []
given:
  - Slack is connected
when: Omar writes "@Clavia create a request to review the Globex MSA"
then:
  - no options are offered; Clavia replies with what it read
  - read back: the thread holds the reading and no two options
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.priya-picks-the-form
rules: [legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form]
case: outside
states: []
given:
  - Clavia offered Priya the two options in #deal-acme
when: Priya presses Fill in the request form
then:
  - the Slack request form opens for Priya, asking what she needs
  - read back: the form shows the two choices, Ask legal a question and Get a contract drafted or reviewed
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.ken-picks-for-priya
rules: [legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker]
case: who-may
states: []
given:
  - Clavia offered Priya the two options in #deal-acme
when: Ken, who did not ask, replies "a DPA with Acme"
then:
  - Ken's line is read as the ask, and Ken is the asker from then on
  - read back: the thread shows Clavia's reading of Ken's words, waiting on Ken to let it stand
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.priya-only-tags-clavia
rules: [legal-request.offer-two-ways-to-ask.r.a-bare-tag]
case: empty-input
states: []
given:
  - Slack is connected, and the app is in #deal-acme
when: Priya writes only "@Clavia" in #deal-acme
then:
  - Clavia replies in the thread asking what Priya needs from legal, with no options, and reads her next line as the ask
  - read back: the Intake list shows no new request, and the thread holds one reply from Clavia with no buttons
proof: none
```

```example
id: legal-request.offer-two-ways-to-ask.x.priya-comes-back-later
rules: [legal-request.offer-two-ways-to-ask.r.options-nobody-picks]
case: time
states: []
given:
  - Clavia offered Priya the two options on Monday, and nobody answered; the window is seven days
when: Priya replies with the details twelve days later
then:
  - her line is read as a fresh ask
  - read back: the Intake list shows nothing raised in the twelve days between
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through a request; the options come before one exists.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.offer-two-ways-to-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.offer-two-ways-to-ask.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.offer-two-ways-to-ask.k.outside | outside | legal-request.offer-two-ways-to-ask.r.offers-two-ways |
| legal-request.offer-two-ways-to-ask.k.who-may | who-may | legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker |
| legal-request.offer-two-ways-to-ask.k.server-check | server-check | n/a: started only by the reading inside the channel connection; nobody calls it from a browser |
| legal-request.offer-two-ways-to-ask.k.time | time | legal-request.offer-two-ways-to-ask.r.options-nobody-picks |
| legal-request.offer-two-ways-to-ask.k.empty-input | empty-input | legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create |
| legal-request.offer-two-ways-to-ask.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-request.offer-two-ways-to-ask.k.read-cap | read-cap | n/a: it reads one message, never a list |
| legal-request.offer-two-ways-to-ask.k.outside-value | outside-value | legal-request.offer-two-ways-to-ask.r.offers-two-ways |
| legal-request.offer-two-ways-to-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |

## 7. Screen text that must match
None: the two options are drawn in Slack, not in the app. Their words are in legal-request.offer-two-ways-to-ask.r.offers-two-ways.

## 8. Open questions

```question
id: q.legal-request-channel-what-counts-as-asking-to-create
blocks: [legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create]
ask: Somebody tags Clavia asking for a request. When does that count as saying nothing about what it is for, so the two options are offered, rather than an ask to read?
options: [it asks for a request and names no counterparty, document or question, so "create a request" or "I need legal" gets the options; a bare tag of Clavia with no other words gets the options too | only the words "create a request" with nothing else | Clavia always offers the two options first when a request is asked for]
recommended: it asks for a request and names no counterparty, document or question, so "create a request" or "I need legal" gets the options; a bare tag of Clavia with no other words gets the options too
default_if_no_answer: it asks for a request and names no counterparty, document or question, so "create a request" or "I need legal" gets the options; a bare tag of Clavia with no other words gets the options too
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "it asks for a request and names no counterparty, document or question, so " ... pm:answers.md "a bare tag of Clavia with no other words gets the options too". Its last part, the bare tag, meets her answer to q.legal-request-channel-an-ask-with-no-words and was asked again as q.legal-request-channel-a-bare-tag-of-clavia, whose answer of 2026-11-21 overrides it: a bare tag is asked what the person needs
```

```question
id: q.legal-request-channel-who-may-pick-an-option
blocks: [legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker]
ask: Clavia offers the two options in a channel thread, and somebody other than the person who asked types details or presses Fill in the request form. Is that taken?
options: [no: only the person who asked may pick, as only they may confirm, and anybody else is told so; yes: anybody in the thread may, and the person who asked stays the asker; yes, and whoever picks becomes the asker]
recommended: no: only the person who asked may pick, as only they may confirm, and anybody else is told so
default_if_no_answer: no: only the person who asked may pick, as only they may confirm, and anybody else is told so
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the third option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "yes, and whoever picks becomes the asker"
```

```question
id: q.legal-request-channel-options-nobody-picks
blocks: [legal-request.offer-two-ways-to-ask.r.options-nobody-picks]
ask: Clavia offers the two options and nobody picks one. How long do they stay open?
options: [the same few days as an answered ask, after which a reply starts a fresh ask; for as long as the thread exists; until the next message in the thread]
recommended: the same few days as an answered ask, after which a reply starts a fresh ask
default_if_no_answer: the same few days as an answered ask, after which a reply starts a fresh ask
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the same few days as an answered ask, after which a reply starts a fresh ask"; the few days are seven (q.intake-channels-how-many-days-is-a-few)
```

```question
id: q.legal-request-channel-a-bare-tag-of-clavia
blocks: [legal-request.offer-two-ways-to-ask.r.a-bare-tag]
ask: Two of your answers of 2026-11-21 meet on a message that only tags Clavia, with no other words. One says a bare tag of Clavia gets the two options (type the details, or fill in the form). The other says a tag with no words, only a file, or only the tag gets asked what the person needs from legal, and Clavia reads their next line. Which does a bare tag get?
options: [the two options, as for "create a request"; a tag with only a file is still asked what the person needs | a question asking what the person needs from legal, and Clavia reads their next line | the question what the person needs, with the two options under it]
recommended: the two options, as for "create a request"; a tag with only a file is still asked what the person needs
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "a question asking what the person needs from legal, and Clavia reads their next line". Carried by dec.2026-11-21.a-bare-tag-is-asked-what-it-needs; it overrides the bare-tag part of her answer to q.legal-request-channel-what-counts-as-asking-to-create
```
