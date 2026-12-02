---
id: book.answer-chat-thread-draft-from-a-template
kind: generated
title: What happens when someone does this: Draft a document from a template, asking only the fields about this deal
status: generated
---

# What happens when: Draft a document from a template, asking only the fields about this deal

Action `chat-thread.draft-from-a-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/draft-from-a-template.md](../part-1-chat/chat-thread/draft-from-a-template.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** the Draft from one of our templates kind on Every chat journey that can happen, one row each; the Draft when the template is not named kind on Every chat journey that can happen, one row each; the Draft from a template somebody uploaded kind on Every chat journey that can happen, one row each; the Draft from a template on SharePoint kind on Every chat journey that can happen, one row each; the Draft from a template attached to an email kind on Every chat journey that can happen, one row each; the Draft from a template posted in Teams kind on Every chat journey that can happen, one row each; the An email to send the drafted document with kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 10 (1 conflict, 9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks for an agreement for a counterparty. Clavia reads the template, says what it filled
and from where, asks only the fields that are about this deal — one card each — and hands back a
draft with a short hand-over and a read against our own ladder. It sends nothing and signs nothing.
This is the job kind.chat-job.draft-from-a-template, which the main chat may run since
dec.2026-11-30.the-main-chat-may-draft-from-a-published-template.

**Why this page is written more carefully than the redline pages.** Apoorva Ankit's reason is the
whole shape of the sequence: a redline produces an opinion and a wrong opinion is arguable, while a
draft produces a document and a wrong document looks exactly like a right one
(`pm:request-2026-12-02-chat-flows.md "Drafting produces a document, and a wrong document looks exactly like a right one."`).
Everything below follows from that: no value is invented, every blank is marked, and every value
says where it came from.

Where the template arrived as a file rather than off the shelf (her flows 24, 25, 26 and 30), what
Upload does with that file — a file that does not read like a contract template, a file whose
content does not match its name, a file that cannot be opened, a password-protected file — is
part-3-templates', on legal-template.upload-sort-out-other-files, and this page does not say it
again. What the draft becomes and where it is kept is
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation. The question card itself,
the field panel beside the draft and the ink of each source are part-1's asking pages
(chat-turn.ask-one-question, chat-turn.show-a-draft-and-its-fields), and the gate before a source
that cannot be reached is chat-turn.gate-a-source.

(from [part-1-chat/chat-thread/draft-from-a-template.md](../part-1-chat/chat-thread/draft-from-a-template.md))

## 2. Rules it follows

#### chat-thread.draft-from-a-template.r.never-invent-a-value · A value nobody holds stays a marked blank, and every field card offers Leave it blank
**If** a term, cap, notice period, signatory or date is not in the record and nobody has said it, **then the system shall** leave it as a marked blank in the draft rather than fill it, **shall** offer Leave it blank on every field card, and **shall** never round a value, infer it from what the field usually says, or carry the last deal's number.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.the-purpose-is-left-blank: Given a drafting turn has reached the Purpose field, which nothing in the record answers. When the card for it is shown and Grace picks Leave it blank. Then the card carries a recommendation, where it came from, what it costs to be wrong, and Leave it blank as a way out; no second field is on that card; the draft shows Purpose as a marked blank, and no wording is invented for it; the hand-over names Purpose as still open; read back: reopening the draft shows the blank still marked, with no value in it.

#### chat-thread.draft-from-a-template.r.three-kinds-of-field · A field is ours, on file, or about this deal, and only the last kind is asked
**When** Clavia fills a template, **the system shall** treat every field as one of three kinds and act by its kind: a field that is ours and the same every time (governing law, our entity, our signatory) is never asked; a field that is on file (their name, registered address, what we signed before) is never asked but is said; and a field about this deal (term, fee, purpose, cap) is asked, one field per card.
- Status: conflict; open: q.chat-thread-draft-from-a-template-what-fills-a-field.
- Example chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked: Given Grace asks for a mutual NDA for a counterparty we already hold an address for, and names the template; the template has seven fields: two that are ours and the same every time, three that the record answers, and two that are about this deal. When the turn runs. Then the work log says what template it read and how many fields it has, what it looked up on the counterparty, and how many of the seven it filled; the two fields that are ours are filled and never asked; the three the record answers are filled and said, with the record each came from, and never asked; only the two about this deal are asked, each on a card of its own; read back: reopening the draft beside the conversation shows the same five values, each still saying where it came from.

#### chat-thread.draft-from-a-template.r.reads-and-says-what-it-filled · It reads the template and the record first, and says what it filled and from where, before it asks anything
**When** a drafting turn starts, **the system shall** read the template and what we hold on the counterparty before it asks anything, and **shall** say out loud what it read, what it filled and from which source, with the count, so a person who cannot see what was filled does not have to check every field by hand.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked: Given Grace asks for a mutual NDA for a counterparty we already hold an address for, and names the template; the template has seven fields: two that are ours and the same every time, three that the record answers, and two that are about this deal. When the turn runs. Then the work log says what template it read and how many fields it has, what it looked up on the counterparty, and how many of the seven it filled; the two fields that are ours are filled and never asked; the three the record answers are filled and said, with the record each came from, and never asked; only the two about this deal are asked, each on a card of its own; read back: reopening the draft beside the conversation shows the same five values, each still saying where it came from.

#### chat-thread.draft-from-a-template.r.one-card-per-deal-field · One card per field about this deal, with a recommendation, where it came from, what it costs to be wrong, and a way out
**When** a field about this deal has to be asked, **the system shall** ask it on a card of its own carrying a recommendation, where that recommendation came from, what it costs to be wrong, and a way out, and **shall** never put two such fields on one card.
- Status: decided; open: q.chat-thread-draft-from-a-template-long-field-runs.
- Example chat-thread.draft-from-a-template.x.the-purpose-is-left-blank: Given a drafting turn has reached the Purpose field, which nothing in the record answers. When the card for it is shown and Grace picks Leave it blank. Then the card carries a recommendation, where it came from, what it costs to be wrong, and Leave it blank as a way out; no second field is on that card; the draft shows Purpose as a marked blank, and no wording is invented for it; the hand-over names Purpose as still open; read back: reopening the draft shows the blank still marked, with no value in it.

#### chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first · A recommendation comes from what we agreed with these people, then our ladder, then what the field usually says, and the last is labelled
**When** Clavia recommends a value for a field, **the system shall** take it, in this order, from what we agreed with these people before, then from what our ladder says, then from what the field usually says, and **shall** label that last and weakest kind as such.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.the-confidentiality-period-is-recommended-from-what-we-signed: Given the Confidentiality period field is about this deal; we signed a three-year period with this counterparty two years ago, our ladder says three years, and the field usually says five. When the card for it is shown. Then the recommendation is the three years we already agreed with these people, and says that is where it came from; the ladder's wording is offered under it, and the usual wording is offered last and labelled as the weakest; read back: the draft's value says it came from what we signed with them, not from the ladder.

#### chat-thread.draft-from-a-template.r.which-template-when-none-is-named · When no template is named, which of ours to start from is asked before any field card
**If** the person asks for a document without naming the template it starts from, **then the system shall** ask which of our templates to start from before it asks any field, with its own best guess first, and **shall** ask the chosen template's field cards after that answer and not before.
- Status: decided; open: q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers.
- Example chat-thread.draft-from-a-template.x.no-template-is-named: Given Grace asks for an agreement for a counterparty and names no template. When the turn runs. Then the first card asks which of our templates this starts from, its own best guess first; no field card is shown before that answer; once she answers, the field cards are the chosen template's.
- Example chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked: Given Grace asks for a mutual NDA for a counterparty we already hold an address for, and names the template; the template has seven fields: two that are ours and the same every time, three that the record answers, and two that are about this deal. When the turn runs. Then the work log says what template it read and how many fields it has, what it looked up on the counterparty, and how many of the seven it filled; the two fields that are ours are filled and never asked; the three the record answers are filled and said, with the record each came from, and never asked; only the two about this deal are asked, each on a card of its own; read back: reopening the draft beside the conversation shows the same five values, each still saying where it came from.

#### chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file · A template that arrived as a file is used for this run, and becomes one of ours only when a person presses Keep this as a template
**While** the template arrived as a file rather than off the shelf — uploaded, on SharePoint, on an email, or posted in Teams — **the system shall** read it, agree what changes per deal before drafting, and use it for this run only, **shall** offer Keep this as a template once afterwards as a button that is pressed and never assumed, and **shall** draft from no file it has not been allowed to read, because a link it cannot open is an address and not a template.
- Status: decided; open: q.chat-thread-draft-from-a-template-the-per-deal-split-of-a-file.
- Example chat-thread.draft-from-a-template.x.a-firms-precedent-is-used-once: Given Grace attaches a precedent of the firm's as the template to draft from, and it is readable. When the turn runs. Then the file is read, and what changes per deal is agreed before a word is drafted; the draft is made from it, for this run only; Keep this as a template is offered once, after the work, as a button; read back: until she presses it, the Templates list holds no new template, and the next drafting turn does not offer this precedent off the shelf.

#### chat-thread.draft-from-a-template.r.the-hand-over-is-three-lines · The draft comes with the hand-over a junior would give, in three lines at most
**When** a draft is handed back, **the system shall** put a hand-over of three lines at most in front of it — what is still open, the agreement worth being consistent with, and where the numbers came from — and **shall** say what it would put in front of the person rather than list what it did.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.the-draft-is-handed-over: Given a draft is finished, one of its values read out of the counterparty's own file as two years, where our position is three. When it is handed back. Then the hand-over is three lines at most: what is still open, the agreement worth being consistent with, and where the numbers came from; the read against our ladder names the two years as sitting below our position, reading the words as a number, and changes nothing in the draft; the turn ends with the words that nothing is sent and nothing is signed; nothing is filed on a request, saved to the repository or sent anywhere; read back: the draft beside the conversation still reads two years, with the counterparty's file as its source.

#### chat-thread.draft-from-a-template.r.read-against-our-own-ladder · Before it goes out the draft is read against our own ladder, which changes nothing and only names what sits below our position
**When** a draft is finished, **the system shall** read it against our own ladder before it goes out, **shall** change nothing by that reading, and **shall** name where a value that came from outside sits below our position, reading numbers written as words as numbers.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.the-draft-is-handed-over: Given a draft is finished, one of its values read out of the counterparty's own file as two years, where our position is three. When it is handed back. Then the hand-over is three lines at most: what is still open, the agreement worth being consistent with, and where the numbers came from; the read against our ladder names the two years as sitting below our position, reading the words as a number, and changes nothing in the draft; the turn ends with the words that nothing is sent and nothing is signed; nothing is filed on a request, saved to the repository or sent anywhere; read back: the draft beside the conversation still reads two years, with the counterparty's file as its source.

#### chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed · Every drafting turn ends by saying that nothing is sent and nothing is signed, and nothing is written until a person presses something
**When** a drafting turn ends, **the system shall** end it with the words that nothing is sent and nothing is signed, and **shall** write, tag, save, file or send nothing until a person presses something.
- Status: decided.
- Example chat-thread.draft-from-a-template.x.the-draft-is-handed-over: Given a draft is finished, one of its values read out of the counterparty's own file as two years, where our position is three. When it is handed back. Then the hand-over is three lines at most: what is still open, the agreement worth being consistent with, and where the numbers came from; the read against our ladder names the two years as sitting below our position, reading the words as a number, and changes nothing in the draft; the turn ends with the words that nothing is sent and nothing is signed; nothing is filed on a request, saved to the repository or sent anywhere; read back: the draft beside the conversation still reads two years, with the counterparty's file as its source.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start a drafting turn in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Draft from one of our templates (kind.chat-flow.flow-22-draft-from-one-of-our-templates): the Draft from one of our templates kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-22-draft-from-one-of-our-templates](../part-1-chat/kinds-chat-flow.md).
- Draft when the template is not named (kind.chat-flow.flow-23-draft-when-the-template-is-not-named): the Draft when the template is not named kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-23-draft-when-the-template-is-not-named](../part-1-chat/kinds-chat-flow.md).
- Draft from a template somebody uploaded (kind.chat-flow.flow-24-draft-from-a-template-somebody-uploaded): the Draft from a template somebody uploaded kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-24-draft-from-a-template-somebody-uploaded](../part-1-chat/kinds-chat-flow.md).
- Draft from a template on SharePoint (kind.chat-flow.flow-25-draft-from-a-template-on-sharepoint): the Draft from a template on SharePoint kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-25-draft-from-a-template-on-sharepoint](../part-1-chat/kinds-chat-flow.md).
- Draft from a template attached to an email (kind.chat-flow.flow-26-draft-from-a-template-attached-to-an-email): the Draft from a template attached to an email kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-26-draft-from-a-template-attached-to-an-email](../part-1-chat/kinds-chat-flow.md).
- Draft from a template posted in Teams (kind.chat-flow.flow-30-draft-from-a-template-posted-in-teams): the Draft from a template posted in Teams kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-30-draft-from-a-template-posted-in-teams](../part-1-chat/kinds-chat-flow.md).
- An email to send the drafted document with (kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with): the An email to send the drafted document with kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file](../part-1-chat/chat-thread/draft-from-a-template.md) · A template that arrived as a file is used for this run, and becomes one of ours only when a person presses Keep this as a template (decided; open: q.chat-thread-draft-from-a-template-the-per-deal-split-of-a-file).
- **copy**: n/a, a drafting turn is not a record and a conversation is never copied; copying what it made is the document's own, in the panel.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. A template file that cannot be opened at all is part-3's legal-template.upload-sort-out-other-files.
- **empty-input**: [chat-thread.draft-from-a-template.r.which-template-when-none-is-named](../part-1-chat/chat-thread/draft-from-a-template.md) · When no template is named, which of ours to start from is asked before any field card (decided; open: q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers).
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed](../part-1-chat/chat-thread/draft-from-a-template.md) · Every drafting turn ends by saying that nothing is sent and nothing is signed, and nothing is written until a person presses something (decided).
- **outside-must-not-hold**: n/a, nothing leaves the app in this turn; the covering note of her flow 31 is chat-turn.draft-an-email's, and it is drafted, never sent.
- **outside-value**: n/a, the drafting turn hands no value to another system; every value it puts in the draft is read from the template, the record, our ladder or the person, and says which (chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first).
- **read-cap**: [q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers](../part-1-chat/chat-thread/draft-from-a-template.md). Open question: When no template is named, the card offers our templates to start from. Her PRD shows four options on it, which is sample data, and the question card takes two to nine option rows. How many does the card offer when more of our templates could fit, and what does the person see past them?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, no clock, timer or deadline changes what it does; a date it does not hold stays a marked blank (chat-thread.draft-from-a-template.r.never-invent-a-value).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request](../part-1-chat/chat-thread/draft-from-a-template.md) (one-way door, answered): dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation decided, as a one-way door, that a chat's draft is linked to no request and is not put in the Repository, and that the person is offered no save to the Repository from there. Her PRD of 2026-12-02 offers the pill Add this to a request after a draft, which files it on a request as the next version, offered and never automatic. May a person file a chat's draft on a request from that pill? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers](../part-1-chat/chat-thread/draft-from-a-template.md) (two-way door, open): When no template is named, the card offers our templates to start from. Her PRD shows four options on it, which is sample data, and the question card takes two to nine option rows. How many does the card offer when more of our templates could fit, and what does the person see past them? If no answer: the templates that fit, at most the card's nine rows, best guess first, and a last row that says more of ours could fit and opens them.
- [q.chat-thread-draft-from-a-template-long-field-runs](../part-1-chat/chat-thread/draft-from-a-template.md) (two-way door, open): Her open decision 10. One card per field is right for two fields and wrong for thirty: the prototype's flow 23 asked 30 field cards one at a time with no pager. Past how many fields does one card each stop being the right shape, and what replaces it? If no answer: past about six fields, ask them as one list card, as the values card does.
- [q.chat-thread-draft-from-a-template-the-per-deal-split-of-a-file](../part-1-chat/chat-thread/draft-from-a-template.md) (two-way door, open): Her D1 says a document in a folder called Templates is not a template until somebody has said which parts change per deal, so drafting from an uploaded, SharePoint, email or Teams file agrees that split first. part-3-templates already asks that question its own way, on the blanks card of Upload and Extract, where what becomes a field is decided by the value's group (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group). Is the split agreed in a drafting chat the same act as that card, or a lighter one inside the run? If no answer: a lighter one inside the run: the drafting turn agrees only what it needs to fill this document, and nothing of ours holds the split until Keep this as a template is pressed, which then runs part-3's own card.
- [q.chat-thread-draft-from-a-template-what-fills-a-field](../part-1-chat/chat-thread/draft-from-a-template.md) (two-way door, open): Two PM answers disagree about what may fill a field of a chat's draft. On 2026-11-30 Hitansh Chandra answered that Clavia fills only what the person states in the chat or what an attached precedent says, never a guess, and leaves the rest as their bracketed names (dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation). Apoorva Ankit's PRD of 2026-12-02 adds the repository: a field that is on file (their name, registered address, what we signed before) is filled from the record and said, never asked, and a field that is ours and the same every time is filled without being asked either. Which holds? If no answer: her PRD of 2026-12-02: three kinds of field, and the record may fill the on-file kind, which is said and never asked.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
