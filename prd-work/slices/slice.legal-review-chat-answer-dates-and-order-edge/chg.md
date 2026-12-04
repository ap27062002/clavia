---
id: chg.2026-12-04.legal-review-chat-answer-dates-and-order-edge
kind: change
title: A document name in a chat answer table opens the document at that column's clause
slice: slice.legal-review-chat-answer-dates-and-order-edge
status: open
skill_version: git:217936b40 files:15578cd5
---

# A document name in a chat answer table opens the document at that column's clause

## 1. Why
Atlas LB-1792: on QA, LB | Review Table Chat Answers v5 linked each document with no column, so a name opened the
document at its top. The book row is right and decided (chg.2026-11-30.review-tables-feature, from the PM request of
2026-11-30). v6 adds the column (t.01, t.02); no book text changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | changed | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | target text kept; the code must follow it; why: t.01, t.02, t.03 |
| legal-review-chat.answer-dates-and-order.k.who-may | changed | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | target text kept; the code must follow it; why: t.04 |
| legal-review-table.c.may-open-the-document | changed | part-10-review-tables/legal-review-table/00-about.md | target text kept; the code must follow it; why: t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-chat-answer-dates-and-order-edge
why: LB-1792, the chat answer table's document link named no column; the code follows the book
decisions: []
added: []
changed: [legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document, legal-review-chat.answer-dates-and-order.k.who-may, legal-review-table.c.may-open-the-document]
removed: []
```

### part-10-review-tables/legal-review-chat/answer-dates-and-order.md, 2. Rules

#### legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document · In the small table, a name opens the document at the clause; a value selects its cell
**When** a person presses a document's name in the small table, **the system shall** open the document at that column's clause, for whoever may open it (legal-review-table.c.may-open-the-document); **when** they press a value, **the system shall** select its cell.

### part-10-review-tables/legal-review-chat/answer-dates-and-order.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-dates-and-order.k.who-may | who-may | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document |

### part-10-review-tables/legal-review-table/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-table.c.may-open-the-document | may open the document view and download a document | the person is the owner, a Legal Admin or Edit, for every document in the table; or Review, for the documents of their own rows. Never View | pm:request-2026-11-30-review-tables.md "Open the document view, download a document" · pm:request-2026-11-30-review-tables.md "F2 Owner, Edit, Legal Admins open and download every document in the table; Review only their rows' documents; View none." |
