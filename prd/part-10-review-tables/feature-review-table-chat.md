---
id: feat.review-table-chat
kind: feature
title: The table's chat
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [q.feat-review-table-chat-load-and-cost]
cost: [q.feat-review-table-chat-load-and-cost]
---

# The table's chat

## 1. Job
When I work on a review table, I want one chat beside it, shared with the people on it, where Clavia answers with my role, from the table's documents only, briefly, one thing at a time, asks with the usual question card when a choice is needed and never verifies for me, so I can change and question the table in my own words and trust what comes back.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-chat.scope.who-and-role | in | Clavia does review-table work for Legal people only, and beside a table acts with the asker's role, the server checking every action: the owner, Edit and Legal Admin everything of B6, Review their own rows and questions about the whole table, View no chat; a role that does not allow an ask is told who can (conv.review-table-chat) | the chat is never a way round the role table (dec.2026-11-30.review-table-roles) | pm:request-2026-11-30-review-tables.md "**Beside a table, Clavia acts with the asker's role** (A3.3), and the server checks every action it takes:" |
| feat.review-table-chat.scope.thoughts | in | every Clavia turn shows part-1's Thoughts, at least Read your request; steps arrive one at a time in the present tense and fold in the past tense with counts, in the step words of kinds-review-thoughts-step; Thoughts only ever state what actually happened | the person sees what Clavia did, truly | pm:request-2026-11-30-review-tables.md "**Thoughts only ever state what actually happened.**" |
| feat.review-table-chat.scope.cites-documents | in | every answer, in a cell or the chat, comes from the table's documents and cites its clause; an answer from a cell cites the cell as a chip, one read from a document cites the clause; Clavia reads only the table's documents, and the Repository when asked to find documents there | nothing is answered from memory | pm:request-2026-11-30-review-tables.md "Nothing is answered from memory, from other chats, or from general knowledge about contracts." |
| feat.review-table-chat.scope.plain-and-brief | in | one line for an action done, with Undo where it changes the view; a card only when a choice is needed; never the person's own words back as a suggestion, never a percentage; forgiving of typos; them, those or the other N mean the last set Clavia listed | a chat beside a table is short | pm:request-2026-11-30-review-tables.md "A **card** only when a choice is needed (B4)." |
| feat.review-table-chat.scope.one-thing-at-a-time | in | one message is answered at a time, a message sent while Clavia works waiting in the box as in every chat (dec.2026-11-30.a-review-table-chat-waits-as-every-chat); one reading at a time per table, a second waiting; at 100 columns or 10,000 documents Clavia says so and stops | the chat never hangs or races itself | pm:request-2026-11-30-review-tables.md "Same as every chat (Recommended)" · pm:request-2026-11-30-review-tables.md "Clavia never hangs on a limit" |
| feat.review-table-chat.scope.verifying-is-a-persons-act | in | Clavia never verifies, unverifies, flags or removes a flag on its own; the one way the chat changes answers is a bulk edit the person confirms, which is their edit and so verifies the edited answers and removes flags (dec.2026-11-30.clavia-never-verifies) | a verified answer is a person's word | pm:request-2026-11-30-review-tables.md "Clavia never verifies, unverifies, flags or removes a flag on its own (B13)." |
| feat.review-table-chat.scope.question-card | in | every choice uses part-1's existing question card: one question at a time, numbered options, the recommended one marked Recommended and selected from the start, Something else unless the choice is fixed, Skip where it can be skipped, Next, keys 1 to 4 and Enter; typing answers as Something else; nothing new is drawn; the ten questions of kinds-review-table-card | one card across the app | pm:request-2026-11-30-review-tables.md "Nothing new is drawn." |
| feat.review-table-chat.scope.shared-chat | in | a table has one chat, the one it was made in, shared by the owner, Edit, Legal Admins and Review people; everyone in it sees every message and who asked; Clavia answers each with their role; it shows in each person's History; people added later see the whole chat | the table's people work in one conversation | pm:request-2026-11-30-review-tables.md "It is the chat the table was made in." |
| feat.review-table-chat.scope.view-has-no-chat | in | View opens the table without a chat and cannot read it; chat answers are never shown to View, even quoted elsewhere | View looks at the table only | pm:request-2026-11-30-review-tables.md "Chat answers are never shown to View, even quoted elsewhere." |
| feat.review-table-chat.scope.several-tables | in | a chat can hold several tables; Clavia acts on the one open beside the chat; a message naming another switches to it first, or asks Which table do you mean?; a new review request asks Add these to <table>, or start a new table?; Clavia never answers someone from a table they are not on | a chat that made several tables stays clear about which | pm:request-2026-11-30-review-tables.md "Clavia acts on **the table open beside the chat**" |
| feat.review-table-chat.scope.review-person-in-chat | in | a Review person may ask about the whole table, and Clavia cites and quotes only their own rows and opens nothing on others; they may act only on their own rows; asking for more is answered with who can | Review sees counts, not other people's rows | pm:request-2026-11-30-review-tables.md "but **cites and quotes only their own rows**, and opens nothing on other rows." |
| feat.review-table-chat.scope.archived-and-deleted | in | an archived table's chat still answers questions for the owner and Legal Admins and refuses any change; others see the archived line; a deleted table is replaced in its chat by one line, and Clavia says so if asked | the chat outlives the table's changes | pm:request-2026-11-30-review-tables.md "Questions about it are still answered for the owner and Legal Admins." |
| feat.review-table-chat.scope.message-order | in | a message beside a table is tested in the thirteen kinds of B6, in order, the first that fits winning (kinds-review-table-message) | the same message always gets the same kind of reply | pm:request-2026-11-30-review-tables.md "Tested in this order (the first that fits wins)." |
| feat.review-table-chat.scope.small-talk | in | greeting, open ask, thanks and ok in a table's chat, and off-topic, each with its words; review and action words are never off-topic | a chat stays on the table | pm:request-2026-11-30-review-tables.md "Review and action words are never off-topic (B6.7, B6.8)." |
| feat.review-table-chat.scope.view-changes | in | sort, filter by value, show only named documents, show all, hide and show a column, by chat, for everyone with a chat: only the asker's view, at once, always with Undo; an answer that sorts or filters says so and carries Undo too | a person changes their view in words | pm:request-2026-11-30-review-tables.md "They change only the asker's view, happen at once, and always carry **Undo**" |
| feat.review-table-chat.scope.points-to-the-control | in | what Clavia does not do, and says where it is: verify and flag, share, export, save as template, archive, restore and delete, accept or reject a re-run, calendar, reminders, charts and emails sent; these never become columns | Clavia sends the person to the control a person uses | pm:request-2026-11-30-review-tables.md "These never become columns." |
| feat.review-table-chat.scope.reading-in-the-chat | in | while reading, a row Reading N of M with a bar and Stop; a second request waits; Stop keeps what was read and offers Read the other N; when done the message turns to the past tense, and a person elsewhere is told the table is ready | a reading is seen and stopped in the chat | pm:request-2026-11-30-review-tables.md "A second request waits" · pm:request-2026-11-30-review-tables.md "Done: the message turns to the past tense." |
| feat.review-table-chat.scope.suggestions | in | after an answer, up to 3 suggestions under the latest message only: questions the table cannot answer yet or follow-ups, never a column the table has or the person's own words; Start review after unverified answers; a Review person's only about their own rows and never one that adds a column; everyone in a shared chat sees them, and a press is answered with the presser's role | the next useful step is one click | pm:request-2026-11-30-review-tables.md "After an answer, up to **3 suggestions** under the latest message only" |
| feat.review-table-chat.scope.confirm-or-undo | in | the eight kinds of chat change, each done at once with Undo, offered first, or after a confirm card (kinds-review-chat-change) | a change of answers or access is confirmed; a view change is just undone | pm:request-2026-11-30-review-tables.md "Confirm card first" |
| feat.review-table-chat.scope.never | in | what Clavia never does: set a review state, share, change roles, export, save as template, archive, restore or delete; act beyond the asker's role or for View or a Non-legal person; replace a verified or hand-edited answer without Accept; answer from memory or without a citation; make up a value, clause, column or count; turn an action into a column; send anything; show a confidence percentage (dec.2026-11-30.clavia-never-verifies) | the limits of what an agent may do for a person | pm:request-2026-11-30-review-tables.md "Send anything to anyone (drafts are for the person to send)." |
| feat.review-table-chat.scope.messages | in | Clavia's messages in Review tables, word for word, from B14, each a text row on the page that shows it | the exact words are the PM's | pm:request-2026-11-30-review-tables.md "Only people who can edit this table can" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-chat.step.small-talk | greet Clavia in a table's chat | screen.composer.send | legal-review-chat.small-talk |
| feat.review-table-chat.step.sort-by-chat | ask Clavia to sort the table by a column | screen.composer.send | legal-review-view.change-from-chat |
| feat.review-table-chat.step.ask-to-verify | ask Clavia to verify answers, and be told where Verify is | screen.composer.send | legal-review-chat.point-to-the-control |
| feat.review-table-chat.step.press-a-suggestion | press a suggestion under Clavia's reply | screen.bot-turn.follow-up | chat-turn.press-a-suggestion |
| feat.review-table-chat.step.stop | stop a reading from the reading row | screen.review-chat-reading-row.stop | legal-review-reading.stop |
| feat.review-table-chat.step.switch-table | open another of the chat's tables from its card in the chat | screen.bot-turn.artifact-card | legal-review-chat.open-a-table |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-chat.work.suggestions | up to 3 suggestions are offered under each reply | actor.clavia | legal-review-chat.offer-suggestions |

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-documents-limit | the chat says the limit and stops at it |
| target.review-table-columns-limit | the chat says the limit and stops at it |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-chat-load-and-cost
blocks: [feat.review-table-chat]
ask: How many people talk to Clavia beside a review table at once, how many turns a day, and what may one turn cost? A turn is a model call over the message, the table's columns and answers in view and, for some answers, a document; readings it starts are the reading feature's cost. The request gives no number.
options: [20 turns at once, 1000 turns a day, a turn under 5 cents; 60 turns at once, 5000 turns a day, a turn under 15 cents]
recommended: 20 turns at once, 1000 turns a day, a turn under 5 cents
default_if_no_answer: 20 turns at once, 1000 turns a day, a turn under 5 cents
door: two-way
level: main
who: [engineering]
status: open
```
