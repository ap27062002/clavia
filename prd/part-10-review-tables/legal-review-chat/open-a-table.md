---
id: legal-review-chat.open-a-table
kind: action
thing: legal-review-chat
verb: update
title: Open a review table beside its chat, from the list, a link, History or its card
feature: feat.review-table-screen.scope.opening
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.bot-turn.artifact-card, screen.review-tables-list.row-open, screen.review-tables-list.row-open-item, screen.review-tables-list.row-edit-with-chat, screen.review-tables-list.row-mark-new, screen.question-card.option, screen.review-toast.open]
started_by: [legal-review-table.start-from-sent-documents, legal-review-table.start-from-found-documents, legal-review-table.start-from-a-question, legal-review-table.start-from-a-template, legal-review-table.duplicate]
touches: [legal-review-chat.l.open-table, canvas.l.review-table]
writes_fields: [legal-review-chat.f.open-table]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-chat.open-a-table.r.a-new-or-changed-mark-opens-at-the-folder-bar -> legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync]
---

# Open a review table beside its chat, from the list, a link, History or its card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-open-a-table.md](../../answers/legal-review-chat-open-a-table.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person opens a review table: from the list (a row, Open, Edit with Chat, a "new" or "changed" mark), from the table
card in the chat, from History, from a link, or by naming it in a message. A chat may hold several tables; each opens
from its own card in the chat, and there is no table switcher (dec.2026-12-02.no-table-switcher). A table start and
Duplicate open the new table too. The table opens on the right of the
canvas with its chat on the left, or with the chat hidden from the list's Open, or full width with no chat for View.
The table Clavia acts on is the one open beside the chat (legal-review-chat.f.open-table). An archived, deleted or
unshared table shows one line instead. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left · A table opens beside its chat: the chat on the left, the table on the right
**When** a person who may see the table (legal-review-table.c.may-see) and use its chat opens it, **the system shall** set it as the table open beside the chat, show the chat on the left and the table on the right of the canvas (canvas.l.review-table), and leave the navigation as the person left it; the chat can be hidden and shown again (screen.review-table.show-chat).

```rule
id: legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left
ears: event
uses: [legal-review-chat.f.open-table, legal-review-table.c.may-see, legal-review-table.c.may-use-the-chat]
cases: []
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.grace-opens-from-the-card]
sources:
  - pm:request-2026-11-30-review-tables.md "- A table opens **beside its chat**, the chat on the left and the table on the right, except from the list's **Open**, which opens it with the chat hidden (7.3). The chat can be hidden and shown again; the navigation stays as the person left it."
```

#### legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat · From the list, Open hides the chat and Edit with Chat shows it
**When** a person opens a table from the list by its row, by Enter on a focused row, or by Open in its ⋯, **the system shall** open it with its chat hidden, the table taking the room, and Show chat bringing the chat back; **when** they pick Edit with Chat in the row's ⋯, **the system shall** open it with the chat showing.

```rule
id: legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.matt-opens-from-the-list]
sources:
  - pm:request-2026-11-30-review-tables.md " mark) or Enter on a focused row opens the table **with its chat hidden** (the table takes the room; Show chat brings it back). **Edit with Chat** on the row's ⋯ opens it with the chat showing."
```

#### legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync · A new mark opens the table with its Sync in view
**When** a person presses a row's 3 new mark on the list, **the system shall** open the table with the toolbar's Sync in view, reading Sync N new documents (screen.review-table.sync). The list shows no changed mark (legal-review-table.r.the-changed-mark-on-the-list).

```rule
id: legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-12-02.sync-replaces-the-watched-folder-bar
questions: []
examples: [legal-review-chat.open-a-table.x.three-new-files]
sources:
  - pm:request-2026-11-30-review-tables.md " opens the table with its watched-folder bar in view (13.5)."
  - pm:request-2026-12-02-review-tables-new-design.md "The list keeps the "
  - pm:request-2026-12-02-review-tables-new-design.md "**Sync replaces the watched-folder bar.**"
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-table-changed-mark-on-the-list: N new only."
```

#### legal-review-chat.open-a-table.r.view-opens-table-without-chat-full · View opens the table full width, with no chat
**When** a person with View on the table opens it, **the system shall** show it full width with no chat and no Show chat (legal-review-chat.r.view-opens-table-without-chat-cant).

