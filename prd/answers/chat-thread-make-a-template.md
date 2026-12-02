---
id: book.answer-chat-thread-make-a-template
kind: generated
title: What happens when someone does this: Make a template in a chat, agreeing what becomes a field, and leave it a draft
status: generated
---

# What happens when: Make a template in a chat, agreeing what becomes a field, and leave it a draft

Action `chat-thread.make-a-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/make-a-template.md](../part-1-chat/chat-thread/make-a-template.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the Make a template from our signed agreements kind on Every chat journey that can happen, one row each; the Make a template from a playbook kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 7 (2 conflict, 5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-1-chat/chat-thread/make-a-template.md](../part-1-chat/chat-thread/make-a-template.md))

## 2. Rules it follows

#### chat-thread.make-a-template.r.what-it-is-built-from · What a template is built from, in order of strength, and a template built from one document says its fields are a guess
**When** a person asks for a template, **the system shall** build it from the strongest source it was given: several signed agreements of one kind, where what they all say is the template and what differs is a field, which needs three or four of them; failing that, one document, where the fields are a guess and the reply says so.
- Status: decided.
- Example chat-thread.make-a-template.x.three-signed-msas-become-a-template: Given Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements; the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies. When the turn runs. Then the card shows every passage it judged, each row carrying the passage itself and not only its heading; what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out; nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it; the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage; the result is a draft that nobody has published, and Publish for everyone is offered as a button; read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from.
- Example chat-thread.make-a-template.x.one-document-is-a-guess: Given Grace attaches one signed agreement and asks for a template from it. When the turn runs. Then it builds from that one document, and says in the reply that the fields are a guess because one document cannot show what varies; the card still shows every passage and what it reads each one as; read back: the draft template's reply is still in the conversation, saying the fields were a guess.

#### chat-thread.make-a-template.r.a-playbook-can-be-the-source · A chat flow may build a template from a playbook's starting positions, and the template holds no link to the playbook
**While** the source a person gave in a chat flow is a playbook, **the system shall** build the template with every clause at our starting position and keep the fallback wording beside it as an alternative, **and shall not** link the template to that playbook, name it on the template, or record which version of it the wording came from.
- Status: decided.
- Example chat-thread.make-a-template.x.a-playbook-becomes-a-template: Given Grace tags a playbook for NDAs and asks for a template for NDAs from it; the playbook holds a starting position and a fallback for its clauses. When the turn runs. Then every clause is written at our starting position; each fallback wording is kept beside its clause as an alternative, not in place of it; the result is a draft that nobody has published; read back: reopening the template shows each alternative beside its clause, and the starting position as the wording in the template.

#### chat-thread.make-a-template.r.nothing-attached-is-a-refusal · With nothing attached it asks what to build from, and builds nothing
**If** nothing is attached or tagged when a template is asked for, **then the system shall** ask what to build from and **shall** build nothing until that is answered, because a template from house style looks exactly like one built from fifty signed agreements.
- Status: decided.
- Example chat-thread.make-a-template.x.nothing-attached: Given Grace asks for a template for NDAs and attaches nothing and tags nothing. When the turn runs. Then it asks what to build from, naming the ways it can be built; no template is made, and no card of passages is shown; read back: the Templates list holds no new draft.
- Example chat-thread.make-a-template.x.three-signed-msas-become-a-template: Given Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements; the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies. When the turn runs. Then the card shows every passage it judged, each row carrying the passage itself and not only its heading; what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out; nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it; the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage; the result is a draft that nobody has published, and Publish for everyone is offered as a button; read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from.

#### chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card · One card shows every passage it has judged and what it reads each one as, and nothing is built until it is applied
**When** a template is being made, **the system shall** show one card holding every passage it has judged, each row showing the passage itself and not only its heading, with what it reads that passage as, **shall** let a person untick what the template should leave out or change what a passage is read as, and **shall** build nothing until the card is applied.
- Status: conflict; open: q.chat-thread-make-a-template-what-becomes-a-field-card.
- Example chat-thread.make-a-template.x.three-signed-msas-become-a-template: Given Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements; the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies. When the turn runs. Then the card shows every passage it judged, each row carrying the passage itself and not only its heading; what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out; nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it; the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage; the result is a draft that nobody has published, and Publish for everyone is offered as a button; read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from.

#### chat-thread.make-a-template.r.each-reading-has-its-own-effect · A passage is read as fixed text, a field, an alternative or left out, and everything drafted from the template inherits that split
**When** the card is applied, **the system shall** carry each passage by what it was read as: fixed text carried word for word and never asked about; a field left blank and asked each time, or filled from the record; an alternative kept beside its clause and swapped in for the deals that need it; and a passage left out not carried at all — and everything drafted from the template inherits that split.
- Status: conflict; open: q.chat-thread-make-a-template-what-becomes-a-field-card.
- Example chat-thread.make-a-template.x.three-signed-msas-become-a-template: Given Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements; the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies. When the turn runs. Then the card shows every passage it judged, each row carrying the passage itself and not only its heading; what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out; nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it; the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage; the result is a draft that nobody has published, and Publish for everyone is offered as a button; read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from.

#### chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes · What comes out is a draft, and nothing goes live until a person presses Publish for everyone
**When** a template has been made in a chat, **the system shall** leave it a draft, usable by its maker, until a person presses Publish for everyone, and **shall** publish nothing and make nothing live for other people on its own.
- Status: decided.
- Example chat-thread.make-a-template.x.three-signed-msas-become-a-template: Given Grace attaches three signed subscription agreements of one kind and asks for a template for subscription agreements; the three say the same thing in most passages, differ in the counterparty, the fee and the term, and one of them carries a clause about the other side's own group companies. When the turn runs. Then the card shows every passage it judged, each row carrying the passage itself and not only its heading; what all three say is read as fixed text, what differs is read as a field, and the clause about their group companies is offered as left out; nothing is built while the card waits; Grace changes one row from fixed text to a field and applies it; the template carries the fixed text word for word, the fields blank, and leaves out the unticked passage; the result is a draft that nobody has published, and Publish for everyone is offered as a button; read back: reopening the template shows it as a draft, its fields blank, and no agreement drafted from it carries the counterparty or the numbers of the three it was built from.

#### chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template · An editor on the chat may change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's
**When** the chat a draft template was made in has been shared, **the system shall** let an editor on that chat change the draft template as well as use it, **shall** let a contributor use it and not change it, and **shall** leave publishing it to the person who made it.
- Status: decided.
- Example chat-thread.make-a-template.x.an-editor-changes-the-draft-and-a-contributor-cannot: Given Grace made a draft template for subscription agreements in a chat, and shared that chat with Roger as an editor and with Mo as a contributor. When each of the three opens the draft template. Then Roger may change its wording and its fields, and may draft from it; Mo may draft from it and is offered nothing that changes it; neither Roger nor Mo is offered Publish for everyone; only Grace, who made it, is; read back: reopening the draft shows Roger's change as the wording of the template, and every document anybody drafts from it afterwards carries that change.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Make a template from our signed agreements (kind.chat-flow.flow-32-make-a-template-from-our-signed-agreements): the Make a template from our signed agreements kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-32-make-a-template-from-our-signed-agreements](../part-1-chat/kinds-chat-flow.md).
- Make a template from a playbook (kind.chat-flow.flow-33-make-a-template-from-a-playbook): the Make a template from a playbook kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-33-make-a-template-from-a-playbook](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [chat-thread.make-a-template.r.what-becomes-a-field-is-agreed-on-one-card](../part-1-chat/chat-thread/make-a-template.md) · One card shows every passage it has judged and what it reads each one as, and nothing is built until it is applied (conflict; open: q.chat-thread-make-a-template-what-becomes-a-field-card).
- **copy**: n/a, copying a template is part-3's legal-template.clone; this turn copies nothing.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. A file that cannot be read at all is part-3's legal-template.upload-sort-out-other-files.
- **empty-input**: [chat-thread.make-a-template.r.nothing-attached-is-a-refusal](../part-1-chat/chat-thread/make-a-template.md) · With nothing attached it asks what to build from, and builds nothing (decided).
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: n/a, nothing leaves the app; the template is a draft nobody has published (chat-thread.make-a-template.r.the-result-is-a-draft-until-somebody-publishes).
- **outside-must-not-hold**: n/a, nothing is handed outside; a template made here is a draft that nobody has published.
- **outside-value**: n/a, it hands no value to another system; every passage in the template is read from the documents or the playbook the person gave.
- **read-cap**: [chat-thread.make-a-template.r.what-it-is-built-from](../part-1-chat/chat-thread/make-a-template.md) · What a template is built from, in order of strength, and a template built from one document says its fields are a guess (decided).
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, no clock or deadline changes what it does.
- **who-may**: [chat-thread.r.who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) · Anyone who can open what a chat job needs may run it, and what they get is bounded by what they could already open (decided).
- **who-may-use-the-draft**: [chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template](../part-1-chat/chat-thread/make-a-template.md) · An editor on the chat may change the draft template as well as use it, a contributor may only use it, and publishing stays the maker's (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.r.who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) · Anyone who can open what a chat job needs may run it, and what they get is bounded by what they could already open (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do](../part-1-chat/chat-thread/make-a-template.md) (one-way door, answered): Her open decision 16, added on 2 December. A template made in a chat is a draft, and her principle 3 says it is usable by its maker and by anyone the chat has been shared with as an editor or contributor, until a person publishes it. What exactly does a chat shared as editor or contributor let that person do with the draft template: use it, change it, publish it? What does a viewer get? And what happens to their use of it, and to documents already drafted from it, when they are taken off the chat? Two things already written turn on the answer: part-3's conv.template-drafting.r.only-published-templates-are-read says Clavia reads only published templates and never a draft, even one the person can see, so a draft template that other people may draft from would be the first exception to it; and chat sharing today is the starter's grant of Admin, Contributor or Commenter (chat-thread.r.only-the-starter-may-read-it, dec.2026-11-27.a-templates-people-read-its-conversation). If no answer: wait.
- [q.chat-thread-make-a-template-a-draft-templates-record-of-who-changed-it](../part-1-chat/chat-thread/make-a-template.md) (two-way door, open): An editor on the chat may now change the draft template as well as use it, so two or more people can change one draft before anybody publishes it. Does a draft template keep a record of who changed it and when, before it is published? Part-3 numbers and records a template's versions only once it is published, so today an edit to a draft leaves nothing behind at all: a wrong clause found in the fifth agreement drafted from the template cannot be traced to the edit that put it there. If no answer: yes: every change to a draft template records who made it and when, readable by the people the chat is shared with, before any publish.
- [q.chat-thread-make-a-template-may-a-playbook-be-the-source](../part-1-chat/chat-thread/make-a-template.md) (two-way door, answered): Her templates request of 2026-11-26 says templates do not use playbooks in any way: no playbook is a source, an option on a card, the basis of a recommendation or a reason in a reply, and no playbook is linked to a template (conv.template-drafting.r.never-uses-playbooks). Her chat-flows PRD of 2026-12-02 makes a playbook the second-strongest source a template can be built from, with every clause at our starting position and the fallback kept beside it as an alternative (her flow 33). Which holds, and does the answer reach the Templates part's own flows or only a template made in a chat? If no answer: her PRD of 2026-12-02: a playbook may be the source of a template made in a chat, and the no-playbooks rule is narrowed to the Templates part's Describe, Upload and Extract.
- [q.chat-thread-make-a-template-what-becomes-a-field-card](../part-1-chat/chat-thread/make-a-template.md) (two-way door, open): Two cards do one job, and they split the work differently. part-3-templates has the blanks card, where each row is a value as it reads in the document and what becomes a field is decided by the value's group, group A ticked and group B unticked (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, conv.template-drafting.r.a-blanks-card-row), from her templates request of 2026-11-26. Her chat-flows PRD of 2026-12-02 has one card whose rows are passages rather than values, each read as one of four things: fixed text, a field, an alternative, or left out. An alternative and left out have no home in the blanks card at all. Which card does a template made in a chat use, and does the Templates part's card change too? If no answer: the four readings of her PRD of 2026-12-02 for a template made in a chat, and the Templates part keeps its blanks card until it is looked at on its own.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
