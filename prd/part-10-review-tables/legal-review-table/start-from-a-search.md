---
id: legal-review-table.start-from-a-search
kind: action
thing: legal-review-table
verb: create
title: Search the Repository and put what is found in a review table
feature: feat.review-table-start.scope.search-the-repository
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.option]
started_by: [legal-review-chat.send-from-the-create-page]
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Search the Repository and put what is found in a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-a-search.md](../../answers/legal-review-table-start-from-a-search.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal person asks Clavia for documents across the Repository in words, with no documents attached: on
Home ("Which supplier contracts renew in the next 90 days?"), in a chat, or from the Create page's Start
in chat with words only. Clavia reads the words as a search (a type, counterparties, a date window,
clause topics), searches the Repository, which holds signed documents only, says what it found, and asks
on the question card whether to put them in a review table. On Use these documents it makes the table
with the found documents as rows, as a table made from documents sent is made
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). A named
SharePoint or Google Drive folder is opened and its matching files kept. A Non-legal person is never
asked and never given a table (legal-review-chat.answer-a-non-legal-person). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.start-from-a-search.r.words-only-searches-the-repository-first · Words only: Clavia finds the documents first, and asks
**When** a Legal person's words ask for work across documents and no documents are attached, **the system shall** search the Repository first, say what it found, and ask before it makes a table (legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card).

```rule
id: legal-review-table.start-from-a-search.r.words-only-searches-the-repository-first
ears: event
uses: [legal-repository-document, kind.review-home-message.search-across-documents]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**With words only:** Clavia finds the documents first, in the Repository, and asks before making the table (B2.3)."
```

#### legal-review-table.start-from-a-search.r.document-type-nda-non-disclosure-confidentiality · How a document type is read
**When** the words name a kind of document, **the system shall** search for that contract type, reading NDA, non-disclosure and confidentiality agreement as NDAs; DPA and data processing agreement as DPAs; statement of work and SOW; order form; amendment; MSA and master (services) agreement; supplier, services, licence and subscription agreement; renewal order; and every other contract type the company keeps in Settings (kind.legal-repository-type).

```rule
id: legal-review-table.start-from-a-search.r.document-type-nda-non-disclosure-confidentiality
ears: event
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.confidentiality-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "**Document type:** NDA, non-disclosure, confidentiality agreement → NDAs; DPA, data processing agreement → DPAs; statement of work, SOW; order form; amendment; MSA, master (services) agreement; supplier, services, licence, subscription agreement; renewal order — and every contract type the company keeps in Settings."
```

#### legal-review-table.start-from-a-search.r.counterparty-counterparty-repository-named-full-word · How a counterparty is read
**When** the words name a counterparty in the Repository in full, or by a word that starts exactly one counterparty's name, **the system shall** search for that counterparty's documents ("Brightline" finds Brightline Hosting); a word that starts two or more names, or none, is not read as a counterparty.

```rule
id: legal-review-table.start-from-a-search.r.counterparty-counterparty-repository-named-full-word
ears: event
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.brightline-by-one-word]
sources:
  - pm:request-2026-11-30-review-tables.md "**Counterparty:** a counterparty in the Repository named in full, or by a word that starts exactly one counterparty's name"
```

#### legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending · How a date window is read
**When** the words are about renewing, expiring, ending or being due, **the system shall** read a date window from them ("in the next 90 days", "within 6 months", "between January and June 2027", "in March", "next year", "this year", "in 2027", "next month", "next quarter", and "soon" as 90 days), and shall read "renewals" or "expiring" with no window as the next 90 days and say so in the reply.

```rule
id: legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending
ears: event
uses: [legal-repository-document]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days, legal-review-table.start-from-a-search.x.renewals-with-no-window]
sources:
  - pm:request-2026-11-30-review-tables.md "**Date window** (when the words are about renewing, expiring, ending or being due):"
  - pm:request-2026-11-30-review-tables.md "means the next 90 days, and the reply says so."
```

Which day "today" is for a window, and in which time zone, follows the person's own day as the rest of
the chat does (q.legal-review-table-search-window-day).

#### legal-review-table.start-from-a-search.r.clause-topics-change-control-liability-caps · Clause topics are kept as what to find
**When** the words name clause topics ("change of control", "liability caps", "termination rights"), **the system shall** keep every one of them as what to find for the first columns (legal-review-column.add-first-columns), alongside any search words, and never keep one topic in place of the whole request.

