---
id: book.answer-legal-review-table-start-from-a-search
kind: generated
title: What happens when someone does this: Search the Repository and put what is found in a review table
status: generated
---

# What happens when: Search the Repository and put what is found in a review table

Action `legal-review-table.start-from-a-search`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/start-from-a-search.md](../part-10-review-tables/legal-review-table/start-from-a-search.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables; the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables; the Put these documents in a review table? (Put this document in a review table? for one; Use the documents you added earlier? when attached earlier) — when a search found documents; Use these documents (Recommended), Choose other documents; needed, fixed kind on Every question card Clavia asks with in Review tables; the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording; the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording; the action Send from the Create page, which opens a new chat for the table.
- **Where the code starts it:** `screen.question-card.option`.
- **Its own rules:** 16 (16 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-10-review-tables/legal-review-table/start-from-a-search.md](../part-10-review-tables/legal-review-table/start-from-a-search.md))

## 2. Rules it follows

#### legal-review-table.start-from-a-search.r.words-only-searches-the-repository-first · Words only: Clavia finds the documents first, and asks
**When** a Legal person's words ask for work across documents and no documents are attached, **the system shall** search the Repository first, say what it found, and ask before it makes a table (legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card).
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.document-type-nda-non-disclosure-confidentiality · How a document type is read
**When** the words name a kind of document, **the system shall** search for that contract type, reading NDA, non-disclosure and confidentiality agreement as NDAs; DPA and data processing agreement as DPAs; statement of work and SOW; order form; amendment; MSA and master (services) agreement; supplier, services, licence and subscription agreement; renewal order; and every other contract type the company keeps in Settings (kind.legal-repository-type).
- Status: decided.
- Example legal-review-table.start-from-a-search.x.confidentiality-agreements: Given the Repository holds 31 signed NDAs; one of the company's own types in Settings is "Reseller agreement", with 4 signed. When Grace sends "all our confidentiality agreements", and then, in a new chat, "reseller agreements". Then the first search finds the 31 NDAs ("I found 31 signed NDAs."); the second finds the 4 reseller agreements; read back: Grace picks Use these documents on the first card; the table's Documents cell on the list reads 31.

#### legal-review-table.start-from-a-search.r.counterparty-counterparty-repository-named-full-word · How a counterparty is read
**When** the words name a counterparty in the Repository in full, or by a word that starts exactly one counterparty's name, **the system shall** search for that counterparty's documents ("Brightline" finds Brightline Hosting); a word that starts two or more names, or none, is not read as a counterparty.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.brightline-by-one-word: Given the Repository's counterparties include Brightline Hosting, Kestrel Freight and Kestrel Foods. When Grace sends "Brightline contracts", and then "Kestrel contracts". Then the first finds Brightline Hosting's 3 documents ("I found 3 documents with Brightline Hosting."); "Kestrel" starts two names, so it is not read as one counterparty; read back: Grace picks Use these documents for Brightline; the table "Brightline Hosting contracts" lists 3 rows.

#### legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending · How a date window is read
**When** the words are about renewing, expiring, ending or being due, **the system shall** read a date window from them ("in the next 90 days", "within 6 months", "between January and June 2027", "in March", "next year", "this year", "in 2027", "next month", "next quarter", and "soon" as 90 days), and shall read "renewals" or "expiring" with no window as the next 90 days and say so in the reply.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).
- Example legal-review-table.start-from-a-search.x.renewals-with-no-window: Given today is 30 Nov 2026 for Grace. When she sends "show me supplier renewals". Then the search covers 30 Nov 2026 to 28 Feb 2027, the next 90 days; the reply says it looked at the next 90 days; read back: Grace picks Use these documents; every row's renewal falls before 1 Mar 2027.

#### legal-review-table.start-from-a-search.r.clause-topics-change-control-liability-caps · Clause topics are kept as what to find
**When** the words name clause topics ("change of control", "liability caps", "termination rights"), **the system shall** keep every one of them as what to find for the first columns (legal-review-column.add-first-columns), alongside any search words, and never keep one topic in place of the whole request.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.two-topics-kept: Given the Repository holds 12 signed supplier agreements. When Grace sends "change of control and liability caps in our supplier agreements". Then the search finds the 12 supplier agreements; after Use these documents, the table gets both a Change of control and a Liability cap column, not only one; read back: Grace reopens the table from the list; it shows both columns.

