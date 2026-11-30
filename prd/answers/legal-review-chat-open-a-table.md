---
id: book.answer-legal-review-chat-open-a-table
kind: generated
title: What happens when someone does this: Open a review table beside its chat, from the list, a link, History, the card or the switcher
status: generated
---

# What happens when: Open a review table beside its chat, from the list, a link, History, the card or the switcher

Action `legal-review-chat.open-a-table`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/open-a-table.md](../part-10-review-tables/legal-review-chat/open-a-table.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the carded thing's name, with a line under it" on One reply (at most one per reply, under the words, except in a template flow, where a reply carries one card for each template made (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); a template card reads the template's name, Template · Draft and Open (ours: the template card is not built); a review table card reads <table name> · Review table · N documents · N columns, with · reading while it is read (legal-review-table.r.the-chat-shows-the-table-card; ours: not built)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); "one of the chat's tables, by name" on The review table (ours: the switcher's list, one row per table); "Edit with Chat" on Review Tables list (ours: the row ⋯ menu, second; not for View, who has no chat); "1 changed, beside the name" on Review Tables list (ours: the Name cell, after the new mark, when the part is not zero); "3 new, beside the name (hover: New files in the folders this table uses since it was last updated)" on Review Tables list (ours: the Name cell, beside the name, when the part is not zero); "a row of the list (not its ⋯ or a new or changed mark), or Enter on a focused row" on Review Tables list (ours: the whole row); "Open" on Review Tables list (ours: the row ⋯ menu, first); "Open, in <table> is ready." on Review table messages (ours: the end of the message a person gets when a reading they started is done while they are elsewhere); the Review table kind on Canvas kinds; the a review table, opened beside its chat kind on What a card under a reply leads to; the Which table do you mean? — a message names a table the chat doesn't have open and the name fits several; one row per table, Something else; needed kind on Every question card Clavia asks with in Review tables; the action Make a review table from documents sent in the chat; the action Put the documents a search found in a review table, from the question card; the action Start a review table from one or more templates; the action Duplicate a review table.
- **Where the code starts it:** `screen.bot-turn.artifact-card`, `screen.review-tables-list.row-open`, `screen.review-tables-list.row-open-item`, `screen.review-tables-list.row-edit-with-chat`, `screen.review-tables-list.row-mark-new`, `screen.review-tables-list.row-mark-changed`, `screen.review-table.switcher-item`, `screen.question-card.option`, `screen.review-toast.open`.
- **Its own rules:** 17 (15 decided, 2 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.review-table → keep; legal-review-chat.l.open-table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person opens a review table: from the list (a row, Open, Edit with Chat, a "new" or "changed" mark), from the table
card in the chat, from History, from a link, or by picking another of the chat's tables in the switcher above it, or
by naming it in a message. A table start and Duplicate open the new table too. The table opens on the right of the
canvas with its chat on the left, or with the chat hidden from the list's Open, or full width with no chat for View.
The table Clavia acts on is the one open beside the chat (legal-review-chat.f.open-table). An archived, deleted or
unshared table shows one line instead. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/open-a-table.md](../part-10-review-tables/legal-review-chat/open-a-table.md))

## 2. Rules it follows

#### legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left · A table opens beside its chat: the chat on the left, the table on the right
**When** a person who may see the table (legal-review-table.c.may-see) and use its chat opens it, **the system shall** set it as the table open beside the chat, show the chat on the left and the table on the right of the canvas (canvas.l.review-table), and leave the navigation as the person left it; the chat can be hidden and shown again (screen.review-table.show-chat).
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Example legal-review-chat.open-a-table.x.grace-opens-from-the-card: Given Grace Coleman owns Supplier renewals, Active, made in her chat; the navigation is expanded. When Grace presses the table card Supplier renewals · Review table · 59 documents · 7 columns in the chat. Then the chat is on the left and Supplier renewals on the right; the navigation stays expanded; read back: Grace leaves for the list and opens the chat from History; Supplier renewals is beside it again.

#### legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat · From the list, Open hides the chat and Edit with Chat shows it
**When** a person opens a table from the list by its row, by Enter on a focused row, or by Open in its ⋯, **the system shall** open it with its chat hidden, the table taking the room, and Show chat bringing the chat back; **when** they pick Edit with Chat in the row's ⋯, **the system shall** open it with the chat showing.
- Status: decided.
- Example legal-review-chat.open-a-table.x.matt-opens-from-the-list: Given Matt Rivera has Edit on Supplier renewals. When Matt clicks its row on the list; later he picks Edit with Chat in the row's ⋯. Then the row opens the table with the chat hidden, and Show chat brings it back; Edit with Chat opens it with the chat showing; read back: the switcher above the canvas names Supplier renewals as the table open.