```rule
id: legal-review-table.start-from-a-search.r.clause-topics-change-control-liability-caps
ears: event
uses: [legal-review-column.add-first-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.two-topics-kept]
sources:
  - pm:request-2026-11-30-review-tables.md "are kept as **what to find** for the columns (B3.1), alongside any search words. Every topic in the request is kept."
```

The prototype replaced a whole request with its change-of-control part; that fault is not copied
(legal-review-table.r.the-request-wins-over-the-prototype).

#### legal-review-table.start-from-a-search.r.signed-repository-holds-signed-documents-search · A Repository search is over signed documents
**The system shall** treat every Repository search as a search over signed documents, because the Repository holds signed documents only, and say "signed" in the reply where the words name a type.

```rule
id: legal-review-table.start-from-a-search.r.signed-repository-holds-signed-documents-search
ears: ubiquitous
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**Signed:** the Repository holds signed documents, so a search there is always over signed documents."
```

#### legal-review-table.start-from-a-search.r.window-results-ordered-renewal-date-sorted · With a window, what is found is ordered by renewal date
**When** a search has a date window, **the system shall** order what it found by renewal date, soonest first, and say "Sorted them by renewal date, soonest first."; the rows of the table it makes keep that order.

```rule
id: legal-review-table.start-from-a-search.r.window-results-ordered-renewal-date-sorted
ears: event
uses: [legal-review-row.f.position]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "With a window, results are ordered by renewal date ("
```

#### legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order · A named SharePoint or Google Drive folder is opened and checked
**When** the words name a SharePoint or Google Drive folder ("our order forms in Google Drive"), **the system shall** open that folder through the company connection, say legal-review-table.start-from-a-search.t.found-the-folder, and, when the table is made, make rows only of the files that match the search, leave the rest out and say how many it left out (legal-review-table.start-from-a-search.t.folder-files-left-out).

```rule
id: legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order
ears: event
uses: [legal-review-row.add-from-a-folder-service, legal-review-watched-folder.f.folder]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-table-search-folder-is-watched]
examples: [legal-review-table.start-from-a-search.x.order-forms-in-google-drive]
sources:
  - pm:request-2026-11-30-review-tables.md "**A named SharePoint or Google Drive folder** ("
  - pm:request-2026-11-30-review-tables.md "Clavia opens that folder through the company connection and says"
  - pm:request-2026-11-30-review-tables.md "When the table is made, the files that don't match are left out, and Clavia says how many ("
```

Whether a folder found this way is then watched, as a folder picked in the picker is
(legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder), is
q.legal-review-table-search-folder-is-watched. With no company connection to that service, the folder
cannot be opened (legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off).

#### legal-review-table.start-from-a-search.r.chat-named-search-contracts-renewing-jan · The chat is named from the search
**When** Clavia searches from a chat that has no name yet, **the system shall** name the chat from the search ("Contracts renewing Jan–Jun 2027", "NDAs renewing in the next 90 days", "Signed DPAs", "Brightline Hosting contracts", "All contracts"), and shall say "contracts" in the reply when the person said contracts and "documents" otherwise.

```rule
id: legal-review-table.start-from-a-search.r.chat-named-search-contracts-renewing-jan
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat is named from the search:"
  - pm:request-2026-11-30-review-tables.md "The reply says"
```

The table made from the search takes that name first (legal-review-table.r.clavia-names-the-table-in-this-order).

#### legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found · The reply says how many were found
**When** a search finds documents, **the system shall** say how many it found and what they are (legal-review-table.start-from-a-search.t.found), using "end or renew" when any document found does not renew by itself.

```rule
id: legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found
ears: event
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "The verb is"
  - pm:request-2026-11-30-review-tables.md "when any found does not renew by itself."
```

#### legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card · A Legal person is asked on the card; a Non-legal person never is
**When** a search finds documents for a Legal person, **the system shall** ask on the question card "Put these documents in a review table?" ("Put this document in a review table?" for one; "Use the documents you added earlier?" when they were attached earlier in this chat), showing "<N> documents" and where they are from ("Repository", "SharePoint · <folder>" such as "SharePoint · Legal / NDAs", "Google Drive · <folder>" such as "Google Drive · Commercial / Renewals 2027", or "Your computer"), one line per source when there are several.

