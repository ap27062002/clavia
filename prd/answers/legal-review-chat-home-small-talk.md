---
id: book.answer-legal-review-chat-home-small-talk
kind: generated
title: What happens when someone does this: Reply to a greeting, an open ask, thanks or anything else on Home
status: generated
---

# What happens when: Reply to a greeting, an open ask, thanks or anything else on Home

Action `legal-review-chat.home-small-talk`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/home-small-talk.md](../part-10-review-tables/legal-review-chat/home-small-talk.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 12. Anything else, once no Home job fits either kind on What Clavia does with each kind of message on Home, for review tables; the 1. A greeting that asks nothing (hi, good morning) kind on What Clavia does with each kind of message on Home, for review tables; the 4. ok, sure, got it kind on What Clavia does with each kind of message on Home, for review tables; the 2. An open ask (what can you do, help) kind on What Clavia does with each kind of message on Home, for review tables; the 3. Thanks kind on What Clavia does with each kind of message on Home, for review tables.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 7 (6 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

On Home a person sends a greeting, an open ask, thanks or an "ok", or a message no Home job and no review-table path
fits. Clavia replies in the chat and changes nothing. These are rows 1 to 4 and 12 of kind.review-home-message. For a
Legal person the greeting names review tables; a Non-legal person is never told of review tables, and Home answers
them as it does today (legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages). Home keeps its other chat
jobs (dec.2026-11-30.home-adds-the-review-table-paths): the "can't help" line of row 12 comes only once nothing else
fits. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/home-small-talk.md](../part-10-review-tables/legal-review-chat/home-small-talk.md))

## 2. Rules it follows

#### legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does · A greeting on Home says what Clavia does and offers three starts
**When** a Legal person sends a greeting that asks nothing ("hi", "good morning") on Home, **the system shall** reply with the three paragraphs of legal-review-chat.home-small-talk.t.greeting, with the person's first name, and offer three suggestions: Analyse my files in a review table, Which contracts renew in the next 90 days? and Summarise the <counterparty> agreement, the last naming a real counterparty the person can open.
- Status: decided.
- Example legal-review-chat.home-small-talk.x.grace-says-good-morning: Given Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository. When Grace sends "good morning", then "what can you do", then "thanks", then "sure". Then Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?; the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement; the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready..

#### legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open · The Summarise suggestion names a counterparty the person may open
**When** the greeting's third suggestion is offered, **the system shall** fill <counterparty> with a real counterparty of a Repository document the person may open; **if** they may open none, **then the system shall** leave that suggestion out.
- Status: unknown; open: q.legal-review-chat-home-no-counterparty-to-suggest.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.home-small-talk.x.grace-says-good-morning: Given Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository. When Grace sends "good morning", then "what can you do", then "thanks", then "sure". Then Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?; the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement; the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready..
- Example legal-review-chat.home-small-talk.x.a-new-admin-with-no-documents: Given the company's Repository is empty; Nadia, Legal Admin, has just joined. When Nadia sends "hi" on Home. Then the greeting shows, with two suggestions; no Summarise suggestion names a made-up counterparty (q.legal-review-chat-home-no-counterparty-to-suggest).

#### legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi · An open ask gets the greeting without its Hi
**When** a Legal person sends an open ask ("what can you do", "help") on Home, **the system shall** reply as for a greeting, the same paragraphs and suggestions, without Hi <name>. (legal-review-chat.home-small-talk.t.open-ask).
- Status: decided.
- Example legal-review-chat.home-small-talk.x.grace-says-good-morning: Given Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository. When Grace sends "good morning", then "what can you do", then "thanks", then "sure". Then Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?; the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement; the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready..

#### legal-review-chat.home-small-talk.r.thanks-and-ok-on-home · Thanks and ok on Home get one line each
**When** a Legal person on Home thanks Clavia or says ok, sure or got it, **the system shall** answer in one line, legal-review-chat.home-small-talk.t.thanks for thanks and legal-review-chat.home-small-talk.t.ok for the rest, about the person's contracts rather than a table; nothing changes.
- Status: decided.
- Example legal-review-chat.home-small-talk.x.grace-says-good-morning: Given Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository. When Grace sends "good morning", then "what can you do", then "thanks", then "sure". Then Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?; the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement; the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready..

#### legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits · The can't-help line only when no Home job and no review-table path fits
**When** a Legal person's message on Home fits none of Home's own chat jobs (part-1's kind.chat-job) and none of rows 1 to 11 of kind.review-home-message, **the system shall** reply with legal-review-chat.home-small-talk.t.cant-help-with-that-one, then the other two paragraphs of the greeting and its suggestions; a message any Home job fits runs that job instead, and part-1's own fallback (chat-thread.ask.r.the-fallback-says-it-found-nothing) is not said to them in its place.
- Status: decided.
- Example legal-review-chat.home-small-talk.x.a-poem-on-home: Given Grace is on Home; no Home job writes poems. When Grace sends "write me a poem about autumn". Then Clavia replies I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, Where would you like to start? and the three suggestions.
- Example legal-review-chat.home-small-talk.x.a-memo-is-a-home-job: Given Grace is on Home with the Kestrel agreement attached. When Grace sends "write a memo on this document". Then Home's own memo job runs (chat-thread.write-a-memo-on-a-document); the can't-help line is not said.

#### legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables · A Non-legal person's replies on Home leave out review tables
**While** the person on Home is Non-legal, **the system shall** say nothing about review tables in any reply, unless they ask (legal-review-chat.answer-a-non-legal-person), and never offer the suggestion Analyse my files in a review table; the review-table greeting and can't-help line of this page are a Legal person's (legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does, legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits), and what a Non-legal person gets in their place is legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.home-small-talk.x.helen-says-hi: Given Helen Marsh, the CFO, is Non-legal. When Helen sends "hi" on Home, then "write me a poem". Then neither reply names review tables, and neither offers Analyse my files in a review table; part-1's Home answers the hi as it does today, and the poem gets part-1's fallback, not I can’t help with that one….
- Example legal-review-chat.home-small-talk.x.grace-says-good-morning: Given Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository. When Grace sends "good morning", then "what can you do", then "thanks", then "sure". Then Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?; the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement; the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready..

#### legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages · What Home says to a Non-legal person's greeting, thanks or unmatched message
**While** the person on Home is Non-legal, **the system shall** answer their greeting, open ask, thanks, ok and any message nothing fits as part-1's Home answers them today (chat-thread.ask), with part-1's own fallback when nothing fits (chat-thread.ask.r.the-fallback-says-it-found-nothing), and none of B2.1's rows 1 to 4 and 12 replies.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.home-small-talk.x.helen-says-hi: Given Helen Marsh, the CFO, is Non-legal. When Helen sends "hi" on Home, then "write me a poem". Then neither reply names review tables, and neither offers Analyse my files in a review table; part-1's Home answers the hi as it does today, and the poem gets part-1's fallback, not I can’t help with that one….

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 12. Anything else, once no Home job fits either (kind.review-home-message.anything-else): the 12. Anything else, once no Home job fits either kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.anything-else](../part-10-review-tables/kinds-review-home-message.md).
- 1. A greeting that asks nothing (hi, good morning) (kind.review-home-message.greeting): the 1. A greeting that asks nothing (hi, good morning) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.greeting](../part-10-review-tables/kinds-review-home-message.md).
- 4. ok, sure, got it (kind.review-home-message.ok): the 4. ok, sure, got it kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.ok](../part-10-review-tables/kinds-review-home-message.md).
- 2. An open ask (what can you do, help) (kind.review-home-message.open-ask): the 2. An open ask (what can you do, help) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.open-ask](../part-10-review-tables/kinds-review-home-message.md).
- 3. Thanks (kind.review-home-message.thanks): the 3. Thanks kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.thanks](../part-10-review-tables/kinds-review-home-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, on Home no table is open beside the chat, so no other write changes what it answers.
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open](../part-10-review-tables/legal-review-chat/home-small-talk.md) · The Summarise suggestion names a counterparty the person may open (unknown; open: q.legal-review-chat-home-no-counterparty-to-suggest).
- **empty-input**: [legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open](../part-10-review-tables/legal-review-chat/home-small-talk.md) · The Summarise suggestion names a counterparty the person may open (unknown; open: q.legal-review-chat-home-no-counterparty-to-suggest).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it reads one counterparty name for one suggestion, never a list of rows.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open](../part-10-review-tables/legal-review-chat/home-small-talk.md) · The Summarise suggestion names a counterparty the person may open (unknown; open: q.legal-review-chat-home-no-counterparty-to-suggest).
- **time**: n/a, the greeting is the same at any hour; good morning is only one way to greet.
- **who-may**: [legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables](../part-10-review-tables/legal-review-chat/home-small-talk.md) · A Non-legal person's replies on Home leave out review tables (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say. / For work across many documents, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from. / Where would you like to start?. What really happens: three paragraphs, then three suggestions; the first suggestion opens the review-table path for the files the person adds, the third names a counterparty they may open (rule [legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does](../part-10-review-tables/legal-review-chat/home-small-talk.md)).
- screen.bot-turn shows: the greeting's paragraphs, without Hi <name>.. What really happens: the same suggestions as the greeting (rule [legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi](../part-10-review-tables/legal-review-chat/home-small-talk.md)).
- screen.bot-turn shows: You’re welcome. Ask me anything else about your contracts.. What really happens: one line; nothing changes (rule [legal-review-chat.home-small-talk.r.thanks-and-ok-on-home](../part-10-review-tables/legal-review-chat/home-small-talk.md)).
- screen.bot-turn shows: Okay. Ask me anything about your contracts when you’re ready.. What really happens: one line; nothing changes (rule [legal-review-chat.home-small-talk.r.thanks-and-ok-on-home](../part-10-review-tables/legal-review-chat/home-small-talk.md)).
- screen.bot-turn shows: I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say.. What really happens: said only once no Home job and no review-table path fits; the greeting's other two paragraphs and its suggestions follow (rule [legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits](../part-10-review-tables/legal-review-chat/home-small-talk.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).

## 10. Open questions on the way

- [q.legal-review-chat-home-no-counterparty-to-suggest](../part-10-review-tables/legal-review-chat/home-small-talk.md) (two-way door, open): The Home greeting suggests Summarise the <counterparty> agreement with a real counterparty the person can open. When they can open no Repository document, what is offered? If no answer: leave that suggestion out; the greeting offers the other two.
- [q.legal-review-chat-what-home-says-to-a-non-legal-person](../part-10-review-tables/legal-review-chat/home-small-talk.md) (two-way door, answered): B2.1's greeting, open-ask, thanks, ok and can't-help replies are added to Home with the review-table paths. A Non-legal person is never told of review tables, and the request gives them no greeting of their own. What does Home say when a Non-legal person says hi, thanks, or sends something nothing fits? If no answer: as part-1's Home answers them today: Home's own jobs, and part-1's fallback when nothing fits; none of B2.1's replies.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