#### legal-review-chat.open-a-table.r.a-new-or-changed-mark-opens-at-the-folder-bar · A new or changed mark opens the table at its watched-folder bar
**When** a person presses a row's 3 new or 1 changed mark on the list, **the system shall** open the table with its watched-folder bar in view (legal-review-watched-folder).
- Status: decided.
- Example legal-review-chat.open-a-table.x.three-new-files: Given Supplier renewals watches a SharePoint folder with 3 new files. When Matt presses 3 new on its row. Then the table opens with the watched-folder bar in view, its Add button reachable; read back: reopening the table later from History shows it beside its chat at the top.

#### legal-review-chat.open-a-table.r.view-opens-table-without-chat-full · View opens the table full width, with no chat
**When** a person with View on the table opens it, **the system shall** show it full width with no chat and no Show chat (legal-review-chat.r.view-opens-table-without-chat-cant).
- Status: decided.
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Example legal-review-chat.open-a-table.x.sam-opens-with-view: Given Sam Patel has View on Supplier renewals. When Sam opens it from the list, then from Edit with Chat's place in the ⋯. Then the table is full width, with no chat and no Show chat, either way; read back: Sam's History lists no chat for this table.

#### legal-review-chat.open-a-table.r.from-history-the-table-comes-back-beside-its-chat · From History, the table comes back beside its chat if it was open
**When** a person opens a table's chat from History in the navigation, **the system shall** show the table beside it again if it was open when they left, and the chat alone if it was closed.
- Status: decided; open: q.legal-review-chat-open-table-per-person.
- Example legal-review-chat.open-a-table.x.back-from-history: Given Grace had DPA review open beside her chat, then closed it with × Close table, then left for Intake. When Grace opens the chat from History the next day. Then the chat shows alone, full width; the switcher still lists DPA review; read back: had she not closed it, DPA review would be beside the chat again.

#### legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins · An archived table opens read only for the owner and Legal Admins; others see one line
**While** a table is Archived, **the system shall** open it read only for its owner and Legal Admins (legal-review-table.c.is-read-only), and show everyone else legal-review-chat.open-a-table.t.archived in its place, from a link and in the chat.
- Status: decided.
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Uses the test [legal-review-table.c.is-owner](../part-10-review-tables/legal-review-table/00-about.md) (is the owner): the person is the table's owner (legal-review-table.f.owner)
- Uses the test [legal-review-table.c.is-legal-admin](../part-10-review-tables/legal-review-table/00-about.md) (is a Legal Admin): the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can
- Example legal-review-chat.open-a-table.x.archived-for-two: Given Supplier renewals is Archived; Grace owns it; Matt has Edit. When Grace opens its link; Matt opens the same link and tries to open it with legal-review-chat.open-a-table from the chat's card. Then Grace sees it read only, with Restore in its header; Matt sees This review table is archived. in its place.
- Example legal-review-chat.open-a-table.x.grace-opens-from-the-card: Given Grace Coleman owns Supplier renewals, Active, made in her chat; the navigation is expanded. When Grace presses the table card Supplier renewals · Review table · 59 documents · 7 columns in the chat. Then the chat is on the left and Supplier renewals on the right; the navigation stays expanded; read back: Grace leaves for the list and opens the chat from History; Supplier renewals is beside it again.

#### legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so · A deleted table's link and chat say it was deleted
**If** the table a link, the card, the switcher or History opens has been deleted, **then the system shall** show legal-review-chat.open-a-table.t.deleted in its place, open nothing of it, and leave no table open beside the chat.
- Status: decided.
- Example legal-review-chat.open-a-table.x.a-deleted-table-link: Given Grace deleted DPA review; Matt has its link and the chat. When Matt opens the link, then the chat from History. Then both show This review table was deleted. in the table's place; nothing of it opens; the chat's messages stay; no table is open beside it.
- Example legal-review-chat.open-a-table.x.grace-opens-from-the-card: Given Grace Coleman owns Supplier renewals, Active, made in her chat; the navigation is expanded. When Grace presses the table card Supplier renewals · Review table · 59 documents · 7 columns in the chat. Then the chat is on the left and Supplier renewals on the right; the navigation stays expanded; read back: Grace leaves for the list and opens the chat from History; Supplier renewals is beside it again.

