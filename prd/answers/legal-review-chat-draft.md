---
id: book.answer-legal-review-chat-draft
kind: generated
title: What happens when someone does this: Draft a notice or an email from a contract's answers, on Home or beside a table
status: generated
---

# What happens when: Draft a notice or an email from a contract's answers, on Home or beside a table

Action `legal-review-chat.draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/draft.md](../part-10-review-tables/legal-review-chat/draft.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 7. A draft to one counterparty kind on What Clavia does with each kind of message on Home, for review tables; the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables; the 10. A draft kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A Legal person asks Clavia for a draft to a counterparty: a notice of non-renewal, or an email about a term (row 7
of kind.review-home-message on Home; row 10 of kind.review-table-message beside a table). On Home Clavia drafts from
that counterparty's document with no table. Beside a table it reads the answers it needs from the table, and for any
it lacks reads the document, without adding a column. The draft is in Clavia's reply, for the person to edit and send
themselves: nothing is sent. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/draft.md](../part-10-review-tables/legal-review-chat/draft.md))

## 2. Rules it follows

#### legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight · A draft asked on Home is drafted from that document, with no table
**When** a Legal person on Home asks for a draft to one counterparty ("Draft a non-renewal notice to Kestrel Freight"), **the system shall** draft it from that counterparty's Repository document, and make no table and no column.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.draft.x.kestrel-notice-from-home: Given Kestrel Freight's supplier agreement is in the Repository; Grace Coleman is on Home. When Grace sends "Draft a non-renewal notice to Kestrel Freight". Then the reply opens Here is a notice of non-renewal to Kestrel Freight, under clause 12.2. … then the notice, read from that document; no table and no column are made.

#### legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal · Beside a table, a draft reads the answers it needs from the table
**When** a person beside a table asks for a draft to a counterparty in the table, **the system shall** read the answers the draft needs from that counterparty's row: for a notice of non-renewal its Renewal date and Notice period, for an email about a term the column for that term (the cap for a liability cap).
- Status: decided.
- Example legal-review-chat.draft.x.brightline-notice-in-the-table: Given Supplier renewals has Brightline Hosting's Renewal date 1 Mar 2027 (not verified, clause 14.2), Notice period 90 days (verified) and Notice deadline 1 Dec 2026. When Matt Rivera sends "Draft a non-renewal notice to Brightline". Then the reply opens Here is a notice of non-renewal to Brightline Hosting, under clause 14.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.; the notice's Subject is Notice of non-renewal – Master Agreement; its body names 1 Mar 2027 and signs Kind regards, Matt Rivera; 1 Dec 2026 does not appear in it; the message adds The renewal date isn’t verified yet; check clause 14.2 before you send it..

#### legal-review-chat.draft.r.table-chat-draft-reads-answers-needs · A draft never adds a column; a missing one is read from the document
**If** an answer a draft needs has no column in the table, **then the system shall** read it from the counterparty's document, citing the clause, and add no column and offer none.
- Status: decided.
- Example legal-review-chat.draft.x.kestrel-email-about-the-cap: Given Supplier renewals has no Liability cap column; Kestrel Freight is a row. When Matt sends "write an email to Kestrel about the liability cap", then presses Copy under the reply. Then the reply opens Here is a draft to Kestrel Freight. Edit it before you send it. then a Subject, a greeting, the cap with clause 11.3 read from the document, and a closing; no column is added and nothing is sent; Copy puts the draft on Matt's clipboard.
- Example legal-review-chat.draft.x.brightline-notice-in-the-table: Given Supplier renewals has Brightline Hosting's Renewal date 1 Mar 2027 (not verified, clause 14.2), Notice period 90 days (verified) and Notice deadline 1 Dec 2026. When Matt Rivera sends "Draft a non-renewal notice to Brightline". Then the reply opens Here is a notice of non-renewal to Brightline Hosting, under clause 14.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.; the notice's Subject is Notice of non-renewal – Master Agreement; its body names 1 Mar 2027 and signs Kind regards, Matt Rivera; 1 Dec 2026 does not appear in it; the message adds The renewal date isn’t verified yet; check clause 14.2 before you send it..

#### legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under · A notice of non-renewal: the lead line, then the notice, without our own deadline
**When** the draft is a notice of non-renewal, **the system shall** begin with legal-review-chat.draft.t.notice-of-non-renewal, naming the counterparty and the renewal clause, then give the notice in the words of legal-review-chat.draft.t.notice-letter, filled from the answers (the type, the start date, the clause, the renewal date) and signed with the asker's name; our own notice deadline is left out of the letter.
- Status: decided.
- Example legal-review-chat.draft.x.brightline-notice-in-the-table: Given Supplier renewals has Brightline Hosting's Renewal date 1 Mar 2027 (not verified, clause 14.2), Notice period 90 days (verified) and Notice deadline 1 Dec 2026. When Matt Rivera sends "Draft a non-renewal notice to Brightline". Then the reply opens Here is a notice of non-renewal to Brightline Hosting, under clause 14.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.; the notice's Subject is Notice of non-renewal – Master Agreement; its body names 1 Mar 2027 and signs Kind regards, Matt Rivera; 1 Dec 2026 does not appear in it; the message adds The renewal date isn’t verified yet; check clause 14.2 before you send it..

#### legal-review-chat.draft.r.email-draft-counterparty-edit-before-send · An email: the lead line, then Subject, greeting, the points with their clauses, a closing
**When** the draft is an email, **the system shall** begin with legal-review-chat.draft.t.a-draft-to, then give a Subject, a greeting, the points asked about each with its clause, and a closing.
- Status: decided.
- Example legal-review-chat.draft.x.kestrel-email-about-the-cap: Given Supplier renewals has no Liability cap column; Kestrel Freight is a row. When Matt sends "write an email to Kestrel about the liability cap", then presses Copy under the reply. Then the reply opens Here is a draft to Kestrel Freight. Edit it before you send it. then a Subject, a greeting, the cap with clause 11.3 read from the document, and a closing; no column is added and nothing is sent; Copy puts the draft on Matt's clipboard.

#### legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says · An answer drafted from that is not verified is said, with its clause
**When** an answer a draft is made from is not verified, **the system shall** say so in the message with the clause to check (legal-review-chat.draft.t.not-verified-check-the-clause), one sentence for each such answer, and for a term read straight from the document with no column, I read <term> from clause <n>; it isn’t in the table, so nobody has verified it.; **when** every answer it drafts from is verified, it says nothing of it.
- Status: decided.
- Example legal-review-chat.draft.x.brightline-notice-in-the-table: Given Supplier renewals has Brightline Hosting's Renewal date 1 Mar 2027 (not verified, clause 14.2), Notice period 90 days (verified) and Notice deadline 1 Dec 2026. When Matt Rivera sends "Draft a non-renewal notice to Brightline". Then the reply opens Here is a notice of non-renewal to Brightline Hosting, under clause 14.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.; the notice's Subject is Notice of non-renewal – Master Agreement; its body names 1 Mar 2027 and signs Kind regards, Matt Rivera; 1 Dec 2026 does not appear in it; the message adds The renewal date isn’t verified yet; check clause 14.2 before you send it..

#### legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due · A draft to several: one per counterparty, up to 5; more asks first
**When** a draft is asked for several counterparties ("a renewal reminder for the ones due in December"), **the system shall** write one draft per counterparty for up to 5; **if** there are more than 5, **then the system shall** first ask legal-review-chat.draft.t.n-drafts on a confirm card (kind.review-table-card.confirm-card: Write N drafts (Recommended), Cancel), and write them one per counterparty in this chat only after Write N drafts; Cancel says Cancelled. No drafts were written. and writes none.
- Status: decided.
- Example legal-review-chat.draft.x.fourteen-due-in-december: Given 14 counterparties of Supplier renewals have a notice deadline in December. When Matt sends "a renewal reminder for the ones due in December", then presses Write 14 drafts. Then before any draft, a card asks That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead? with Write 14 drafts and Cancel; after Write 14 drafts, 14 drafts follow in the chat, one per counterparty; with 4 due instead, the 4 drafts come at once with no card.

#### legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example · No counterparty named: Clavia asks which contract
**If** a draft is asked for and no counterparty is named, and none is the last one listed (conv.review-table-chat.r.chat-forgiving-typos-home-table-chats), **then the system shall** write no draft and reply with legal-review-chat.draft.t.which-contract.
- Status: decided.
- Example legal-review-chat.draft.x.draft-an-email-to-who: Given nothing has been listed in this chat yet. When Grace sends "draft an email about the liability cap". Then Clavia replies Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.; no draft is written.
- Example legal-review-chat.draft.x.kestrel-email-about-the-cap: Given Supplier renewals has no Liability cap column; Kestrel Freight is a row. When Matt sends "write an email to Kestrel about the liability cap", then presses Copy under the reply. Then the reply opens Here is a draft to Kestrel Freight. Edit it before you send it. then a Subject, a greeting, the cap with clause 11.3 read from the document, and a closing; no column is added and nothing is sent; Copy puts the draft on Matt's clipboard.

#### legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy · Nothing is sent; a draft is copied with the message's Copy
**The system shall** send no draft to anyone; the person copies it with the message's own Copy (part-1's) and sends it themselves (conv.review-table-chat.r.send-anything-anyone-drafts-person-send).
- Status: decided.
- Example legal-review-chat.draft.x.kestrel-email-about-the-cap: Given Supplier renewals has no Liability cap column; Kestrel Freight is a row. When Matt sends "write an email to Kestrel about the liability cap", then presses Copy under the reply. Then the reply opens Here is a draft to Kestrel Freight. Edit it before you send it. then a Subject, a greeting, the cap with clause 11.3 read from the document, and a closing; no column is added and nothing is sent; Copy puts the draft on Matt's clipboard.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 7. A draft to one counterparty (kind.review-home-message.draft-to-one-counterparty): the 7. A draft to one counterparty kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.draft-to-one-counterparty](../part-10-review-tables/kinds-review-home-message.md).
- Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed (kind.review-table-card.confirm-card): the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.confirm-card](../part-10-review-tables/kinds-review-table-card.md).
- 10. A draft (kind.review-table-message.draft): the 10. A draft kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.draft](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (decided).
- **copy**: [legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy](../part-10-review-tables/legal-review-chat/draft.md) · Nothing is sent; a draft is copied with the message's Copy (decided).
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided).
- **empty-input**: [legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example](../part-10-review-tables/legal-review-chat/draft.md) · No counterparty named: Clavia asks which contract (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy](../part-10-review-tables/legal-review-chat/draft.md) · Nothing is sent; a draft is copied with the message's Copy (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: [legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due](../part-10-review-tables/legal-review-chat/draft.md) · A draft to several: one per counterparty, up to 5; more asks first (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, the notice states the renewal date read from the contract; it works out no date from today, and our own deadline is left out.
- **who-may**: [conv.review-table-chat.r.a-review-person-cites-only-their-rows](../conventions/review-table-chat.md) · A Review person's answers cite and quote only their rows (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.. What really happens: the lead line over the notice; nothing is sent, and the person edits and copies the draft (screen.bot-turn.copy) (rule [legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.bot-turn shows: Subject: Notice of non-renewal – <document type> / Dear <counterparty> team, / We refer to the <type> between us and <counterparty> dated <start>. In accordance with clause <n>, we give notice that we do not wish the agreement to renew at the end of the current term, on <renewal date>. / Please confirm that you have received this notice. / Kind regards, <your name>. What really happens: filled from the counterparty's answers and signed with the asker's name; our own notice deadline is never in it (rule [legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.bot-turn shows: Here is a draft to <counterparty>. Edit it before you send it.. What really happens: the lead line over an email: Subject, greeting, the points with their clauses, a closing; nothing is sent (rule [legal-review-chat.draft.r.email-draft-counterparty-edit-before-send](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.bot-turn shows: The renewal date isn’t verified yet; check clause 14.2 before you send it.. What really happens: one such sentence per answer drafted from that is not verified, with that answer's clause (rule [legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.question-card shows: That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead?. What really happens: asked before more than 5 drafts, on a confirm card with Write 14 drafts (Recommended) and Cancel; Cancel writes none (rule [legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.question-card shows: Cancelled. No drafts were written.. What really happens: Cancel on the That’s N drafts card; no draft is written (rule [legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.bot-turn shows: I read the governing law from clause 18; it isn’t in the table, so nobody has verified it.. What really happens: one such sentence per term the draft read straight from the document with no column (rule [legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says](../part-10-review-tables/legal-review-chat/draft.md)).
- screen.bot-turn shows: Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.. What really happens: no draft is written until a counterparty is named (rule [legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example](../part-10-review-tables/legal-review-chat/draft.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (decided).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- [conv.review-table-chat.r.a-review-person-cites-only-their-rows](../conventions/review-table-chat.md) · A Review person's answers cite and quote only their rows (decided).

## 10. Open questions on the way

- [q.legal-review-chat-draft-from-a-document-not-a-cell](../part-10-review-tables/legal-review-chat/draft.md) (two-way door, answered): A draft beside a table uses a term with no column, read straight from the document. Nobody has verified it. Does the message say so? If no answer: yes: I read <term> from clause <n>; it isn’t in the table, so nobody has verified it..
- [q.legal-review-chat-draft-many-card-kind](../part-10-review-tables/legal-review-chat/draft.md) (two-way door, answered): The card That’s 14 drafts. … Go ahead? (Write 14 drafts, Cancel) is not in B4's list of question cards. Is it a confirm card, with Write N drafts marked Recommended, and what does Cancel say? If no answer: it is the confirm card's kind: Write N drafts (Recommended) and Cancel; Cancel says Cancelled. No drafts were written..

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
