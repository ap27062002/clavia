---
id: legal-review-table.search-for-documents
kind: action
thing: legal-review-table
verb: domain
title: Read words as a Repository search and say what is found
feature: feat.review-table-start.scope.search-the-repository
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-review-chat.send-from-the-create-page]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-review-table.start-from-a-search.k.empty-input -> legal-review-table.search-for-documents.k.empty-input, legal-review-table.start-from-a-search.k.only-what-they-may-open -> legal-review-table.search-for-documents.k.only-what-they-may-open, legal-review-table.start-from-a-search.k.outside -> legal-review-table.search-for-documents.k.outside, legal-review-table.start-from-a-search.k.read-cap -> legal-review-table.search-for-documents.k.read-cap, legal-review-table.start-from-a-search.k.same-time -> legal-review-table.search-for-documents.k.same-time, legal-review-table.start-from-a-search.k.time -> legal-review-table.search-for-documents.k.time, legal-review-table.start-from-a-search.r.chat-named-search-contracts-renewing-jan -> legal-review-table.search-for-documents.r.chat-named-search-contracts-renewing-jan, legal-review-table.start-from-a-search.r.clause-topics-change-control-liability-caps -> legal-review-table.search-for-documents.r.clause-topics-change-control-liability-caps, legal-review-table.start-from-a-search.r.counterparty-counterparty-repository-named-full-word -> legal-review-table.search-for-documents.r.counterparty-counterparty-repository-named-full-word, legal-review-table.start-from-a-search.r.date-window-words-renewing-expiring-ending -> legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending, legal-review-table.start-from-a-search.r.document-type-nda-non-disclosure-confidentiality -> legal-review-table.search-for-documents.r.document-type-nda-non-disclosure-confidentiality, legal-review-table.start-from-a-search.r.nothing-found -> legal-review-table.search-for-documents.r.nothing-found, legal-review-table.start-from-a-search.r.over-10000-found-no-card -> legal-review-table.search-for-documents.r.over-10000-found-no-card, legal-review-table.start-from-a-search.r.reply-found-signed-master-agreements-found -> legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found, legal-review-table.start-from-a-search.r.signed-repository-holds-signed-documents-search -> legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search, legal-review-table.start-from-a-search.r.window-results-ordered-renewal-date-sorted -> legal-review-table.search-for-documents.r.window-results-ordered-renewal-date-sorted, legal-review-table.start-from-a-search.r.words-only-searches-the-repository-first -> legal-review-table.search-for-documents.r.words-only-searches-the-repository-first, legal-review-table.start-from-a-search.x.all-contracts-12400 -> legal-review-table.search-for-documents.x.all-contracts-12400, legal-review-table.start-from-a-search.x.brightline-by-one-word -> legal-review-table.search-for-documents.x.brightline-by-one-word, legal-review-table.start-from-a-search.x.confidentiality-agreements -> legal-review-table.search-for-documents.x.confidentiality-agreements, legal-review-table.start-from-a-search.x.msas-renewing-in-90-days -> legal-review-table.search-for-documents.x.msas-renewing-in-90-days, legal-review-table.start-from-a-search.x.no-kestrel-sows -> legal-review-table.search-for-documents.x.no-kestrel-sows, legal-review-table.start-from-a-search.x.renewals-with-no-window -> legal-review-table.search-for-documents.x.renewals-with-no-window, legal-review-table.start-from-a-search.x.two-topics-kept -> legal-review-table.search-for-documents.x.two-topics-kept, legal-review-table.start-from-a-search.t.found -> legal-review-table.search-for-documents.t.found, legal-review-table.start-from-a-search.t.not-found -> legal-review-table.search-for-documents.t.not-found, legal-review-table.start-from-a-search.t.too-many-found -> legal-review-table.search-for-documents.t.too-many-found]
---