#### legal-review-chat.open-a-table.r.no-access-says-ask-the-owner · Someone with no access who opens a link is told to ask the owner
**If** a person who is not on a table opens its link (actor.link-guesser among them), **then the system shall** show legal-review-chat.open-a-table.t.no-access and nothing of the table, not even its name; the server refuses every read of it.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.open-a-table.x.priya-has-the-link: Given Priya, Legal Junior, is not on Supplier renewals; a colleague pastes her its link. When Priya opens the link. Then she sees You don't have access to this review table. Ask its owner to share it.; the table's name does not show.
- Example legal-review-chat.open-a-table.x.grace-opens-from-the-card: Given Grace Coleman owns Supplier renewals, Active, made in her chat; the navigation is expanded. When Grace presses the table card Supplier renewals · Review table · 59 documents · 7 columns in the chat. Then the chat is on the left and Supplier renewals on the right; the navigation stays expanded; read back: Grace leaves for the list and opens the chat from History; Supplier renewals is beside it again.

#### legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made · A chat holds each table made in it, and the switcher shows one in place of another
**While** a chat holds several tables (each made in it), **the system shall** list them by name in the table switcher above the table (screen.review-table.switcher), and **when** a person picks one, **the system shall** show it in place of the current one and make it the table open beside the chat.
- Status: decided.
- Example legal-review-chat.open-a-table.x.switch-to-dpa-review: Given Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026. When Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?". Then the first is answered on Supplier renewals only; the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it; read back: the switcher shows DPA review open, and the third message is answered on DPA review.

#### legal-review-chat.open-a-table.r.one-chat-holds-several-tables · Start a new table makes it in the same chat and opens it
**When** a person answers Start a new table on the card Add these to <table>, or start a new table? (kind.review-table-card.add-these-or-start-a-new-table), **the system shall** make the new table in the same chat (its legal-review-table.f.chat is this chat), add it to the switcher and open it beside the chat.
- Status: decided.
- Example legal-review-chat.open-a-table.x.start-a-new-table-in-the-chat: Given Grace's chat holds Supplier renewals; she sends 8 DPAs and the card asks Add these to Supplier renewals, or start a new table?. When Grace picks Start a new table. Then DPA review is made in the same chat and opens beside it; the switcher lists Supplier renewals and DPA review; read back: the list shows DPA review, and its Edit with Chat opens it beside this same chat.

#### legal-review-chat.open-a-table.r.chat-can-hold-several-tables-clavia · With several tables, a message is answered on the open one only
**While** a chat holds several tables, **the system shall** answer each message on the table open beside the chat, and read nothing of the chat's other tables unless the message names one (legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa).
- Status: decided.
- Example legal-review-chat.open-a-table.x.switch-to-dpa-review: Given Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026. When Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?". Then the first is answered on Supplier renewals only; the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it; read back: the switcher shows DPA review open, and the third message is answered on DPA review.

#### legal-review-chat.open-a-table.r.clavia-always-acts-table-open-beside · A message acts on the table open beside the chat
**When** a person sends a message, **the system shall** act on the table open beside the chat for them; what a switch made while Clavia is still answering does is legal-review-chat.open-a-table.r.a-switch-mid-answer.
- Status: decided.
- Example legal-review-chat.open-a-table.x.asked-beside-dpa-review: Given Grace's chat holds Supplier renewals and DPA review; DPA review is open beside the chat for her. When Grace asks "what are the notice periods?". Then the answer is from DPA review's answers; Supplier renewals is not read; read back: Grace reloads the chat; the answer's chips open cells of DPA review.

#### legal-review-chat.open-a-table.r.a-switch-mid-answer · A switch while Clavia answers is for the next message
**When** a person switches tables in the switcher while Clavia is still answering their message, **the system shall** finish the answer on the table that was open when the message was sent, and act on the newly open table from their next message.
- Status: unknown; open: q.legal-review-chat-switch-mid-answer.
- Example legal-review-chat.open-a-table.x.switch-while-clavia-answers: Given Grace asks "what are the notice periods?" with Supplier renewals open. When while Clavia is answering, Grace picks DPA review in the switcher. Then DPA review shows in the canvas; which table the answer under way uses waits on q.legal-review-chat-switch-mid-answer; with the recommended answer, it is about Supplier renewals, and Grace's next message is answered on DPA review; read back: Grace reloads the chat; the switcher shows DPA review open, and the finished answer's chips open cells of Supplier renewals.

#### legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa · A message that names another of the chat's tables switches to it first
**When** a message names another of the chat's tables ("in the DPA table, which ones…"), **the system shall** switch to it first, say legal-review-chat.open-a-table.t.switched-to, then answer on it; **when** the name fits several of the chat's tables, **the system shall** ask Which table do you mean? (kind.review-table-card.which-table-do-you-mean) with one row per table and Something else, and switch to the one picked.
- Status: decided.
- Example legal-review-chat.open-a-table.x.switch-to-dpa-review: Given Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026. When Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?". Then the first is answered on Supplier renewals only; the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it; read back: the switcher shows DPA review open, and the third message is answered on DPA review.

#### legal-review-chat.open-a-table.r.naming-another-table-switches-to-it · A switch by name is the asker's open table, as the switcher's
**When** Clavia switches to a table by name, **the system shall** make it the table open beside the chat for the asker, as a pick in the switcher does, so the switcher, the canvas and the asker's next message all show and act on it.
- Status: decided; open: q.legal-review-chat-open-table-per-person.
- Example legal-review-chat.open-a-table.x.switch-to-dpa-review: Given Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026. When Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?". Then the first is answered on Supplier renewals only; the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it; read back: the switcher shows DPA review open, and the third message is answered on DPA review.

#### legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat · With no table open, Clavia asks which, or acts on the last one open
**While** a chat holds tables but none is open beside it (closed with × Close table, screen.review-table.close), **when** a message needs a table, **the system shall** act on the table last open beside the chat for the asker, and open it again beside the chat.
- Status: unknown; open: q.legal-review-chat-no-table-open.
- Example legal-review-chat.open-a-table.x.closed-then-asked: Given Grace closed Supplier renewals with × Close table; the chat holds it and DPA review. When Grace asks "which renew in March?". Then the answer is on Supplier renewals, the table last open, and it opens beside the chat again (q.legal-review-chat-no-table-open); read back: the switcher shows Supplier renewals open.

#### legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line · A table of the chat the person is not on shows as one line
**While** a person is in a chat but not on one of its tables, **the system shall** show that table, in the switcher and in the chat, as legal-review-chat.open-a-table.t.a-review-table-you-dont-have-access-to; messages about it stay, their citations do not open, and picking it in the switcher opens nothing.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-chat.open-a-table.x.lena-and-the-dpa-table: Given Lena Ortiz is on Supplier renewals but not on DPA review, both in Grace's chat. When Lena opens the chat and the switcher. Then the switcher lists Supplier renewals and A review table you don't have access to; picking the second opens nothing; Grace's messages about DPA review stay, and their chips do not open for Lena.
- Example legal-review-chat.open-a-table.x.switch-to-dpa-review: Given Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026. When Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?". Then the first is answered on Supplier renewals only; the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it; read back: the switcher shows DPA review open, and the third message is answered on DPA review.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.review-table** (canvas → legal-review-table): **keep**. The canvas shows the new table in the place of the old one; neither table is changed.
  - Rule [legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made](../part-10-review-tables/legal-review-chat/open-a-table.md) · A chat holds each table made in it, and the switcher shows one in place of another (its words are above).
