---
id: book.answer-legal-review-column-generate-drafts
kind: generated
title: What happens when someone does this: Draft columns from a description with Add columns › With AI
status: generated
---

# What happens when: Draft columns from a description with Add columns › With AI

Action `legal-review-column.generate-drafts`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/generate-drafts.md](../part-10-review-tables/legal-review-column/generate-drafts.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Generate" on Add columns dialog: With AI, or Manually (ours: the dialog opened by With AI, beside the box); the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs; the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs; the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs; the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs; the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs; the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs; the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs; the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs; the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs; the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs; the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs; the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs; the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs; the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs; the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs; the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs; the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs; the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs.
- **Where the code starts it:** `screen.review-add-columns-dialog.generate`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In the Add columns dialog, opened from the toolbar's **Add columns › With AI** (the 30 Nov Generate with Clavia
tab; dec.2026-12-02.review-tables-follow-the-new-design), a person describes what they want to find
("renewal terms and liability caps") and presses **Generate**, or Enter. Clavia drafts columns from the
words and adds them to the dialog's list, each tagged **Clavia**. Nothing is saved to the table: the
drafts wait in the list, where the person edits or removes them, until **Add N columns**
(legal-review-column.add-several) or **Preview on 5** (legal-review-column.preview). The dialog is for
the owner, Edit people and Legal Admins (legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns).
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/generate-drafts.md](../part-10-review-tables/legal-review-column/generate-drafts.md))

## 2. Rules it follows

#### legal-review-column.generate-drafts.r.drafts-join-the-list-tagged-clavia · Generate adds its drafts to the list, tagged Clavia
**When** a person presses **Generate** or Enter in the Generate box, **the system shall** have Clavia draft columns from the words, add each to the dialog's list tagged Clavia with its name, type, options and prompt, and show legal-review-column.generate-drafts.t.columns-added-to-the-list.
- Status: decided.
- Example legal-review-column.generate-drafts.x.three-topics: Given Matt has Edit on Supplier renewals and opens Add columns. When he types "liability caps, governing law and termination for convenience" in the Generate box and presses Enter. Then the list holds Liability cap, Governing law, Termination rights and Exit without cause, in that order, each tagged Clavia; the message reads "4 columns added to the list. Remove any you don’t want."; nothing is added to the table until Matt presses Add 4 columns or Preview on 5.

#### legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos · The words are matched by meaning, at most 6 columns at a time
**When** Clavia drafts from the Generate box, **the system shall** match the words by meaning with small typos forgiven, take for each topic the columns that topic needs (kinds-review-column-topic), draft at most 6 columns at a time, and list them in the order the words name their topics; when the words need more than 6, it drafts the first 6 in that order and says legal-review-column.generate-drafts.t.more-than-6, so the person may generate again for the rest.
- Status: decided.
- Example legal-review-column.generate-drafts.x.three-topics: Given Matt has Edit on Supplier renewals and opens Add columns. When he types "liability caps, governing law and termination for convenience" in the Generate box and presses Enter. Then the list holds Liability cap, Governing law, Termination rights and Exit without cause, in that order, each tagged Clavia; the message reads "4 columns added to the list. Remove any you don’t want."; nothing is added to the table until Matt presses Add 4 columns or Preview on 5.
- Example legal-review-column.generate-drafts.x.a-typo: Given Matt opens Add columns. When he generates from "governng law". Then Governing law is drafted, tagged Clavia; the typo is forgiven.
- Example legal-review-column.generate-drafts.x.eight-columns-asked: Given Matt's Add columns list is empty. When he types "renewal, liability, termination and data protection" and presses Generate. Then the first 6 drafts, renewal's then liability's and so on in the words' order, join the list tagged Clavia; the message reads 6 columns added to the list. Remove any you don’t want. Generate again for the rest..

#### legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words · A draft that fails keeps the list and the words, with Try again
**If** Clavia's drafting fails or does not answer after Generate, **then the system shall** keep the list as it was and the words in the box, and show in the dialog legal-review-column.generate-drafts.t.couldnt-draft with **Try again**, which drafts from the same words once more.
- Status: decided.
- Example legal-review-column.generate-drafts.x.drafting-fails: Given Matt's Add columns list holds Audit rights; he types "liability and termination" in the Generate box. When he presses Generate, and Clavia's drafting does not answer. Then the list still holds only Audit rights, the words stay in the box, and the dialog reads Clavia couldn’t draft columns just now. with Try again; after Try again the drafts join the list, tagged Clavia.

