---
id: book.answer-legal-review-chat-answer-on-home
kind: generated
title: What happens when someone does this: Answer a one-document question, a summary or a comparison on Home, with no table
status: generated
---

# What happens when: Answer a one-document question, a summary or a comparison on Home, with no table

Action `legal-review-chat.answer-on-home`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/answer-on-home.md](../part-10-review-tables/legal-review-chat/answer-on-home.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 5. A question about one document, or one counterparty's documents (When does the Kestrel agreement renew?, What is the liability cap with Brightline?) kind on What Clavia does with each kind of message on Home, for review tables; the 6. A summary, comparison or explanation of one or a few named counterparties kind on What Clavia does with each kind of message on Home, for review tables; the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables; the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

On Home a Legal person asks about one document or one counterparty's documents, or asks for a summary, a comparison
or an explanation of one or a few named counterparties (rows 5 and 6 of kind.review-home-message). Clavia answers in
the chat from those Repository documents, each fact with its clause, and makes no table and no column. A question
across documents of more than one family is a search instead (legal-review-table.search-for-documents). The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/answer-on-home.md](../part-10-review-tables/legal-review-chat/answer-on-home.md))

## 2. Rules it follows

#### legal-review-chat.answer-on-home.r.a-one-document-question-is-answered-from-that-document · A one-document question on Home is answered from that document, with no table
**When** a Legal person on Home asks a question about one document, or one counterparty's documents, **the system shall** answer it in the chat from that document, citing the clause (conv.review-table-chat.r.chat-answer-taken-cell-cites-cell), and make no table and no column.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-on-home.x.when-does-kestrel-renew: Given Kestrel Freight has 5 documents in the Repository: its supplier agreement, 2 amendments and 2 order forms. When Grace Coleman sends "When does the Kestrel agreement renew?" on Home. Then Clavia replies Kestrel Freight has 5 documents with us. then up to 3 lines like Kestrel Freight – Supplier Agreement · Renewal date: 31 Jan 2027 · Clause 12.2, for the documents that answer when it renews best (an order form that says nothing of renewal is left out); no table and no column are made; Thoughts says Read the documents: Kestrel Freight – Supplier Agreement.

#### legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several · A counterparty's family: how many, then up to 3 documents with their answers
**When** the question is about one counterparty that has several documents, **the system shall** begin with legal-review-chat.answer-on-home.t.has-n-documents, then give, for up to 3 of its documents, the ones that answer the question best by Clavia's reading, the document's name and the answer with its clause (Renewal date: 31 Jan 2027 · Clause 12.2), each read from the document.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-on-home.x.when-does-kestrel-renew: Given Kestrel Freight has 5 documents in the Repository: its supplier agreement, 2 amendments and 2 order forms. When Grace Coleman sends "When does the Kestrel agreement renew?" on Home. Then Clavia replies Kestrel Freight has 5 documents with us. then up to 3 lines like Kestrel Freight – Supplier Agreement · Renewal date: 31 Jan 2027 · Clause 12.2, for the documents that answer when it renews best (an order form that says nothing of renewal is left out); no table and no column are made; Thoughts says Read the documents: Kestrel Freight – Supplier Agreement.

#### legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type · A summary gives up to 3 documents, each in a few sentences, then the rest by type
**When** a Legal person asks for a summary of one counterparty or one document, **the system shall** give, for up to 3 documents, those that fit the ask best by Clavia's reading, the name and a few sentences in the shape of legal-review-chat.answer-on-home.t.summary, filled from the document, leaving out a sentence whose value the document does not give; then, when there are more, legal-review-chat.answer-on-home.t.and-n-more with the rest counted by type.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-on-home.x.summarise-brightline: Given Brightline Hosting has 18 documents: its master agreement, 2 DPAs, 4 amendments, 4 order forms and 7 others. When Grace sends "Summarise the Brightline agreement". Then 3 documents each get a name and a few sentences, for example A Master Agreement between us and Brightline Hosting, where we are the customer. It started on 1 Mar 2025 for an initial term of 24 months, …; then And 15 more: 4 amendments, 4 order forms and 7 others..

#### legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic · A comparison of named counterparties on a topic, each with its clause
**When** a Legal person asks to compare two or more counterparties on a topic, **the system shall** reply with legal-review-chat.answer-on-home.t.how-they-compare, then for each counterparty its main document, the one that answers the topic best by Clavia's reading, the answer and its clause; **when** no topic is named, **the system shall** ask with the card What should I compare them on? (kind.review-table-card.what-to-compare-on).
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-on-home.x.compare-brightline-and-kestrel: Given Brightline Hosting and Kestrel Freight are in the Repository; Zenith Ltd is not. When Grace sends "compare Brightline, Kestrel and Zenith", answers Liability cap on the card that asks What should I compare them on?. Then Clavia replies Here’s how they compare on liability cap: then Brightline's and Kestrel's main documents, each answer and its clause; and I couldn’t find Zenith in the Repository..

#### legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said · A counterparty named but not found is said, never dropped
**If** a counterparty named in a summary, comparison or question has no document in the Repository the person may open, **then the system shall** say legal-review-chat.answer-on-home.t.couldnt-find-name for it, and answer the rest; it is never dropped silently.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.answer-on-home.x.compare-brightline-and-kestrel: Given Brightline Hosting and Kestrel Freight are in the Repository; Zenith Ltd is not. When Grace sends "compare Brightline, Kestrel and Zenith", answers Liability cap on the card that asks What should I compare them on?. Then Clavia replies Here’s how they compare on liability cap: then Brightline's and Kestrel's main documents, each answer and its clause; and I couldn’t find Zenith in the Repository..

#### legal-review-chat.answer-on-home.r.several-documents-question-across-more-family · A question across more than one family is a search, not an answer here
**If** a question on Home goes across several documents of more than one counterparty family, **then the system shall** not answer it here, and treat it as a search across documents (row 9 of kind.review-home-message, legal-review-table.search-for-documents).
- Status: decided.
- Example legal-review-chat.answer-on-home.x.which-ndas-let-them-assign: Given the Repository holds 40 signed NDAs with 33 counterparties. When Grace sends "which NDAs let the other side assign?". Then it is not answered as a one-document answer; Clavia searches and asks Put these documents in a review table? (legal-review-table.search-for-documents).
- Example legal-review-chat.answer-on-home.x.when-does-kestrel-renew: Given Kestrel Freight has 5 documents in the Repository: its supplier agreement, 2 amendments and 2 order forms. When Grace Coleman sends "When does the Kestrel agreement renew?" on Home. Then Clavia replies Kestrel Freight has 5 documents with us. then up to 3 lines like Kestrel Freight – Supplier Agreement · Renewal date: 31 Jan 2027 · Clause 12.2, for the documents that answer when it renews best (an order form that says nothing of renewal is left out); no table and no column are made; Thoughts says Read the documents: Kestrel Freight – Supplier Agreement.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 5. A question about one document, or one counterparty's documents (When does the Kestrel agreement renew?, What is the liability cap with Brightline?) (kind.review-home-message.one-document-question): the 5. A question about one document, or one counterparty's documents (When does the Kestrel agreement renew?, What is the liability cap with Brightline?) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.one-document-question](../part-10-review-tables/kinds-review-home-message.md).
- 6. A summary, comparison or explanation of one or a few named counterparties (kind.review-home-message.summary-or-comparison): the 6. A summary, comparison or explanation of one or a few named counterparties kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.summary-or-comparison](../part-10-review-tables/kinds-review-home-message.md).
- What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed (kind.review-table-card.what-to-compare-on): the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.what-to-compare-on](../part-10-review-tables/kinds-review-table-card.md).
- Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) (kind.review-thoughts-step.read-the-documents): the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.read-the-documents](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, on Home no table is open beside the chat, so no other write changes what it answers.
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said](../part-10-review-tables/legal-review-chat/answer-on-home.md) · A counterparty named but not found is said, never dropped (decided).
- **empty-input**: [legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic](../part-10-review-tables/legal-review-chat/answer-on-home.md) · A comparison of named counterparties on a topic, each with its clause (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several](../part-10-review-tables/legal-review-chat/answer-on-home.md) · A counterparty's family: how many, then up to 3 documents with their answers (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **time**: n/a, a renewal date is read from the document as it stands; the answer works out no date from today.
- **who-may**: [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: <Counterparty> has N documents with us.. What really happens: shown only when the counterparty has several documents; N counts the documents the person may open (rule [legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several](../part-10-review-tables/legal-review-chat/answer-on-home.md)).
- screen.bot-turn shows: A <type> between us and <counterparty>, where we are the customer. It started on <date> for an initial term of N months, and renews automatically on <date> unless notice is given N days before. Liability is capped at <cap>, and the law of <law> governs it. Annual fees are <amount>.. What really happens: filled from the document for each of up to 3 documents; where we are the customer follows our side in the document (rule [legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type](../part-10-review-tables/legal-review-chat/answer-on-home.md)).
- screen.bot-turn shows: And N more: 4 amendments, 4 order forms and 7 others.. What really happens: the counterparty's other documents the person may open, counted by type (rule [legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type](../part-10-review-tables/legal-review-chat/answer-on-home.md)).
- screen.bot-turn shows: Here’s how they compare on <topic>:. What really happens: then one line per counterparty: its main document (the one that answers the topic best), the answer and its clause (rule [legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic](../part-10-review-tables/legal-review-chat/answer-on-home.md)).
- screen.bot-turn shows: I couldn’t find <name> in the Repository.. What really happens: the rest of the answer is still given; the name is never dropped (rule [legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said](../part-10-review-tables/legal-review-chat/answer-on-home.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).

## 10. Open questions on the way

- [q.legal-review-chat-which-3-documents-first](../part-10-review-tables/legal-review-chat/answer-on-home.md) (two-way door, answered): A counterparty has more than 3 documents. Which up to 3 does Clavia answer from on Home, and which is its main document in a comparison? If no answer: the master or main agreement first, then the newest amendments and order forms by signed date.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
