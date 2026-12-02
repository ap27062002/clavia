---
id: legal-review-chat
kind: thing
title: Review table chat
part: part-10-review-tables
features: [feat.review-table-chat, feat.review-table-chat-answers, feat.review-table-chat-changes, feat.review-table-start]
stored_as: "n/a: no table of its own; the platform case of part-1's chat-thread while it holds a review table (dec.2026-10-29.a-thing-with-no-table)"
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Review table chat

## 1. What it is
A conversation (part-1's chat-thread) seen from the review tables it holds. A table lives beside one chat, the chat
it was made in, shared by the owner, Edit people, Legal Admins and Review people on the table; a chat can hold
several tables, and Clavia acts on the one open beside it. The person chose that Clavia's review-table chat replies
live here, in part-10 (pm:request-2026-11-30-review-tables.md "Keep all in part-10").

It is a thing because a person acts on it by itself (every message asked in it; which table is open beside it) and
the table stores its id (legal-review-table.l.chat). It has no table of its own, as part-1's canvas has none
(dec.2026-10-29.a-thing-with-no-table): its messages, History, Copy and Edit stay part-1's (chat-thread.f.messages)
and are never redefined here. Chat flows that write a table thing (a bulk edit, a column added by chat, an
instruction) live on that thing. What every review-table chat flow shares is conv.review-table-chat. Nothing of it
is built.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-chat.f.chat-thread | conversation | n/a: it is the conversation's own handle (chat-thread.f.id); nothing more is stored | id | yes | no | legal-review-chat.l.chat-thread | the part-1 conversation this is. A table is made in it, so it exists before the table, or legal-review-chat.send-from-the-create-page (or legal-review-chat.send-from-the-question-page) makes it | pm:request-2026-11-30-review-tables.md "It is the chat the table was made in." |
| legal-review-chat.f.tables | tables | n/a: worked out from the tables whose legal-review-table.f.chat is this chat; not stored | list | no | no | n/a: worked out, not stored; each table stores the chat's id (legal-review-table.l.chat) | the review tables the chat holds, each shown by its card in the chat; there is no table switcher (dec.2026-12-02.no-table-switcher). A table joins when a table start opens it beside the chat | pm:request-2026-11-30-review-tables.md "A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5)." |
| legal-review-chat.f.open-table | table open beside the chat | n/a: the canvas's own memory in the browser (canvas.l.review-table); kept for each person on their own (legal-review-chat.r.the-open-table-is-each-persons-own) | id | no | no | legal-review-chat.l.open-table | the one table Clavia acts on, written by legal-review-chat.open-a-table (the table card, the list, a table start, a message naming the table). Empty when the chat holds no table or the canvas is closed | pm:request-2026-11-30-review-tables.md "A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5)." |

## 3. States
None: what a chat shows of a table that is archived or deleted is the table's state, on legal-review-table/00-about.md.

## 4. Part-way states
None: a chat holds nobody part way through anything here; one message is answered at a time (conv.review-table-chat.r.one-message-is-answered-at-a-time).

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-chat.l.chat-thread | chat-thread | the conversation's own handle | one | nothing | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: conversations have no archive | n/a: conversations are never merged | n/a: a table's chat is never copied; a duplicated table opens beside a new chat (legal-review-table.duplicate.r.what-is-copied-and-what-is-not) | pm:request-2026-11-30-review-tables.md "It is the chat the table was made in." |
| legal-review-chat.l.open-table | legal-review-table | the canvas's memory (canvas.l.review-table) | one | nothing | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: tables are never merged | n/a: a table's chat is never copied | pm:request-2026-11-30-review-tables.md "**Deleted:** the chat stays, the table is replaced by " |

No field is JSON: the chat's own JSON, its messages, is part-1's and is read there.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Answer a Non-legal person's request across documents, in the chat itself](../../answers/legal-review-chat-answer-a-non-legal-person.md), [Answer questions about dates, order and date windows, and sort the table](../../answers/legal-review-chat-answer-dates-and-order.md), [Answer a question from the table's answers, citing cells](../../answers/legal-review-chat-answer-from-the-table.md), [Answer a one-document question, a summary or a comparison on Home, with no table](../../answers/legal-review-chat-answer-on-home.md), [Answer about one document from the document, with no column; say who can add one](../../answers/legal-review-chat-answer-one-document.md), [Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed)](../../answers/legal-review-chat-answer-review-questions.md), [Answer a which ones question, and list or filter the documents that match](../../answers/legal-review-chat-answer-which-ones.md), [Ask for the documents to review, on Home](../../answers/legal-review-chat-ask-for-documents.md), [Draft a notice or an email from a contract's answers, on Home or beside a table](../../answers/legal-review-chat-draft.md), [Reply to a greeting, an open ask, thanks or anything else on Home](../../answers/legal-review-chat-home-small-talk.md), [List a table's instructions, numbered](../../answers/legal-review-chat-list-instructions.md), [Offer up to three suggestions under Clavia's latest reply](../../answers/legal-review-chat-offer-suggestions.md), [Open a review table beside its chat, from the list, a link, History or its card](../../answers/legal-review-chat-open-a-table.md), [Say where the control is, for what Clavia does not do (verify, flag, share, export, save, archive, delete)](../../answers/legal-review-chat-point-to-the-control.md), [Say a counterparty is not in the table, and offer its Repository documents](../../answers/legal-review-chat-say-who-is-not-in-the-table.md), [Send from the Create page, which opens a new chat for the table](../../answers/legal-review-chat-send-from-the-create-page.md), [Ask a question on the Start in chat page, which starts a table from it](../../answers/legal-review-chat-send-from-the-question-page.md), [Reply to small talk and off-topic messages beside a review table](../../answers/legal-review-chat-small-talk.md), [Sum up what stands out after the first columns, or a large reading, are read](../../answers/legal-review-chat-sum-up-after-reading.md), [Summarise a document or compare documents beside a table](../../answers/legal-review-chat-summarise-and-compare.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-table.l.chat | [legal-review-table](../legal-review-table/00-about.md) | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: a chat has no archive and no archived state | n/a: chats are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| chat-thread.remove (Delete a conversation) | legal-review-chat.l.chat-thread | clear | A table whose chat is deleted keeps working | legal-review-table.r.a-deleted-chat-leaves-the-table-working | [open](../../answers/chat-thread-remove.md) |
| legal-review-table.archive (Archive a review table) | legal-review-chat.l.open-table | keep | Their link and their place in the chat say it is archived | legal-review-table.archive.r.leaves-everyone-else-list-link-place | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-chat.l.open-table | keep | After a delete: the message, every list, its chats and its link | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | [open](../../answers/legal-review-table-delete.md) |
| chat-thread.remove (Delete a conversation) | legal-review-chat.l.chat-thread | clear | when the deleted chat holds review tables, each table keeps working, and its next Edit with Chat starts a new chat that becomes its chat | legal-review-table.r.a-deleted-chat-leaves-the-table-working | [open](../../answers/chat-thread-remove.md) |
| legal-review-table.archive (Archive a review table) | legal-review-chat.l.open-table | keep | a chat that has the table open beside it keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived." | legal-review-table.archive.r.leaves-everyone-else-list-link-place | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-chat.l.open-table | keep | a chat that had the table open beside it keeps that place, now reading "This review table was deleted." | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-table.l.chat | keep | the chat stays in History; the table's place in it reads "This review table was deleted."; who reads it is legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-table.l.chat | clear | the copy lives beside a new chat; the original's chat keeps only the original | legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.rename (Rename a review table) | legal-review-table.l.chat | keep | the chat stays the table's chat; its title follows the new name only when it was the old one | legal-review-table.rename.r.table-chat-keeps-own-title-unless | [open](../../answers/legal-review-table-rename.md) |
| legal-review-table.start-from-a-question (Make a review table from a question, from the Start in chat page) | legal-review-table.l.chat | keep | the new chat Send opened holds the table from now on and shows its card, once Build table and answer makes it | legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept | [open](../../answers/legal-review-table-start-from-a-question.md) |
| legal-review-table.start-from-a-template (Start a review table from one or more templates) | legal-review-table.l.chat | keep | the new chat Send opens holds the table and shows its card | legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first | [open](../../answers/legal-review-table-start-from-a-template.md) |
| legal-review-table.start-from-found-documents (Put the documents a search found in a review table, from the question card) | legal-review-table.l.chat | keep | the chat the search was asked in holds the table from now on and shows its card; its name, given from the search, stays | legal-review-table.start-from-found-documents.r.use-these-documents-table-made | [open](../../answers/legal-review-table-start-from-found-documents.md) |
| legal-review-table.start-from-sent-documents (Make a review table from documents sent in the chat) | legal-review-table.l.chat | keep | the chat the documents were sent in (or the new chat Home opens) holds the table from now on and shows its card; nothing else of the chat changes | legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens | [open](../../answers/legal-review-table-start-from-sent-documents.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.documents-sent`) | legal-review-chat.answer-a-non-legal-person | [open](../../answers/legal-review-chat-answer-a-non-legal-person.md) |
| the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.review-with-no-documents`) | legal-review-chat.answer-a-non-legal-person | [open](../../answers/legal-review-chat-answer-a-non-legal-person.md) |
| the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.search-across-documents`) | legal-review-chat.answer-a-non-legal-person | [open](../../answers/legal-review-chat-answer-a-non-legal-person.md) |
| the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.view-only`) | legal-review-chat.answer-dates-and-order | [open](../../answers/legal-review-chat-answer-dates-and-order.md) |
| the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.question`) | legal-review-chat.answer-dates-and-order | [open](../../answers/legal-review-chat-answer-dates-and-order.md) |
| the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.sorted-by-renewal-date`) | legal-review-chat.answer-dates-and-order | [open](../../answers/legal-review-chat-answer-dates-and-order.md) |
| the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.question`) | legal-review-chat.answer-from-the-table | [open](../../answers/legal-review-chat-answer-from-the-table.md) |
| the Answered from the answers already in the table. kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.answered-from-the-answers`) | legal-review-chat.answer-from-the-table | [open](../../answers/legal-review-chat-answer-from-the-table.md) |
| the Reading the table… / Read the table: <columns> for N documents · N rows kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.read-the-table`) | legal-review-chat.answer-from-the-table | [open](../../answers/legal-review-chat-answer-from-the-table.md) |
| the Reading every document for it now. kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.reading-every-document`) | legal-review-chat.answer-from-the-table | [open](../../answers/legal-review-chat-answer-from-the-table.md) |
| the 5. A question about one document, or one counterparty's documents (When does the Kestrel agreement renew?, What is the liability cap with Brightline?) kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.one-document-question`) | legal-review-chat.answer-on-home | [open](../../answers/legal-review-chat-answer-on-home.md) |
| the 6. A summary, comparison or explanation of one or a few named counterparties kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.summary-or-comparison`) | legal-review-chat.answer-on-home | [open](../../answers/legal-review-chat-answer-on-home.md) |
| the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.what-to-compare-on`) | legal-review-chat.answer-on-home | [open](../../answers/legal-review-chat-answer-on-home.md) |
| the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.read-the-documents`) | legal-review-chat.answer-on-home | [open](../../answers/legal-review-chat-answer-on-home.md) |
| the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.question`) | legal-review-chat.answer-one-document | [open](../../answers/legal-review-chat-answer-one-document.md) |
| the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.read-the-documents`) | legal-review-chat.answer-one-document | [open](../../answers/legal-review-chat-answer-one-document.md) |
| the 8. Review questions: needs review, flagged, verified, assigned to me, who verified, what changed, unreadable rows kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.review-question`) | legal-review-chat.answer-review-questions | [open](../../answers/legal-review-chat-answer-review-questions.md) |
| the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.view-only`) | legal-review-chat.answer-which-ones | [open](../../answers/legal-review-chat-answer-which-ones.md) |
| the List them here, or filter the table? — a which ones answer has more than 5; List them, Filter the table (Recommended); needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.list-them-or-filter`) | legal-review-chat.answer-which-ones | [open](../../answers/legal-review-chat-answer-which-ones.md) |
| the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.question`) | legal-review-chat.answer-which-ones | [open](../../answers/legal-review-chat-answer-which-ones.md) |
| the 8. A named company that has no documents in the Repository kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.company-not-in-the-repository`) | legal-review-chat.ask-for-documents | [open](../../answers/legal-review-chat-ask-for-documents.md) |
| the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.review-with-no-documents`) | legal-review-chat.ask-for-documents | [open](../../answers/legal-review-chat-ask-for-documents.md) |
| the 7. A draft to one counterparty kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.draft-to-one-counterparty`) | legal-review-chat.draft | [open](../../answers/legal-review-chat-draft.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-chat.draft | [open](../../answers/legal-review-chat-draft.md) |
| the 10. A draft kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.draft`) | legal-review-chat.draft | [open](../../answers/legal-review-chat-draft.md) |
| the 12. Anything else, once no Home job fits either kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.anything-else`) | legal-review-chat.home-small-talk | [open](../../answers/legal-review-chat-home-small-talk.md) |
| the 1. A greeting that asks nothing (hi, good morning) kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.greeting`) | legal-review-chat.home-small-talk | [open](../../answers/legal-review-chat-home-small-talk.md) |
| the 4. ok, sure, got it kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.ok`) | legal-review-chat.home-small-talk | [open](../../answers/legal-review-chat-home-small-talk.md) |
| the 2. An open ask (what can you do, help) kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.open-ask`) | legal-review-chat.home-small-talk | [open](../../answers/legal-review-chat-home-small-talk.md) |
| the 3. Thanks kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.thanks`) | legal-review-chat.home-small-talk | [open](../../answers/legal-review-chat-home-small-talk.md) |
| the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.instruction`) | legal-review-chat.list-instructions | [open](../../answers/legal-review-chat-list-instructions.md) |
| the action Answer a question from the table's answers, citing cells (`legal-review-chat.answer-from-the-table`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Answer a which ones question, and list or filter the documents that match (`legal-review-chat.answer-which-ones`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Answer questions about dates, order and date windows, and sort the table (`legal-review-chat.answer-dates-and-order`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Answer about one document from the document, with no column; say who can add one (`legal-review-chat.answer-one-document`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed) (`legal-review-chat.answer-review-questions`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Summarise a document or compare documents beside a table (`legal-review-chat.summarise-and-compare`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Say a counterparty is not in the table, and offer its Repository documents (`legal-review-chat.say-who-is-not-in-the-table`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Draft a notice or an email from a contract's answers, on Home or beside a table (`legal-review-chat.draft`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the action Sum up what stands out after the first columns, or a large reading, are read (`legal-review-chat.sum-up-after-reading`) | legal-review-chat.offer-suggestions | [open](../../answers/legal-review-chat-offer-suggestions.md) |
| the Review table kind on Canvas kinds (`kind.canvas.review-table`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the a review table, opened beside its chat kind on What a card under a reply leads to (`kind.chat-artifact.review-table`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the Which table do you mean? — a message names a table the chat doesn't have open and the name fits several; one row per table, Something else; needed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.which-table-do-you-mean`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the action Make a review table from documents sent in the chat (`legal-review-table.start-from-sent-documents`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the action Put the documents a search found in a review table, from the question card (`legal-review-table.start-from-found-documents`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the action Make a review table from a question, from the Start in chat page (`legal-review-table.start-from-a-question`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the action Start a review table from one or more templates (`legal-review-table.start-from-a-template`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the action Duplicate a review table (`legal-review-table.duplicate`) | legal-review-chat.open-a-table | [open](../../answers/legal-review-chat-open-a-table.md) |
| the 9. Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.action-clavia-doesnt-do`) | legal-review-chat.point-to-the-control | [open](../../answers/legal-review-chat-point-to-the-control.md) |
| the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.question`) | legal-review-chat.say-who-is-not-in-the-table | [open](../../answers/legal-review-chat-say-who-is-not-in-the-table.md) |
| the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.searched-the-repository`) | legal-review-chat.say-who-is-not-in-the-table | [open](../../answers/legal-review-chat-say-who-is-not-in-the-table.md) |
| the 13. Off-topic kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.off-topic`) | legal-review-chat.small-talk | [open](../../answers/legal-review-chat-small-talk.md) |
| the 1. Small talk: greeting, open ask, thanks, ok kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.small-talk`) | legal-review-chat.small-talk | [open](../../answers/legal-review-chat-small-talk.md) |
| the action A reading of a review table starts, waits its turn, shows its progress and ends (`legal-review-reading.start`) | legal-review-chat.sum-up-after-reading | [open](../../answers/legal-review-chat-sum-up-after-reading.md) |
| the What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.what-to-compare-on`) | legal-review-chat.summarise-and-compare | [open](../../answers/legal-review-chat-summarise-and-compare.md) |
| the 11. Summaries and comparisons kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.summary-or-comparison`) | legal-review-chat.summarise-and-compare | [open](../../answers/legal-review-chat-summarise-and-compare.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may read and send in a table's chat is legal-review-table.c.may-use-the-chat, on the table.

## 9. Always-true rules

#### legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people · A review table's chat is read by the table's people
**While** a chat holds a review table, **the system shall** let the table's owner, its Edit people, every Legal Admin and its Review people read the chat and send in it, whether or not they started it (legal-review-table.c.may-use-the-chat); everyone in it sees every message, each message shows who asked, and sharing the table lets each new person, except View, into it; the server checks every read and send.

```rule
id: legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people
ears: state
uses: [legal-review-table.c.may-use-the-chat, legal-review-table.f.people, legal-review-table.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "A table has **one chat**, shared by the owner, Edit, Legal Admins and Review people on it. It is the chat the table was made in. Everyone in it sees every message; each message shows who asked."
  - pm:request-2026-11-30-review-tables.md "Sharing the table also lets each new person (except View) into the table's chat (B5.1)."
  - pm:request-2026-11-30-review-tables.md "G9 One shared chat for everyone on the table (R1)."
```

part-1's chat-thread.r.a-templates-conversation-is-read-by-its-templates-people is the same shape for a template's conversation; a chat that holds no review table keeps part-1's rules. Who reads a chat whose table was deleted is legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it.

#### legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it · Who reads a chat whose table was deleted
**While** a chat held a review table that was deleted, **the system shall** let the people who could read the chat at the delete (the table's owner, its Edit and Review people and the Legal Admins of that moment) keep it in their History and read and send in it as before, with This review table was deleted. in the table's place; a Legal Admin made after the delete is not one of them, and anyone the chat's other tables let in keeps legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people.

```rule
id: legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it
ears: state
uses: [legal-review-chat.f.tables, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.delete]
cases: [who-may, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-11-30.a-deleted-tables-chat-stays-with-everyone-who-had-it
questions: []
examples: [legal-review-chat.x.matt-reloads-history-after-the-delete]
remembers: the people who could read the chat when its table was deleted (the owner, the Edit and Review people and the Legal Admins of that moment), a list kept on the conversation at the delete, until the conversation is deleted
sources:
  - pm:request-2026-11-30-review-tables.md "Everyone who had it (Rec.)"
  - pm:request-2026-11-30-review-tables.md "The table leaves every list. Its chats stay in History, with the table replaced by"
  - pm:request-2026-11-30-review-tables.md "- **Deleted:** the chat stays, the table is replaced by "
```

Everyone who had the chat keeps it: the PM took the recommended answer of
q.legal-review-chat-who-reads-a-deleted-tables-chat. The request says the chat stays in History but not in whose: the delete erases the table with its people
(legal-review-table.delete.r.delete-name-deletes-table-answers-comments), so with no list kept the chat would
fall back to part-1's chat-thread.r.only-the-starter-may-read-it. Templates settled the same case this way
(dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people).

```example
id: legal-review-chat.x.matt-reloads-history-after-the-delete
rules: [legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it]
case: deleted-link
states: []
given:
  - Grace made Supplier MSAs in a chat; Matt has Edit and Priya Review on it; the chat holds no other table
when: Roger, a Legal Admin, deletes Supplier MSAs, and Matt reloads History
then:
  - the chat is still in Matt's and Priya's History, the table's place reads This review table was deleted., and Matt may send in it
  - read back: a Legal Admin made the next day does not find the chat
proof: none
```
#### legal-review-chat.r.chat-shows-those-people-history-navigation · The chat is in each of those people's History
**The system shall** list the chat in the History navigation of each person who may use it; from the list, Edit with Chat opens the table beside this chat, and Open opens it with the chat hidden, which Show chat brings back.

```rule
id: legal-review-chat.r.chat-shows-those-people-history-navigation
ears: ubiquitous
uses: [legal-review-table.c.may-use-the-chat]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat shows in each of those people's History (navigation). From the list, **Edit with Chat** opens the table beside this chat; **Open** opens it with the chat hidden, and Show chat brings it back."
```
#### legal-review-chat.r.people-added-table-later-see-whole · People added later see the whole chat
**When** a person is added to the table with a role that uses the chat, **the system shall** show them the whole chat from the start.

```rule
id: legal-review-chat.r.people-added-table-later-see-whole
ears: event
uses: [legal-review-table.f.people]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "People added to the table later see the whole chat from the start."
```
#### legal-review-chat.r.view-opens-table-without-chat-cant · View has no chat
**While** a person has View on the table, **the system shall** open the table for them without its chat, never let them read it, and never show them a chat answer, even quoted elsewhere.

```rule
id: legal-review-chat.r.view-opens-table-without-chat-cant
ears: state
uses: [legal-review-table.c.may-use-the-chat]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "View opens the table without a chat (A10.1) and can't read it. Chat answers are never shown to View, even quoted elsewhere."
```
#### legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line · A Non-legal person in the chat sees one line for each table
**While** a chat that holds a review table is shared with a Non-legal person through the chat's own Share, **the system shall** show them the chat with each table and its card replaced by one line, A review table is here. Only the Legal team can open it., keep Clavia's replies as written, and let none of their citations open.

```rule
id: legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line
ears: state
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "If a chat that holds a table is shared with a Non-legal person (through the chat's own Share), they see the chat, but each table and its card is replaced by one line: "
  - pm:request-2026-11-30-review-tables.md "A review table is here. Only the Legal team can open it."
  - pm:request-2026-11-30-review-tables.md " Clavia's replies stay as written, and their citations don't open."
```
#### legal-review-chat.r.leaving-the-table-leaves-the-chat · A person removed from the table leaves its chat
**When** a person is removed from every table a chat holds, **the system shall** take them out of the chat, unless the chat was shared with them on its own; a person in the chat through its own Share who is on none of its tables sees each table as A review table you don't have access to.

```rule
id: legal-review-chat.r.leaving-the-table-leaves-the-chat
ears: event
uses: [legal-review-table.f.people, legal-review-table.c.may-use-the-chat]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "Someone in the chat who isn't on one of its tables sees it as "
  - pm:request-2026-11-30-review-tables.md "Leave; table hidden (Rec.)"
```
#### legal-review-chat.r.the-open-table-is-each-persons-own · Each person has their own table open beside the chat
**The system shall** keep which of the chat's tables is open beside it for each person on their own, and read each message with its sender's own context: act on the table the message names, else on the table open for the sender when they sent it, and ask Which table do you mean? when it is unsure which table is meant.

```rule
id: legal-review-chat.r.the-open-table-is-each-persons-own
ears: ubiquitous
uses: [legal-review-chat.f.open-table]
cases: [same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.x.supplier-renewals-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5)."
  - pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
```
```example
id: legal-review-chat.x.supplier-renewals-chat
rules: [legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people, legal-review-chat.r.chat-shows-those-people-history-navigation, legal-review-chat.r.people-added-table-later-see-whole, legal-review-chat.r.view-opens-table-without-chat-cant, legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line, legal-review-chat.r.leaving-the-table-leaves-the-chat, legal-review-chat.r.the-open-table-is-each-persons-own]
case: who-may
states: []
given:
  - Grace made Supplier renewals and DPA review in one chat; Matt has Edit and Lena Review on Supplier renewals; Sam has View
  - Grace shared the chat itself with Helen Marsh, the CFO, who is Non-legal
when: Matt and Lena open History; Grace shares the table with Nadia as Review; Sam opens the table; Helen opens the chat; Matt switches to DPA review while Lena has Supplier renewals open
then:
  - the chat is in Matt's and Lena's History; Edit with Chat opens Supplier renewals beside it, Open opens it with the chat hidden
  - Nadia sees the whole chat from its first message, each message with who asked
  - Sam's table opens with no chat, and no chat answer is shown to Sam
  - Helen sees the chat, but each table and its card reads A review table is here. Only the Legal team can open it.; Clavia's citations do not open for her
  - Matt's question is answered from DPA review and Lena's from Supplier renewals, each from the table open for its sender
proof: none
```
## 10. Actions
rt-chat-writer wrote the nineteen pages, all `ours: no-code-yet`, and owns this page. The messages, Copy, Edit
and History of the chat stay part-1's. What every flow shares is conv.review-table-chat; which page answers a message
is kind.review-home-message on Home and kind.review-table-message beside a table.

| verb | action | source |
|---|---|---|
| create | n/a: the conversation is part-1's; it holds a table once a table start opens one beside it (legal-review-chat.open-a-table), and the Create page's send is a domain row below | pm:request-2026-11-30-review-tables.md "It is the chat the table was made in." |
| update | legal-review-chat.open-a-table | pm:request-2026-11-30-review-tables.md "A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5)." |
| delete | n/a: deleting the conversation is part-1's chat-thread.remove; the table keeps working and Edit with Chat starts a new chat for it (legal-review-table.r.a-deleted-chat-leaves-the-table-working) | pm:request-2026-11-30-review-tables.md "**Deleted:** the chat stays, the table is replaced by " |
| archive | n/a: conversations have no archive; an archived table's chat stays | pm:request-2026-11-30-review-tables.md "Its chat stays; asked to change anything there, Clavia says: " |
| restore | n/a: nothing archives a conversation, so nothing restores it | pm:request-2026-11-30-review-tables.md "Its chat stays; asked to change anything there, Clavia says: " |
| move | n/a: a table has one chat and never moves to another | pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)." |
| copy | n/a: a table's chat is never copied; a duplicated table opens beside a new chat | pm:request-2026-11-30-review-tables.md "It opens beside a new chat." |
| merge | n/a: conversations are never merged | pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)." |
| send from the Create page | legal-review-chat.send-from-the-create-page | pm:request-2026-11-30-review-tables.md "Send opens a new chat with the words and files; the table opens beside it once documents are picked." |
| ask on the Start in chat page | legal-review-chat.send-from-the-question-page | pm:request-2026-12-02-review-tables-new-design.md "New review table › Start in chat opens a page:" |
| reply to small talk on Home | legal-review-chat.home-small-talk | pm:request-2026-11-30-review-tables.md "### B2.1 What Clavia does with a message on Home" |
| ask for documents on Home | legal-review-chat.ask-for-documents | pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 10" |
| answer one document on Home | legal-review-chat.answer-on-home | pm:request-2026-11-30-review-tables.md "### B2.5 One-document questions and summaries on Home" |
| answer a Non-legal person | legal-review-chat.answer-a-non-legal-person | pm:request-2026-11-30-review-tables.md "### B2.4 A Non-legal person" |
| reply to small talk beside a table | legal-review-chat.small-talk | pm:request-2026-11-30-review-tables.md "### B6.1 Small talk and off-topic" |
| answer review questions | legal-review-chat.answer-review-questions | pm:request-2026-11-30-review-tables.md "### B6.7 Review questions" |
| point to the control | legal-review-chat.point-to-the-control | pm:request-2026-11-30-review-tables.md "### B6.8 What Clavia doesn't do, and says where it is" |
| draft | legal-review-chat.draft | pm:request-2026-11-30-review-tables.md "### B6.9 Drafts" |
| summarise and compare | legal-review-chat.summarise-and-compare | pm:request-2026-11-30-review-tables.md "### B6.10 Summaries and comparisons" |
| answer from the table | legal-review-chat.answer-from-the-table | pm:request-2026-11-30-review-tables.md "### B7.1 Where answers come from" |
| answer which ones | legal-review-chat.answer-which-ones | pm:request-2026-11-30-review-tables.md "### B7.2 " |
| answer dates, order and windows | legal-review-chat.answer-dates-and-order | pm:request-2026-11-30-review-tables.md "### B7.3 Dates, order and windows" |
| sum up after reading | legal-review-chat.sum-up-after-reading | pm:request-2026-11-30-review-tables.md "### B7.5 The message after reading" |
| answer about one document | legal-review-chat.answer-one-document | pm:request-2026-11-30-review-tables.md "### B7.6 One document, no column" |
| say who is not in the table | legal-review-chat.say-who-is-not-in-the-table | pm:request-2026-11-30-review-tables.md "### B7.7 A counterparty that isn't in the table" |
| list the instructions | legal-review-chat.list-instructions | pm:request-2026-11-30-review-tables.md "**List:** " |
| offer suggestions | legal-review-chat.offer-suggestions | pm:request-2026-11-30-review-tables.md "## B11. " |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-chat.history.none | n/a: the chat's replies are part-1's messages (chat-thread.f.messages); this thing writes no history row of its own | n/a: no record is written | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-30-review-tables.md "Everyone in it sees every message; each message shows who asked." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-chat.keep.as-its-conversation | Nothing of this thing is stored apart from part-1's conversation, which keeps its own keep rule; it holds no personal field. A deleted table leaves the chat in History with the table replaced by This review table was deleted. (legal-review-table.delete.r.name-deleted-no-undo-table-leaves) | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "**Deleted:** the chat stays, the table is replaced by " |

## 13. Conflicts
None: the request and the decisions log agree here; R1 replaced the decisions log's own chat for each Review person (P5) with one shared chat, as the description says.

## 14. Open questions

```question
id: q.legal-review-chat-who-reads-a-deleted-tables-chat
blocks: [legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it]
ask: A review table is deleted. Its chat stays in History (28.5), but the table's people are deleted with it. Who then reads and sends in the chat?
options: [the people who could read it at the delete (owner, Edit, Review and the Legal Admins of that moment), kept as a list on the chat; they read and send as before (recommended) | only the person who started the chat, as any chat with no table | the people who had it may read it, but nobody may send]
recommended: the people who could read it at the delete (owner, Edit, Review and the Legal Admins of that moment), kept as a list on the chat; they read and send as before
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Everyone who had it (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the people who could read the chat at the delete (owner, Edit, Review and the Legal Admins of that moment) are kept as a list on the chat and read and send as before. Carried by dec.2026-11-30.a-deleted-tables-chat-stays-with-everyone-who-had-it
```

One-way: it decides who can read a chat, a permission and privacy question, and what is kept after a delete.
Left open by the last review round (round-review-tables-3 r3.05).

```question
id: q.legal-review-table-chat-share-and-table-people
blocks: [legal-review-chat.r.leaving-the-table-leaves-the-chat]
ask: A person removed from a table: do they leave its chat? A person the chat itself was shared with, who is on none of its tables: what do they see?
options: [removed from the table, they leave its chat unless the chat was shared with them on its own; chat-only people see each table as A review table you don't have access to (recommended) | they stay in the chat and keep reading it; only the table closes for them]
recommended: removed from the table, they leave its chat unless the chat was shared with them on its own; chat-only people see each table as A review table you don't have access to
default_if_no_answer: removed from the table, they leave its chat unless the chat was shared with them on its own; chat-only people see each table as A review table you don't have access to
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Leave; table hidden (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; a person removed from a table leaves its chat unless the chat was shared with them on its own, and chat-only people see each table as A review table you don't have access to, carried into legal-review-chat.r.leaving-the-table-leaves-the-chat
```
```question
id: q.legal-review-chat-open-table-per-person
blocks: [legal-review-chat.f.open-table, legal-review-chat.r.the-open-table-is-each-persons-own]
ask: Several people share one chat that holds several tables. Is the table open beside the chat each person's own, so Clavia acts on the asker's open table?
options: [yes: each person's canvas has its own open table, and each message carries the table open for the asker (recommended) | no: one open table for the whole chat; switching it switches it for everyone]
recommended: yes: each person's canvas has its own open table, and each message carries the table open for the asker
default_if_no_answer: yes: each person's canvas has its own open table, and each message carries the table open for the asker
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context": Hitansh Chandra, 2026-11-30, his answer for group 12 of the open-question groups, given for every question of the group (owner rule: in a shared chat Clavia acts on the table the latest message and its context point to (normally the table open for the sender), and asks which table when it is unsure); for this question it means each message is read with the asker's own context, so the table it acts on is the one the message names or, else, the table open for the asker when they sent it; each person's canvas has its own open table; when Clavia is unsure which table is meant, it asks (the recommended option, with the ask), carried into legal-review-chat.r.the-open-table-is-each-persons-own, legal-review-chat.open-a-table.r.from-history-the-table-comes-back-beside-its-chat, legal-review-chat.open-a-table.r.naming-another-table-switches-to-it, legal-review-chat.f.open-table
```
