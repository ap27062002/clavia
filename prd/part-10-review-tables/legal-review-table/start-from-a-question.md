---
id: legal-review-table.start-from-a-question
kind: action
thing: legal-review-table
verb: create
title: Make a review table from a question, from the Start in chat page
feature: feat.review-table-start.scope.question-first
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-question-page.send, screen.review-proposed-columns.build]
started_by: [legal-review-chat.send-from-the-question-page]
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated, legal-review-table.f.sources]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Make a review table from a question, from the Start in chat page

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-a-question.md](../../answers/legal-review-table-start-from-a-question.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
New review table › Start in chat is question-first (dec.2026-12-02.start-in-chat-is-question-first). The person asks
one question on the Start in chat page (legal-review-chat.send-from-the-question-page), and this page holds what Clavia
then does. It searches the Repository, and an outside folder only when the question names one (the scope reads All sources) and says what it found, such as
Found 6 NDAs in 2 …. It lists the documents found, every one ticked, and the person can untick any of them. It then says
I'll add these columns to answer it, with one card per column (its name and question), each with a × that takes it
away. Then it makes the table: the documents still ticked are its rows, the columns still there are its first columns,
read at once (legal-review-column.add-first-columns-from-the-request), and the table opens beside the chat
(legal-review-chat.open-a-table). All sources is the Repository, and an outside folder only when the question names
it; the table is made on a press of Build table and answer; Clavia proposes the topics' columns and one that holds the
question itself (round 2 of the request). Nothing of it is built
(`ours: no-code-yet`).

Start from a template keeps the Create page (legal-review-chat.send-from-the-create-page); Start from the Repository is
no longer a way to start, as Start in chat already searches the Repository, and a folder the question names
(dec.2026-12-02.new-review-table-has-two-ways).

## 2. Rules

#### legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked · Clavia says what it found and lists every document ticked
**When** a question is sent from the Start in chat page, **the system shall** search the sources, say what it found, as legal-review-table.start-from-a-question.t.found-n-documents, and list the documents found with every one ticked; the person can untick any of them (screen.review-found-documents.tick), and tick it again, until the table is made.

```rule
id: legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked
ears: event
uses: [legal-review-row.f.repository-document, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-12-02.start-in-chat-is-question-first
questions: []
examples: [legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days, legal-review-table.start-from-a-question.x.grace-unticks-two]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "On Send, Clavia searches the sources and says what it found, for example "
  - pm:request-2026-12-02-review-tables-new-design.md "It lists the documents with every one ticked, and the person can untick any of them."
```

What Clavia searches is legal-review-table.start-from-a-question.r.all-sources-is-searched; nothing found and too much
found are legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept.

#### legal-review-table.start-from-a-question.r.all-sources-is-searched · All sources searches the Repository, and an outside folder only when the question names it
**When** Clavia searches for a question sent from the Start in chat page, **the system shall** search the Repository (signed documents only; the Vault too once it exists), and search a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names that folder, matching its files by file and folder names only as legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order does; it reads the question as a search the way legal-review-table.search-for-documents reads words (a type, counterparties, a date window, topics kept as what to find). The scope reads All sources and is not changed on the page.

```rule
id: legal-review-table.start-from-a-question.r.all-sources-is-searched
ears: event
uses: [legal-review-row.f.source, legal-review-row.f.repository-document]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named
questions: []
examples: [legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days, legal-review-table.start-from-a-question.x.a-named-folder-is-searched]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Under it is the scope, which reads **All sources**"
  - pm:request-2026-12-02-review-tables-new-design.md "because Start in chat already searches every source."
  - pm:request-2026-12-02-review-tables-new-design.md "Unless and until specifically mentioned for folders of external sources till then only search our vault / repository"
  - pm:request-2026-12-02-review-tables-new-design.md "So Start in chat searches the Repository (the Vault once it exists), and searches a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it."
```

All sources means the Repository unless the question names a folder of an outside source
(dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named). The Repository holds signed documents only
(legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search). SharePoint and Google Drive
files are matched by file and folder names only (legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order).

#### legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards · Clavia proposes the columns as cards, each with a ×
**When** Clavia has listed the documents it found, **the system shall** say legal-review-table.start-from-a-question.t.ill-add-these-columns and show one card per column it will add, with the column's name and its question, each with a × (screen.review-proposed-columns.remove) that takes that column away before the table is made.

```rule
id: legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards
ears: event
uses: [legal-review-column.f.name, legal-review-column.f.prompt]
cases: []
states: []
status: decided
decision: dec.2026-12-02.start-in-chat-is-question-first
questions: []
examples: [legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days, legal-review-table.start-from-a-question.x.grace-removes-governing-law]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "with one card per column (name and question), each with a × to remove it."
```

#### legal-review-table.start-from-a-question.r.which-columns-are-proposed · Clavia proposes the topics' columns and one column that holds the question
**When** Clavia proposes the columns for a question, **the system shall** propose the columns the question's topics need (legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia), each with a ×, plus one column holding the person's own question, marked Answers your question, with no ×.

```rule
id: legal-review-table.start-from-a-question.r.which-columns-are-proposed
ears: event
uses: [legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers."
  - pm:request-2026-12-02-review-tables-new-design.md "the topics' columns, plus one column holding the person's own question, marked Answers your question, with no ×."
```

#### legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept · The table is made from the documents still ticked and the columns still there
**When** the person presses Build table and answer (screen.review-proposed-columns.build), shown with N documents · N columns beside it, **the system shall** make the table in the chat the question was asked in, owned by the person who asked, Active, restricted and shared with nobody yet, with the documents still ticked as its rows in the order found and the proposed columns still there as its first columns, read at once (legal-review-column.add-first-columns-from-the-request), name it (legal-review-table.r.clavia-names-the-table-in-this-order) and open it beside the chat (legal-review-chat.open-a-table).

```rule
id: legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept
ears: event
uses: [legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.chat, legal-review-row.f.repository-document]
cases: [lands-where]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days, legal-review-table.start-from-a-question.x.grace-unticks-two]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Then it makes the table."
  - pm:request-2026-11-30-review-tables.md "The person who asked owns it."
  - pm:request-2026-12-02-review-tables-new-design.md "made on a press of Build table and answer, with N documents · N columns beside it."
```

The press of Build table and answer was the design's way, and the PM chose it in round 2.

#### legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept · Nothing found, too many found, or nothing left ticked
**If** the search finds nothing, **then the system shall** say so and ask again; **if** it finds more than 10,000 documents, list nothing and ask the person to narrow the question (as a search on Home does: legal-review-table.search-for-documents.r.nothing-found, legal-review-table.search-for-documents.r.over-10000-found-no-card); and **if** the person unticks every document, keep Build table and answer off, so no empty table is made.

```rule
id: legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept
ears: unwanted
uses: [legal-review-table.r.at-most-10000-documents]
cases: [empty-input, read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-question.x.nothing-found, legal-review-table.start-from-a-question.x.nothing-left-ticked]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "It lists the documents with every one ticked, and the person can untick any of them."
  - pm:request-2026-12-02-review-tables-new-design.md "as a search on Home. Nothing found says so and asks again; over 10,000 found lists nothing and asks to narrow it; with nothing ticked, the table cannot be made."
```

#### legal-review-table.start-from-a-question.r.legal-people-only · Only Legal people start a table from a question
**If** someone who is not a Legal person reaches the Start in chat page or sends a question to it, **then the system shall** show them no page and refuse the call on the server, as every review-table start does (legal-review-table.r.for-the-legal-team-only).

```rule
id: legal-review-table.start-from-a-question.r.legal-people-only
ears: unwanted
uses: [legal-review-table.r.for-the-legal-team-only, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.start-from-a-question.x.priya-has-no-page]
sources:
  - pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only."
  - pm:request-2026-11-30-review-tables.md "and the server checks every action."
```

## 3. Examples

```example
id: legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days
rules: [legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked, legal-review-table.start-from-a-question.r.all-sources-is-searched, legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards, legal-review-table.start-from-a-question.r.which-columns-are-proposed, legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources
  - 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs"
when: she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer
then:
  - a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched
  - Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×
  - Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat
  - read back: Grace opens Review tables; the new table is on her list with 6 documents
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.grace-unticks-two
rules: [legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked, legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept]
case: happy path
states: []
given:
  - Clavia listed 6 NDAs found for Grace's question, all ticked
when: she unticks Gale NDA and Ridge NDA; Build table and answer reads 4 documents beside it, and she presses it
then:
  - the table has 4 rows; Gale NDA and Ridge NDA are not in it
  - read back: the list's Documents cell for the new table reads 4, and the Repository still holds all 6 NDAs
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.grace-removes-governing-law
rules: [legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards]
case: happy path
states: []
given:
  - Clavia proposed the columns Counterparty, Renewal date, Notice period and Governing law as cards
when: Grace presses × on Governing law, then Build table and answer
then:
  - the Governing law card goes at once
  - the table is made with Counterparty, Renewal date and Notice period, and no Governing law column
  - read back: Grace reopens the table; it has those 3 columns
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.nothing-found
rules: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept]
case: empty-input
states: []
given:
  - no document in the Repository is a franchise agreement
when: she asks "which franchise agreements end this year?"
then:
  - Clavia says it found nothing and asks her again; no list, no cards and no Build table and answer show, and no table is made
  - read back: Grace's list has no new table
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.priya-has-no-page
rules: [legal-review-table.start-from-a-question.r.legal-people-only]
case: who-may
states: []
given:
  - Priya is a Non-legal Senior; she has no Review tables in her rail
when: a question is sent to the Start in chat page in her name, straight to the server
then:
  - the server refuses it and no table is made
  - read back: no review table names Priya as its owner
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.a-named-folder-is-searched
rules: [legal-review-table.start-from-a-question.r.all-sources-is-searched]
case: outside
states: []
given:
  - the Repository holds 6 signed NDAs; the SharePoint folder "Legal / NDAs", which Grace may read, holds 2 NDA drafts
when: she asks "which NDAs in the SharePoint folder Legal / NDAs are one-way?"
then:
  - Clavia searches the Repository and the named folder, matching the folder's files by their names, and lists what it found, ticked
  - read back: after Build table and answer, the table's Source on the list names each way its rows came in
proof: none
```

```example
id: legal-review-table.start-from-a-question.x.nothing-left-ticked
rules: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept]
case: empty-input
states: []
given:
  - Clavia listed 3 NDAs for Grace's question, all ticked
when: she unticks all 3
then:
  - Build table and answer turns off, reading 0 documents beside it, and no table is made
  - read back: Grace's list has no new table
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-question~legal-review-table.l.chat | legal-review-table.l.chat | keep | the new chat Send opened holds the table from now on and shows its card, once Build table and answer makes it | legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept | decided | see legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-question~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-12-02-review-tables-new-design.md "Then it makes the table." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.start-from-a-question.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-a-question.k.copy | copy | n/a: a question makes a new table; copying a table is legal-review-table.duplicate |
| legal-review-table.start-from-a-question.k.outside | outside | legal-review-table.start-from-a-question.r.all-sources-is-searched |
| legal-review-table.start-from-a-question.k.who-may | who-may | legal-review-table.start-from-a-question.r.legal-people-only |
| legal-review-table.start-from-a-question.k.server-check | server-check | legal-review-table.start-from-a-question.r.legal-people-only |
| legal-review-table.start-from-a-question.k.time | time | n/a: a date window in the question is read as legal-review-table.search-for-documents reads it (legal-review-table.start-from-a-question.r.all-sources-is-searched); nothing waits on a timer |
| legal-review-table.start-from-a-question.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-a-question.k.changed-while-open | changed-while-open | n/a: a create; the found list and the column cards change only by the asker's own unticks and × |
| legal-review-table.start-from-a-question.k.empty-input | empty-input | legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept |
| legal-review-table.start-from-a-question.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.start-from-a-question.k.part-done | part-done | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-a-question.k.call-fails | call-fails | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-a-question.k.lands-where | lands-where | legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept |
| legal-review-table.start-from-a-question.k.lost-answer | lost-answer | legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working |
| legal-review-table.start-from-a-question.k.read-cap | read-cap | legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept |
| legal-review-table.start-from-a-question.k.outside-value | outside-value | legal-review-table.start-from-a-question.r.all-sources-is-searched |
| legal-review-table.start-from-a-question.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.start-from-a-question.t.found-n-documents | screen.review-question-page.send | Found N <kind> in N … (for example Found 6 NDAs in 2 …) | the first number counts the documents found and listed, every one ticked; the end names where they were found: the Repository, or a folder the question named (legal-review-table.start-from-a-question.r.all-sources-is-searched) | legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked | n/a: no code yet |
| legal-review-table.start-from-a-question.t.ill-add-these-columns | screen.review-question-page.send | I'll add these columns to answer it | the cards under it are the columns the table will be made with, unless their × takes them away | legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-question-all-sources
blocks: [legal-review-table.start-from-a-question.r.all-sources-is-searched]
ask: The Start in chat page's scope reads All sources, and Start in chat searches every source. Which sources does it search for a person, and can the person narrow the scope? Searching SharePoint, Google Drive, OneDrive or Dropbox reads files of an outside system through the company connection.
options: [the Repository, and each SharePoint, Google Drive, OneDrive and Dropbox the company has connected, only what the person may open there, those matched by file and folder names only as today; the scope cannot be changed in this version (recommended) | the Repository only, until the Vault exists; All sources names it | as the first option, and the scope opens a menu to narrow it to one source]
recommended: the Repository, and each SharePoint, Google Drive, OneDrive and Dropbox the company has connected, only what the person may open there, those matched by file and folder names only as today; the scope cannot be changed in this version
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "So Start in chat searches the Repository (the Vault once it exists), and searches a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names it.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); All sources is the Repository (the Vault once it exists), and an outside folder only when the question names it, carried into legal-review-table.start-from-a-question.r.all-sources-is-searched (dec.2026-12-02.start-in-chat-searches-the-repository-unless-a-folder-is-named)
```

```question
id: q.legal-review-table-question-how-the-table-is-made
blocks: [legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept, legal-review-table.start-from-a-question~legal-review-table.l.chat]
ask: After Clavia lists the documents and proposes the columns, the request says "Then it makes the table." Is the table made on a press, so unticks and × land first, or at once?
options: [on a press of Build table and answer, as the design draws, with N documents · N columns beside it counting what is still ticked and kept (recommended) | at once, as soon as the columns are proposed; unticks and × come too late]
recommended: on a press of Build table and answer, as the design draws, with N documents · N columns beside it counting what is still ticked and kept
default_if_no_answer: on a press of Build table and answer, as the design draws, with N documents · N columns beside it counting what is still ticked and kept
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "made on a press of Build table and answer, with N documents · N columns beside it.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept
```

```question
id: q.legal-review-table-question-the-proposed-columns
blocks: [legal-review-table.start-from-a-question.r.which-columns-are-proposed]
ask: Which columns does Clavia propose for a question, and is the column that answers the question itself always kept? The design marks one card Answers your question and gives it no ×.
options: [the columns the question's topics need (kinds-review-column-topic, as add-first-columns-from-the-request picks them), plus one column whose question is the person's own, marked Answers your question, with no ×; Clavia answers from it once read (recommended) | only the topics' columns, each with a ×]
recommended: the columns the question's topics need (kinds-review-column-topic, as add-first-columns-from-the-request picks them), plus one column whose question is the person's own, marked Answers your question, with no ×; Clavia answers from it once read
default_if_no_answer: the columns the question's topics need (kinds-review-column-topic, as add-first-columns-from-the-request picks them), plus one column whose question is the person's own, marked Answers your question, with no ×; Clavia answers from it once read
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "the topics' columns, plus one column holding the person's own question, marked Answers your question, with no ×.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-table.start-from-a-question.r.which-columns-are-proposed
```

```question
id: q.legal-review-table-question-nothing-or-too-many
blocks: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept]
ask: The search for a question finds nothing, finds more than 10,000 documents, or the person unticks every document. What does Clavia do?
options: [as a search on Home: nothing found says so and asks for the question again; over 10,000 found lists nothing and asks to narrow it; with no document ticked the table cannot be made (recommended) | nothing found falls back to the Create page's + menu to add documents by hand]
recommended: as a search on Home: nothing found says so and asks for the question again; over 10,000 found lists nothing and asks to narrow it; with no document ticked the table cannot be made
default_if_no_answer: as a search on Home: nothing found says so and asks for the question again; over 10,000 found lists nothing and asks to narrow it; with no document ticked the table cannot be made
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "as a search on Home. Nothing found says so and asks again; over 10,000 found lists nothing and asks to narrow it; with nothing ticked, the table cannot be made.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept
```