```rule
id: legal-review-chat.open-a-table.r.view-opens-table-without-chat-full
ears: event
uses: [legal-review-table.c.may-use-the-chat]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.sam-opens-with-view]
sources:
  - pm:request-2026-11-30-review-tables.md "- **View** opens the table **without a chat**, full width (View has no chat, B5.2)."
```

#### legal-review-chat.open-a-table.r.from-history-the-table-comes-back-beside-its-chat · From History, the table comes back beside its chat if it was open
**When** a person opens a table's chat from History in the navigation, **the system shall** show the table beside it again if it was open when they left, and the chat alone if it was closed.

```rule
id: legal-review-chat.open-a-table.r.from-history-the-table-comes-back-beside-its-chat
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
remembers: whether a table was open beside the chat and which one, in legal-review-chat.f.open-table for that person, until they open another table, or close it with × Close table
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.back-from-history]
sources:
  - pm:request-2026-11-30-review-tables.md "- From History in the navigation, opening the table's chat shows the table beside it again if it was open when the person left."
  - pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
```

#### legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins · An archived table opens read only for the owner and Legal Admins; others see one line
**While** a table is Archived, **the system shall** open it read only for its owner and Legal Admins (legal-review-table.c.is-read-only), and show everyone else legal-review-chat.open-a-table.t.archived in its place, from a link and in the chat.

```rule
id: legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins
ears: state
uses: [legal-review-table.c.is-read-only, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin]
cases: [who-may, locked]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.archived-for-two, legal-review-chat.open-a-table.x.grace-opens-from-the-card]
sources:
  - pm:request-2026-11-30-review-tables.md "- An Archived table opens read only for the owner and Legal Admins; everyone else's link shows "
  - pm:request-2026-11-30-review-tables.md "This review table is archived."
```

#### legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so · A deleted table's link and chat say it was deleted
**If** the table a link, the card or History opens has been deleted, **then the system shall** show legal-review-chat.open-a-table.t.deleted in its place, open nothing of it, and leave no table open beside the chat.

```rule
id: legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so
ears: unwanted
uses: [legal-review-chat.f.open-table, legal-review-chat.f.tables]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.a-deleted-table-link, legal-review-chat.open-a-table.x.grace-opens-from-the-card]
sources:
  - pm:request-2026-11-30-review-tables.md "- A deleted table's link and chat show "
  - pm:request-2026-11-30-review-tables.md "This review table was deleted."
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

#### legal-review-chat.open-a-table.r.no-access-says-ask-the-owner · Someone with no access who opens a link is told to ask the owner
**If** a person who is not on a table opens its link (actor.link-guesser among them), **then the system shall** show legal-review-chat.open-a-table.t.no-access and nothing of the table, not even its name; the server refuses every read of it.

```rule
id: legal-review-chat.open-a-table.r.no-access-says-ask-the-owner
ears: unwanted
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.priya-has-the-link, legal-review-chat.open-a-table.x.grace-opens-from-the-card]
sources:
  - pm:request-2026-11-30-review-tables.md "- Someone with no access who opens a table's link sees "
  - pm:request-2026-11-30-review-tables.md "You don't have access to this review table. Ask its owner to share it."