#### legal-review-table.start-from-a-search.r.signed-repository-holds-signed-documents-search · A Repository search is over signed documents
**The system shall** treat every Repository search as a search over signed documents, because the Repository holds signed documents only, and say "signed" in the reply where the words name a type.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.window-results-ordered-renewal-date-sorted · With a window, what is found is ordered by renewal date
**When** a search has a date window, **the system shall** order what it found by renewal date, soonest first, and say "Sorted them by renewal date, soonest first."; the rows of the table it makes keep that order.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order · A named SharePoint or Google Drive folder is opened and checked
**When** the words name a SharePoint or Google Drive folder ("our order forms in Google Drive"), **the system shall** open that folder through the company connection, say legal-review-table.start-from-a-search.t.found-the-folder, and, when the table is made, make rows only of the files that match the search, leave the rest out and say how many it left out (legal-review-table.start-from-a-search.t.folder-files-left-out).
- Status: decided; open: q.legal-review-table-search-folder-is-watched.
- Example legal-review-table.start-from-a-search.x.order-forms-in-google-drive: Given the company's Google Drive connection is set up; the folder Commercial / Order forms holds 40 files, 12 of them order forms renewing in 2027. When Grace sends "our order forms in Google Drive that renew in 2027" and picks Use these documents. Then Clavia says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."; the table has 12 rows, and Clavia says "12 of the 40 files in the folder matched; the other 28 were left out."; read back: Grace reopens the table; it still has 12 rows.

#### legal-review-table.start-from-a-search.r.chat-named-search-contracts-renewing-jan · The chat is named from the search
**When** Clavia searches from a chat that has no name yet, **the system shall** name the chat from the search ("Contracts renewing Jan–Jun 2027", "NDAs renewing in the next 90 days", "Signed DPAs", "Brightline Hosting contracts", "All contracts"), and shall say "contracts" in the reply when the person said contracts and "documents" otherwise.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found · The reply says how many were found
**When** a search finds documents, **the system shall** say how many it found and what they are (legal-review-table.start-from-a-search.t.found), using "end or renew" when any document found does not renew by itself.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card · A Legal person is asked on the card; a Non-legal person never is
**When** a search finds documents for a Legal person, **the system shall** ask on the question card "Put these documents in a review table?" ("Put this document in a review table?" for one; "Use the documents you added earlier?" when they were attached earlier in this chat), showing "<N> documents" and where they are from ("Repository", "SharePoint · <folder>" such as "SharePoint · Legal / NDAs", "Google Drive · <folder>" such as "Google Drive · Commercial / Renewals 2027", or "Your computer"), one line per source when there are several.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).
- Example legal-review-table.start-from-a-search.x.priya-is-not-asked: Given Priya is a Non-legal Senior; the documents she may open include 5 supplier contracts. When she sends "compare our 5 supplier contracts on liability". Then no "Put these documents in a review table?" card shows and no table is made; Clavia answers in the chat itself (legal-review-chat.answer-a-non-legal-person); a table-making call sent for Priya straight to the server is refused.

#### legal-review-table.start-from-a-search.r.use-these-documents · Use these documents is the recommended answer
**The system shall** offer on the card Use these documents, marked Recommended and selected first, then Choose other documents, and no other option.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.choose-other-documents · Choose other documents opens the + menu and keeps the request
**When** the person answers Choose other documents, **the system shall** open the ask box's + menu, carry the same request on to the next documents sent, and show the card's answer as "Added N other documents" once they are sent.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.chooses-other-documents: Given Clavia found 59 signed MSAs for Grace and the card asks "Put these documents in a review table?". When she picks Choose other documents, then uploads 4 MSAs of her own and sends them. Then the + menu opened when she picked it; the card's answer reads "Added 4 other documents", and the table is made with her 4 rows, not the 59; read back: the list's Documents cell for the new table reads 4.