# Read words as a Repository search and say what is found

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-search-for-documents.md](../../answers/legal-review-table-search-for-documents.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-start-from-a-search, this page holds the half of legal-review-table.start-from-a-search that runs when a
Legal person's words are sent with no documents attached: on Home, in a chat, or from the Create page with words only
and no chip (legal-review-chat.send-from-the-create-page starts it). A question asked on the Start in chat page is read
the same way, over every source, by legal-review-table.start-from-a-question. Clavia reads the words as a search
(a type, counterparties, a date window, clause topics), searches the Repository, which holds signed documents
only, names the chat from the search, and says what it found, or that it found nothing, or too many. The question
card that then asks whether to put the found documents in a review table, its two answers, the table made, and a
named SharePoint or Google Drive folder are legal-review-table.start-from-found-documents. Nothing of it is built (`ours: no-code-yet`).
The removed page legal-review-table.start-from-a-search keeps what the whole page said.

## 2. Rules

#### legal-review-table.search-for-documents.r.words-only-searches-the-repository-first · Words only: Clavia finds the documents first, and asks
**When** a Legal person's words ask for work across documents and no documents are attached, **the system shall** search the Repository first, say what it found, and ask before it makes a table (legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card).

```rule
id: legal-review-table.search-for-documents.r.words-only-searches-the-repository-first
ears: event
uses: [legal-repository-document, kind.review-home-message.search-across-documents]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**With words only:** Clavia finds the documents first, in the Repository, and asks before making the table (B2.3)."
```

#### legal-review-table.search-for-documents.r.document-type-nda-non-disclosure-confidentiality · How a document type is read
**When** the words name a kind of document, **the system shall** search for that contract type, reading NDA, non-disclosure and confidentiality agreement as NDAs; DPA and data processing agreement as DPAs; statement of work and SOW; order form; amendment; MSA and master (services) agreement; supplier, services, licence and subscription agreement; renewal order; and every other contract type the company keeps in Settings (kind.legal-repository-type).

```rule
id: legal-review-table.search-for-documents.r.document-type-nda-non-disclosure-confidentiality
ears: event
uses: [kind.legal-repository-type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.confidentiality-agreements]
sources:
  - pm:request-2026-11-30-review-tables.md "**Document type:** NDA, non-disclosure, confidentiality agreement → NDAs; DPA, data processing agreement → DPAs; statement of work, SOW; order form; amendment; MSA, master (services) agreement; supplier, services, licence, subscription agreement; renewal order — and every contract type the company keeps in Settings."
```

#### legal-review-table.search-for-documents.r.counterparty-counterparty-repository-named-full-word · How a counterparty is read
**When** the words name a counterparty in the Repository in full, or by a word that starts exactly one counterparty's name, **the system shall** search for that counterparty's documents ("Brightline" finds Brightline Hosting); a word that starts two or more names, or none, is not read as a counterparty.

```rule
id: legal-review-table.search-for-documents.r.counterparty-counterparty-repository-named-full-word
ears: event
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.brightline-by-one-word]
sources:
  - pm:request-2026-11-30-review-tables.md "**Counterparty:** a counterparty in the Repository named in full, or by a word that starts exactly one counterparty's name"
```

#### legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending · How a date window is read
**When** the words are about renewing, expiring, ending or being due, **the system shall** read a date window from them ("in the next 90 days", "within 6 months", "between January and June 2027", "in March", "next year", "this year", "in 2027", "next month", "next quarter", and "soon" as 90 days), and shall read "renewals" or "expiring" with no window as the next 90 days and say so in the reply; a window counts from the asker's own day in their time zone, and a quarter is a calendar quarter.

```rule
id: legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending
ears: event
uses: [legal-repository-document]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days, legal-review-table.search-for-documents.x.renewals-with-no-window]
sources:
  - pm:request-2026-11-30-review-tables.md "**Date window** (when the words are about renewing, expiring, ending or being due):"
  - pm:request-2026-11-30-review-tables.md "means the next 90 days, and the reply says so."
```

"Today" for a window is the person's own day in their time zone, and a quarter is a calendar quarter, as the rest
of the chat does: group 4's answer (q.legal-review-table-search-window-day).

#### legal-review-table.search-for-documents.r.clause-topics-change-control-liability-caps · Clause topics are kept as what to find
**When** the words name clause topics ("change of control", "liability caps", "termination rights"), **the system shall** keep every one of them as what to find for the first columns (legal-review-column.add-first-columns-from-the-request), alongside any search words, and never keep one topic in place of the whole request.

```rule
id: legal-review-table.search-for-documents.r.clause-topics-change-control-liability-caps
ears: event
uses: [legal-review-column.add-first-columns-from-the-request]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.two-topics-kept]
sources:
  - pm:request-2026-11-30-review-tables.md "are kept as **what to find** for the columns (B3.1), alongside any search words. Every topic in the request is kept."
```

The prototype replaced a whole request with its change-of-control part; that fault is not copied
(legal-review-table.r.the-request-wins-over-the-prototype).

#### legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search · A Repository search is over signed documents
**The system shall** treat every Repository search as a search over signed documents, because the Repository holds signed documents only, and say "signed" in the reply where the words name a type.

```rule
id: legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search
ears: ubiquitous
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**Signed:** the Repository holds signed documents, so a search there is always over signed documents."
```

#### legal-review-table.search-for-documents.r.window-results-ordered-renewal-date-sorted · With a window, what is found is ordered by renewal date
**When** a search has a date window, **the system shall** order what it found by renewal date, soonest first, and say "Sorted them by renewal date, soonest first."; the rows of the table it makes keep that order.

```rule
id: legal-review-table.search-for-documents.r.window-results-ordered-renewal-date-sorted
ears: event
uses: [legal-review-row.f.position]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "With a window, results are ordered by renewal date ("
```

#### legal-review-table.search-for-documents.r.chat-named-search-contracts-renewing-jan · The chat is named from the search
**When** Clavia searches from a chat that has no name yet, **the system shall** name the chat from the search ("Contracts renewing Jan–Jun 2027", "NDAs renewing in the next 90 days", "Signed DPAs", "Brightline Hosting contracts", "All contracts"), and shall say "contracts" in the reply when the person said contracts and "documents" otherwise.

```rule
id: legal-review-table.search-for-documents.r.chat-named-search-contracts-renewing-jan
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat is named from the search:"
  - pm:request-2026-11-30-review-tables.md "The reply says"
```

The table made from the search takes that name first (legal-review-table.r.clavia-names-the-table-in-this-order).

#### legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found · The reply says how many were found
**When** a search finds documents, **the system shall** say how many it found and what they are (legal-review-table.search-for-documents.t.found), using "end or renew" when any document found does not renew by itself.

```rule
id: legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found
ears: event
uses: [legal-repository-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "The verb is"
  - pm:request-2026-11-30-review-tables.md "when any found does not renew by itself."
```

#### legal-review-table.search-for-documents.r.nothing-found · Nothing found: Clavia says so and asks for documents
**If** a search finds no document, **then the system shall** say legal-review-table.search-for-documents.t.not-found, naming the type, the counterparty and the window searched, then ask for the documents as B2.1 row 10 does (legal-review-chat.ask-for-documents), show no card and make no table.

```rule
id: legal-review-table.search-for-documents.r.nothing-found
ears: unwanted
uses: [legal-review-chat.ask-for-documents]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.no-kestrel-sows, legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "plus the line of B2.1 row 10."
```

#### legal-review-table.search-for-documents.r.over-10000-found-no-card · Over 10,000 found: no card, narrow it
**If** a search finds more than 10,000 documents, **then the system shall** say legal-review-table.search-for-documents.t.too-many-found with the number found, show no card and make no table (legal-review-table.r.at-most-10000-documents).

```rule
id: legal-review-table.search-for-documents.r.over-10000-found-no-card
ears: unwanted
uses: [legal-review-table.r.at-most-10000-documents]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.all-contracts-12400, legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "Over 10,000 found:"
  - pm:request-2026-11-30-review-tables.md "Narrow it by type, counterparty or dates."
```

Exactly 10,000 still gets the card. The count is of every document the search matched, not of a first
page of them.

## 3. Examples

```example
id: legal-review-table.search-for-documents.x.msas-renewing-in-90-days
rules: [legal-review-table.search-for-documents.r.words-only-searches-the-repository-first, legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending, legal-review-table.search-for-documents.r.signed-repository-holds-signed-documents-search, legal-review-table.search-for-documents.r.window-results-ordered-renewal-date-sorted, legal-review-table.search-for-documents.r.chat-named-search-contracts-renewing-jan, legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found, legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card, legal-review-table.start-from-found-documents.r.use-these-documents, legal-review-table.start-from-found-documents.r.use-these-documents-table-made, legal-review-table.search-for-documents.r.nothing-found, legal-review-table.search-for-documents.r.over-10000-found-no-card]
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
id: legal-review-table.search-for-documents.x.confidentiality-agreements
rules: [legal-review-table.search-for-documents.r.document-type-nda-non-disclosure-confidentiality]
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
id: legal-review-table.search-for-documents.x.brightline-by-one-word
rules: [legal-review-table.search-for-documents.r.counterparty-counterparty-repository-named-full-word]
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
id: legal-review-table.search-for-documents.x.renewals-with-no-window
rules: [legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending]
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
id: legal-review-table.search-for-documents.x.two-topics-kept
rules: [legal-review-table.search-for-documents.r.clause-topics-change-control-liability-caps]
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
id: legal-review-table.search-for-documents.x.no-kestrel-sows
rules: [legal-review-table.search-for-documents.r.nothing-found]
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
id: legal-review-table.search-for-documents.x.all-contracts-12400
rules: [legal-review-table.search-for-documents.r.over-10000-found-no-card]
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
None: a search only reads; the table, and the chat link it sets, are made by legal-review-table.start-from-found-documents.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.search-for-documents~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a search makes no table, so it has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-11-30-review-tables.md "**Use these documents:** the table is made (B2.7)." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.search-for-documents.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.search-for-documents.k.copy | copy | n/a: a search makes no table; copying a table is legal-review-table.duplicate |
| legal-review-table.search-for-documents.k.who-may | who-may | legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card |
| legal-review-table.search-for-documents.k.outside | outside | n/a: a search only reads (the Repository, or a named folder through the company connection) and sends or changes nothing outside the app |
| legal-review-table.search-for-documents.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.search-for-documents.k.time | time | legal-review-table.search-for-documents.x.renewals-with-no-window |
| legal-review-table.search-for-documents.k.empty-input | empty-input | legal-review-table.search-for-documents.r.nothing-found |
| legal-review-table.search-for-documents.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.search-for-documents.k.read-cap | read-cap | legal-review-table.search-for-documents.r.over-10000-found-no-card |
| legal-review-table.search-for-documents.k.only-what-they-may-open | only-what-they-may-open | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.search-for-documents.t.found | screen.composer.send | I found 59 signed master agreements. (and "I found 233 contracts that end or renew in the next 90 days.", "I found 3 documents with Brightline Hosting.") | N is every signed Repository document the search matched, after the type, counterparty and window, and only documents the person may open; "end or renew" when any found does not renew by itself | legal-review-table.search-for-documents.r.reply-found-signed-master-agreements-found | n/a: no code yet |
| legal-review-table.search-for-documents.t.not-found | screen.composer.send | I couldn’t find any <…> in the Repository. | nothing matched; the gap names the type, the counterparty and the window searched, and is followed by the ask for documents of legal-review-chat.ask-for-documents.t.which-documents; no card and no table | legal-review-table.search-for-documents.r.nothing-found | n/a: no code yet |
| legal-review-table.search-for-documents.t.too-many-found | screen.composer.send | I found 12,400 documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates. | more than 10,000 matched; no card shows and no table is made; the way on is a narrower message typed in the same ask box (screen.composer.send) | legal-review-table.search-for-documents.r.over-10000-found-no-card | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-search-window-day
blocks: [legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending]
ask: A date window ("in the next 90 days", "next quarter") starts from today. Whose today, and which quarter?
options: [the person's own day in their time zone, and calendar quarters (recommended) | the company's time zone, and its financial quarters]
recommended: the person's own day in their time zone, and calendar quarters
default_if_no_answer: the person's own day in their time zone, and calendar quarters
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: the person's own day in their time zone, and calendar quarters, carried into legal-review-table.search-for-documents.r.date-window-words-renewing-expiring-ending
```