```rule
id: legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card
ears: event
uses: [kind.review-table-card.put-these-documents-in-a-review-table, legal-review-table.r.for-the-legal-team-only]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days, legal-review-table.start-from-a-search.x.priya-is-not-asked]
sources:
  - pm:request-2026-11-30-review-tables.md "Then, for a Legal person, the question card (B4) asks:"
  - pm:request-2026-11-30-review-tables.md "The card shows the set:"
  - pm:request-2026-11-30-review-tables.md "Google Drive · Commercial / Renewals 2027"
  - pm:request-2026-11-30-review-tables.md "or one line per source when several"
  - pm:request-2026-11-30-review-tables.md "N7 Legal person, request over several documents → Clavia suggests putting them in a review table."
```

A Non-legal person: see legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never
(and conv.review-table-chat.r.never-for-a-non-legal-person). The server refuses
a table made for them (legal-review-table.r.the-server-checks-every-action).

#### legal-review-table.start-from-a-search.r.use-these-documents · Use these documents is the recommended answer
**The system shall** offer on the card Use these documents, marked Recommended and selected first, then Choose other documents, and no other option.

```rule
id: legal-review-table.start-from-a-search.r.use-these-documents
ears: ubiquitous
uses: [chat-turn.r.question-card-option-rows]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "1. **Use these documents** (Recommended)"
```

#### legal-review-table.start-from-a-search.r.choose-other-documents · Choose other documents opens the + menu and keeps the request
**When** the person answers Choose other documents, **the system shall** open the ask box's + menu, carry the same request on to the next documents sent, and show the card's answer as "Added N other documents" once they are sent.

```rule
id: legal-review-table.start-from-a-search.r.choose-other-documents
ears: event
uses: [screen.composer.add]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.chooses-other-documents]
sources:
  - pm:request-2026-11-30-review-tables.md "2. **Choose other documents** — the + menu opens; the next documents sent carry on with the same request, and the card's answer reads"
```

What "carry on" keeps (the topics and the window) is held in the chat until the next documents are
sent, as for B2.1 row 10 (legal-review-chat.ask-for-documents); the documents found are not used.

#### legal-review-table.start-from-a-search.r.use-these-documents-table-made · Use these documents makes the table
**When** the person answers Use these documents, **the system shall** make the table from the documents found, in the order found, owned by the person who asked, Active, restricted and shared with nobody yet, in this chat, as legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens says, each row a link to its Repository document.

```rule
id: legal-review-table.start-from-a-search.r.use-these-documents-table-made
ears: event
uses: [legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.chat, legal-review-row.f.repository-document]
cases: [lands-where]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**Use these documents:** the table is made (B2.7)."
```

#### legal-review-table.start-from-a-search.r.nothing-found · Nothing found: Clavia says so and asks for documents
**If** a search finds no document, **then the system shall** say legal-review-table.start-from-a-search.t.not-found, naming the type, the counterparty and the window searched, then ask for the documents as B2.1 row 10 does (legal-review-chat.ask-for-documents), show no card and make no table.

```rule
id: legal-review-table.start-from-a-search.r.nothing-found
ears: unwanted
uses: [legal-review-chat.ask-for-documents]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.no-kestrel-sows, legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "plus the line of B2.1 row 10."
```

#### legal-review-table.start-from-a-search.r.over-10000-found-no-card · Over 10,000 found: no card, narrow it
**If** a search finds more than 10,000 documents, **then the system shall** say legal-review-table.start-from-a-search.t.too-many-found with the number found, show no card and make no table (legal-review-table.r.at-most-10000-documents).

```rule
id: legal-review-table.start-from-a-search.r.over-10000-found-no-card
ears: unwanted
uses: [legal-review-table.r.at-most-10000-documents]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-a-search.x.all-contracts-12400, legal-review-table.start-from-a-search.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "Over 10,000 found:"
  - pm:request-2026-11-30-review-tables.md "Narrow it by type, counterparty or dates."
```

Exactly 10,000 still gets the card. The count is of every document the search matched, not of a first
page of them.

## 3. Examples

