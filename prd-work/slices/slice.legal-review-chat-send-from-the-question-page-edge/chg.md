---
id: chg.2026-12-03.lb-2011-question-page-edge
kind: change
title: The Start in chat page follows the book: an example sends at once, Send stays off with no words, and typed words are kept as a draft
slice: slice.legal-review-chat-send-from-the-question-page-edge
status: open
---

# The Start in chat page follows the book: an example sends at once, Send stays off with no words, and typed words are kept as a draft

## 1. Why
Atlas LB-2011 (parent LB-1985) builds the Start in chat page's edge behaviour: an example question sends
at once, Send stays off while the box is empty or holds spaces only, and what was typed and left unsent is
kept as a draft in that browser. The book already states all of it
(legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out and
.r.examples-empty-box-and-draft, both decided), and the question-first page on main already draws the
title, the line, the ask box, All sources, the examples, an off Send and an at-once example send. The one
part still missing is the draft: the page's draft effect writes to the browser store only when the page
opened from a template (`mode === 'create'`), so on the question-first page nothing typed is written and
nothing comes back. This is a code error: the two rows keep their text and the code follows them. It is
look-only for the store beyond the browser's own localStorage. No stored field, automation or object
changes: the Review Tables backend is hard coded in the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | changed | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | target text kept; the code must follow it; why: t.01 |
| legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | changed | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | target text kept; the code must follow it; why: t.02, t.03, t.04, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-2011-question-page-edge
why: the Start in chat page's title, line, ask box, scope and examples, and its edge behaviour for an example question, an empty box and a draft, are stated by the book; the page exists and follows all but the draft, which the code must now keep
decisions: []
added: []
changed: [legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out, legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft]
removed: []
```

### part-10-review-tables/legal-review-chat/send-from-the-question-page.md, 2. Rules

#### legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out · The Start in chat page: its title, line, ask box, scope and examples
**While** the Start in chat page is open, **the system shall** show the title legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out, the line legal-review-chat.send-from-the-question-page.t.ask-a-question, one ask box (screen.review-question-page.ask-box), under it the scope reading All sources (screen.review-question-page.scope), and a few example questions to start from (screen.review-question-page.example).

#### legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft · An example question, an empty box and a draft
**When** the person presses an example question, **the system shall** send it at once, as if typed and sent; **while** the box is empty or holds spaces only, keep Send off; and **when** the person leaves the page without sending, keep what was typed as a draft in that browser.
