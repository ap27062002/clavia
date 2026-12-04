---
id: chg.2026-12-04.legal-review-chat-draft
kind: change
title: The review-table chat answers a draft, and the book's own draft rows are kept
slice: slice.legal-review-chat-draft
status: open
---

# The review-table chat answers a draft, and the book's own draft rows are kept

## 1. Why
Atlas LB-1793 (parent LB-1985) builds the draft family of chat answers: a notice of non-renewal and an email
drafted from a counterparty's contract, on Home and beside a table. Harshal Kotti decided on 2 Dec 2026 that
the Review Tables UI is built now in six tickets, matching the prototype completely, with the backend HARD
CODED in the app. The ticket says the book has no worked example for these rules yet; that is stale — the
book's `prd/part-10-review-tables/legal-review-chat/draft.md` already carries all nine rules at `status:
decided` with five worked examples, and both of its open questions are `status: answered`. Nothing is built
(`ours: no-code-yet`), so this is a code error: the book's rows keep their text and the code follows them
(d.01 to d.09). The sample store standing in for the backend is a fact of the build and has no book row
(d.10). No stored field, automation or object changes: the Review Tables backend is hard coded in the app
(the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-chat.draft | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: the draft family of chat answers, its notice, its email and its several-drafts card; why: t.09, t.11, d.10 |
| legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: a draft asked on Home is drafted from that counterparty's Repository document, with no table and no column; why: d.02 |
| legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: beside a table the draft reads the answers it needs from that counterparty's row; why: d.01 |
| legal-review-chat.draft.r.table-chat-draft-reads-answers-needs | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: an answer with no column is read from the document, citing the clause, and no column is added; why: d.03 |
| legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: a notice of non-renewal is the lead line then the letter, without our own deadline; why: d.04 |
| legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: an email is the lead line, then Subject, greeting, the points with their clauses and a closing; why: d.05 |
| legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: an answer drafted from that is not verified is said, with the clause to check; why: d.06 |
| legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: one draft per counterparty up to 5, and above 5 a confirm card first; why: d.07 |
| legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: with no counterparty named, Clavia writes no draft and asks which contract; why: d.08 |
| legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | changed | part-10-review-tables/legal-review-chat/draft.md | target text kept; the code must follow it: nothing is sent, and a draft is copied with the message's own Copy; why: d.09 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-chat-draft
why: the review-table chat answers a draft and the book's own draft rows are kept
decisions: []
added: []
changed: [legal-review-chat.draft, legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight, legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal, legal-review-chat.draft.r.table-chat-draft-reads-answers-needs, legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under, legal-review-chat.draft.r.email-draft-counterparty-edit-before-send, legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says, legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due, legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example, legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy]
removed: []
```

### part-10-review-tables/legal-review-chat/draft.md, 2. Rules

#### legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight · A draft asked on Home is drafted from that document, with no table
**When** a Legal person on Home asks for a draft to one counterparty ("Draft a non-renewal notice to Kestrel Freight"), **the system shall** draft it from that counterparty's Repository document, and make no table and no column.

#### legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal · Beside a table, a draft reads the answers it needs from the table
**When** a person beside a table asks for a draft to a counterparty in the table, **the system shall** read the answers the draft needs from that counterparty's row: for a notice of non-renewal its Renewal date and Notice period, for an email about a term the column for that term (the cap for a liability cap).

#### legal-review-chat.draft.r.table-chat-draft-reads-answers-needs · A draft never adds a column; a missing one is read from the document
**If** an answer a draft needs has no column in the table, **then the system shall** read it from the counterparty's document, citing the clause, and add no column and offer none.

#### legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under · A notice of non-renewal: the lead line, then the notice, without our own deadline
**When** the draft is a notice of non-renewal, **the system shall** begin with legal-review-chat.draft.t.notice-of-non-renewal, naming the counterparty and the renewal clause, then give the notice in the words of legal-review-chat.draft.t.notice-letter, filled from the answers (the type, the start date, the clause, the renewal date) and signed with the asker's name; our own notice deadline is left out of the letter.

#### legal-review-chat.draft.r.email-draft-counterparty-edit-before-send · An email: the lead line, then Subject, greeting, the points with their clauses, a closing
**When** the draft is an email, **the system shall** begin with legal-review-chat.draft.t.a-draft-to, then give a Subject, a greeting, the points asked about each with its clause, and a closing.

#### legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says · An answer drafted from that is not verified is said, with its clause
**When** an answer a draft is made from is not verified, **the system shall** say so in the message with the clause to check (legal-review-chat.draft.t.not-verified-check-the-clause), one sentence for each such answer, and for a term read straight from the document with no column, I read <term> from clause <n>; it isn’t in the table, so nobody has verified it.; **when** every answer it drafts from is verified, it says nothing of it.

#### legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due · A draft to several: one per counterparty, up to 5; more asks first
**When** a draft is asked for several counterparties ("a renewal reminder for the ones due in December"), **the system shall** write one draft per counterparty for up to 5; **if** there are more than 5, **then the system shall** first ask legal-review-chat.draft.t.n-drafts on a confirm card (kind.review-table-card.confirm-card: Write N drafts (Recommended), Cancel), and write them one per counterparty in this chat only after Write N drafts; Cancel says Cancelled. No drafts were written. and writes none.

#### legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example · No counterparty named: Clavia asks which contract
**If** a draft is asked for and no counterparty is named, and none is the last one listed (conv.review-table-chat.r.chat-forgiving-typos-home-table-chats), **then the system shall** write no draft and reply with legal-review-chat.draft.t.which-contract.

#### legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy · Nothing is sent; a draft is copied with the message's Copy
**The system shall** send no draft to anyone; the person copies it with the message's own Copy (part-1's) and sends it themselves (conv.review-table-chat.r.send-anything-anyone-drafts-person-send).
