---
id: kind.review-table-card
kind: kinds
title: Every question card Clavia asks with in Review tables
of: nothing stored as a kind; each card is a turn of the chat (chat-turn), drawn on screen.question-card
closed: yes
status: draft
---

# Every question card Clavia asks with in Review tables

## 1. What the list is
Every choice Clavia asks for in Review tables uses part-1's existing question card, as it is
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card); nothing new is drawn. These are the ten
questions it asks, the request's table in B4, with when each is asked, its options and its kind (needed or can be
skipped; fixed choice or with Something else). The answer to a card is the person's message (part-1's chat-thread.ask),
which goes to the flow that asked; the card is not stored as a kind.

A card starts nothing of its own. Its "calls actions" cell names the flows that ask it; several read `or`. No card
reaches outside the app. Nothing is built, so every card is `planned`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.review-table-card.put-these-documents-in-a-review-table | n/a: not stored; a card of the chat | Put these documents in a review table? (Put this document in a review table? for one; Use the documents you added earlier? when attached earlier) — when a search found documents; Use these documents (Recommended), Choose other documents; needed, fixed | planned | legal-review-table.start-from-found-documents | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Put these documents in a review table?" · pm:request-2026-11-30-review-tables.md "A search found documents (B2.3)" · pm:request-2026-11-30-review-tables.md "Use these documents (Recommended)" |
| kind.review-table-card.what-should-i-look-for | n/a: not stored; a card of the chat | What should I look for in these documents? — first columns when the request is unclear; 1 to 3 suggestions, Something else, Skip; can skip | planned | legal-review-column.add-first-columns-from-the-card | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "What should I look for in these documents?" · pm:request-2026-11-30-review-tables.md "First columns, request unclear (B3.2)" · pm:request-2026-11-30-review-tables.md "Can skip" |
| kind.review-table-card.add-these-or-start-a-new-table | n/a: not stored; a card of the chat | Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed | planned | legal-review-table.start-from-sent-documents or legal-review-table.start-from-found-documents or legal-review-row.add-from-chat | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Add these to <table>, or start a new table?" · pm:request-2026-11-30-review-tables.md "Documents or a new review request in a chat that has a table (B5.3)" |
| kind.review-table-card.add-a-column | n/a: not stored; a card of the chat | Add a <name> column? (the offer card) — a typed question needs a column the table doesn't have; Add column (Recommended), Not now; the column's name and prompt are shown and can be changed; needed, fixed | planned | legal-review-column.offer-from-a-question | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Add a <name> column?" · pm:request-2026-11-30-review-tables.md "A typed question needs a column the table doesn't have (B6.11)" |
| kind.review-table-card.list-them-or-filter | n/a: not stored; a card of the chat | List them here, or filter the table? — a which ones answer has more than 5; List them, Filter the table (Recommended); needed, fixed | planned | legal-review-chat.answer-which-ones | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "List them here, or filter the table?" · pm:request-2026-11-30-review-tables.md "Filter the table (Recommended)" |
| kind.review-table-card.which-documents-to-change | n/a: not stored; a card of the chat | Which documents should I change <column> for? — a bulk edit names no documents; All N, The ones I name (Something else); needed | planned | legal-review-answer.change-from-chat | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Which documents should I change <column> for?" · pm:request-2026-11-30-review-tables.md "A bulk edit names no documents (B6.4)" |
| kind.review-table-card.confirm-card | n/a: not stored; a card of the chat | Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed | planned | legal-review-answer.change-from-chat or legal-review-row.remove-from-chat or legal-review-row.assign-from-chat or legal-review-row.add-from-chat or legal-review-column.change-from-chat or legal-review-reading.rerun-from-chat or legal-review-chat.draft | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Change N answers in <column>?" · pm:request-2026-11-30-review-tables.md "Before a bulk edit, a removal, an assignment, or a re-run (B12)" |
| kind.review-table-card.rerun-the-columns-this-affects | n/a: not stored; a card of the chat | Re-run the columns this affects? — after an instruction is saved or changed; Re-run N columns (Recommended), Not now; needed, fixed | planned | legal-review-reading.rerun-after-an-instruction | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Re-run the columns this affects?" · pm:request-2026-11-30-review-tables.md "After an instruction is saved or changed (B9.2)" |
| kind.review-table-card.which-table-do-you-mean | n/a: not stored; a card of the chat | Which table do you mean? — a message names a table the chat doesn't have open and the name fits several; one row per table, Something else; needed | planned | legal-review-chat.open-a-table | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "Which table do you mean?" · pm:request-2026-11-30-review-tables.md "A message names a table the chat doesn't have open and the name fits several" |
| kind.review-table-card.what-to-compare-on | n/a: not stored; a card of the chat | What should I compare them on? — a compare with no topic; Liability cap, Renewal and notice, Termination, Something else; needed | planned | legal-review-chat.answer-on-home or legal-review-chat.summarise-and-compare | n/a: a card stores no id | no | n/a: a card is not a trigger | pm:request-2026-11-30-review-tables.md "What should I compare them on?" · pm:request-2026-11-30-review-tables.md "A compare with no topic (B2.5)" |

The confirm card's words differ by what it confirms; each flow page holds its own words as a `.t.` row (for example
Add N documents to <table>?, Remove N documents from the table?, Assign N rows to <name>?, Re-run <Column>?,
Change <Column>?, Remove <Column>?). B2.5 lists compare topics as liability cap, renewal and notice, termination and
governing law; the card's options are B4's three and Something else, so governing law is typed under Something else.
Drafts to more than 5 counterparties ask with their own fixed card, That’s 14 drafts. … Go ahead? (Write 14 drafts,
Cancel), which B4's table does not list: it is a confirm card (kind.review-table-card.confirm-card), Write N drafts
(Recommended) and Cancel, by group 1's answer to
q.legal-review-chat-draft-many-card-kind; legal-review-chat.draft holds it.

## 3. Open questions
None.