- **legal-review-chat.l.open-table** (legal-review-chat → legal-review-table): **keep**. The table that was open is not changed; only which table is open beside the chat changes.
  - Rule [legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left](../part-10-review-tables/legal-review-chat/open-a-table.md) · A table opens beside its chat: the chat on the left, the table on the right (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Review table (kind.canvas.review-table): the Review table kind on Canvas kinds. Home: [kind.canvas.review-table](../part-1-chat/kinds-canvas.md).
- a review table, opened beside its chat (kind.chat-artifact.review-table): the a review table, opened beside its chat kind on What a card under a reply leads to. Home: [kind.chat-artifact.review-table](../part-1-chat/kinds-chat-artifact.md).
- Which table do you mean? — a message names a table the chat doesn't have open and the name fits several; one row per table, Something else; needed (kind.review-table-card.which-table-do-you-mean): the Which table do you mean? — a message names a table the chat doesn't have open and the name fits several; one row per table, Something else; needed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.which-table-do-you-mean](../part-10-review-tables/kinds-review-table-card.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.review-table: Review table (kind.canvas.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, opening copies nothing; Duplicate is legal-review-table.duplicate, which opens its copy here.
- **deleted-link**: [legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so](../part-10-review-tables/legal-review-chat/open-a-table.md) · A deleted table's link and chat say it was deleted (decided).
- **empty-input**: [legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat](../part-10-review-tables/legal-review-chat/open-a-table.md) · With no table open, Clavia asks which, or acts on the last one open (unknown; open: q.legal-review-chat-no-table-open).
- **non-legal**: [legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line](../part-10-review-tables/legal-review-chat/00-about.md) · A Non-legal person in the chat sees one line for each table (decided).
- **outside**: n/a, opening a table sends nothing out of the app.
- **read-cap**: n/a, it opens one table; the grid's own reads are the table's (legal-review-table).
- **same-time**: [legal-review-chat.r.the-open-table-is-each-persons-own](../part-10-review-tables/legal-review-chat/00-about.md) · Each person has their own table open beside the chat (unknown; open: q.legal-review-chat-open-table-per-person).
- **server-check**: [legal-review-chat.open-a-table.r.no-access-says-ask-the-owner](../part-10-review-tables/legal-review-chat/open-a-table.md) · Someone with no access who opens a link is told to ask the owner (decided).
- **time**: n/a, nothing depends on a date.
- **who-may**: [legal-review-chat.open-a-table.r.no-access-says-ask-the-owner](../part-10-review-tables/legal-review-chat/open-a-table.md) · Someone with no access who opens a link is told to ask the owner (decided).

## 8. Where the screen says something else

- screen.review-table.archived-note shows: This review table is archived.. What really happens: shown in the table's place to everyone but its owner and Legal Admins, from a link and in the chat; the owner or a Legal Admin can bring it back with Restore (screen.review-table.archived-restore) (rule [legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins](../part-10-review-tables/legal-review-chat/open-a-table.md)).
- screen.review-table shows: This review table was deleted.. What really happens: shown in the table's place from a link, the card, the switcher and History; nothing of it opens and the chat stays (rule [legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so](../part-10-review-tables/legal-review-chat/open-a-table.md)).
- screen.review-table shows: You don't have access to this review table. Ask its owner to share it.. What really happens: nothing of the table shows; the owner adds people with Share (screen.review-table.share), which this person cannot reach (rule [legal-review-chat.open-a-table.r.no-access-says-ask-the-owner](../part-10-review-tables/legal-review-chat/open-a-table.md)).
- screen.bot-turn.artifact-card shows: A review table is here. Only the Legal team can open it.. What really happens: replaces each table and its card for a Non-legal person the chat was shared with; Clavia's replies stay as written and their citations do not open (rule [legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line](../part-10-review-tables/legal-review-chat/00-about.md)).
- screen.review-table.switcher-item shows: A review table you don't have access to. What really happens: the name shown, in the switcher and the chat, for a table of the chat the person is not on; picking it opens nothing (rule [legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line](../part-10-review-tables/legal-review-chat/open-a-table.md)).
- screen.bot-turn shows: Switched to <table>.. What really happens: the named table is now open beside the chat for the asker, and the answer that follows is on it (rule [legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa](../part-10-review-tables/legal-review-chat/open-a-table.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line](../part-10-review-tables/legal-review-chat/00-about.md) · A Non-legal person in the chat sees one line for each table (decided).
- [legal-review-chat.r.the-open-table-is-each-persons-own](../part-10-review-tables/legal-review-chat/00-about.md) · Each person has their own table open beside the chat (unknown; open: q.legal-review-chat-open-table-per-person).

## 10. Open questions on the way

- [q.legal-review-chat-no-table-open](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A chat holds tables, but the person closed the table with × Close table. They ask a question about it. Which table does Clavia act on? If no answer: the table last open beside the chat for them, which opens again.
- [q.legal-review-chat-open-table-per-person](../part-10-review-tables/legal-review-chat/00-about.md) (two-way door, open): Several people share one chat that holds several tables. Is the table open beside the chat each person's own, so Clavia acts on the asker's open table? If no answer: yes: each person's canvas has its own open table, and each message carries the table open for the asker.
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