#### legal-review-table.start-from-a-search.r.use-these-documents-table-made · Use these documents makes the table
**When** the person answers Use these documents, **the system shall** make the table from the documents found, in the order found, owned by the person who asked, Active, restricted and shared with nobody yet, in this chat, as legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens says, each row a link to its Repository document.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.nothing-found · Nothing found: Clavia says so and asks for documents
**If** a search finds no document, **then the system shall** say legal-review-table.start-from-a-search.t.not-found, naming the type, the counterparty and the window searched, then ask for the documents as B2.1 row 10 does (legal-review-chat.ask-for-documents), show no card and make no table.
- Status: decided.
- Example legal-review-table.start-from-a-search.x.no-kestrel-sows: Given the Repository holds no statement of work with Kestrel Freight. When Grace sends "Kestrel Freight SOWs that renew next year". Then Clavia says "I couldn’t find any SOWs with Kestrel Freight that renew next year in the Repository." and asks which documents she would like to review; no card shows, and no table is made.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

#### legal-review-table.start-from-a-search.r.over-10000-found-no-card · Over 10,000 found: no card, narrow it
**If** a search finds more than 10,000 documents, **then the system shall** say legal-review-table.start-from-a-search.t.too-many-found with the number found, show no card and make no table (legal-review-table.r.at-most-10000-documents).
- Status: decided.
- Example legal-review-table.start-from-a-search.x.all-contracts-12400: Given the Repository holds 12,400 signed documents. When Grace sends "all our contracts". Then Clavia says "I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates."; no card shows, and no table is made.
- Example legal-review-table.start-from-a-search.x.msas-renewing-in-90-days: Given Grace, a Legal Senior, is on Home; the Repository holds 59 signed MSAs, 7 of them renewing in the next 90 days, one of which ends without renewing. When she sends "Which MSAs renew in the next 90 days?". Then the chat is named "MSAs renewing in the next 90 days"; Clavia says "I found 7 signed master agreements that end or renew in the next 90 days." and "Sorted them by renewal date, soonest first."; the card asks "Put these documents in a review table?", showing "7 documents" and "Repository", with Use these documents (Recommended) selected; she presses Enter: the table "MSAs renewing in the next 90 days" opens beside the chat with 7 rows, soonest renewal first; Grace owns it and it is Active; read back: Grace opens Review Tables; the table is listed with Documents 7 and Owner Grace (You).

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **keep**. The chat the search was asked in holds the table from now on and shows its card; its name, given from the search, stays.
  - Rule [legal-review-table.start-from-a-search.r.use-these-documents-table-made](../part-10-review-tables/legal-review-table/start-from-a-search.md) · Use these documents makes the table (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A new table has no assigned rows.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) (kind.review-home-message.search-across-documents): the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.search-across-documents](../part-10-review-tables/kinds-review-home-message.md).
- Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed (kind.review-table-card.add-these-or-start-a-new-table): the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.add-these-or-start-a-new-table](../part-10-review-tables/kinds-review-table-card.md).
- Put these documents in a review table? (Put this document in a review table? for one; Use the documents you added earlier? when attached earlier) — when a search found documents; Use these documents (Recommended), Choose other documents; needed, fixed (kind.review-table-card.put-these-documents-in-a-review-table): the Put these documents in a review table? (Put this document in a review table? for one; Use the documents you added earlier? when attached earlier) — when a search found documents; Use these documents (Recommended), Choose other documents; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.put-these-documents-in-a-review-table](../part-10-review-tables/kinds-review-table-card.md).
- Searching the Repository… / Searched the Repository: <what> · N results, or No results (kind.review-thoughts-step.searched-the-repository): the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.searched-the-repository](../part-10-review-tables/kinds-review-thoughts-step.md).
- Sorted them by renewal date, soonest first. (kind.review-thoughts-step.sorted-by-renewal-date): the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.sorted-by-renewal-date](../part-10-review-tables/kinds-review-thoughts-step.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left?
- **copy**: n/a, a search makes a new table; copying a table is legal-review-table.duplicate.
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- **empty-input**: [legal-review-table.start-from-a-search.r.nothing-found](../part-10-review-tables/legal-review-table/start-from-a-search.md) · Nothing found: Clavia says so and asks for documents (decided).
- **lands-where**: [legal-review-table.start-from-a-search.r.use-these-documents-table-made](../part-10-review-tables/legal-review-table/start-from-a-search.md) · Use these documents makes the table (decided).
- **lost-answer**: [q.legal-review-table-start-answer-lost](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again?
- **only-what-they-may-open**: [legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add.md) · The picker lists only what the person may open (decided).
- **outside**: n/a, a search only reads (the Repository, or a named folder through the company connection) and sends or changes nothing outside the app.
- **part-done**: [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left?
- **read-cap**: [legal-review-table.start-from-a-search.r.over-10000-found-no-card](../part-10-review-tables/legal-review-table/start-from-a-search.md) · Over 10,000 found: no card, narrow it (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **search-folder-watched**: [q.legal-review-table-search-folder-is-watched](../part-10-review-tables/legal-review-table/start-from-a-search.md). Open question: A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-table.start-from-a-search.x.renewals-with-no-window](../part-10-review-tables/legal-review-table/start-from-a-search.md). Given today is 30 Nov 2026 for Grace. When she sends "show me supplier renewals". Then the search covers 30 Nov 2026 to 28 Feb 2027, the next 90 days; the reply says it looked at the next 90 days; read back: Grace picks Use these documents; every row's renewal falls before 1 Mar 2027.
- **who-may**: [legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card](../part-10-review-tables/legal-review-table/start-from-a-search.md) · A Legal person is asked on the card; a Non-legal person never is (decided).

## 8. Where the screen says something else

- screen.composer.send shows: I found 59 signed master agreements. (and "I found 233 contracts that end or renew in the next 90 days.", "I found 3 documents with Brightline Hosting."). What really happens: N is every signed Repository document the search matched, after the type, counterparty and window, and only documents the person may open; "end or renew" when any found does not renew by itself (rule [legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found](../part-10-review-tables/legal-review-table/start-from-a-search.md)).
- screen.composer.send shows: I found the folder. Its N documents will be checked, and only those that match will be kept.. What really happens: the named SharePoint or Google Drive folder is opened through the company connection; N counts its files, and only those matching the search become rows once the table is made (rule [legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order](../part-10-review-tables/legal-review-table/start-from-a-search.md)).
- screen.question-card.option shows: 12 of the 40 files in the folder matched; the other 28 were left out.. What really happens: said when the table is made from a named folder: the first number is the rows made, the second the folder's files, the third the files left in the folder and not added (rule [legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order](../part-10-review-tables/legal-review-table/start-from-a-search.md)).
- screen.composer.send shows: I couldn’t find any <…> in the Repository.. What really happens: nothing matched; the gap names the type, the counterparty and the window searched, and is followed by the ask for documents of legal-review-chat.ask-for-documents.t.which-documents; no card and no table (rule [legal-review-table.start-from-a-search.r.nothing-found](../part-10-review-tables/legal-review-table/start-from-a-search.md)).
- screen.composer.send shows: I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates.. What really happens: more than 10,000 matched; no card shows and no table is made; the way on is a narrower message typed in the same ask box (screen.composer.send) (rule [legal-review-table.start-from-a-search.r.over-10000-found-no-card](../part-10-review-tables/legal-review-table/start-from-a-search.md)).
- screen.question-card.option shows: Added N other documents. What really happens: the card's answer after Choose other documents: N counts the documents sent next, which become the rows in place of those found (rule [legal-review-table.start-from-a-search.r.choose-other-documents](../part-10-review-tables/legal-review-table/start-from-a-search.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- [legal-review-row.add.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add.md) · The picker lists only what the person may open (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? If no answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row.
- [q.legal-review-table-search-folder-is-watched](../part-10-review-tables/legal-review-table/start-from-a-search.md) (two-way door, open): A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match? If no answer: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new.
- [q.legal-review-table-search-window-day](../part-10-review-tables/legal-review-table/start-from-a-search.md) (two-way door, open): A date window ("in the next 90 days", "next quarter") starts from today. Whose today, and which quarter? If no answer: the person's own day in their time zone, and calendar quarters.
- [q.legal-review-table-start-answer-lost](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, open): The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again? If no answer: Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again.
- [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, open): Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left? If no answer: the table stays with what was added, and Clavia says what failed and offers to try that step again.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
