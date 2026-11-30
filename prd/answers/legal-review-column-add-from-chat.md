---
id: book.answer-legal-review-column-add-from-chat
kind: generated
title: What happens when someone does this: Add columns asked for by name in the table's chat
status: generated
---

# What happens when: Add columns asked for by name in the table's chat

Action `legal-review-column.add-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add-from-chat.md](../part-10-review-tables/legal-review-column/add-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers kind on How a change by chat is done, at once with Undo or after a confirm card; the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs; the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs; the Renewing automatically → Auto-renews (Pick list, one: Yes / No) kind on Which columns a topic or question needs; the Change of control, acquisition, merger → Change of control (Pick list, one: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs; the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs; the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs; the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs; the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs; the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs; the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs; the Our side (buyer or seller) → Our side (Pick list, one: Buyer / Seller) kind on Which columns a topic or question needs; the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs; the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs; the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs; the Signed by both → Signed by both (Pick list, one: Yes / No) kind on Which columns a topic or question needs; the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs; the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs; the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Pick list, one: Us only / Either party / Neither) kind on Which columns a topic or question needs; the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table; the Added a column: <name> kind on The Thoughts steps of a review-table turn, and their wording; the Adding columns… / Added columns: <names> · N columns kind on The Thoughts steps of a review-table turn, and their wording; the action Press a follow-up under a reply, which sends it as your own message about its own output.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In a table's chat, "add / create / include a <name> column [for <topic>]" or "add columns for liability
cap and termination for convenience" adds those columns at once and reads every document for them, with
no card and no preview, since they were asked for by name; a suggestion under a reply that would add a
column does the same (chat-turn.press-a-suggestion, legal-review-chat.offer-suggestions). Names map to
the columns of kinds-review-column-topic; anything else becomes one Free text column named as typed. A
column the table already has is used, not added again (legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used).
What Clavia may do here follows the asker's role
(conv.review-table-chat.r.beside-table-clavia-acts-asker-role). A typed question that needs a column the
table lacks goes through the offer card instead (legal-review-column.offer-from-a-question). Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add-from-chat.md](../part-10-review-tables/legal-review-column/add-from-chat.md))

## 2. Rules it follows

#### legal-review-column.add-from-chat.r.only-who-may-change-columns · Only the owner, Edit and Legal Admins add columns by chat
**If** a Review person asks the chat to add a column, **then the system shall** add none and say legal-review-column.add-from-chat.t.not-allowed, naming the owner; the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) have their columns added.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-from-chat.x.lena-asks-for-a-column: Given Lena has Review on Supplier renewals, owned by Grace Lee. When Lena writes in the chat "add a column for audit rights". Then no column is added; Clavia says "Only people who can edit this table can change its columns. Grace Lee or someone with Edit can.".
- Example legal-review-column.add-from-chat.x.grace-adds-governing-law: Given Supplier renewals (54 rows) has no Governing law column. When Grace writes in its chat "add a governing law column". Then Clavia says "Adding the Governing law column." with the reading row and Stop; when the 54 are read it says "Added the Governing law column to the table." with Undo; read back: Matt opens the table later; Governing law is the last column, with 54 answers, and was never tagged Preview.

#### legal-review-column.add-from-chat.r.added-and-read-at-once · A column asked for by name is added and read at once
**When** the owner, an Edit person or a Legal Admin asks the chat to add one or more columns by name, **the system shall** say legal-review-column.add-from-chat.t.adding, add each at the end of the table, read every document for it with the reading row, and when the reading ends say legal-review-column.add-from-chat.t.added with Undo, which removes it and its answers.
- Status: decided.
- Example legal-review-column.add-from-chat.x.grace-adds-governing-law: Given Supplier renewals (54 rows) has no Governing law column. When Grace writes in its chat "add a governing law column". Then Clavia says "Adding the Governing law column." with the reading row and Stop; when the 54 are read it says "Added the Governing law column to the table." with Undo; read back: Matt opens the table later; Governing law is the last column, with 54 answers, and was never tagged Preview.

#### legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column · A name with no topic becomes a Free text column
**When** the name asked for matches no topic of kinds-review-column-topic, **the system shall** add one Free text column named as typed, with the prompt "Does the document include a <name> clause? If it does, what does it say?".
- Status: decided.
- Example legal-review-column.add-from-chat.x.a-most-favoured-nation-column: Given no topic of kinds-review-column-topic is about most favoured nation terms. When Matt writes "add a most favoured nation column". Then a Free text column Most favoured nation is added with the prompt "Does the document include a Most favoured nation clause? If it does, what does it say?"; read back: Grace opens Edit column on Most favoured nation; the type is Free text and the prompt is the one above.

#### legal-review-column.add-from-chat.r.already-there-goes-to-the-column · A column already there is not added again
**If** the column asked for is already in the table, by its name or its prompt (legal-review-column.add-first-columns.r.a-column-already-in-the-table-is-used), **then the system shall** add nothing and say legal-review-column.add-from-chat.t.already-in-the-table, with **Go to the column**, which moves the table to it.
- Status: decided.
- Example legal-review-column.add-from-chat.x.governing-law-is-there: Given the table has a column Law, made from a template, with the prompt "Which law governs the agreement?". When Grace writes "include a governing law column", then presses Go to the column. Then no column is added; Clavia says "Law is already in the table." with Go to the column; the table moves to Law.
- Example legal-review-column.add-from-chat.x.grace-adds-governing-law: Given Supplier renewals (54 rows) has no Governing law column. When Grace writes in its chat "add a governing law column". Then Clavia says "Adding the Governing law column." with the reading row and Stop; when the 54 are read it says "Added the Governing law column to the table." with Undo; read back: Matt opens the table later; Governing law is the last column, with 54 answers, and was never tagged Preview.

#### legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline · A column that depends on others is written with @mentions
**When** a column Clavia makes depends on other columns (a deadline, a total, a comparison), **the system shall** write its prompt with @mentions of them, and add any mentioned column that is missing first.
- Status: decided.
- Example legal-review-column.add-from-chat.x.a-notice-deadline: Given the table has Notice period but no Renewal date. When Grace writes "add a notice deadline column". Then Renewal date is added first, then Notice deadline with the prompt "The last day we can give notice to stop it renewing: @Renewal date minus @Notice period"; Notice deadline is read after Renewal date for every row; read back: Matt opens Edit column on Notice deadline later; its prompt mentions @Renewal date and @Notice period.

#### legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens · At 100 columns, the chat says so and does nothing else
**If** the table already has 100 columns when a column is asked for, **then the system shall** add none, say legal-review-column.add-from-chat.t.column-limit, and do nothing else with the request.
- Status: decided.
- Example legal-review-column.add-from-chat.x.a-full-table: Given the table has 100 columns. When Grace writes "add a payment terms column and filter to the ones with 60 days". Then no column is added and no filter is set; Clavia says "This table already has 100 columns, the most it can have. Remove one first, then ask again.".
- Example legal-review-column.add-from-chat.x.grace-adds-governing-law: Given Supplier renewals (54 rows) has no Governing law column. When Grace writes in its chat "add a governing law column". Then Clavia says "Adding the Governing law column." with the reading row and Stop; when the 54 are read it says "Added the Governing law column to the table." with Undo; read back: Matt opens the table later; Governing law is the last column, with 54 answers, and was never tagged Preview.

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The columns a new prompt mentions are added first or were there, and are not changed.
  - Rule [legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline](../part-10-review-tables/legal-review-column/add-from-chat.md) · A column that depends on others is written with @mentions (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. No filter names a column before it is added, so every view's filters stay as they were.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. No sort names a column before it is added, so every view's sort stays as it was.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers (kind.review-chat-change.adds): the Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.adds](../part-10-review-tables/kinds-review-chat-change.md).
- Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed (kind.review-column-topic.anything-else): the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs. Home: [kind.review-column-topic.anything-else](../part-10-review-tables/kinds-review-column-topic.md).
- Assignment, transferring the contract → Assignment (Free text) (kind.review-column-topic.assignment): the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.assignment](../part-10-review-tables/kinds-review-column-topic.md).
- Renewing automatically → Auto-renews (Pick list, one: Yes / No) (kind.review-column-topic.auto-renews): the Renewing automatically → Auto-renews (Pick list, one: Yes / No) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.auto-renews](../part-10-review-tables/kinds-review-column-topic.md).
- Change of control, acquisition, merger → Change of control (Pick list, one: Consent needed / Notice only / Not addressed) (kind.review-column-topic.change-of-control): the Change of control, acquisition, merger → Change of control (Pick list, one: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.change-of-control](../part-10-review-tables/kinds-review-column-topic.md).
- Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each (kind.review-column-topic.data-protection-topics): the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs. Home: [kind.review-column-topic.data-protection-topics](../part-10-review-tables/kinds-review-column-topic.md).
- End date, when the term ends → End date (Date) (kind.review-column-topic.end-date): the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.end-date](../part-10-review-tables/kinds-review-column-topic.md).
- Fees, value, spend → Annual value (Currency) (kind.review-column-topic.fees-value-spend): the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.fees-value-spend](../part-10-review-tables/kinds-review-column-topic.md).
- Governing law, jurisdiction, what law governs → Governing law (Free text) (kind.review-column-topic.governing-law): the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.governing-law](../part-10-review-tables/kinds-review-column-topic.md).
- Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) (kind.review-column-topic.insurance-audit-service-levels): the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.insurance-audit-service-levels](../part-10-review-tables/kinds-review-column-topic.md).
- Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for (kind.review-column-topic.liability-caps): the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs. Home: [kind.review-column-topic.liability-caps](../part-10-review-tables/kinds-review-column-topic.md).
- Our side (buyer or seller) → Our side (Pick list, one: Buyer / Seller) (kind.review-column-topic.our-side): the Our side (buyer or seller) → Our side (Pick list, one: Buyer / Seller) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.our-side](../part-10-review-tables/kinds-review-column-topic.md).
- The counterparty, the parties → Counterparty, Parties (Free text) (kind.review-column-topic.parties): the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.parties](../part-10-review-tables/kinds-review-column-topic.md).
- Payment, invoices → Payment terms (Free text) (kind.review-column-topic.payment): the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.payment](../part-10-review-tables/kinds-review-column-topic.md).
- Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) (kind.review-column-topic.renewal-notice-deadlines): the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.renewal-notice-deadlines](../part-10-review-tables/kinds-review-column-topic.md).
- Signed by both → Signed by both (Pick list, one: Yes / No) (kind.review-column-topic.signed-by-both): the Signed by both → Signed by both (Pick list, one: Yes / No) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.signed-by-both](../part-10-review-tables/kinds-review-column-topic.md).
- Start date, initial term → Start date (Date), Initial term (Number) (kind.review-column-topic.start-date-initial-term): the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.start-date-initial-term](../part-10-review-tables/kinds-review-column-topic.md).
- A summary of each document → Summary (Free text: one line, short or full, from the words) (kind.review-column-topic.summary): the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.summary](../part-10-review-tables/kinds-review-column-topic.md).
- Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Pick list, one: Us only / Either party / Neither) (kind.review-column-topic.termination): the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Pick list, one: Us only / Either party / Neither) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.termination](../part-10-review-tables/kinds-review-column-topic.md).
- 6. Column changes: add, rename, remove, move, re-run (and renaming the table) (kind.review-table-message.column-change): the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.column-change](../part-10-review-tables/kinds-review-table-message.md).
- Added a column: <name> (kind.review-thoughts-step.added-a-column): the Added a column: <name> kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.added-a-column](../part-10-review-tables/kinds-review-thoughts-step.md).
- Adding columns… / Added columns: <names> · N columns (kind.review-thoughts-step.added-columns): the Adding columns… / Added columns: <names> · N columns kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.added-columns](../part-10-review-tables/kinds-review-thoughts-step.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.add-from-chat.r.unknown-names-become-a-free-text-column](../part-10-review-tables/legal-review-column/add-from-chat.md) · A name with no topic becomes a Free text column (decided).
- **call-fails**: [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- **copy**: n/a, a column asked for is new; nothing is copied.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, a message with no column name is not an add; Clavia reads it as another kind of message (kinds-review-table-message).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **lands-where**: [legal-review-column.add-from-chat.r.added-and-read-at-once](../part-10-review-tables/legal-review-column/add-from-chat.md) · A column asked for by name is added and read at once (decided).
- **locked**: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [legal-review-column.add-from-chat.r.at-100-columns-nothing-else-happens](../part-10-review-tables/legal-review-column/add-from-chat.md) · At 100 columns, the chat says so and does nothing else (decided).
- **outside**: n/a, the column saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- **read-cap**: n/a, the add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-column.add-from-chat.r.added-and-read-at-once](../part-10-review-tables/legal-review-column/add-from-chat.md) · A column asked for by name is added and read at once (decided).
- **who-may**: [legal-review-column.add-from-chat.r.only-who-may-change-columns](../part-10-review-tables/legal-review-column/add-from-chat.md) · Only the owner, Edit and Legal Admins add columns by chat (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still](../conventions/review-table-chat.md) · An archived table is answered from, never changed (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