```example
id: legal-review-table.start-from-a-search.x.msas-renewing-in-90-days
rules: [legal-review-table.start-from-a-search.r.words-only-searches-the-repository-first, legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending, legal-review-table.start-from-a-search.r.signed-repository-holds-signed-documents-search, legal-review-table.start-from-a-search.r.window-results-ordered-renewal-date-sorted, legal-review-table.start-from-a-search.r.chat-named-search-contracts-renewing-jan, legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found, legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card, legal-review-table.start-from-a-search.r.use-these-documents, legal-review-table.start-from-a-search.r.use-these-documents-table-made, legal-review-table.start-from-a-search.r.nothing-found, legal-review-table.start-from-a-search.r.over-10000-found-no-card]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing
when: she sends "Which MSAs renew in the next 90 days?"
then:
  - the chat is named "MSAs renewing in the next 90 days"
  - Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."
  - the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected
  - she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active
  - read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You)
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.confidentiality-agreements
rules: [legal-review-table.start-from-a-search.r.document-type-nda-non-disclosure-confidentiality]
case: happy path
states: []
given:
  - the Repository holds 31 signed NDAs; one of the company's own types in Settings is "Reseller agreement", with 4 signed
when: Grace sends "all our confidentiality agreements", and then, in a new chat, "reseller agreements"
then:
  - the first search finds the 31 NDAs ("I found 31 signed NDAs.")
  - the second finds the 4 reseller agreements
  - read back: Grace picks Use these documents on the first card; the table's Documents cell on the list reads 31
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.brightline-by-one-word
rules: [legal-review-table.start-from-a-search.r.counterparty-counterparty-repository-named-full-word]
case: happy path
states: []
given:
  - the Repository's counterparties include Brightline Hosting, Kestrel Freight and Kestrel Foods
when: Grace sends "Brightline contracts", and then "Kestrel contracts"
then:
  - the first finds Brightline Hosting's 3 documents ("I found 3 documents with Brightline Hosting.")
  - "Kestrel" starts two names, so it is not read as one counterparty
  - read back: Grace picks Use these documents for Brightline; the table "Brightline Hosting contracts" lists 3 rows
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.renewals-with-no-window
rules: [legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending]
case: time
states: []
given:
  - today is 30 Nov 2026 for Grace
when: she sends "show me supplier renewals"
then:
  - the search covers 30 Nov 2026 to 28 Feb 2027, the next 90 days
  - the reply says it looked at the next 90 days
  - read back: Grace picks Use these documents; every row's renewal falls before 1 Mar 2027
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.two-topics-kept
rules: [legal-review-table.start-from-a-search.r.clause-topics-change-control-liability-caps]
case: happy path
states: []
given:
  - the Repository holds 12 signed supplier agreements
when: Grace sends "change of control and liability caps in our supplier agreements"
then:
  - the search finds the 12 supplier agreements
  - after Use these documents, the table gets both a Change of control and a Liability cap column, not only one
  - read back: Grace reopens the table from the list; it shows both columns
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.order-forms-in-google-drive
rules: [legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order]
case: happy path
states: []
given:
  - the company's Google Drive connection is set up; the folder Commercial / Order forms holds 40 files, 12 of them order forms renewing in 2027
when: Grace sends "our order forms in Google Drive that renew in 2027" and picks Use these documents
then:
  - Clavia says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."
  - the table has 12 rows, and Clavia says "12 of the 40 files in the folder matched; the other 28 were left out."
  - read back: Grace reopens the table; it still has 12 rows
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.priya-is-not-asked
rules: [legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card]
case: who-may
states: []
given:
  - Priya is a Non-legal Senior; the documents she may open include 5 supplier contracts
when: she sends "compare our 5 supplier contracts on liability"
then:
  - no "Put these documents in a review table?" card shows and no table is made
  - Clavia answers in the chat itself (legal-review-chat.answer-a-non-legal-person)
  - a table-making call sent for Priya straight to the server is refused
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.chooses-other-documents
rules: [legal-review-table.start-from-a-search.r.choose-other-documents]
case: happy path
states: []
given:
  - Clavia found 59 signed MSAs for Grace and the card asks "Put these documents in a review table?"
when: she picks Choose other documents, then uploads 4 MSAs of her own and sends them
then:
  - the + menu opened when she picked it
  - the card's answer reads "Added 4 other documents", and the table is made with her 4 rows, not the 59
  - read back: the list's Documents cell for the new table reads 4
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.no-kestrel-sows
rules: [legal-review-table.start-from-a-search.r.nothing-found]
case: empty-input
states: []
given:
  - the Repository holds no statement of work with Kestrel Freight
when: Grace sends "Kestrel Freight SOWs that renew next year"
then:
  - Clavia says "I couldn’t find any SOWs with Kestrel Freight that renew next year in the Repository." and asks which documents she would like to review
  - no card shows, and no table is made
proof: none
```

