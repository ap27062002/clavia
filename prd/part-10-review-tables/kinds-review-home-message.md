---
id: kind.review-home-message
kind: kinds
title: What Clavia does with each kind of message on Home, for review tables
of: nothing stored; the kind of a message sent on Home, worked out in order each time it is sent (chat-thread.f.messages)
closed: yes
status: draft
---

# What Clavia does with each kind of message on Home, for review tables

## 1. What the list is
A message a person sends on Home (part-1's chat-thread.ask) is typo-fixed first, then tested against these twelve
rows in this order; the first that fits says what Clavia does (conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins).
The kind is worked out each time and never stored. The list is closed: the request's table in B2.1.

Home keeps its other chat jobs (part-1's kind.chat-job): the person chose "Add, don't replace (Recommended)", so these rows
add the review-table paths to Home and replace none of its jobs (dec.2026-11-30.home-adds-the-review-table-paths,
chat-thread.ask.r.review-table-paths-join-home-for-legal-people). Row 12 is said only when no Home job and no row
above fits (legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits). For a Non-legal person no row
leads to a review table: rows 9 to 11 are answered in the chat itself (legal-review-chat.answer-a-non-legal-person),
and no reply names review tables (legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables);
their greeting, thanks or unmatched message gets Home's normal reply, as Home does today (legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages).

Each row's "calls actions" cell names the page that answers it; a row with two answers says `or`, by who asks. No row
reaches outside the app. Nothing is built, so every row is `planned`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.review-home-message.greeting | n/a: not stored; worked out from the message | 1. A greeting that asks nothing (hi, good morning) | planned | legal-review-chat.home-small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 1" · pm:request-2026-11-30-review-tables.md "Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say." |
| kind.review-home-message.open-ask | n/a: not stored; worked out from the message | 2. An open ask (what can you do, help) | planned | legal-review-chat.home-small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 2" · pm:request-2026-11-30-review-tables.md "The same, without " |
| kind.review-home-message.thanks | n/a: not stored; worked out from the message | 3. Thanks | planned | legal-review-chat.home-small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 3" · pm:request-2026-11-30-review-tables.md "You’re welcome. Ask me anything else about your contracts." |
| kind.review-home-message.ok | n/a: not stored; worked out from the message | 4. ok, sure, got it | planned | legal-review-chat.home-small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 4" · pm:request-2026-11-30-review-tables.md "Okay. Ask me anything about your contracts when you’re ready." |
| kind.review-home-message.one-document-question | n/a: not stored; worked out from the message | 5. A question about one document, or one counterparty's documents (When does the Kestrel agreement renew?, What is the liability cap with Brightline?) | planned | legal-review-chat.answer-on-home | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 5" · pm:request-2026-11-30-review-tables.md "Answered straight in the chat from that document, citing the clause. No table (B2.5)" |
| kind.review-home-message.summary-or-comparison | n/a: not stored; worked out from the message | 6. A summary, comparison or explanation of one or a few named counterparties | planned | legal-review-chat.answer-on-home | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 6" · pm:request-2026-11-30-review-tables.md "Answered in the chat (B2.5)" |
| kind.review-home-message.draft-to-one-counterparty | n/a: not stored; worked out from the message | 7. A draft to one counterparty | planned | legal-review-chat.draft | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 7" · pm:request-2026-11-30-review-tables.md "Drafted from that document, with no table (B6.9)" |
| kind.review-home-message.company-not-in-the-repository | n/a: not stored; worked out from the message | 8. A named company that has no documents in the Repository | planned | legal-review-chat.ask-for-documents | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 8" · pm:request-2026-11-30-review-tables.md "A named company that has no documents in the Repository" |
| kind.review-home-message.search-across-documents | n/a: not stored; worked out from the message | 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) | planned | legal-review-table.search-for-documents or legal-review-chat.answer-a-non-legal-person | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 9" · pm:request-2026-11-30-review-tables.md "Searches the Repository (B2.2), says what it found and asks (B2.3)" |
| kind.review-home-message.review-with-no-documents | n/a: not stored; worked out from the message | 10. A request to review documents, with none attached and nothing to search for | planned | legal-review-chat.ask-for-documents or legal-review-chat.answer-a-non-legal-person | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 10" · pm:request-2026-11-30-review-tables.md "A request to review documents, with none attached and nothing to search for" |
| kind.review-home-message.documents-sent | n/a: not stored; worked out from the message | 11. Documents sent with or without words | planned | legal-review-table.start-from-sent-documents or legal-review-chat.answer-a-non-legal-person | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 11" · pm:request-2026-11-30-review-tables.md "Documents sent with or without words" |
| kind.review-home-message.anything-else | n/a: not stored; worked out from the message | 12. Anything else, once no Home job fits either | planned | legal-review-chat.home-small-talk | n/a: a message kind stores no id | no | n/a: a message kind is not a trigger | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 12" · pm:request-2026-11-30-review-tables.md "I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say." |

Rows 9 to 11 call legal-review-chat.answer-a-non-legal-person for a Non-legal person (conv.review-table-chat.r.never-for-a-non-legal-person),
and the table start for a Legal person.

## 3. Open questions
None: the list is closed and known.
