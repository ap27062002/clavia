---
id: legal-review-chat.send-from-the-question-page
kind: action
thing: legal-review-chat
verb: domain
title: Ask a question on the Start in chat page, which starts a table from it
feature: feat.review-table-start.scope.question-first
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-question-page.send, screen.review-question-page.example]
started_by: []
touches: []
writes_fields: [chat-thread.f.messages]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Ask a question on the Start in chat page, which starts a table from it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-send-from-the-question-page.md](../../answers/legal-review-chat-send-from-the-question-page.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
New review table › Start in chat opens the Start in chat page, which is question-first
(dec.2026-12-02.start-in-chat-is-question-first). Its title is What do you want to find out?, with the line Ask a
question about your contracts. Clavia finds the ones that matter, sets up the columns and answers. It has one ask box;
under it is the scope, which reads All sources, and a few example questions to start from. Send hands the question to
legal-review-table.start-from-a-question, which searches, lists what it found, proposes the columns and makes the table.
Send opens a new chat with the question as its first message, and Clavia's steps are its replies there; an example
question is sent at once; Send is off with no words; and what was typed is kept as a draft in the browser (round 2). The Create page stays for
Start from a template only (legal-review-chat.send-from-the-create-page). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out · The Start in chat page: its title, line, ask box, scope and examples
**While** the Start in chat page is open, **the system shall** show the title legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out, the line legal-review-chat.send-from-the-question-page.t.ask-a-question, one ask box (screen.review-question-page.ask-box), under it the scope reading All sources (screen.review-question-page.scope), and a few example questions to start from (screen.review-question-page.example).

```rule
id: legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out
ears: state
uses: [chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-12-02.start-in-chat-is-question-first
questions: []
examples: [legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "New review table › Start in chat opens a page:"
  - pm:request-2026-12-02-review-tables-new-design.md "Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers."
  - pm:request-2026-12-02-review-tables-new-design.md "It has one ask box. Under it is the scope, which reads **All sources**, and a few example questions to start from."
```

What All sources covers is legal-review-table.start-from-a-question.r.all-sources-is-searched.

#### legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question · Send starts a table from the question
**When** a Legal person presses Send on the Start in chat page with a question in the box, **the system shall** start legal-review-table.start-from-a-question with that question.

```rule
id: legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question
ears: event
uses: [chat-turn.f.text]
cases: []
states: []
status: decided
decision: dec.2026-12-02.start-in-chat-is-question-first
questions: []
examples: [legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "On Send, Clavia searches the sources and says what it found, for example "
```

#### legal-review-chat.send-from-the-question-page.r.where-the-question-goes · Send opens a new chat with the question, and Clavia's steps are its replies
**When** Send is pressed on the Start in chat page, **the system shall** open a new chat with the question as its first message; Clavia's steps (what it found, the columns it will add, Build table and answer) are its replies there, and the table opens beside that chat.

```rule
id: legal-review-chat.send-from-the-question-page.r.where-the-question-goes
ears: event
uses: [chat-thread.f.messages]
cases: [lands-where]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Start in chat is question-first.**"
  - pm:request-2026-12-02-review-tables-new-design.md "Send opens a new chat with the question as its first message. Clavia's steps are its replies, and the table opens beside it."
```

#### legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft · An example question, an empty box and a draft
**When** the person presses an example question, **the system shall** send it at once, as if typed and sent; **while** the box is empty or holds spaces only, keep Send off; and **when** the person leaves the page without sending, keep what was typed as a draft in that browser.

```rule
id: legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft
ears: event
uses: [chat-turn.f.text]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.send-from-the-question-page.x.only-spaces]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "and a few example questions to start from."
  - pm:request-2026-12-02-review-tables-new-design.md "an example is sent at once. Send is off with no words. What was typed is kept as a draft in the browser."
```

## 3. Examples

```example
id: legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas
rules: [legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out, legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question, legal-review-chat.send-from-the-question-page.r.where-the-question-goes]
case: happy path
states: []
given:
  - Grace Coleman, a Legal Senior, picks New review table › Start in chat on the Review tables list
when: she reads the page, types "which NDAs renew in the next 90 days?" and presses Send
then:
  - the page read What do you want to find out? and Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers., with one ask box, All sources under it and a few example questions
  - Clavia searches and says what it found (legal-review-table.start-from-a-question)
  - read back: once the table is made, Grace finds it on her Review tables list
proof: none
```

```example
id: legal-review-chat.send-from-the-question-page.x.only-spaces
rules: [legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft]
case: empty-input
states: []
given:
  - the Start in chat page's box holds three spaces
when: Grace looks at Send
then:
  - nothing is searched and no table is made
  - read back: Grace opens Review tables; no new table is on her list
proof: none
```

## 4. Ripple
None: the send changes no link (touches is empty); the table it starts stores the chat's id on its own page (legal-review-table.l.chat).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.send-from-the-question-page.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.send-from-the-question-page.k.copy | copy | n/a: a send starts a new table; it copies nothing |
| legal-review-chat.send-from-the-question-page.k.outside | outside | legal-review-table.start-from-a-question.r.all-sources-is-searched |
| legal-review-chat.send-from-the-question-page.k.who-may | who-may | legal-review-table.start-from-a-question.r.legal-people-only |
| legal-review-chat.send-from-the-question-page.k.server-check | server-check | legal-review-table.start-from-a-question.r.legal-people-only |
| legal-review-chat.send-from-the-question-page.k.time | time | n/a: nothing waits on a timer; a date window in the question is read by the search (legal-review-table.start-from-a-question.r.all-sources-is-searched) |
| legal-review-chat.send-from-the-question-page.k.part-done | part-done | legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat |
| legal-review-chat.send-from-the-question-page.k.call-fails | call-fails | legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat |
| legal-review-chat.send-from-the-question-page.k.empty-input | empty-input | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft |
| legal-review-chat.send-from-the-question-page.k.deleted-link | deleted-link | n/a: the page links to nothing; a document found and gone before the table is made is legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-chat.send-from-the-question-page.k.changed-while-open | changed-while-open | n/a: the page shows no table or record another person can change |
| legal-review-chat.send-from-the-question-page.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.send-from-the-question-page.k.read-cap | read-cap | legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept |
| legal-review-chat.send-from-the-question-page.k.lands-where | lands-where | legal-review-chat.send-from-the-question-page.r.where-the-question-goes |
| legal-review-chat.send-from-the-question-page.k.outside-value | outside-value | legal-review-table.start-from-a-question.r.all-sources-is-searched |
| legal-review-chat.send-from-the-question-page.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out | screen.review-question-page.ask-box | What do you want to find out? | the page's title; the question typed under it is what Clavia searches for and answers | legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | n/a: no code yet |
| legal-review-chat.send-from-the-question-page.t.ask-a-question | screen.review-question-page.ask-box | Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers. | Clavia searches the sources, lists the documents it found, proposes the columns and makes the table (legal-review-table.start-from-a-question) | legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | n/a: no code yet |
| legal-review-chat.send-from-the-question-page.t.all-sources | screen.review-question-page.scope | All sources | the question is searched in the Repository, and in an outside folder only when the question names it (legal-review-table.start-from-a-question.r.all-sources-is-searched) | legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-question-page-opens-a-chat
blocks: [legal-review-chat.send-from-the-question-page.r.where-the-question-goes]
ask: Send on the Start in chat page: does it open a new chat with the question as its first message, so the found list, the column cards and then the table sit in that chat as the Create page's Send does, or do Clavia's steps show on the page itself until the table is made?
options: [a new chat with the question as its first message, as the Create page's Send; Clavia's steps are its replies, and the table opens beside it (recommended) | on the page itself; the chat is made only when the table is]
recommended: a new chat with the question as its first message, as the Create page's Send; Clavia's steps are its replies, and the table opens beside it
default_if_no_answer: a new chat with the question as its first message, as the Create page's Send; Clavia's steps are its replies, and the table opens beside it
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "Send opens a new chat with the question as its first message. Clavia's steps are its replies, and the table opens beside it.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-chat.send-from-the-question-page.r.where-the-question-goes
```

```question
id: q.legal-review-chat-question-page-examples-and-draft
blocks: [legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft]
ask: On the Start in chat page, what does pressing an example question do; is Send off while the box is empty or holds spaces only; and is what was typed kept as a draft when the person leaves?
options: [an example is sent as the question at once, as the design draws; Send is off with no words; what was typed is kept as a draft for that person in their browser, as on the Create page (recommended) | an example fills the box and waits for Send; the rest as the first option]
recommended: an example is sent as the question at once, as the design draws; Send is off with no words; what was typed is kept as a draft for that person in their browser, as on the Create page
default_if_no_answer: an example is sent as the question at once, as the design draws; Send is off with no words; what was typed is kept as a draft for that person in their browser, as on the Create page
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "an example is sent at once. Send is off with no words. What was typed is kept as a draft in the browser.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft
```