#### legal-review-column.generate-drafts.r.examples-liability-caps-governing-law-termination · The columns three descriptions give
**When** the Generate box holds "liability caps, governing law and termination for convenience", **the system shall** draft Liability cap, Governing law, Termination rights and Exit without cause; for "payment terms and audit rights", Payment terms and Audit rights; and for "data protection", Sub-processors, Breach notice, International transfers and Data location.
- Status: decided.
- Example legal-review-column.generate-drafts.x.three-topics: Given Matt has Edit on Supplier renewals and opens Add columns. When he types "liability caps, governing law and termination for convenience" in the Generate box and presses Enter. Then the list holds Liability cap, Governing law, Termination rights and Exit without cause, in that order, each tagged Clavia; the message reads "4 columns added to the list. Remove any you don’t want."; nothing is added to the table until Matt presses Add 4 columns or Preview on 5.
- Example legal-review-column.generate-drafts.x.data-protection: Given Matt's Add columns list is empty. When he generates from "payment terms and audit rights", then from "data protection". Then the list holds Payment terms and Audit rights, then Sub-processors, Breach notice, International transfers and Data location.

#### legal-review-column.generate-drafts.r.topic-clavia-no-column-becomes-free · A topic with no column of its own becomes one Free text column
**When** the words name a topic that no topic row of kinds-review-column-topic covers, **the system shall** draft one Free text column named from the topic, with a prompt Clavia writes for it.
- Status: decided.
- Example legal-review-column.generate-drafts.x.non-solicitation: Given Matt opens Add columns. When he generates from "non-solicitation". Then one Free text column, Non-solicitation, joins the list with a prompt Clavia wrote, such as "Does the agreement stop either party hiring the other's staff? If so, for how long?".

#### legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column · Generate drafts a column even when the table has one like it
**When** a draft is like a column the table already has, by name or prompt, **the system shall** still add it to the list tagged Clavia, so the person sees it and decides there; this is the one flow that does not use the table's own column for a topic (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).
- Status: decided.
- Example legal-review-column.generate-drafts.x.governing-law-is-already-there: Given Supplier renewals already has a Governing law column that Grace added. When Matt generates from "governing law and payment terms". Then Governing law and Payment terms join the list, tagged Clavia; the table's Governing law column is not changed, renamed or removed.

#### legal-review-column.generate-drafts.r.clavia-adds-finds-even-table-already · Generate never touches the table's own columns
**While** it drafts, **the system shall** have Clavia leave the table's own columns as they are: it never removes, renames or changes one, and a draft like one of them stands beside it in the list only.
- Status: decided.
- Example legal-review-column.generate-drafts.x.governing-law-is-already-there: Given Supplier renewals already has a Governing law column that Grace added. When Matt generates from "governing law and payment terms". Then Governing law and Payment terms join the list, tagged Clavia; the table's Governing law column is not changed, renamed or removed.

#### legal-review-column.generate-drafts.r.under-3-characters-keeps-focus · Under 3 characters, Generate does nothing
**If** the Generate box holds fewer than 3 characters when Generate or Enter is pressed, **then the system shall** draft nothing and keep the focus in the box.
- Status: decided.
- Example legal-review-column.generate-drafts.x.two-letters: Given Matt's Generate box holds "ab". When he presses Generate. Then nothing is drafted and the focus stays in the box.
- Example legal-review-column.generate-drafts.x.three-topics: Given Matt has Edit on Supplier renewals and opens Add columns. When he types "liability caps, governing law and termination for convenience" in the Generate box and presses Enter. Then the list holds Liability cap, Governing law, Termination rights and Exit without cause, in that order, each tagged Clavia; the message reads "4 columns added to the list. Remove any you don’t want."; nothing is added to the table until Matt presses Add 4 columns or Preview on 5.

#### legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look · Words with nothing to find draft nothing
**If** the words name nothing Clavia can look for, **then the system shall** draft no column, never making one up from noise, and show legal-review-column.generate-drafts.t.nothing-to-look-for.
- Status: decided.
- Example legal-review-column.generate-drafts.x.noise: Given Matt opens Add columns. When he generates from "asdf qwer". Then no column is drafted; the message reads "I couldn’t find anything to look for in that. Name what to find, such as notice period or governing law.".
- Example legal-review-column.generate-drafts.x.a-typo: Given Matt opens Add columns. When he generates from "governng law". Then Governing law is drafted, tagged Clavia; the typo is forgiven.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed (kind.review-column-topic.anything-else): the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs. Home: [kind.review-column-topic.anything-else](../part-10-review-tables/kinds-review-column-topic.md).
- Assignment, transferring the contract → Assignment (Free text) (kind.review-column-topic.assignment): the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.assignment](../part-10-review-tables/kinds-review-column-topic.md).
- Renewing automatically → Auto-renews (Yes / No) (kind.review-column-topic.auto-renews): the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.auto-renews](../part-10-review-tables/kinds-review-column-topic.md).
- Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) (kind.review-column-topic.change-of-control): the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.change-of-control](../part-10-review-tables/kinds-review-column-topic.md).
- Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each (kind.review-column-topic.data-protection-topics): the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs. Home: [kind.review-column-topic.data-protection-topics](../part-10-review-tables/kinds-review-column-topic.md).
- End date, when the term ends → End date (Date) (kind.review-column-topic.end-date): the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.end-date](../part-10-review-tables/kinds-review-column-topic.md).
- Fees, value, spend → Annual value (Currency) (kind.review-column-topic.fees-value-spend): the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.fees-value-spend](../part-10-review-tables/kinds-review-column-topic.md).
- Governing law, jurisdiction, what law governs → Governing law (Free text) (kind.review-column-topic.governing-law): the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.governing-law](../part-10-review-tables/kinds-review-column-topic.md).
- Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) (kind.review-column-topic.insurance-audit-service-levels): the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.insurance-audit-service-levels](../part-10-review-tables/kinds-review-column-topic.md).
- Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for (kind.review-column-topic.liability-caps): the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs. Home: [kind.review-column-topic.liability-caps](../part-10-review-tables/kinds-review-column-topic.md).
- Our side (buyer or seller) → Our side (Single select: Buyer / Seller) (kind.review-column-topic.our-side): the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.our-side](../part-10-review-tables/kinds-review-column-topic.md).
- The counterparty, the parties → Counterparty, Parties (Free text) (kind.review-column-topic.parties): the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.parties](../part-10-review-tables/kinds-review-column-topic.md).
- Payment, invoices → Payment terms (Free text) (kind.review-column-topic.payment): the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.payment](../part-10-review-tables/kinds-review-column-topic.md).
- Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) (kind.review-column-topic.renewal-notice-deadlines): the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.renewal-notice-deadlines](../part-10-review-tables/kinds-review-column-topic.md).
- Signed by both → Signed by both (Yes / No) (kind.review-column-topic.signed-by-both): the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.signed-by-both](../part-10-review-tables/kinds-review-column-topic.md).
- Start date, initial term → Start date (Date), Initial term (Number) (kind.review-column-topic.start-date-initial-term): the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.start-date-initial-term](../part-10-review-tables/kinds-review-column-topic.md).
- A summary of each document → Summary (Free text: one line, short or full, from the words) (kind.review-column-topic.summary): the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.summary](../part-10-review-tables/kinds-review-column-topic.md).
- Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) (kind.review-column-topic.termination): the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs. Home: [kind.review-column-topic.termination](../part-10-review-tables/kinds-review-column-topic.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.generate-drafts.r.nothing-usable-couldnt-find-anything-look](../part-10-review-tables/legal-review-column/generate-drafts.md) · Words with nothing to find draft nothing (decided).
- **call-fails**: [legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words](../part-10-review-tables/legal-review-column/generate-drafts.md) · A draft that fails keeps the list and the words, with Try again (decided).
- **copy**: n/a, drafts are not stored, so nothing is copied.
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-column.generate-drafts.r.under-3-characters-keeps-focus](../part-10-review-tables/legal-review-column/generate-drafts.md) · Under 3 characters, Generate does nothing (decided).
- **numeric-range**: [legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos](../part-10-review-tables/legal-review-column/generate-drafts.md) · The words are matched by meaning, at most 6 columns at a time (decided).
- **outside**: n/a, the words go to Clavia's model inside the company's platform, as every chat turn does, and nothing is sent to anyone (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **read-cap**: [legal-review-column.generate-drafts.r.words-box-matched-meaning-small-typos](../part-10-review-tables/legal-review-column/generate-drafts.md) · The words are matched by meaning, at most 6 columns at a time (decided).
- **same-time**: n/a, drafts live in one person's open dialog; two people generating at once each get their own list, and the table's names are checked only when one adds (legal-review-column.add-several.r.names-must-unique-table-list-already).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, drafting answers in the dialog and nothing waits on a clock.
- **who-may**: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns](../part-10-review-tables/legal-review-column/add-several.md) · Who may open Add columns (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-column.add-several.r.names-must-unique-table-list-already](../part-10-review-tables/legal-review-column/add-several.md) · Names are unique in the table and in the list (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns](../part-10-review-tables/legal-review-column/add-several.md) · Who may open Add columns (decided).

## 10. Open questions on the way

- [q.legal-review-column-generate-fails](../part-10-review-tables/legal-review-column/generate-drafts.md) (two-way door, answered): Clavia's drafting fails or does not answer after Generate. What does the dialog show? If no answer: the list stays as it was, the words stay in the box, and a line in the dialog says Clavia couldn't draft columns just now, with Try again.
- [q.legal-review-column-more-than-6-drafts](../part-10-review-tables/legal-review-column/generate-drafts.md) (two-way door, answered): The words name topics that need more than 6 columns ("renewal, liability, termination and data protection"). What does Generate do? If no answer: it drafts the first 6 in the order the words name them, and the message adds that more could be drafted by generating again for the rest.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
