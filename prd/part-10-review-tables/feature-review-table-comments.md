---
id: feat.review-table-comments
kind: feature
title: Comments and history
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-comments-load-and-cost]
cost: [q.feat-review-table-comments-load-and-cost]
---

# Comments and history

## 1. Job
When an answer raises a question, I want to comment on it, mention a Legal colleague and settle the thread, and read every reading, change and review act on the answer in its History, so the discussion and the record stay with the answer they are about.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-comments.scope.panel | in | the Comments and History panel at the right of the table, in place of the card, from History ; its top (the document, the column, the answer and its state), its tabs; it resizes; clicking another cell shows that cell; Escape closes it | the discussion beside the table, not over it | pm:request-2026-11-30-review-tables.md "Opens at the right of the table, in place of the card, from **View comments** or **History** on a card." |
| feat.review-table-comments.scope.comments-in-the-card | in | the card ends with the comments and the box Add a comment, with @ and Send (every thread, newest first, replies folded; no View comments); after Flag the box takes focus with Say why you flagged it (optional), kept from the request of 30 Nov | a comment is written where the answer is read | pm:request-2026-11-30-review-tables.md "A comment box at the foot:" · pm:request-2026-12-02-review-tables-new-design.md "Cell card: the column name with its mark, then Verify, Flag, History, Re-run and Close as icons; Answer; Reasoning with citation numbers; the comments, and Add a comment." · pm:request-2026-12-02-review-tables-new-design.md "Say why you flagged it (optional)" |
| feat.review-table-comments.scope.comments | in | the Comments tab: All, Open and Resolved with counts, every thread on the answer newest first, the reply box; everyone on the table comments on any row, View and Review included | the one thing everyone on a table may do on any answer | pm:request-2026-11-30-review-tables.md "everyone on the table, on any row, View and Review included." |
| feat.review-table-comments.scope.thread-actions | in | Reply for anyone who may comment, which reopens a resolved thread; Resolve and Reopen for the thread's author, the owner, Edit and Legal Admins, with Undo; Edit for your own comment, shown as edited; Delete for your own, and the owner and Legal Admins any, asked first; deleting a first comment deletes its whole thread with all its replies, and a reply is edited or deleted on its own (dec.2026-11-30.deleting-a-first-comment-deletes-its-replies) | a thread is settled by the people who run the table | pm:request-2026-11-30-review-tables.md "your own; the owner and Legal Admins can delete any." |
| feat.review-table-comments.scope.mentions | in | @ lists the people with access, then, for the owner, Edit and Legal Admins only, Legal people without access; mentioning one without access asks to share with View first (Share and send), and Cancel there sends the comment with the mention as plain text, shared with nobody; a View or Review person is not shown Legal people without access; a Non-legal person cannot be mentioned | a mention reaches the right Legal person | pm:request-2026-11-30-review-tables.md "Mentioning <First> shares it with View, so they can read the comment and the answer it is on." |
| feat.review-table-comments.scope.notices | in | a mention notifies the person in the app and by email (dec.2026-11-30.review-table-notices) | the person mentioned is waited on | pm:request-2026-11-30-review-tables.md "a mention notifies in the app and by email." |
| feat.review-table-comments.scope.history | in | an answer's History: one line per event, newest first, grouped by day, with values in bold, ending with Column added to the table; comment lines open the comment; Restore this answer under earlier values for who may edit; the event words of kinds-legal-review-answer-event | the record of how an answer came to read as it does | pm:request-2026-11-30-review-tables.md "One line per event, newest first, grouped under the day" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-comments.step.comment-in-the-card | send a comment from the card | screen.review-cell-card.send | legal-review-comment.add |
| feat.review-table-comments.step.comment-in-the-panel | start a thread from the panel's comment box | screen.review-side-panel.send | legal-review-comment.add |
| feat.review-table-comments.step.share-and-send | mention a Legal person without access and share and send | screen.review-share-mention-dialog.share-and-send | legal-review-comment.add |
| feat.review-table-comments.step.reply | reply in a thread | screen.review-side-panel.reply-send | legal-review-comment.reply |
| feat.review-table-comments.step.resolve | resolve a thread | screen.review-side-panel.resolve | legal-review-comment.resolve |
| feat.review-table-comments.step.reopen | reopen a resolved thread | screen.review-side-panel.reopen | legal-review-comment.reopen |
| feat.review-table-comments.step.edit | edit your own comment | screen.review-side-panel.edit | legal-review-comment.edit |
| feat.review-table-comments.step.delete | delete a comment, after the dialog | screen.review-delete-comment-dialog.delete | legal-review-comment.delete |
| feat.review-table-comments.step.history | open an answer's History tab | screen.review-side-panel.tab-history | n/a: a read |

## 4. Work with no screen
None: the notice to each person mentioned is legal-review-comment.tell-the-mentioned, which a comment or a reply with a mention starts (started_by), with no screen of its own.

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-comments-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-comments-load-and-cost
blocks: [feat.review-table-comments]
ask: How many comments and History reads at once and a day, and what may one cost? A comment or a thread act writes a row and a History line; a mention also sends a notice in the app and an email; none calls a model. The request gives no number.
options: [20 people at once, 1000 comments and 2000 History reads a day, a comment under 0.1 cent and its notice under 0.1 cent; 100 people at once, 5000 comments and 10,000 History reads a day, a comment under 0.5 cent and its notice under 0.5 cent]
recommended: 20 people at once, 1000 comments and 2000 History reads a day, a comment under 0.1 cent and its notice under 0.1 cent
default_if_no_answer: 20 people at once, 1000 comments and 2000 History reads a day, a comment under 0.1 cent and its notice under 0.1 cent
door: two-way
level: main
who: [engineering]
status: open
```
