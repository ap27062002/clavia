---
id: book.answer-legal-review-table-search-for-documents
kind: generated
title: What happens when someone does this: Read words as a Repository search and say what is found
status: generated
---

# What happens when: Read words as a Repository search and say what is found

Action `legal-review-table.search-for-documents`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/search-for-documents.md](../part-10-review-tables/legal-review-table/search-for-documents.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables; the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording; the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording; the action Send from the Create page, which opens a new chat for the table.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Since chg.2026-11-30.split-start-from-a-search, this page holds the half of legal-review-table.start-from-a-search that runs when a
Legal person's words are sent with no documents attached: on Home, in a chat, or from the Create page's Start in
chat with words only (legal-review-chat.send-from-the-create-page starts it). Clavia reads the words as a search
(a type, counterparties, a date window, clause topics), searches the Repository, which holds signed documents
only, names the chat from the search, and says what it found, or that it found nothing, or too many. The question
card that then asks whether to put the found documents in a review table, its two answers, the table made, and a
named SharePoint or Google Drive folder are legal-review-table.start-from-found-documents. Nothing of it is built (`ours: no-code-yet`).
The removed page legal-review-table.start-from-a-search keeps what the whole page said.

(from [part-10-review-tables/legal-review-table/search-for-documents.md](../part-10-review-tables/legal-review-table/search-for-documents.md))

## 2. Rules it follows

#### legal-review-table.search-for-documents.r.words-only-searches-the-repository-first · Words only: Clavia finds the documents first, and asks
**When** a Legal person's words ask for work across documents and no documents are attached, **the system shall** search the Repository first, say what it found, and ask before it makes a table (legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card).
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.document-type-nda-non-disclosure-confidentiality · How a document type is read
**When** the words name a kind of document, **the system shall** search for that contract type, reading NDA, non-disclosure and confidentiality agreement as NDAs; DPA and data processing agreement as DPAs; statement of work and SOW; order form; amendment; MSA and master (services) agreement; supplier, services, licence and subscription agreement; renewal order; and every other contract type the company keeps in Settings (kind.legal-repository-type).
- Status: decided.
- Example legal-review-table.search-for-documents.x.confidentiality-agreements: Given the Repository holds 31 signed NDAs; one of the company's own types in Settings is "Reseller agreement", with 4 signed. When Grace sends "all our confidentiality agreements", and then, in a new chat, "reseller agreements". Then the first search finds the 31 NDAs ("I found 31 signed NDAs."); the second finds the 4 reseller agreements; read back: Grace picks Use these documents on the first card; the table's Documents cell on the list reads 31.

#### legal-review-table.search-for-documents.r.counterparty-counterparty-repository-named-full-word · How a counterparty is read
**When** the words name a counterparty in the Repository in full, or by a word that starts exactly one counterparty's name, **the system shall** search for that counterparty's documents ("Brightline" finds Brightline Hosting); a word that starts two or more names, or none, is not read as a counterparty.
- Status: decided.
- Example legal-review-table.search-for-documents.x.brightline-by-one-word: Given the Repository's counterparties include Brightline Hosting, Kestrel Freight and Kestrel Foods. When Grace sends "Brightline contracts", and then "Kestrel contracts". Then the first finds Brightline Hosting's 3 documents ("I found 3 documents with Brightline Hosting."); "Kestrel" starts two names, so it is not read as one counterparty; read back: Grace picks Use these documents for Brightline; the table "Brightline Hosting contracts" lists 3 rows.

#### legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending · How a date window is read
**When** the words are about renewing, expiring, ending or being due, **the system shall** read a date window from them ("in the next 90 days", "within 6 months", "between January and June 2027", "in March", "next year", "this year", "in 2027", "next month", "next quarter", and "soon" as 90 days), and shall read "renewals" or "expiring" with no window as the next 90 days and say so in the reply.
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).
- Example legal-review-table.search-for-documents.x.renewals-with-no-window: Given today is 30 Nov 2026 for Grace. When she sends "show me supplier renewals". Then the search covers 30 Nov 2026 to 28 Feb 2027, the next 90 days; the reply says it looked at the next 90 days; read back: Grace picks Use these documents; every row's renewal falls before 1 Mar 2027.

#### legal-review-table.search-for-documents.r.clause-topics-change-control-liability-caps · Clause topics are kept as what to find
**When** the words name clause topics ("change of control", "liability caps", "termination rights"), **the system shall** keep every one of them as what to find for the first columns (legal-review-column.add-first-columns-from-the-request), alongside any search words, and never keep one topic in place of the whole request.
- Status: decided.
- Example legal-review-table.search-for-documents.x.two-topics-kept: Given the Repository holds 12 signed supplier agreements. When Grace sends "change of control and liability caps in our supplier agreements". Then the search finds the 12 supplier agreements; after Use these documents, the table gets both a Change of control and a Liability cap column, not only one; read back: Grace reopens the table from the list; it shows both columns.

#### legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search · A Repository search is over signed documents
**The system shall** treat every Repository search as a search over signed documents, because the Repository holds signed documents only, and say "signed" in the reply where the words name a type.
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.window-results-ordered-renewal-date-sorted · With a window, what is found is ordered by renewal date
**When** a search has a date window, **the system shall** order what it found by renewal date, soonest first, and say "Sorted them by renewal date, soonest first."; the rows of the table it makes keep that order.
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.chat-named-search-contracts-renewing-jan · The chat is named from the search
**When** Clavia searches from a chat that has no name yet, **the system shall** name the chat from the search ("Contracts renewing Jan–Jun 2027", "NDAs renewing in the next 90 days", "Signed DPAs", "Brightline Hosting contracts", "All contracts"), and shall say "contracts" in the reply when the person said contracts and "documents" otherwise.
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found · The reply says how many were found
**When** a search finds documents, **the system shall** say how many it found and what they are (legal-review-table.search-for-documents.t.found), using "end or renew" when any document found does not renew by itself.
- Status: decided.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.nothing-found · Nothing found: Clavia says so and asks for documents
**If** a search finds no document, **then the system shall** say legal-review-table.search-for-documents.t.not-found, naming the type, the counterparty and the window searched, then ask for the documents as B2.1 row 10 does (legal-review-chat.ask-for-documents), show no card and make no table.
- Status: decided.
- Example legal-review-table.search-for-documents.x.no-kestrel-sows: Given the Repository holds no statement of work with Kestrel Freight. When Grace sends "Kestrel Freight SOWs that renew next year". Then Clavia says "I couldn’t find any SOWs with Kestrel Freight that renew next year in the Repository." and asks which documents she would like to review; no card shows, and no table is made.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.search-for-documents.r.over-10000-found-no-card · Over 10,000 found: no card, narrow it
**If** a search finds more than 10,000 documents, **then the system shall** say legal-review-table.search-for-documents.t.too-many-found with the number found, show no card and make no table (legal-review-table.r.at-most-10000-documents).
- Status: decided.
- Example legal-review-table.search-for-documents.x.all-contracts-12400: Given the Repository holds 12,400 signed documents. When Grace sends "all our contracts". Then Clavia says "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates."; no card shows, and no table is made.
- Example legal-review-table.search-for-documents.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A search makes no table, so it has no assigned rows.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) (kind.review-home-message.search-across-documents): the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.search-across-documents](../part-10-review-tables/kinds-review-home-message.md).
- Searching the Repository… / Searched the Repository: <what> · N results, or No results (kind.review-thoughts-step.searched-the-repository): the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.searched-the-repository](../part-10-review-tables/kinds-review-thoughts-step.md).
- Sorted them by renewal date, soonest first. (kind.review-thoughts-step.sorted-by-renewal-date): the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.sorted-by-renewal-date](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a search makes no table; copying a table is legal-review-table.duplicate.
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- **empty-input**: [legal-review-table.search-for-documents.r.nothing-found](../part-10-review-tables/legal-review-table/search-for-documents.md) · Nothing found: Clavia says so and asks for documents (decided).
- **only-what-they-may-open**: [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker lists only what the person may open (decided).
- **outside**: n/a, a search only reads (the Repository, or a named folder through the company connection) and sends or changes nothing outside the app.
- **read-cap**: [legal-review-table.search-for-documents.r.over-10000-found-no-card](../part-10-review-tables/legal-review-table/search-for-documents.md) · Over 10,000 found: no card, narrow it (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-table.search-for-documents.x.renewals-with-no-window](../part-10-review-tables/legal-review-table/search-for-documents.md). Given today is 30 Nov 2026 for Grace. When she sends "show me supplier renewals". Then the search covers 30 Nov 2026 to 28 Feb 2027, the next 90 days; the reply says it looked at the next 90 days; read back: Grace picks Use these documents; every row's renewal falls before 1 Mar 2027.
- **who-may**: [legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card](../part-10-review-tables/legal-review-table/start-from-found-documents.md) · A Legal person is asked on the card; a Non-legal person never is (decided).

## 8. Where the screen says something else

- screen.composer.send shows: I found 59 signed master agreements. (and "I found 233 contracts that end or renew in the next 90 days.", "I found 3 documents with Brightline Hosting."). What really happens: N is every signed Repository document the search matched, after the type, counterparty and window, and only documents the person may open; "end or renew" when any found does not renew by itself (rule [legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found](../part-10-review-tables/legal-review-table/search-for-documents.md)).
- screen.composer.send shows: I couldn’t find any <…> in the Repository.. What really happens: nothing matched; the gap names the type, the counterparty and the window searched, and is followed by the ask for documents of legal-review-chat.ask-for-documents.t.which-documents; no card and no table (rule [legal-review-table.search-for-documents.r.nothing-found](../part-10-review-tables/legal-review-table/search-for-documents.md)).
- screen.composer.send shows: I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates.. What really happens: more than 10,000 matched; no card shows and no table is made; the way on is a narrower message typed in the same ask box (screen.composer.send) (rule [legal-review-table.search-for-documents.r.over-10000-found-no-card](../part-10-review-tables/legal-review-table/search-for-documents.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker lists only what the person may open (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card](../part-10-review-tables/legal-review-table/start-from-found-documents.md) · A Legal person is asked on the card; a Non-legal person never is (decided).

## 10. Open questions on the way

- [q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? If no answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row.
- [q.legal-review-table-search-window-day](../part-10-review-tables/legal-review-table/search-for-documents.md) (two-way door, open): A date window ("in the next 90 days", "next quarter") starts from today. Whose today, and which quarter? If no answer: the person's own day in their time zone, and calendar quarters.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