```example
id: legal-review-table.start-from-a-search.x.all-contracts-12400
rules: [legal-review-table.start-from-a-search.r.over-10000-found-no-card]
case: too many
states: []
given:
  - the Repository holds 12,400 signed documents
when: Grace sends "all our contracts"
then:
  - Clavia says "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates."
  - no card shows, and no table is made
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-search~legal-review-table.l.chat | legal-review-table.l.chat | keep | the chat the search was asked in holds the table from now on and shows its card; its name, given from the search, stays | legal-review-table.start-from-a-search.r.use-these-documents-table-made | decided | see legal-review-table.start-from-a-search.r.use-these-documents-table-made |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-a-search~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-11-30-review-tables.md "**Use these documents:** the table is made (B2.7)." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.start-from-a-search.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-a-search.k.copy | copy | n/a: a search makes a new table; copying a table is legal-review-table.duplicate |
| legal-review-table.start-from-a-search.k.outside | outside | n/a: a search only reads (the Repository, or a named folder through the company connection) and sends or changes nothing outside the app |
| legal-review-table.start-from-a-search.k.who-may | who-may | legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card |
| legal-review-table.start-from-a-search.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.start-from-a-search.k.time | time | legal-review-table.start-from-a-search.x.renewals-with-no-window |
| legal-review-table.start-from-a-search.k.empty-input | empty-input | legal-review-table.start-from-a-search.r.nothing-found |
| legal-review-table.start-from-a-search.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.start-from-a-search.k.part-done | part-done | q.legal-review-table-start-stops-part-way |
| legal-review-table.start-from-a-search.k.call-fails | call-fails | q.legal-review-table-start-stops-part-way |
| legal-review-table.start-from-a-search.k.lands-where | lands-where | legal-review-table.start-from-a-search.r.use-these-documents-table-made |
| legal-review-table.start-from-a-search.k.lost-answer | lost-answer | q.legal-review-table-start-answer-lost |
| legal-review-table.start-from-a-search.k.read-cap | read-cap | legal-review-table.start-from-a-search.r.over-10000-found-no-card |
| legal-review-table.start-from-a-search.k.only-what-they-may-open | only-what-they-may-open | legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open |
| legal-review-table.start-from-a-search.k.search-folder-watched | search-folder-watched | q.legal-review-table-search-folder-is-watched |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.start-from-a-search.t.found | screen.composer.send | I found 59 signed master agreements. (and "I found 233 contracts that end or renew in the next 90 days.", "I found 3 documents with Brightline Hosting.") | N is every signed Repository document the search matched, after the type, counterparty and window, and only documents the person may open; "end or renew" when any found does not renew by itself | legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found | n/a: no code yet |
| legal-review-table.start-from-a-search.t.found-the-folder | screen.composer.send | I found the folder. Its N documents will be checked, and only those that match will be kept. | the named SharePoint or Google Drive folder is opened through the company connection; N counts its files, and only those matching the search become rows once the table is made | legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order | n/a: no code yet |
| legal-review-table.start-from-a-search.t.folder-files-left-out | screen.question-card.option | 12 of the 40 files in the folder matched; the other 28 were left out. | said when the table is made from a named folder: the first number is the rows made, the second the folder's files, the third the files left in the folder and not added | legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order | n/a: no code yet |
| legal-review-table.start-from-a-search.t.not-found | screen.composer.send | I couldn’t find any <…> in the Repository. | nothing matched; the gap names the type, the counterparty and the window searched, and is followed by the ask for documents of legal-review-chat.ask-for-documents.t.which-documents; no card and no table | legal-review-table.start-from-a-search.r.nothing-found | n/a: no code yet |
| legal-review-table.start-from-a-search.t.too-many-found | screen.composer.send | I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates. | more than 10,000 matched; no card shows and no table is made; the way on is a narrower message typed in the same ask box (screen.composer.send) | legal-review-table.start-from-a-search.r.over-10000-found-no-card | n/a: no code yet |
| legal-review-table.start-from-a-search.t.added-n-other-documents | screen.question-card.option | Added N other documents | the card's answer after Choose other documents: N counts the documents sent next, which become the rows in place of those found | legal-review-table.start-from-a-search.r.choose-other-documents | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-search-folder-is-watched
blocks: [legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order, legal-review-row.add-from-chat.r.a-named-folder-is-watched, legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder]
ask: A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match?
options: [yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new (recommended) | yes, but only new files that match the search count | no: a folder found by a search is not watched]
recommended: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new
default_if_no_answer: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-table-search-window-day
blocks: [legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending]
ask: A date window ("in the next 90 days", "next quarter") starts from today. Whose today, and which quarter?
options: [the person's own day in their time zone, and calendar quarters (recommended) | the company's time zone, and its financial quarters]
recommended: the person's own day in their time zone, and calendar quarters
default_if_no_answer: the person's own day in their time zone, and calendar quarters
door: two-way
level: edge
who: [product]
status: open
answer: none
```