```

#### legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made · A chat holds each table made in it, and each opens from its card
**While** a chat holds several tables (each made in it), **the system shall** show each table's card in the chat (screen.bot-turn.artifact-card), and **when** a person opens a card, **the system shall** show that table in place of the current one and make it the table open beside the chat; there is no table switcher above the table.

```rule
id: legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made
ears: complex
uses: [legal-review-chat.f.tables, legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-12-02.no-table-switcher
questions: []
examples: [legal-review-chat.open-a-table.x.switch-to-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "- One chat can hold several tables (each made in it). A **table switcher** above the table lists the chat's tables by name; picking one shows it in place of the current one."
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

#### legal-review-chat.open-a-table.r.one-chat-holds-several-tables · Start a new table makes it in the same chat and opens it
**When** a person answers Start a new table on the card Add these to <table>, or start a new table? (kind.review-table-card.add-these-or-start-a-new-table), **the system shall** make the new table in the same chat (its legal-review-table.f.chat is this chat), show its card in the chat and open it beside the chat.

```rule
id: legal-review-chat.open-a-table.r.one-chat-holds-several-tables
ears: event
uses: [legal-review-table.f.chat, legal-review-chat.f.tables, legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.start-a-new-table-in-the-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "Start a new table makes it in the same chat and opens it."
  - pm:request-2026-11-30-review-tables.md "- G8 Several tables in one chat (R2, R3)."
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

#### legal-review-chat.open-a-table.r.chat-can-hold-several-tables-clavia · With several tables, a message is answered on the open one only
**While** a chat holds several tables, **the system shall** answer each message on the table open beside the chat, and read nothing of the chat's other tables unless the message names one (legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa).

```rule
id: legal-review-chat.open-a-table.r.chat-can-hold-several-tables-clavia
ears: state
uses: [legal-review-chat.f.open-table, legal-review-chat.f.tables]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.switch-to-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "- A chat can hold several tables. Clavia acts on **the table open beside the chat**; the switcher above it lists the chat’s tables (A10.5)."
```

#### legal-review-chat.open-a-table.r.clavia-always-acts-table-open-beside · A message acts on the table open beside the chat
**When** a person sends a message, **the system shall** act on the table the message and its context point to: the table it names, else the table open beside the chat for them when they sent it; **when** Clavia is unsure which table is meant, it asks Which table do you mean? (kind.review-table-card.which-table-do-you-mean) before acting. What a switch made while Clavia is still answering does is legal-review-chat.open-a-table.r.a-switch-mid-answer.

```rule
id: legal-review-chat.open-a-table.r.clavia-always-acts-table-open-beside
ears: event
uses: [legal-review-chat.f.open-table]
cases: [changed-while-open, same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.asked-beside-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia always acts on the table that is open beside the chat; naming another table in a message switches to it first (B5.3)."
```

#### legal-review-chat.open-a-table.r.a-switch-mid-answer · A switch while Clavia answers is for the next message
**When** a person opens another of the chat's tables from its card while Clavia is still answering their message, **the system shall** finish the answer on the table that was open when the message was sent, and act on the newly open table from their next message.

```rule
id: legal-review-chat.open-a-table.r.a-switch-mid-answer
ears: event
uses: [legal-review-chat.f.open-table]
cases: [changed-while-open, same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.switch-while-clavia-answers]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia always acts on the table that is open beside the chat; naming another table in a message switches to it first (B5.3)."
  - pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

Group 12's answer settles it to q.legal-review-chat-switch-mid-answer:
a message is read with the context it was sent in. The request does not say what a switch mid-answer does.

#### legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa · A message that names another of the chat's tables switches to it first
**When** a message names another of the chat's tables ("in the DPA table, which ones…"), **the system shall** switch to it first, say legal-review-chat.open-a-table.t.switched-to, then answer on it; **when** the name fits several of the chat's tables, **the system shall** ask Which table do you mean? (kind.review-table-card.which-table-do-you-mean) with one row per table and Something else, and switch to the one picked.

```rule
id: legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa
ears: event
uses: [legal-review-chat.f.tables, legal-review-chat.f.open-table]
cases: [bad input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.switch-to-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "Switched to <table>."
  - pm:request-2026-11-30-review-tables.md " then the answer. When the name fits several: the card "
```

#### legal-review-chat.open-a-table.r.naming-another-table-switches-to-it · A switch by name is the asker's open table, as opening its card is
**When** Clavia switches to a table by name, **the system shall** make it the table open beside the chat for the asker, as opening its card does, so the canvas and the asker's next message both show and act on it.

```rule
id: legal-review-chat.open-a-table.r.naming-another-table-switches-to-it
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.switch-to-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "- R3 Clavia acts on the table open beside the chat; a switcher above the canvas lists the chat's tables; naming another table switches to it; a new review request asks "
  - pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

#### legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat · With no table open, Clavia asks which, or acts on the last one open
**While** a chat holds tables but none is open beside it (closed with × Close table, screen.review-table.close), **when** a message needs a table, **the system shall** act on the table the message names, else on the table last open beside the chat for the asker, and open it again beside the chat; **when** nothing points to one table (the person had none open in this chat) and the chat holds more than one, it asks Which table do you mean? (kind.review-table-card.which-table-do-you-mean), one row per table and Something else, and acts on the one picked.

```rule
id: legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat
ears: complex
uses: [legal-review-chat.f.open-table, legal-review-chat.f.tables]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.closed-then-asked, legal-review-chat.open-a-table.x.no-table-ever-open-asks]
sources:
  - pm:request-2026-11-30-review-tables.md "- R3 Clavia acts on the table open beside the chat; a switcher above the canvas lists the chat's tables; naming another table switches to it; a new review request asks "
  - pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context"
```

#### legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line · A table of the chat the person is not on shows as one line
**While** a person is in a chat but not on one of its tables, **the system shall** show that table's card in the chat as legal-review-chat.open-a-table.t.a-review-table-you-dont-have-access-to; messages about it stay, their citations do not open, and opening its card opens nothing.

```rule
id: legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line
ears: state
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.open-a-table.x.lena-and-the-dpa-table, legal-review-chat.open-a-table.x.switch-to-dpa-review]
sources:
  - pm:request-2026-11-30-review-tables.md "A review table you don't have access to"
  - pm:request-2026-11-30-review-tables.md "**. Messages about it stay, and their citations don't open."
  - pm:request-2026-11-30-review-tables.md "; messages about it stay; its citations don't open (as N6)."
  - pm:request-2026-12-02-review-tables-new-design.md "the table switcher (a chat's tables open from their cards in the chat);"
```

## 3. Examples

```example
id: legal-review-chat.open-a-table.x.grace-opens-from-the-card
rules: [legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left, legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins, legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so, legal-review-chat.open-a-table.r.no-access-says-ask-the-owner]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace Coleman owns Supplier renewals, Active, made in her chat; the navigation is expanded
when: Grace presses the table card Supplier renewals · Review table · 59 documents · 7 columns in the chat
then:
  - the chat is on the left and Supplier renewals on the right; the navigation stays expanded
  - read back: Grace leaves for the list and opens the chat from History; Supplier renewals is beside it again
proof: none
```

```example
id: legal-review-chat.open-a-table.x.matt-opens-from-the-list
rules: [legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat]
case: happy path
states: []
given:
  - Matt Rivera has Edit on Supplier renewals
when: Matt clicks its row on the list; later he picks Edit with Chat in the row's ⋯
then:
  - the row opens the table with the chat hidden, and Show chat brings it back
  - Edit with Chat opens it with the chat showing
  - read back: the canvas shows Supplier renewals as the table open
proof: none
```

```example
id: legal-review-chat.open-a-table.x.three-new-files
rules: [legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync]
case: happy path
states: []
given:
  - Supplier renewals watches a SharePoint folder with 3 new files
when: Matt presses 3 new on its row
then:
  - the table opens with Sync 3 new documents in view on its toolbar
  - read back: reopening the table later from History shows it beside its chat at the top
proof: none
```

```example
id: legal-review-chat.open-a-table.x.sam-opens-with-view
rules: [legal-review-chat.open-a-table.r.view-opens-table-without-chat-full]
case: who-may
states: []
given:
  - Sam Patel has View on Supplier renewals
when: Sam opens it from the list, then from Edit with Chat's place in the ⋯
then:
  - the table is full width, with no chat and no Show chat, either way
  - read back: Sam's History lists no chat for this table
proof: none
```

```example
id: legal-review-chat.open-a-table.x.back-from-history
rules: [legal-review-chat.open-a-table.r.from-history-the-table-comes-back-beside-its-chat]
case: happy path
states: []
given:
  - Grace had DPA review open beside her chat, then closed it with × Close table, then left for Intake
when: Grace opens the chat from History the next day
then:
  - the chat shows alone, full width; DPA review's card is still in the chat
  - read back: had she not closed it, DPA review would be beside the chat again
proof: none
```

```example
id: legal-review-chat.open-a-table.x.archived-for-two
rules: [legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins]
case: locked
states: [legal-review-table.s.archived]
given:
  - Supplier renewals is Archived; Grace owns it; Matt has Edit
when: Grace opens its link; Matt opens the same link and tries to open it with legal-review-chat.open-a-table from the chat's card
then:
  - Grace sees it read only, with Restore in its header
  - Matt sees This review table is archived. in its place
proof: none
```

```example
id: legal-review-chat.open-a-table.x.a-deleted-table-link
rules: [legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so]
case: deleted-link
states: []
given:
  - Grace deleted DPA review; Matt has its link and the chat
when: Matt opens the link, then the chat from History
then:
  - both show This review table was deleted. in the table's place; nothing of it opens
  - the chat's messages stay; no table is open beside it
proof: none
```

```example
id: legal-review-chat.open-a-table.x.priya-has-the-link
rules: [legal-review-chat.open-a-table.r.no-access-says-ask-the-owner]
case: who-may
states: []
given:
  - Priya, Legal Junior, is not on Supplier renewals; a colleague pastes her its link
when: Priya opens the link
then:
  - she sees You don't have access to this review table. Ask its owner to share it.; the table's name does not show
proof: none
```

```example
id: legal-review-chat.open-a-table.x.switch-to-dpa-review
rules: [legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made, legal-review-chat.open-a-table.r.chat-can-hold-several-tables-clavia, legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa, legal-review-chat.open-a-table.r.naming-another-table-switches-to-it, legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line]
case: happy path
states: []
given:
  - Grace's chat holds Supplier renewals (open), DPA review and DPA review 2026
when: Grace asks "which renew in March?", then "in the DPA table, which ones allow sub-processors?", picks DPA review on the card Which table do you mean?, then asks "and which are signed by both?"
then:
  - the first is answered on Supplier renewals only
  - the second asks Which table do you mean? with DPA review, DPA review 2026 and Something else; after the pick Clavia says Switched to DPA review. and answers on it
  - read back: the canvas shows DPA review open, and the third message is answered on DPA review
proof: none
```

```example
id: legal-review-chat.open-a-table.x.start-a-new-table-in-the-chat
rules: [legal-review-chat.open-a-table.r.one-chat-holds-several-tables]
case: happy path
states: []
given:
  - Grace's chat holds Supplier renewals; she sends 8 DPAs and the card asks Add these to Supplier renewals, or start a new table?
when: Grace picks Start a new table
then:
  - DPA review is made in the same chat and opens beside it; the chat holds the cards of Supplier renewals and DPA review
  - read back: the list shows DPA review, and its Edit with Chat opens it beside this same chat
proof: none
```

```example
id: legal-review-chat.open-a-table.x.asked-beside-dpa-review
rules: [legal-review-chat.open-a-table.r.clavia-always-acts-table-open-beside]
case: happy path
states: []
given:
  - Grace's chat holds Supplier renewals and DPA review; DPA review is open beside the chat for her
when: Grace asks "what are the notice periods?"
then:
  - the answer is from DPA review's answers; Supplier renewals is not read
  - read back: Grace reloads the chat; the answer's chips open cells of DPA review
proof: none
```

```example
id: legal-review-chat.open-a-table.x.switch-while-clavia-answers
rules: [legal-review-chat.open-a-table.r.a-switch-mid-answer]
case: changed-while-open
states: []
given:
  - Grace asks "what are the notice periods?" with Supplier renewals open
when: while Clavia is answering, Grace opens DPA review from its card in the chat
then:
  - DPA review shows in the canvas
  - the answer under way is about Supplier renewals, and Grace's next message is answered on DPA review
  - read back: Grace reloads the chat; the canvas shows DPA review open, and the finished answer's chips open cells of Supplier renewals
proof: none
```

```example
id: legal-review-chat.open-a-table.x.closed-then-asked
rules: [legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat]
case: empty-input
states: []
given:
  - Grace closed Supplier renewals with × Close table; the chat holds it and DPA review
when: Grace asks "which renew in March?"
then:
  - the answer is on Supplier renewals, the table last open for her, and it opens beside the chat again
  - read back: the canvas shows Supplier renewals open
proof: none
```

```example
id: legal-review-chat.open-a-table.x.no-table-ever-open-asks
rules: [legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat]
case: empty-input
states: []
given:
  - Matt is newly on a shared chat that holds Supplier renewals and DPA review; he has not opened either beside it
when: Matt asks "which renew in March?"
then:
  - Clavia asks Which table do you mean? with Supplier renewals, DPA review and Something else, and answers nothing yet
  - after he picks DPA review, the answer is on DPA review and it opens beside the chat
proof: none
```

```example
id: legal-review-chat.open-a-table.x.lena-and-the-dpa-table
rules: [legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line]
case: who-may
states: []
given:
  - Lena Ortiz is on Supplier renewals but not on DPA review, both in Grace's chat
when: Lena opens the chat and its two table cards
then:
  - the cards read Supplier renewals and A review table you don't have access to; opening the second opens nothing
  - Grace's messages about DPA review stay, and their chips do not open for Lena
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-chat.open-a-table~legal-review-chat.l.open-table | legal-review-chat.l.open-table | keep | the table that was open is not changed; only which table is open beside the chat changes | legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | decided | see legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left |
| legal-review-chat.open-a-table~canvas.l.review-table | canvas.l.review-table | keep | the canvas shows the new table in the place of the old one; neither table is changed | legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made | decided | see legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made |

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.open-a-table.k.same-time | same-time | legal-review-chat.r.the-open-table-is-each-persons-own |
| legal-review-chat.open-a-table.k.copy | copy | n/a: opening copies nothing; Duplicate is legal-review-table.duplicate, which opens its copy here |
| legal-review-chat.open-a-table.k.outside | outside | n/a: opening a table sends nothing out of the app |
| legal-review-chat.open-a-table.k.who-may | who-may | legal-review-chat.open-a-table.r.no-access-says-ask-the-owner |
| legal-review-chat.open-a-table.k.server-check | server-check | legal-review-chat.open-a-table.r.no-access-says-ask-the-owner |
| legal-review-chat.open-a-table.k.non-legal | non-legal | legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line |
| legal-review-chat.open-a-table.k.time | time | n/a: nothing depends on a date |
| legal-review-chat.open-a-table.k.empty-input | empty-input | legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat |
| legal-review-chat.open-a-table.k.deleted-link | deleted-link | legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so |
| legal-review-chat.open-a-table.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.open-a-table.k.read-cap | read-cap | n/a: it opens one table; the grid's own reads are the table's (legal-review-table) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.open-a-table.t.archived | screen.review-table.archived-note | This review table is archived. | shown in the table's place to everyone but its owner and Legal Admins, from a link and in the chat; the owner or a Legal Admin can bring it back with Restore (screen.review-table.archived-restore) | legal-review-chat.open-a-table.r.an-archived-table-opens-read-only-for-owner-and-admins | n/a: no code yet |
| legal-review-chat.open-a-table.t.deleted | screen.review-table | This review table was deleted. | shown in the table's place from a link, the card and History; nothing of it opens and the chat stays | legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so | n/a: no code yet |
| legal-review-chat.open-a-table.t.no-access | screen.review-table | You don't have access to this review table. Ask its owner to share it. | nothing of the table shows; the owner adds people with Share (screen.review-table.share), which this person cannot reach | legal-review-chat.open-a-table.r.no-access-says-ask-the-owner | n/a: no code yet |
| legal-review-chat.open-a-table.t.only-the-legal-team-can-open-it | screen.bot-turn.artifact-card | A review table is here. Only the Legal team can open it. | replaces each table and its card for a Non-legal person the chat was shared with; Clavia's replies stay as written and their citations do not open | legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line | n/a: no code yet |
| legal-review-chat.open-a-table.t.a-review-table-you-dont-have-access-to | screen.bot-turn.artifact-card | A review table you don't have access to | the name shown on the card in the chat for a table of the chat the person is not on; opening it opens nothing | legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line | n/a: no code yet |
| legal-review-chat.open-a-table.t.switched-to | screen.bot-turn | Switched to <table>. | the named table is now open beside the chat for the asker, and the answer that follows is on it | legal-review-chat.open-a-table.r.message-names-another-chat-tables-dpa | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-no-table-open
blocks: [legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat]
ask: A chat holds tables, but the person closed the table with × Close table. They ask a question about it. Which table does Clavia act on?
options: [the table last open beside the chat for them, which opens again (recommended) | Clavia asks Which table do you mean? when the chat holds more than one | Clavia answers that no table is open and asks them to open one]
recommended: the table last open beside the chat for them, which opens again
default_if_no_answer: the table last open beside the chat for them, which opens again
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context": Hitansh Chandra, 2026-11-30, his answer for group 12 of the open-question groups, given for every question of the group (owner rule: in a shared chat Clavia acts on the table the latest message and its context point to (normally the table open for the sender), and asks which table when it is unsure); for this question it means Clavia acts on the table the message and its context point to: the table it names, else the one last open beside the chat for that person, which opens again; when nothing points to one table and the chat holds more than one, it asks Which table do you mean? on the question card, carried into legal-review-chat.open-a-table.r.clavia-acts-on-the-table-open-beside-the-chat
```

```question
id: q.legal-review-chat-switch-mid-answer
blocks: [legal-review-chat.open-a-table.r.a-switch-mid-answer]
ask: A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use?
options: [the table open when the message was sent; the switch is for the next message (recommended) | the answer stops and is asked again on the new table]
recommended: the table open when the message was sent; the switch is for the next message
default_if_no_answer: the table open when the message was sent; the switch is for the next message
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "If the agent is confused then it should ask, otherwise it should do it according to the latest message and context": Hitansh Chandra, 2026-11-30, his answer for group 12 of the open-question groups, given for every question of the group (owner rule: in a shared chat Clavia acts on the table the latest message and its context point to (normally the table open for the sender), and asks which table when it is unsure); for this question it means the recommended option: the table open when the message was sent; the switch is for the next message, carried into legal-review-chat.open-a-table.r.a-switch-mid-answer
```
