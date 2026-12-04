---
id: chat-thread.make-a-template
kind: action
thing: chat-thread
verb: domain
title: Make a template in a chat, agreeing what becomes a field, and leave it a draft
feature: feat.chat-drafting-and-templates.scope.make-a-template
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document, obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Make a template in a chat, agreeing what becomes a field, and leave it a draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-make-a-template.md](../../answers/chat-thread-make-a-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person attaches several signed agreements of one kind, or tags a playbook, and asks for a
template. Clavia says what it would build from, shows every passage it has judged and what it reads
each one as, and builds nothing until that is applied. What comes out is a draft that nobody has
published. This is the job kind.chat-job.template-from-precedents.

Everything about a template once it exists — how it is named, its type, its language, its
jurisdiction, its placeholder style, what its blanks card asks, publishing it, sharing it,
versioning it — is part-3-templates', in legal-template and the conventions page
conv.template-drafting, and this page does not say any of it again. That Clavia never publishes or
manages a template is conv.template-drafting.r.never-publishes-or-manages-a-template. Two of the
rules below say the opposite of what part-3 says today, and each one is a conflict with a question
rather than a quiet change.

## 2. Rules

#### chat-thread.make-a-template.r.what-it-is-built-from · What a template is built from, in order of strength, and a template built from one document says its fields are a guess
**When** a person asks for a template, **the system shall** build it from the strongest source it was given: several signed agreements of one kind, where what they all say is the template and what differs is a field, which needs three or four of them; failing that, one document, where the fields are a guess and the reply says so.

```rule
id: chat-thread.make-a-template.r.what-it-is-built-from
ears: event
uses: []
cases: [read-cap]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.make-a-template.x.three-signed-msas-become-a-template, chat-thread.make-a-template.x.one-document-is-a-guess]
sources:
  - pm:request-2026-12-02-chat-flows.md "From, in order of strength: several signed agreements of one kind (what they all say is the template; what differs is a field; needs three or four), a playbook (every clause at our starting position, the fallback kept beside it as an alternative), one document (fields are a guess, and it says so)."
```

#### chat-thread.make-a-template.r.a-playbook-can-be-the-source · A chat flow may build a template from a playbook's starting positions, and the template holds no link to the playbook
**While** the source a person gave in a chat flow is a playbook, **the system shall** build the template with every clause at our starting position and keep the fallback wording beside it as an alternative, **and shall not** link the template to that playbook, name it on the template, or record which version of it the wording came from.

```rule
id: chat-thread.make-a-template.r.a-playbook-can-be-the-source
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions
questions: []
examples: [chat-thread.make-a-template.x.a-playbook-becomes-a-template]
sources:
  - pm:answers.md "in a chat flow the user can ask to build the template from the starting positiond but it is never linked to the playbook"
  - pm:request-2026-12-02-chat-flows.md "From, in order of strength: several signed agreements of one kind (what they all say is the template; what differs is a field; needs three or four), a playbook (every clause at our starting position, the fallback kept beside it as an alternative), one document (fields are a guess, and it says so)."
  - pm:request-2026-12-02-chat-flows.md "Every clause at our starting position; the fallback kept beside it as an alternative."
```

**This was a conflict and she settled it on 2026-12-02.** The ruling is
dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions, and that page is where it
is written up: the question put to her, both of her answers, which she picked, why, and the price of
picking it. What is left for this page is the rule above. Its two parts are both hers and both bind.

**The convention rule it sits against is conv.template-drafting.r.never-uses-playbooks**, which is
where part-3-templates keeps her words of 2026-11-26 and the narrowing they took on the Templates
screens. Nothing of hers was withdrawn, and this page restates neither side of it.

#### chat-thread.make-a-template.r.nothing-attached-is-a-refusal · With nothing attached it asks what to build from, and builds nothing
**If** nothing is attached or tagged when a template is asked for, **then the system shall** ask what to build from and **shall** build nothing until that is answered, because a template from house style looks exactly like one built from fifty signed agreements.

```rule
id: chat-thread.make-a-template.r.nothing-attached-is-a-refusal
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.make-a-template.x.nothing-attached, chat-thread.make-a-template.x.three-signed-msas-become-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Nothing attached is a refusal: it asks what to build from, because a template from house style looks exactly like one built from fifty signed agreements."
```

#### chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card · One card shows every passage it has judged and what it reads each one as, and nothing is built until it is applied
**When** a template is being made, **the system shall** show one card holding every passage it has judged, each row showing the passage itself and not only its heading, with what it reads that passage as, **shall** let a person untick what the template should leave out or change what a passage is read as, and **shall** build nothing until the card is applied.

```rule
id: chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: conflict
decision: none
questions: [q.chat-thread-make-a-template-what-becomes-a-field-card]
examples: [chat-thread.make-a-template.x.three-signed-msas-become-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Each row shows the passage being judged, not just its heading, and is read as one of four things:"
  - pm:request-2026-12-02-chat-flows.md "Fixed text is carried word for word and never asked about; a field is left blank and filled per deal. Untick anything the template should leave out, or change what it is. Everything drafted from this inherits the split."
```

#### chat-thread.make-a-template.r.each-reading-has-its-own-effect · A passage is read as fixed text, a field, an alternative or left out, and everything drafted from the template inherits that split
**When** the card is applied, **the system shall** carry each passage by what it was read as: fixed text carried word for word and never asked about; a field left blank and asked each time, or filled from the record; an alternative kept beside its clause and swapped in for the deals that need it; and a passage left out not carried at all — and everything drafted from the template inherits that split.

```rule
id: chat-thread.make-a-template.r.each-reading-has-its-own-effect
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: conflict
decision: none
questions: [q.chat-thread-make-a-template-what-becomes-a-field-card]
examples: [chat-thread.make-a-template.x.three-signed-msas-become-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Carried word for word, never asked about"
  - pm:request-2026-12-02-chat-flows.md "Left blank and asked each time, or filled from the record"
  - pm:request-2026-12-02-chat-flows.md "Kept beside the clause, swapped in for deals that need it"
  - pm:request-2026-12-02-chat-flows.md "Not carried at all"
  - pm:request-2026-12-02-chat-flows.md "For the parts of somebody else's document about their deal"
```

**What each way of getting it wrong costs, in her words.** A passage left as fixed text that should
have been a field makes the first draft carry the last deal's counterparty and numbers and look
finished (`pm:request-2026-12-02-chat-flows.md "If it should be a field, the first draft carries the last deal's counterparty and numbers and looks finished"`),
and a passage made a field that should have been fixed asks every drafter a question with one right
answer (`pm:request-2026-12-02-chat-flows.md "If it should be fixed, every drafter is asked a question with one right answer"`).
An alternative is where a playbook's fallback wording lives
(`pm:request-2026-12-02-chat-flows.md "It is where a playbook's fallback wording lives"`). That a
template never keeps a deal's own values in its wording, and that an unknown value stays a blank
rather than a real-looking sample, are part-3's conv.template-drafting.r.never-keeps-deal-values and
conv.template-drafting.r.unknown-values-stay-blanks, and are not written again here.

#### chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes · What comes out is a draft, and nothing goes live until a person presses Publish for everyone
**When** a template has been made in a chat, **the system shall** leave it a draft, usable by its maker, until a person presses Publish for everyone, and **shall** publish nothing and make nothing live for other people on its own.

```rule
id: chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes
ears: event
uses: [legal-template.f.status, legal-template.f.live]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.make-a-template.x.three-signed-msas-become-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Nothing goes live on its own. A template made in a chat is a draft, usable by its maker, and by anyone the chat has been shared with as an editor or contributor, until a person publishes it."
  - pm:request-2026-12-02-chat-flows.md "Never publish a template or make one live for other people."
  - pm:request-2026-12-02-chat-flows.md "A template is a multiplier: one wrong clause is wrong in every agreement drafted from it. A draft shared with editors can spread to them and no further."
```

**Why this rule stops where it does.** Her sentence also says the draft is usable by anyone the
chat has been shared with as an editor or contributor, and what that lets such a person do was her
open decision 16, added on 2 December. She answered it the same day, and the rule below carries that
answer. What a published template is, and who may publish one, is part-3's.

#### chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template · An editor on the chat may change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's
**When** the chat a draft template was made in has been shared, **the system shall** let an editor on that chat change the draft template as well as use it, **shall** let a contributor use it and not change it, and **shall** leave publishing it to the person who made it.

```rule
id: chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template
ears: event
uses: [legal-template.f.status, legal-template.f.blocks]
cases: [who-may-use-the-draft]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-12-02.an-editor-on-the-chat-may-edit-the-draft-template
level: main
questions: []
examples: [chat-thread.make-a-template.x.an-editor-changes-the-draft-and-a-contributor-cannot]
sources:
  - pm:answers.md "editors may edit it too: an editor on the chat can change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's"
  - pm:request-2026-12-02-chat-flows.md "Nothing goes live on its own. A template made in a chat is a draft, usable by its maker, and by anyone the chat has been shared with as an editor or contributor, until a person publishes it."
```

**This is not what the book recommended, and she was shown what it costs before she chose it.** The
recommendation was that an editor or contributor could use the draft and neither could change it.
She chose the wider grant with the cost in front of her, and the cost is this. A template is a
multiplier, so a second person's edit does not stay in the draft: it reaches every document anybody
later drafts from that template, including the documents of people who never opened the chat the
edit was made in. And while the template is a draft there is no version and no record of who changed
what, so an edit that turns out to be wrong cannot be traced to the person who made it or read back
as it was before. That is the price of the choice she made, not a fault in it: her own words on the
multiplier, and why she took the wider grant anyway, are quoted in full on the decision page.

**What is still open, because her answer does not reach it.** Whether a draft template keeps any
record of who changed it before it is published is q.chat-thread-make-a-template-a-draft-templates-record-of-who-changed-it,
below. Versions, publishing and who may publish a published template are part-3's, on legal-template.

## 3. Examples

```example
id: chat-thread.make-a-template.x.three-signed-msas-become-a-template
rules: [chat-thread.make-a-template.r.what-it-is-built-from, chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card, chat-thread.make-a-template.r.each-reading-has-its-own-effect, chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes, chat-thread.make-a-template.r.nothing-attached-is-a-refusal]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements
  - the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies
when: the turn runs
then:
  - the card shows every passage it judged, each row carrying the passage itself and not only its heading
  - what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out
  - nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it
  - the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage
  - the result is a draft that nobody has published, and Publish for everyone is offered as a button
  - read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from
proof: none
```

```example
id: chat-thread.make-a-template.x.nothing-attached
rules: [chat-thread.make-a-template.r.nothing-attached-is-a-refusal]
case: empty-input
states: []
given:
  - Grace asks for a template for NDAs and attaches nothing and tags nothing
when: the turn runs
then:
  - it asks what to build from, naming the ways it can be built
  - no template is made, and no card of passages is shown
  - read back: the Templates list holds no new draft
proof: none
```

```example
id: chat-thread.make-a-template.x.one-document-is-a-guess
rules: [chat-thread.make-a-template.r.what-it-is-built-from]
case: bad-input
states: []
given:
  - Grace attaches one signed agreement and asks for a template from it
when: the turn runs
then:
  - it builds from that one document, and says in the reply that the fields are a guess because one document cannot show what varies
  - the card still shows every passage and what it reads each one as
  - read back: the draft template's reply is still in the conversation, saying the fields were a guess
proof: none
```

```example
id: chat-thread.make-a-template.x.a-playbook-becomes-a-template
rules: [chat-thread.make-a-template.r.a-playbook-can-be-the-source]
case: happy
states: [legal-template.s.draft]
given:
  - Grace tags a playbook for NDAs and asks for a template for NDAs from it
  - the playbook holds a starting position and a fallback for its clauses
when: the turn runs
then:
  - every clause is written at our starting position
  - each fallback wording is kept beside its clause as an alternative, not in place of it
  - the result is a draft that nobody has published
  - read back: reopening the template shows each alternative beside its clause, and the starting position as the wording in the template
proof: none
```

```example
id: chat-thread.make-a-template.x.an-editor-changes-the-draft-and-a-contributor-cannot
rules: [chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template]
case: who-may-use-the-draft
states: [legal-template.s.draft]
given:
  - Grace made a draft template for subscription agreements in a chat, and shared that chat with Roger as an editor and with Mo as a contributor
when: each of the three opens the draft template
then:
  - Roger may change its wording and its fields, and may draft from it
  - Mo may draft from it and is offered nothing that changes it
  - neither Roger nor Mo is offered Publish for everyone; only Grace, who made it, is
  - read back: reopening the draft shows Roger's change as the wording of the template, and every document anybody drafts from it afterwards carries that change
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The template it makes is part-3-templates' record, and what
it holds, who may change it and what links it stores are on legal-template.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.make-a-template~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.make-a-template.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-a-template.k.copy | copy | n/a: copying a template is part-3's legal-template.clone; this turn copies nothing |
| chat-thread.make-a-template.k.outside | outside | n/a: nothing leaves the app; the template is a draft nobody has published (chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes) |
| chat-thread.make-a-template.k.who-may | who-may | chat-thread.r.who-may-run-a-job |
| chat-thread.make-a-template.k.who-may-use-the-draft | who-may-use-the-draft | chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template |
| chat-thread.make-a-template.k.time | time | n/a: no clock or deadline changes what it does |
| chat-thread.make-a-template.k.changed-while-open | changed-while-open | chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card |
| chat-thread.make-a-template.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-a-template.k.empty-input | empty-input | chat-thread.make-a-template.r.nothing-attached-is-a-refusal |
| chat-thread.make-a-template.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. A file that cannot be read at all is part-3's legal-template.upload-sort-out-other-files |
| chat-thread.make-a-template.k.read-cap | read-cap | chat-thread.make-a-template.r.what-it-is-built-from |
| chat-thread.make-a-template.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.make-a-template.k.outside-value | outside-value | n/a: it hands no value to another system; every passage in the template is read from the documents or the playbook the person gave |
| chat-thread.make-a-template.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing is handed outside; a template made here is a draft that nobody has published |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.make-a-template.t.card-body | screen.bot-turn | Fixed text is carried word for word and never asked about; a field is left blank and filled per deal. Untick anything the template should leave out, or change what it is. Everything drafted from this inherits the split. | the body of the card that has to be applied before anything is built; it is the one place a person is told that this split reaches every document drafted from the template afterwards | chat-thread.make-a-template.r.each-reading-has-its-own-effect | yes |
| chat-thread.make-a-template.t.publish-pill | screen.bot-turn.follow-up | Publish for everyone | the template stays a draft until a person presses it; pressing it runs part-3's own publish, and Clavia never presses it itself | chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes | yes |

## 8. Open questions

```question
id: q.chat-thread-make-a-template-may-a-playbook-be-the-source
blocks: [chat-thread.make-a-template.r.a-playbook-can-be-the-source]
ask: Her templates request of 2026-11-26 says templates do not use playbooks in any way: no playbook is a source, an option on a card, the basis of a recommendation or a reason in a reply, and no playbook is linked to a template (conv.template-drafting.r.never-uses-playbooks). Her chat-flows PRD of 2026-12-02 makes a playbook the second-strongest source a template can be built from, with every clause at our starting position and the fallback kept beside it as an alternative (her flow 33). Which holds, and does the answer reach the Templates part's own flows or only a template made in a chat?
options: [her PRD of 2026-12-02: a playbook may be the source of a template made in a chat, and the no-playbooks rule is narrowed to the Templates part's Describe, Upload and Extract (recommended) | her PRD of 2026-12-02 everywhere: a playbook may be a source in every template flow, and conv.template-drafting.r.never-uses-playbooks is removed | the templates request of 2026-11-26 holds: no template is ever built from a playbook, and flow 33 is dropped | a chat flow may ask for a template built from the playbook's starting positions, and the template is never linked to the playbook, named with it, or recorded against the version it came from]
recommended: her PRD of 2026-12-02: a playbook may be the source of a template made in a chat, and the no-playbooks rule is narrowed to the Templates part's Describe, Upload and Extract
default_if_no_answer: her PRD of 2026-12-02: a playbook may be the source of a template made in a chat, and the no-playbooks rule is narrowed to the Templates part's Describe, Upload and Extract
door: two-way
level: main
who: [product]
status: answered
answer: a chat flow may ask for a template built from the playbook's starting positions, and the template is never linked to the playbook, named with it, or recorded against the version it came from — pm:answers.md "in a chat flow the user can ask to build the template from the starting positiond but it is never linked to the playbook". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions. **Her answer is the recommended option plus a half none of the three options carried:** she took the narrowing to chat flows, and made the no-link half absolute rather than letting it follow the no-source half. So the fourth option above is her own wording of it, added after she answered. What it costs is on the decision page: nothing on such a template records which playbook or which version its wording came from
```

```question
id: q.chat-thread-make-a-template-what-becomes-a-field-card
blocks: [chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card, chat-thread.make-a-template.r.each-reading-has-its-own-effect]
ask: Two cards do one job, and they split the work differently. part-3-templates has the blanks card, where each row is a value as it reads in the document and what becomes a field is decided by the value's group, group A ticked and group B unticked (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, conv.template-drafting.r.a-blanks-card-row), from her templates request of 2026-11-26. Her chat-flows PRD of 2026-12-02 has one card whose rows are passages rather than values, each read as one of four things: fixed text, a field, an alternative, or left out. An alternative and left out have no home in the blanks card at all. Which card does a template made in a chat use, and does the Templates part's card change too?
options: [the four readings of her PRD of 2026-12-02 for a template made in a chat, and the Templates part keeps its blanks card until it is looked at on its own (recommended) | the four readings everywhere: the blanks card gains an alternative and left out, and the value groups are read as one of the four | the blanks card as it is: a template made in a chat uses it, and an alternative and left out are dropped from the chat flow]
recommended: the four readings of her PRD of 2026-12-02 for a template made in a chat, and the Templates part keeps its blanks card until it is looked at on its own
default_if_no_answer: the four readings of her PRD of 2026-12-02 for a template made in a chat, and the Templates part keeps its blanks card until it is looked at on its own
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do
blocks: [chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template]
ask: Her open decision 16, added on 2 December. A template made in a chat is a draft, and her principle 3 says it is usable by its maker and by anyone the chat has been shared with as an editor or contributor, until a person publishes it. What exactly does a chat shared as editor or contributor let that person do with the draft template: use it, change it, publish it? What does a viewer get? And what happens to their use of it, and to documents already drafted from it, when they are taken off the chat? Two things already written turn on the answer: part-3's conv.template-drafting.r.only-published-templates-are-read says Clavia reads only published templates and never a draft, even one the person can see, so a draft template that other people may draft from would be the first exception to it; and chat sharing today is the starter's grant of Admin, Contributor or Commenter (chat-thread.r.only-the-starter-may-read-it, dec.2026-11-27.a-templates-people-read-its-conversation).
options: [her recommendation: an editor or contributor can use the draft but not edit or publish it, a viewer cannot use it, and taking someone off the chat takes away their use of the draft but not the documents already drafted from it (recommended) | only the maker may use a draft template, and sharing the chat shares the conversation and nothing else, which keeps conv.template-drafting.r.only-published-templates-are-read untouched | an editor may use and edit the draft, a contributor may only use it, a viewer cannot, and publishing stays the owner's and a Legal Admin's | editors may edit it too: an editor on the chat can change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's]
recommended: her recommendation: an editor or contributor can use the draft but not edit or publish it, a viewer cannot use it, and taking someone off the chat takes away their use of the draft but not the documents already drafted from it
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: editors may edit it too: an editor on the chat can change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's — pm:answers.md "editors may edit it too: an editor on the chat can change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.an-editor-on-the-chat-may-edit-the-draft-template. **She chose against the recommendation, with its cost in front of her.** The third option above is the nearest of the three she was given; it differs from her in giving publishing to the owner and a Legal Admin, where she gave it to the maker alone, so the fourth option is her own wording, added after she answered and chosen whole. What her answer does not reach is whether a draft template keeps any record of who changed it, which is q.chat-thread-make-a-template-a-draft-templates-record-of-who-changed-it
```

```question
id: q.chat-thread-make-a-template-a-draft-templates-record-of-who-changed-it
blocks: [chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template]
ask: An editor on the chat may now change the draft template as well as use it, so two or more people can change one draft before anybody publishes it. Does a draft template keep a record of who changed it and when, before it is published? Part-3 numbers and records a template's versions only once it is published, so today an edit to a draft leaves nothing behind at all: a wrong clause found in the fifth agreement drafted from the template cannot be traced to the edit that put it there.
options: [yes: every change to a draft template records who made it and when, readable by the people the chat is shared with, before any publish (recommended); no: a draft keeps no record, and the first record of anything is the published version; only the fact that it was edited after it was made, with no name against it]
recommended: yes: every change to a draft template records who made it and when, readable by the people the chat is shared with, before any publish
default_if_no_answer: yes: every change to a draft template records who made it and when, readable by the people the chat is shared with, before any publish
door: two-way
level: main
who: [product]
status: open
answer: none
```
