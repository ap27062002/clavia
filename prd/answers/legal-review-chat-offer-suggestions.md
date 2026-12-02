---
id: book.answer-legal-review-chat-offer-suggestions
kind: generated
title: What happens when someone does this: Offer up to three suggestions under Clavia's latest reply
status: generated
---

# What happens when: Offer up to three suggestions under Clavia's latest reply

Action `legal-review-chat.offer-suggestions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/offer-suggestions.md](../part-10-review-tables/legal-review-chat/offer-suggestions.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Answer a question from the table's answers, citing cells; the action Answer a which ones question, and list or filter the documents that match; the action Answer questions about dates, order and date windows, and sort the table; the action Answer about one document from the document, with no column; say who can add one; the action Answer review questions beside a table (what is verified, flagged, mine, who verified, what changed); the action Summarise a document or compare documents beside a table; the action Say a counterparty is not in the table, and offer its Repository documents; the action Draft a notice or an email from a contract's answers, on Home or beside a table; the action Sum up what stands out after the first columns, or a large reading, are read.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

After an answer beside a table, Clavia offers up to 3 suggestions under its latest message (part-1's chat-turn.f.suggest):
questions the table cannot answer yet, each of which would add a column, or follow-ups on the answer just given.
Pressing one sends it as if typed (part-1's chat-turn.press-a-suggestion); one that adds a column adds it at once
(legal-review-column.add-from-chat). After a reply that cites unverified answers, Start review is one of them. A
Review person gets only suggestions about their own rows. In a shared chat everyone sees the suggestions, and a press
is answered with the role of the person who pressed. No person starts it; the reply pages do. Nothing of it is
built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/offer-suggestions.md](../part-10-review-tables/legal-review-chat/offer-suggestions.md))

## 2. Rules it follows

#### legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message · Up to 3 suggestions, under the latest message only, gone once anything else is asked
**When** Clavia has answered beside a table, **the system shall** offer up to 3 suggestions under that message, and only under the latest message; they go once anything else is asked.
- Status: decided.
- Example legal-review-chat.offer-suggestions.x.after-which-renew-before-june: Given Supplier renewals has Renewal date, Notice deadline and Liability cap; Matt Rivera (Edit) asked which renew before June; 9 of the 14 cited are not verified. When Clavia answers, then Matt asks another question. Then under the answer: Start review, Draft a notice to the 4 due first, What law governs them?; no suggestion is Liability cap or which renew before June; once Matt asks again, those suggestions go; the new answer has its own.

#### legal-review-chat.offer-suggestions.r.questions-table-cant-answer-yet-would · Suggestions are new columns or follow-ups, never a column it has or the person's words
**The system shall** make each suggestion a question the table cannot answer yet (one that would add a column), or a follow-up on the answer just given ("Draft a notice to the 4 due first", "Filter to the 4"); never a column the table already has, by name or prompt (kind.review-column-topic), and never the person's own words back (conv.review-table-chat.r.never-person-own-words-back-suggestion).
- Status: decided.
- Example legal-review-chat.offer-suggestions.x.after-which-renew-before-june: Given Supplier renewals has Renewal date, Notice deadline and Liability cap; Matt Rivera (Edit) asked which renew before June; 9 of the 14 cited are not verified. When Clavia answers, then Matt asks another question. Then under the answer: Start review, Draft a notice to the 4 due first, What law governs them?; no suggestion is Liability cap or which renew before June; once Matt asks again, those suggestions go; the new answer has its own.

#### legal-review-chat.offer-suggestions.r.clicking-sends-if-typed-suggestion-adds · Pressing a suggestion sends it as if typed; one that adds a column adds it at once
**When** a person presses a suggestion (chat-turn.press-a-suggestion), **the system shall** send its words as if typed, and a suggestion that adds a column adds it at once, with Undo and no offer card (legal-review-column.add-from-chat, kind.review-chat-change.adds).
- Status: decided.
- Example legal-review-chat.offer-suggestions.x.press-what-governing-law: Given the suggestion What law governs them? would add a Governing law column. When Matt presses it. Then it posts as Matt's message, and Governing law is added and read at once with Undo; no offer card shows.

#### legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start · After a reply that cites unverified answers, Start review is one
**When** the reply cites answers that are not verified, **the system shall** make Start review one of the suggestions, which opens review mode on those answers (screen.review-table.review-mode).
- Status: decided.
- Example legal-review-chat.offer-suggestions.x.after-which-renew-before-june: Given Supplier renewals has Renewal date, Notice deadline and Liability cap; Matt Rivera (Edit) asked which renew before June; 9 of the 14 cited are not verified. When Clavia answers, then Matt asks another question. Then under the answer: Start review, Draft a notice to the 4 due first, What law governs them?; no suggestion is Liability cap or which renew before June; once Matt asks again, those suggestions go; the new answer has its own.

#### legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows · A Review person gets suggestions about their own rows, never one that adds a column
**While** the asker has Review on the table, **the system shall** offer them only suggestions about the rows assigned to them, and never one that adds a column.
- Status: decided.
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-chat.offer-suggestions.x.lenas-suggestions: Given Lena Ortiz (Review) asked which of her rows renew before June. When Clavia answers. Then her suggestions are about her rows (for example Start review, Which of mine are flagged?); none would add a column.
- Example legal-review-chat.offer-suggestions.x.after-which-renew-before-june: Given Supplier renewals has Renewal date, Notice deadline and Liability cap; Matt Rivera (Edit) asked which renew before June; 9 of the 14 cited are not verified. When Clavia answers, then Matt asks another question. Then under the answer: Start review, Draft a notice to the 4 due first, What law governs them?; no suggestion is Liability cap or which renew before June; once Matt asks again, those suggestions go; the new answer has its own.

#### legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role · Everyone in the chat sees the suggestions; a press is answered with the presser's role
**While** several people share a table's chat, **the system shall** show the suggestions under the latest message to everyone in the chat, not only to the person who asked; **when** one of them presses a suggestion, it is sent as the presser's own message, read with their own context (legal-review-chat.r.the-open-table-is-each-persons-own) and answered with the presser's role (conv.review-table-chat.r.beside-table-clavia-acts-asker-role), so a suggestion their role does not allow does nothing and is answered with conv.review-table-chat.r.someone-asks-something-role-doesnt-allow.
- Status: decided.
- Example legal-review-chat.offer-suggestions.x.lena-presses-matts-suggestion: Given Matt Rivera (Edit) and Lena Ortiz (Review) share the chat of "Supplier renewals"; Matt asked which renew before June, and Clavia offered What is the governing law? (it would add a column) and Start review. When Lena, reading the same chat, sees both suggestions and presses What is the governing law?. Then Lena sees the same suggestions Matt sees; her press is sent as her message; no column is added, and Clavia answers in the role words for a Review person; read back: the table has no Governing law column.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, suggestions are part of a reply and are never copied.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided).
- **empty-input**: n/a, it has no input; with nothing to suggest, no suggestion shows.
- **outside**: n/a, suggestions are drawn in the app's own chat; nothing is sent out.
- **read-cap**: n/a, it reads the open table's column names and prompts, at most 100 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns).
- **same-time**: [legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role](../part-10-review-tables/legal-review-chat/offer-suggestions.md) · Everyone in the chat sees the suggestions; a press is answered with the presser's role (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, suggestions last until anything else is asked, not for a time.
- **who-may**: [legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows](../part-10-review-tables/legal-review-chat/offer-suggestions.md) · A Review person gets suggestions about their own rows, never one that adds a column (decided).

## 8. Where the screen says something else

- screen.bot-turn.suggestion shows: Start review. What really happens: offered after a reply that cites unverified answers; opens review mode (screen.review-table.review-mode) (rule [legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start](../part-10-review-tables/legal-review-chat/offer-suggestions.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided).
- [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns](../conventions/review-table-chat.md) · At 100 columns or 10,000 documents, Clavia says so and stops (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.legal-review-chat-whose-suggestions](../part-10-review-tables/legal-review-chat/offer-suggestions.md) (two-way door, answered): In a shared table chat, Matt asks and gets 3 suggestions. Does Lena, reading the same chat, see Matt's suggestions, and may she press them? If no answer: suggestions show only to the person who asked; others see the reply without them.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
