---
id: legal-review-answer
kind: thing
title: Review table answer
part: part-10-review-tables
features: [feat.review-table-review, feat.review-table-reading, feat.review-table-screen]
stored_as: "planned: legal_review_answer, one record per answer, one per row and column (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)"
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-review-answer.r.pick-list-answer-tag-option-colour -> legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour]
---

# Review table answer

## 1. What it is
The answer in one cell of a review table: what Clavia read from one document (the row) for one question
(the column), with its reasoning and citations, and the one review state it is in. Clavia writes it by
reading (legal-review-answer.read) and re-reading (legal-review-answer.reread); a person then verifies,
unverifies, flags, edits, restores or picks between two readings, one answer at a time, and comments on
it (legal-review-comment). Needs review is a mark Clavia puts on a Not yet verified answer, never a state
of its own (legal-review-answer.r.needs-review-is-not-a-fourth-state).

This page is also the home of what a cell, the cell card, the document view, review mode and the table's
footer show of an answer: none of them writes anything, so their rules live here (plan §4.2). How Clavia
reads and words an answer is the conventions page conv.review-reading. Nothing of it is built: every
action on it is `ours: no-code-yet`, and every rule is decided from Hitansh Chandra's request of
2026-11-30 (dec.2026-10-27.pm-is-the-reference), as his request of 2026-12-02 changed it to the new design
(dec.2026-12-02.review-tables-follow-the-new-design and the decisions of that day named on each rule), or open with a question.
The footer under the grid was called the progress line before 2026-12-02.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-answer.f.row | row | planned `answer_row` | id | yes | no | legal-review-answer.l.row | the document the answer is about. With legal-review-answer.f.column it names the cell: one answer per row and column. Written once, by legal-review-answer.read; an answer never moves to another row | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time." |
| legal-review-answer.f.column | column | planned `answer_column` | id | yes | no | legal-review-answer.l.column | the question (column) the answer is for. Written once, by legal-review-answer.read; an answer never moves to another column | pm:request-2026-11-30-review-tables.md "A column is a **question Clavia asks of every document**." |
| legal-review-answer.f.value | answer | planned `answer_value` | text | no | no | n/a: words, a date, a number, an amount or the options picked, never a record's id; a pick-list answer names its option by a key inside the column's options, so a renamed option's answers follow the new name (q.legal-review-answer-a-renamed-option, answered) | the answer as the column's answer type holds it (kinds-legal-review-answer-type). Written by legal-review-answer.read, legal-review-answer.reread (when it takes the new reading), legal-review-answer.accept-rerun, legal-review-answer.edit, legal-review-answer.choose-an-answer, legal-review-answer.restore and legal-review-answer.change-from-chat. Empty when legal-review-answer.f.empty-kind is not-found or not-applicable, and on an Unreadable cell. Not marked personal: it holds the terms of a contract read from the document, not facts about a person (q.legal-review-answer-history-store-and-keep asks it again for the history lines) | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer**" |
| legal-review-answer.f.empty-kind | empty answer | planned `answer_empty_kind` | choice: none, not-found, not-applicable | yes | no | n/a: a choice, not an id | none when the cell holds an answer; not-found when the document doesn't say; not-applicable when the question doesn't apply to this document. Set by Clavia (legal-review-answer.read, legal-review-answer.reread) or by a person from the edit field (legal-review-answer.edit, legal-review-answer.change-from-chat), and back to none by any of them or by legal-review-answer.restore. An empty answer is reviewed like any other, one by one | pm:request-2026-11-30-review-tables.md "E2 Two empty states: Not found, Not applicable; set by Clavia or a person; both verified like any answer." |
| legal-review-answer.f.unreadable | unreadable | planned `answer_unreadable` | bool | yes | no | n/a: true or false, not an id | true when the row's file gave no text Clavia could read, even with text recognition: then every cell of the row is Unreadable, holds no value and is not reviewed (legal-review-answer.r.unreadable-cells-are-not-reviewed). Set by legal-review-answer.read; false again when legal-review-row.upload-a-better-copy starts a reading that reads the new file | pm:request-2026-11-30-review-tables.md "A file Clavia cannot read makes every cell of its row **Unreadable** (13.7). Unreadable cells are not reviewed." |
| legal-review-answer.f.review-state | review state | planned `answer_review_state` | choice: not-yet-verified, verified, flagged | yes | no | n/a: a choice, not an id | the one review state of section 3. not-yet-verified when Clavia writes it; set by the review actions of section 10 | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time." |
| legal-review-answer.f.needs-review | Needs review | planned `answer_needs_review` | bool | yes | no | n/a: true or false, not an id | Clavia's mark that its confidence is low, so a person should look first. Only on a Not yet verified answer. Set by legal-review-answer.read, legal-review-answer.reread and legal-review-answer.mark-a-mentioning-answer, when conv.review-reading says so; ended by verifying, editing or flagging the answer (legal-review-answer.r.needs-review-is-not-a-fourth-state). No reason is stored beside it: the reasoning says why | pm:request-2026-11-30-review-tables.md "Not yet verified, Needs review" |
| legal-review-answer.f.two-answers | two possible answers | planned `answer_two_answers` | json | no | no | n/a: keys are value, clause and page, for each of the two readings, none an id | the two readings Clavia found when the document allows both. While it is set the cell shows both and Verify is off; legal-review-answer.choose-an-answer (Use) keeps one and empties it. Written by legal-review-answer.read and legal-review-answer.reread | pm:request-2026-11-30-review-tables.md "**Two possible answers:** each is shown with its clause and page, and **Use**" |
| legal-review-answer.f.reasoning | reasoning | planned `answer_reasoning` | text | yes | no | n/a: words, not an id | Clavia's few sentences on what the document says, where, and what it isn't sure of, each fact ending with a citation number (conv.review-reading.r.reasoning-few-sentences-document-says-clavia). Written by Clavia's readings only; it stays as written after a person's edit, and comes back with Clavia's reading on a restore | pm:request-2026-11-30-review-tables.md "Clavia's explanation in a few sentences of what it found, where, and what it isn't sure of (B8.3). Each fact ends with a citation number." |
| legal-review-answer.f.citations | citations | planned `answer_citations` | json | yes | no | n/a: keys are number, clause, heading, page and quote, for each citation of the row's own file, none an id | the numbered places the reasoning cites, in order. An empty answer still has citations to where Clavia looked. Written with the reasoning | pm:request-2026-11-30-review-tables.md "Each number keeps the clause, its heading, the page, and the exact quote." |
| legal-review-answer.f.edited-by-hand | edited by hand | planned `answer_edited_by_hand` | bool | yes | no | n/a: true or false, not an id | true once a person's edit replaced Clavia's reading (legal-review-answer.edit, legal-review-answer.change-from-chat); false again when legal-review-answer.restore brings back one of Clavia's readings. Use on one of two answers does not set it: Use keeps one of Clavia's readings (legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand). legal-review-answer.reread reads it: a hand-edited answer that reads differently waits. The card never shows it (legal-review-answer.r.an-edited-answer-looks-like-any-other) | pm:request-2026-11-30-review-tables.md "A different answer, and the answer was **verified or edited by hand**" |
| legal-review-answer.f.verified-by | verified by | planned `answer_verified_by` | id | no | yes | legal-review-answer.l.verified-by | who verified it: by Verify, Verify all, Verify all in this column, Use, an answer edit or a chat bulk edit they confirmed. Empty unless Verified. Marked personal: it names a person. Who sees it is legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table | pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one." |
| legal-review-answer.f.verified-on | verified on | planned `answer_verified_on` | date | no | no | n/a: a date, not an id | when it was verified, written with legal-review-answer.f.verified-by and emptied with it | pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one." |
| legal-review-answer.f.flagged-by | flagged by | planned `answer_flagged_by` | id | no | yes | legal-review-answer.l.flagged-by | who flagged it. Empty unless Flagged. Written by legal-review-answer.flag, emptied by legal-review-answer.remove-flag and by every action that clears a flag. Marked personal: it names a person. Who sees it is legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table | pm:request-2026-11-30-review-tables.md "A person thinks it is wrong or risky and wants it looked at. Flagging a verified answer removes its verification" |
| legal-review-answer.f.waiting-reading | waiting re-run reading | planned `answer_waiting_reading` | json | no | no | n/a: keys are value, empty kind, reasoning and citations, none an id | the new reading a re-run found for a verified or hand-edited answer that reads differently; the answer stays as it is until someone chooses. Written by legal-review-answer.reread; emptied by legal-review-answer.accept-rerun and legal-review-answer.reject-rerun | pm:request-2026-11-30-review-tables.md "**Stays as it is** until someone chooses" |
| legal-review-answer.f.rerun-outcome | re-run outcome | planned `answer_rerun_outcome` | choice: same, updated, different | no | no | n/a: a kind (kind.legal-review-rerun-outcome), not an id | what the last re-run of this answer found, shown under the answer in its card, the document view and review mode. Written by legal-review-answer.reread; how long it shows is legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened | pm:request-2026-11-30-review-tables.md "**The outcome of each answer**, shown under the answer in its card, in the document view and in review mode:" |
| legal-review-answer.f.clavias-reading | Clavia's reading | planned `answer_clavias_reading` | json | no | no | n/a: keys are value, empty kind, reasoning and citations, none an id | Clavia's last reading, kept when a person's edit replaces it, so History can say what Clavia read and Restore can bring it back with its reasoning. Written by legal-review-answer.read and legal-review-answer.reread; read by legal-review-answer.restore | pm:request-2026-11-30-review-tables.md "Clavia read <value>" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-answer.s.not-yet-verified | Not yet verified | Clavia read it and no one has checked it. It may carry the Needs review mark | `review state = not-yet-verified` | legal-review-answer.read; legal-review-answer.reread, when it takes the new reading; legal-review-answer.accept-rerun; legal-review-answer.restore; legal-review-answer.unverify, from Verified; legal-review-answer.remove-flag, from Flagged | legal-review-answer.verify; legal-review-answer.edit; legal-review-answer.choose-an-answer; legal-review-answer.verify-all; legal-review-answer.verify-all-in-a-column; legal-review-answer.change-from-chat; legal-review-answer.flag | no | pm:request-2026-11-30-review-tables.md "Clavia read it; no one has checked it" |
| legal-review-answer.s.verified | Verified | a person has checked it against the document | `review state = verified` | legal-review-answer.verify; legal-review-answer.edit; legal-review-answer.choose-an-answer; legal-review-answer.verify-all; legal-review-answer.verify-all-in-a-column; legal-review-answer.change-from-chat | legal-review-answer.unverify; legal-review-answer.flag; legal-review-answer.restore; legal-review-answer.accept-rerun | no | pm:request-2026-11-30-review-tables.md "A person has checked it against the document" |
| legal-review-answer.s.flagged | Flagged | a person thinks it is wrong or risky and wants it looked at. A re-run keeps the flag (legal-review-answer.reread.r.a-flag-survives-a-rerun) | `review state = flagged` | legal-review-answer.flag, from Not yet verified or from Verified | legal-review-answer.remove-flag; legal-review-answer.verify; legal-review-answer.edit; legal-review-answer.change-from-chat; legal-review-answer.restore | no | pm:request-2026-11-30-review-tables.md "A person thinks it is wrong or risky and wants it looked at. Flagging a verified answer removes its verification" |

## 4. Part-way states
None: an answer holds nobody part way through anything. A re-run reading that waits for Accept or Reject is a field of the answer (legal-review-answer.f.waiting-reading), not a person's place.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-answer.l.row | legal-review-row | planned row id on the answer | one | nothing | id only | cascade legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | n/a: a row has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: rows are never merged; several files are never joined into one row | n/a: an answer is never copied; a duplicated table reads its answers again (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) | pm:request-2026-11-30-review-tables.md "and its N answers leave this table. The document stays where it came from." |
| legal-review-answer.l.column | legal-review-column | planned column id on the answer | one | nothing | id only | cascade legal-review-column.remove.r.goes-at-once-with-undo | n/a: a column has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: columns are never merged | n/a: an answer is never copied; a duplicated table reads its answers again (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) | pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included." |
| legal-review-answer.l.verified-by | n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records) | planned verifier's user id on the answer | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays and History shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: an answer is never copied; a duplicate copies no verifications | pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one." |
| legal-review-answer.l.flagged-by | n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records) | planned flagger's user id on the answer | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays and History shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: an answer is never copied; a duplicate copies no flags | pm:request-2026-11-30-review-tables.md "A person thinks it is wrong or risky and wants it looked at. Flagging a verified answer removes its verification" |

Every JSON field of an answer was read for ids: legal-review-answer.f.two-answers, legal-review-answer.f.citations, legal-review-answer.f.waiting-reading and legal-review-answer.f.clavias-reading hold values, clauses, pages and quotes of the row's own file, and no record's id (each field's "holds ids of" cell). No inventory row names an answer, since no code makes one. Every field's store is open as q.legal-review-table-store.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Accept a re-run's different answer](../../answers/legal-review-answer-accept-rerun.md), [Change many answers by chat (bulk edit)](../../answers/legal-review-answer-change-from-chat.md), [Choose one of two possible answers](../../answers/legal-review-answer-choose-an-answer.md), [Edit an answer by hand](../../answers/legal-review-answer-edit.md), [Flag an answer](../../answers/legal-review-answer-flag.md), [Mark an answer Needs review when an answer it mentions changes](../../answers/legal-review-answer-mark-a-mentioning-answer.md), [Read a document and write its answer](../../answers/legal-review-answer-read.md), [Reject a re-run's different answer](../../answers/legal-review-answer-reject-rerun.md), [Remove the flag from an answer](../../answers/legal-review-answer-remove-flag.md), [Read an answer again in a re-run](../../answers/legal-review-answer-reread.md), [Re-run one answer](../../answers/legal-review-answer-rerun-one.md), [Restore an earlier answer from History](../../answers/legal-review-answer-restore.md), [Take the verification off an answer](../../answers/legal-review-answer-unverify.md), [Verify an answer](../../answers/legal-review-answer-verify.md), [Verify every answer left in a document](../../answers/legal-review-answer-verify-all.md), [Verify every answer left in a column](../../answers/legal-review-answer-verify-all-in-a-column.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-comment.l.answer | [legal-review-comment](../legal-review-comment/00-about.md) | id only | n/a: an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column) | n/a: an answer has no archive; archiving the table keeps its comments (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: answers are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-answer.l.column | cascade | Delete column on the column menu takes the column out at once, with Undo | legal-review-column.remove.r.goes-at-once-with-undo | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Delete a column and its answers, with Undo) | legal-review-answer.l.column | cascade | Delete column on the column menu takes the column out at once, with Undo | legal-review-column.remove.r.goes-at-once-with-undo | [open](../../answers/legal-review-column-remove.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-answer.l.row | cascade | The on-screen Remove from table acts at once; the row and its answers leave, the document stays | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-answer.l.row | cascade | The on-screen Remove from table acts at once; the row and its answers leave, the document stays | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-answer.l.column | cascade | the 5 answers of each preview column go with it, with their history and comments, as a remove takes a column's answers | legal-review-column.discard-preview.r.discard-removes-every-preview-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Delete a column and its answers, with Undo) | legal-review-answer.l.column | cascade | every answer of the column goes with it, verified ones included, with their comments and history; Undo puts them back | legal-review-column.remove.r.goes-at-once-with-undo | [open](../../answers/legal-review-column-remove.md) |
| legal-review-comment.add (Comment on an answer of a review table, and @mention people) | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its comment mark, its thread list and its History move | legal-review-comment.add.r.a-comment-starts-an-open-thread | [open](../../answers/legal-review-comment-add.md) |
| legal-review-comment.delete (Delete a comment on a review-table answer) | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its thread list and its History change | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it | [open](../../answers/legal-review-comment-delete.md) |
| legal-review-comment.edit (Edit your own comment on a review-table answer) | legal-review-comment.l.answer | keep | the answer's value, review state and History stay as they were | legal-review-comment.edit.r.saving-an-edit-changes-the-words | [open](../../answers/legal-review-comment-edit.md) |
| legal-review-comment.reopen (Reopen a resolved comment thread on a review-table answer) | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; its comment mark counts one more open thread | legal-review-comment.reopen.r.reopening-opens-the-thread-again | [open](../../answers/legal-review-comment-reopen.md) |
| legal-review-comment.reply (Reply to a comment thread on a review-table answer) | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its thread and History move | legal-review-comment.reply.r.a-reply-joins-the-thread | [open](../../answers/legal-review-comment-reply.md) |
| legal-review-comment.resolve (Resolve a comment thread on a review-table answer) | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; its comment mark counts one fewer open thread | legal-review-comment.resolve.r.resolving-settles-the-thread | [open](../../answers/legal-review-comment-resolve.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-answer.l.row | cascade | every answer of each removed row goes with it, with its comments and history; Undo puts them back | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-answer.l.row | cascade | every answer of the row goes with it, with its comments and history; Undo within 10 seconds puts them back | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the accepted the re-run <new> in place of <old> kind on Answer history events (`kind.legal-review-answer-event.accepted-rerun`) | legal-review-answer.accept-rerun | [open](../../answers/legal-review-answer-accept-rerun.md) |
| the undid the re-run and went back to <old> kind on Answer history events (`kind.legal-review-answer-event.undid-rerun`) | legal-review-answer.accept-rerun | [open](../../answers/legal-review-answer-accept-rerun.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.accept-rerun | [open](../../answers/legal-review-answer-accept-rerun.md) |
| the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer (`kind.legal-review-rerun-outcome.different`) | legal-review-answer.accept-rerun | [open](../../answers/legal-review-answer-accept-rerun.md) |
| the Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) kind on Answer history events (`kind.legal-review-answer-event.edited`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.changes-answers`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the Which documents should I change <column> for? — a bulk edit names no documents; All N, The ones I name (Something else); needed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.which-documents-to-change`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the 4. Changing answers: set, change or make <column> to <value> for … kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.change-answers`) | legal-review-answer.change-from-chat | [open](../../answers/legal-review-answer-change-from-chat.md) |
| the chose <X> from <clause>, and verified it (one of two possible answers) kind on Answer history events (`kind.legal-review-answer-event.chose-one-of-two`) | legal-review-answer.choose-an-answer | [open](../../answers/legal-review-answer-choose-an-answer.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.choose-an-answer | [open](../../answers/legal-review-answer-choose-an-answer.md) |
| the Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) kind on Answer history events (`kind.legal-review-answer-event.edited`) | legal-review-answer.edit | [open](../../answers/legal-review-answer-edit.md) |
| the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-applicable`) | legal-review-answer.edit | [open](../../answers/legal-review-answer-edit.md) |
| the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-found`) | legal-review-answer.edit | [open](../../answers/legal-review-answer-edit.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.edit | [open](../../answers/legal-review-answer-edit.md) |
| the flagged it kind on Answer history events (`kind.legal-review-answer-event.flagged`) | legal-review-answer.flag | [open](../../answers/legal-review-answer-flag.md) |
| the flagged it and removed the verification kind on Answer history events (`kind.legal-review-answer-event.flagged-and-removed-the-verification`) | legal-review-answer.flag | [open](../../answers/legal-review-answer-flag.md) |
| the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell (`kind.legal-review-cell-status.flagged`) | legal-review-answer.flag | [open](../../answers/legal-review-answer-flag.md) |
| the marked it Needs review: <column> changed (a mentioned answer changed) kind on Answer history events (`kind.legal-review-answer-event.marked-needs-review-column-changed`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.needs-review`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Edit an answer by hand (`legal-review-answer.edit`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Restore an earlier answer from History (`legal-review-answer.restore`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Read an answer again in a re-run (`legal-review-answer.reread`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Accept a re-run's different answer (`legal-review-answer.accept-rerun`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Choose one of two possible answers (`legal-review-answer.choose-an-answer`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the action Change many answers by chat (bulk edit) (`legal-review-answer.change-from-chat`) | legal-review-answer.mark-a-mentioning-answer | [open](../../answers/legal-review-answer-mark-a-mentioning-answer.md) |
| the could not read the file kind on Answer history events (`kind.legal-review-answer-event.could-not-read`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the found <value> in <clause> (Clavia read a value; the clause opens the document there) kind on Answer history events (`kind.legal-review-answer-event.found-a-value`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the found nothing in the document (Clavia found nothing: Not found) kind on Answer history events (`kind.legal-review-answer-event.found-nothing`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the marked it Needs review (low confidence) kind on Answer history events (`kind.legal-review-answer-event.marked-needs-review`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the marked it Not applicable kind on Answer history events (`kind.legal-review-answer-event.marked-not-applicable`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.needs-review`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-applicable`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-found`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Not run — Clavia has not read that document for that column, so the cell holds no answer and is not reviewed (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); whether a column condition can leave cells Not run is dec.2026-12-02.no-column-conditions-in-this-version kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-run`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed kind on Statuses of a review-table cell (`kind.legal-review-cell-status.unreadable`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the action A reading of a review table starts, waits its turn, shows its progress and ends (`legal-review-reading.start`) | legal-review-answer.read | [open](../../answers/legal-review-answer-read.md) |
| the kept <old> over the re-run <new> kind on Answer history events (`kind.legal-review-answer-event.kept-over-rerun`) | legal-review-answer.reject-rerun | [open](../../answers/legal-review-answer-reject-rerun.md) |
| the A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) kind on Outcomes of a re-run of one answer (`kind.legal-review-rerun-outcome.different`) | legal-review-answer.reject-rerun | [open](../../answers/legal-review-answer-reject-rerun.md) |
| the removed the flag kind on Answer history events (`kind.legal-review-answer-event.removed-the-flag`) | legal-review-answer.remove-flag | [open](../../answers/legal-review-answer-remove-flag.md) |
| the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell (`kind.legal-review-cell-status.flagged`) | legal-review-answer.remove-flag | [open](../../answers/legal-review-answer-remove-flag.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.remove-flag | [open](../../answers/legal-review-answer-remove-flag.md) |
| the re-ran it: now reads <value> kind on Answer history events (`kind.legal-review-answer-event.reran-now-reads`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the re-ran it: same answer kind on Answer history events (`kind.legal-review-answer-event.reran-same`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the undid the re-run and went back to <old> kind on Answer history events (`kind.legal-review-answer-event.undid-rerun`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.needs-review`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-applicable`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-found`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the The same answer: unchanged, it keeps its state; shown as Answer remains same (legal-review-answer.reread.r.the-same-answer-keeps-its-state) kind on Outcomes of a re-run of one answer (`kind.legal-review-rerun-outcome.same`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the A different answer to one not verified and not edited by hand: it takes the new reading and is marked Needs review; shown as Answer updated with Undo, which puts the old answer back (legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading) kind on Outcomes of a re-run of one answer (`kind.legal-review-rerun-outcome.updated`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the action A reading of a review table starts, waits its turn, shows its progress and ends (`legal-review-reading.start`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the action Re-run one answer (`legal-review-answer.rerun-one`) | legal-review-answer.reread | [open](../../answers/legal-review-answer-reread.md) |
| the action Ask Clavia in the table's chat to re-run a column, a row or one answer (`legal-review-reading.rerun-from-chat`) | legal-review-answer.rerun-one | [open](../../answers/legal-review-answer-rerun-one.md) |
| the restored <value> kind on Answer history events (`kind.legal-review-answer-event.restored`) | legal-review-answer.restore | [open](../../answers/legal-review-answer-restore.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.restore | [open](../../answers/legal-review-answer-restore.md) |
| the removed the verification kind on Answer history events (`kind.legal-review-answer-event.removed-the-verification`) | legal-review-answer.unverify | [open](../../answers/legal-review-answer-unverify.md) |
| the Not yet verified — Clavia read it and no one has checked it kind on Statuses of a review-table cell (`kind.legal-review-cell-status.not-yet-verified`) | legal-review-answer.unverify | [open](../../answers/legal-review-answer-unverify.md) |
| the verified it kind on Answer history events (`kind.legal-review-answer-event.verified`) | legal-review-answer.verify | [open](../../answers/legal-review-answer-verify.md) |
| the verified it and removed the flag kind on Answer history events (`kind.legal-review-answer-event.verified-and-removed-the-flag`) | legal-review-answer.verify | [open](../../answers/legal-review-answer-verify.md) |
| the Flagged — a person thinks the answer is wrong or risky and wants it looked at kind on Statuses of a review-table cell (`kind.legal-review-cell-status.flagged`) | legal-review-answer.verify | [open](../../answers/legal-review-answer-verify.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.verify | [open](../../answers/legal-review-answer-verify.md) |
| the verified it kind on Answer history events (`kind.legal-review-answer-event.verified`) | legal-review-answer.verify-all | [open](../../answers/legal-review-answer-verify-all.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.verify-all | [open](../../answers/legal-review-answer-verify-all.md) |
| the verified it kind on Answer history events (`kind.legal-review-answer-event.verified`) | legal-review-answer.verify-all-in-a-column | [open](../../answers/legal-review-answer-verify-all-in-a-column.md) |
| the Verified — a person has checked it against the document kind on Statuses of a review-table cell (`kind.legal-review-cell-status.verified`) | legal-review-answer.verify-all-in-a-column | [open](../../answers/legal-review-answer-verify-all-in-a-column.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-answer.c.is-counted | counted in the footer | the answer is in a column shown to this person, and its cell is not Unreadable and not Not run (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); for the owner, Edit, Legal Admins and View it may be on any row of the table, and for a Review person only on a row assigned to them (legal-review-row.c.is-assigned-to-them); the footer's X and N (X of N answers verified) count such answers, and so do Clavia's review counts. The answer of 30 Nov narrows §23 for a Review person | pm:request-2026-11-30-review-tables.md "T counts every answer in the columns shown to that person, except unreadable cells, so these counts and review mode's queue (22.2) always agree." · pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)" · pm:request-2026-11-30-review-tables.md "for a Review person, the progress line and Clavia both count only their own rows" |
| legal-review-answer.c.is-in-the-queue | in the review queue | the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row) | pm:request-2026-11-30-review-tables.md "Every answer in a shown column that is **Needs review** and not verified, and every **Flagged** answer. For a Review person, only their own rows." |
| legal-review-answer.c.verify-all-takes-it | taken by Verify all | the answer is Not yet verified, has no two possible answers, is not empty (Not found, Not applicable), and its cell is not Unreadable | pm:request-2026-11-30-review-tables.md "**Verify all** verifies every answer left in the row, except those with two possible answers, empty answers (Not found, Not applicable), flagged answers and unreadable cells" |

## 9. Always-true rules

#### legal-review-answer.r.a-table-is-done-when-its-answers-are-verified · A table is done when its answers are verified
**The system shall** offer every answer of a review table to people for review (verify the right ones, edit the wrong ones, flag the doubtful ones, comment), and shall count a table as done when its answers are verified; no status marks it done, the footer shows how far it is (legal-review-answer.r.under-grid-everyone-least-column-shown).

```rule
id: legal-review-answer.r.a-table-is-done-when-its-answers-are-verified
ears: ubiquitous
uses: [legal-review-answer.f.review-state, legal-review-answer.c.is-counted]
cases: [figures]
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.supplier-renewals-is-done]
sources:
  - pm:request-2026-11-30-review-tables.md "People then **review** the answers: verify the right ones, edit the wrong ones, flag the doubtful ones and comment. A table is done when its answers are verified."
```
#### legal-review-answer.r.one-review-state-at-a-time · One review state at a time
**The system shall** keep every answer in exactly one review state at a time, Not yet verified, Verified or Flagged, so verifying an answer clears its flag and flagging a verified answer removes its verification.

```rule
id: legal-review-answer.r.one-review-state-at-a-time
ears: ubiquitous
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.supplier-renewals-is-done]
sources:
  - pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time."
  - pm:request-2026-11-30-review-tables.md "E3 One review state at a time: Not yet verified (± Needs review), Verified, Flagged."
```

The decisions log's E3 also says Flag is not available on a verified answer; round 7's S8 replaced it (a verified answer may be flagged, which removes its verification: legal-review-answer.flag.r.shown-on-a-verified-answer-too), and the description, the later word, says the same.
#### legal-review-answer.r.needs-review-is-not-a-fourth-state · Needs review is a mark, not a fourth state
**The system shall** keep an answer marked Needs review in Not yet verified, and shall end the mark when the answer is verified, edited or flagged.

```rule
id: legal-review-answer.r.needs-review-is-not-a-fourth-state
ears: ubiquitous
uses: [legal-review-answer.f.needs-review, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.supplier-renewals-is-done]
sources:
  - pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified. Verifying, editing or flagging it ends the mark."
```
```example
id: legal-review-answer.x.supplier-renewals-is-done
rules: [legal-review-answer.r.a-table-is-done-when-its-answers-are-verified, legal-review-answer.r.one-review-state-at-a-time, legal-review-answer.r.needs-review-is-not-a-fourth-state]
case: figures
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Supplier renewals has 3 documents and 2 shown columns: 6 answers
  - 4 are Verified; Pylon MSA's Notice period is Not yet verified with Needs review; Ridge DPA's Renewal date is Flagged
when: Grace verifies the Pylon answer, then verifies the flagged Ridge answer
then:
  - the Pylon answer is Verified and its Needs review mark is gone
  - the Ridge answer is Verified and no longer Flagged
  - the footer reads 6 of 6 answers verified; nothing else marks the table done
proof: none
```
#### legal-review-answer.r.not-found-means-the-document-doesnt-say · Not found means the document doesn't say
**The system shall** use Not found for an empty answer only when the document doesn't say, and shall review it like any other answer, one by one.

```rule
id: legal-review-answer.r.not-found-means-the-document-doesnt-say
ears: ubiquitous
uses: [legal-review-answer.f.empty-kind]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.two-empty-answers]
sources:
  - pm:request-2026-11-30-review-tables.md "**Not found** — the document doesn't say."
  - pm:request-2026-11-30-review-tables.md "An answer can also be **empty**, in one of two ways. An empty answer is reviewed like any other, one by one (Verify all leaves it out, 21.3):"
```
#### legal-review-answer.r.not-applicable-means-the-question-doesnt-apply · Not applicable means the question doesn't apply
**The system shall** use Not applicable for an empty answer only when the question doesn't apply to this document, such as a notice period on a contract that doesn't renew, and shall review it like any other answer, one by one.

```rule
id: legal-review-answer.r.not-applicable-means-the-question-doesnt-apply
ears: ubiquitous
uses: [legal-review-answer.f.empty-kind]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.two-empty-answers]
sources:
  - pm:request-2026-11-30-review-tables.md "**Not applicable** — the question doesn't apply to this document (a notice period on a contract that doesn't renew)."
  - pm:request-2026-11-30-review-tables.md "E2 Two empty states: Not found, Not applicable; set by Clavia or a person; both verified like any answer."
```
#### legal-review-answer.r.unreadable-cells-are-not-reviewed · Unreadable cells are not reviewed
**The system shall** make every cell of a row whose file Clavia cannot read Unreadable, hold no answer in it, and leave it out of review: no Verify, Flag, Edit or Re-run on it, and it is not counted (legal-review-answer.c.is-counted).

```rule
id: legal-review-answer.r.unreadable-cells-are-not-reviewed
ears: ubiquitous
uses: [legal-review-answer.f.unreadable, legal-review-answer.c.is-counted]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.two-empty-answers]
sources:
  - pm:request-2026-11-30-review-tables.md "A file Clavia cannot read makes every cell of its row **Unreadable** (13.7). Unreadable cells are not reviewed."
  - pm:request-2026-11-30-review-tables.md "**Re-run** — this answer only (15.6); not on an unreadable row."
```
```example
id: legal-review-answer.x.two-empty-answers
rules: [legal-review-answer.r.not-found-means-the-document-doesnt-say, legal-review-answer.r.not-applicable-means-the-question-doesnt-apply, legal-review-answer.r.unreadable-cells-are-not-reviewed]
case: n/a: an always-true rule, not a case
states: [legal-review-answer.s.not-yet-verified]
given:
  - the Fees column on Kestrel NDA: the NDA has no fees
  - the Notice period column on Brightline: a fixed-term contract that doesn't renew
  - a scanned Orion lease with no text even after text recognition
when: Clavia reads the three rows
then:
  - Kestrel's Fees is Not found, Brightline's Notice period is Not applicable; both are Not yet verified, and Grace verifies each one by one
  - every Orion cell is Unreadable, offers no Verify, Flag, Edit or Re-run, and is left out of the counts
proof: none
```
#### legal-review-answer.r.confidence-is-never-shown-as-a-number · Confidence is never a number
**The system shall** never show Clavia's confidence as a number or a percentage, anywhere: a cell, the card, the document view, review mode, the chat or an export shows only the Needs review mark.

```rule
id: legal-review-answer.r.confidence-is-never-shown-as-a-number
ears: ubiquitous
uses: [legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-low-confidence-answer]
sources:
  - pm:request-2026-11-30-review-tables.md "Confidence is never shown as a number or percentage, anywhere."
```
#### legal-review-answer.r.dates-in-answers-read-d-mon-yyyy · Dates in answers read D Mon YYYY
**The system shall** write and show every date in an answer as day, short month and four-figure year (30 Jun 2027), in cells, the card, the document view, review mode and the chat.

```rule
id: legal-review-answer.r.dates-in-answers-read-d-mon-yyyy
ears: ubiquitous
uses: [legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-low-confidence-answer]
sources:
  - pm:request-2026-11-30-review-tables.md "Dates in answers read **"
  - pm:request-2026-11-30-review-tables.md "D Mon YYYY"
```
```example
id: legal-review-answer.x.a-low-confidence-answer
rules: [legal-review-answer.r.confidence-is-never-shown-as-a-number, legal-review-answer.r.dates-in-answers-read-d-mon-yyyy]
case: n/a: an always-true rule, not a case
states: [legal-review-answer.s.not-yet-verified]
given:
  - Clavia read Pylon MSA's Renewal date from a hard-to-read scan, with low confidence
when: Matt opens the cell's card
then:
  - the cell and the card show 1 Mar 2027 with the Needs review mark
  - no number or percentage of confidence shows anywhere, and the reasoning says the scan was hard to read
proof: none
```
#### legal-review-answer.r.an-answer-keeps-a-history-of-every-act · An answer keeps a History of every act
**The system shall** keep for every answer one History line for each reading, change and review act on it, of a kind from kinds-legal-review-answer-event, and shall offer Restore under earlier values (legal-review-answer.restore).

```rule
id: legal-review-answer.r.an-answer-keeps-a-history-of-every-act
ears: ubiquitous
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.pylon-history]
sources:
  - pm:request-2026-11-30-review-tables.md "An answer keeps a **History** of every reading, change and review act, with Restore (20.3)."
```
#### legal-review-answer.r.line-per-event-newest-first-grouped · History: one line per event, newest first, by day
**The system shall** show an answer's History as one line per event, newest first, grouped under the day (Monday 26 October): the face (Clavia's quill or the person's initials), the name (You for the reader), what happened with values in bold and longer detail on hover, and the time at the right; the list ends with Column added to the table.

```rule
id: legal-review-answer.r.line-per-event-newest-first-grouped
ears: ubiquitous
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.pylon-history]
sources:
  - pm:request-2026-11-30-review-tables.md "One line per event, newest first, grouped under the day ("
  - pm:request-2026-11-30-review-tables.md "and what happened, with values in bold and longer detail on hover; the time at the right. The list ends with "
```
#### legal-review-answer.r.commented-replied-links-open-comments-tab · History links into the comments and the document
**When** a person clicks commented or replied on a History line, **the system shall** open the Comments tab at that comment, marked for a moment; and when they click found the answer in <clause>, **the system shall** open the document at that clause.

```rule
id: legal-review-answer.r.commented-replied-links-open-comments-tab
ears: event
uses: [legal-review-table.c.may-open-the-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.pylon-history]
sources:
  - pm:request-2026-11-30-review-tables.md " are links that open the Comments tab at that comment, marked for a moment. "
```
#### legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table · Who verified or flagged is seen by everyone on the table
**The system shall** show who verified, flagged, edited or restored an answer, and when, to everyone on the table, in the answer's History and, for people with a chat, in Clavia's answers to review questions; nobody else sees them.

```rule
id: legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table
ears: ubiquitous
uses: [legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.pylon-history]
sources:
  - pm:request-2026-11-30-review-tables.md "E5 Everyone on the table sees every answer with its review state."
  - pm:request-2026-11-30-review-tables.md "Grace Coleman verified it on 26 Oct."
```

This is the who-may rule of the two fields that name a person (legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by). A Review person's chat answers cite only their own rows (conv.review-table-chat.r.a-review-person-cites-only-their-rows).
```example
id: legal-review-answer.x.pylon-history
rules: [legal-review-answer.r.an-answer-keeps-a-history-of-every-act, legal-review-answer.r.line-per-event-newest-first-grouped, legal-review-answer.r.commented-replied-links-open-comments-tab, legal-review-answer.r.who-acted-is-seen-by-everyone-on-the-table]
case: who-may
states: []
given:
  - on Monday 26 October Clavia found 1 Mar 2027 in clause 14.1 of Pylon MSA, Matt commented, and Grace Coleman verified it
  - Sam has View on the table
when: Sam opens History on the answer's card and clicks commented
then:
  - under Monday 26 October: Grace Coleman verified it, Matt commented, Clavia found 1 Mar 2027 in clause 14.1, newest first, then Column added to the table
  - the Comments tab opens at Matt's comment, marked for a moment
  - Sam sees who verified it; Sam cannot open the clause, which needs the document
proof: none
```
#### legal-review-answer.r.everyone-on-the-table-sees-every-answer-and-its-state · Everyone on the table sees every answer and its state
**The system shall** show every answer of a table, with its review state and marks, to everyone on the table, View and Review included, on every row; who may act on it is legal-review-table.c.may-review-the-row.

```rule
id: legal-review-answer.r.everyone-on-the-table-sees-every-answer-and-its-state
ears: ubiquitous
uses: [legal-review-table.c.may-see, legal-review-answer.f.review-state]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "E5 Everyone on the table sees every answer with its review state."
```
#### legal-review-answer.r.what-a-cell-shows · What a cell shows
**The system shall** show in each cell one of: that it is being read; ··· for a preview column outside the first 5; Not run; the answer; the answer with its Needs review, Verified or Flagged mark; Not found; Not applicable; Unreadable; and, on top of any of them, a comment mark when it has open comments; the rules below give each.

```rule
id: legal-review-answer.r.what-a-cell-shows
ears: ubiquitous
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-12-02.a-cell-can-be-not-run
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "### 17.1 What a cell shows"
  - pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**"
```
#### legal-review-answer.r.being-read-being-read-click-says · A cell being read
**When** a person clicks a cell while Clavia reads it, **the system shall** show that it is being read and say Still reading this document. (legal-review-reading.start.t.still-reading).

```rule
id: legal-review-answer.r.being-read-being-read-click-says
ears: event
uses: [legal-review-reading.s.running]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "That it is being read; a click says"
  - pm:request-2026-11-30-review-tables.md "Still reading this document."
```
#### legal-review-answer.r.preview-outside-first-5-hover-not · A preview column outside the first 5
**The system shall** show ··· in a preview column's cells outside the first 5 documents, with the hover Not run yet, and keep no answer there until the column is run.

```rule
id: legal-review-answer.r.preview-outside-first-5-hover-not
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "Preview, outside the first 5"
  - pm:request-2026-11-30-review-tables.md "Not run yet"
```
#### legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run · A cell Clavia has not read is Not run
**While** Clavia has not read a row's document for a column and is not reading it, **the system shall** show the cell as Not run, keep no answer there, leave it out of the review queue, of Verify all and of the footer's counts, and read it only when a reading reaches it. Such a cell is one a stopped reading did not reach in a new column (legal-review-reading.stop), and a preview column's cell outside the first 5, which keeps its ··· and hover Not run yet (legal-review-answer.r.preview-outside-first-5-hover-not) until the preview design of 2026-12-03. A column carries no condition in this version, so no cell is Not run for any other reason (dec.2026-12-02.no-column-conditions-in-this-version).

```rule
id: legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run
ears: state
uses: [legal-review-answer.c.is-counted, legal-review-answer.c.is-in-the-queue, legal-review-answer.c.verify-all-takes-it]
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-cell-can-be-not-run
questions: []
examples: [legal-review-answer.x.a-stopped-column-is-not-run]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**: Clavia has not read that document for that column (for example, a column whose condition is not met)."
  - pm:request-2026-11-30-review-tables.md "Not run yet"
  - pm:request-2026-12-02-review-tables-new-design.md "no column conditions in this version (@ mentions only). A cell is Not run only where Clavia has not read it yet, for example a stopped reading or the rows outside a preview."
```
```example
id: legal-review-answer.x.a-stopped-column-is-not-run
rules: [legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace added the column Insurance minimum to Supplier renewals (10 documents) and stopped its reading after 4
when: she looks at the column and its footer
then:
  - the 4 read cells show their answers; the other 6 show Not run and hold no answer
  - the footer's X of N and the review queue leave the 6 out; Verify all on a row takes nothing from them
  - read back: Grace presses Read the other 6 in the chat; the 6 cells are read and Not run goes
proof: none
```
#### legal-review-answer.r.not-yet-verified-answer · A Not yet verified answer
**The system shall** show a Not yet verified answer as the answer alone, with no mark.

```rule
id: legal-review-answer.r.not-yet-verified-answer
ears: ubiquitous
uses: []
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "- 17.1 What a cell shows: Not yet verified · The answer"
```
#### legal-review-answer.r.needs-review-answer-needs-review-mark · The Needs review mark
**The system shall** show an answer marked Needs review as the answer and a Needs review mark, with the hover Needs review.

```rule
id: legal-review-answer.r.needs-review-answer-needs-review-mark
ears: ubiquitous
uses: [legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "The answer and a Needs review mark (hover: "
```
#### legal-review-answer.r.verified-answer-verified-mark-hover-verified · The Verified mark
**The system shall** show a Verified answer as the answer and a Verified mark, with the hover Verified.

```rule
id: legal-review-answer.r.verified-answer-verified-mark-hover-verified
ears: ubiquitous
uses: []
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "The answer and a Verified mark (hover: "
```
#### legal-review-answer.r.flagged-answer-flagged-mark-hover-flagged · The Flagged mark
**The system shall** show a Flagged answer as the answer and a Flagged mark, with the hover Flagged, in place of the Needs review mark.

```rule
id: legal-review-answer.r.flagged-answer-flagged-mark-hover-flagged
ears: ubiquitous
uses: []
cases: []
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "The answer and a Flagged mark (hover: "
  - pm:request-2026-11-30-review-tables.md "in place of the Needs review mark"
```
#### legal-review-answer.r.not-found-not-found · A Not found cell
**The system shall** show an answer whose empty kind is not-found as the words Not found.

```rule
id: legal-review-answer.r.not-found-not-found
ears: ubiquitous
uses: [legal-review-answer.f.empty-kind]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "- 17.1 What a cell shows: Not found · "
```
#### legal-review-answer.r.not-applicable-not-applicable · A Not applicable cell
**The system shall** show an answer whose empty kind is not-applicable as the words Not applicable.

```rule
id: legal-review-answer.r.not-applicable-not-applicable
ears: ubiquitous
uses: [legal-review-answer.f.empty-kind]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "- 17.1 What a cell shows: Not applicable · "
```
#### legal-review-answer.r.unreadable-unreadable · An Unreadable cell
**The system shall** show every cell of an unreadable row as the word Unreadable.

```rule
id: legal-review-answer.r.unreadable-unreadable
ears: ubiquitous
uses: [legal-review-answer.f.unreadable]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "- 17.1 What a cell shows: Unreadable · "
```
#### legal-review-answer.r.open-comments-comment-mark-corner-hover · The comment mark
**The system shall** show a comment mark in the corner of a cell whose answer has open comment threads, with the hover N comments, N being its open threads (legal-review-comment.s.open).

```rule
id: legal-review-answer.r.open-comments-comment-mark-corner-hover
ears: ubiquitous
uses: [legal-review-comment.s.open]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "A comment mark in its corner (hover: "
```
#### legal-review-answer.r.possible-answers-needs-review-mark · Two possible answers in a cell
**The system shall** show an answer with two possible answers as <A> or <B>, with the Needs review mark.

```rule
id: legal-review-answer.r.possible-answers-needs-review-mark
ears: ubiquitous
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "- 17.1 What a cell shows: Two possible answers · "
```
#### legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour · A Single select or Multi-select answer is a chip in its colour
**The system shall** show a Single select or Multi-select answer as a chip in its option's colour, one of the 12 of kinds-legal-review-option-colour, one chip per option picked.

```rule
id: legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour
ears: ubiquitous
uses: [legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-12-02.twelve-option-colours
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The answer shows as a chip in its colour."
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
```
#### legal-review-answer.r.re-run-found-different-answer-waiting · A re-run reading that waits
**The system shall** show an answer whose re-run found a different answer that waits for Accept or Reject as the answer as it was, and show the choice only in its card, the document view and review mode.

```rule
id: legal-review-answer.r.re-run-found-different-answer-waiting
ears: ubiquitous
uses: [legal-review-answer.f.waiting-reading]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "Re-run found a different answer, waiting"
  - pm:request-2026-11-30-review-tables.md "The answer as it was; the card shows the choice (15.6)"
```
#### legal-review-answer.r.an-edited-answer-looks-like-any-other · An edited answer looks like any other
**The system shall** show an answer a person edited like any other answer, in the cell, the card and the document view; the edit shows only in History.

```rule
id: legal-review-answer.r.an-edited-answer-looks-like-any-other
ears: ubiquitous
uses: [legal-review-answer.f.edited-by-hand]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.a-row-of-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "An edited answer looks like any other answer; the edit shows only in History (20.3)."
```
```example
id: legal-review-answer.x.a-row-of-cells
rules: [legal-review-answer.r.what-a-cell-shows, legal-review-answer.r.being-read-being-read-click-says, legal-review-answer.r.preview-outside-first-5-hover-not, legal-review-answer.r.not-yet-verified-answer, legal-review-answer.r.needs-review-answer-needs-review-mark, legal-review-answer.r.verified-answer-verified-mark-hover-verified, legal-review-answer.r.flagged-answer-flagged-mark-hover-flagged, legal-review-answer.r.not-found-not-found, legal-review-answer.r.not-applicable-not-applicable, legal-review-answer.r.unreadable-unreadable, legal-review-answer.r.open-comments-comment-mark-corner-hover, legal-review-answer.r.possible-answers-needs-review-mark, legal-review-answer.r.a-select-answer-is-a-chip-in-its-colour, legal-review-answer.r.re-run-found-different-answer-waiting, legal-review-answer.r.an-edited-answer-looks-like-any-other]
case: figures
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Supplier renewals: Pylon MSA's Renewal date is 1 Mar 2027, verified; its Notice period, edited by Grace to 90 days, is verified; its Governing law, a Single select, is England in green
  - Brightline's Notice period is 60 days or 90 days, with Needs review; its Liability cap is flagged, with 2 open threads
  - Kestrel's Fees is Not found; Ridge's Notice period is Not applicable; every Orion cell is Unreadable
  - a preview column Change of control has read only the first 5 rows; Quill's Renewal date is being read; a re-run found 15 Apr 2027 for Pylon's verified Renewal date
when: Matt looks at the grid, hovers the marks, and clicks Quill's Renewal date
then:
  - Pylon's Renewal date shows 1 Mar 2027 with the Verified mark (hover Verified), not the re-run's 15 Apr 2027, which only its card shows
  - Pylon's Notice period shows 90 days with the Verified mark and nothing saying it was edited; Governing law shows a green England chip
  - Brightline's Notice period shows 60 days or 90 days with the Needs review mark; its Liability cap shows the Flagged mark in place of Needs review, and a comment mark (hover 2 comments)
  - Kestrel's cell reads Not found, Ridge's Not applicable, Orion's Unreadable; rows 6 and on of Change of control show ··· (hover Not run yet)
  - the click on Quill's cell says Still reading this document.
proof: none
```
#### legal-review-answer.r.a-click-opens-the-card · A click opens the card
**When** a person clicks a cell, **the system shall** open the cell's card; clicking the cell again, or outside the card, **the system shall** close it.

```rule
id: legal-review-answer.r.a-click-opens-the-card
ears: event
uses: [legal-review-table.c.may-open-a-card]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.matt-opens-a-card]
sources:
  - pm:request-2026-11-30-review-tables.md "**Click** opens the cell's card (section 18); clicking it again, or outside, closes it."
```
#### legal-review-answer.r.while-comments-history-panel-open-clicking · Clicking another cell while the panel is open
**When** a person picks a cell other than the open one, with the Comments and History panel showing, **the system shall** put that cell's answer, comments and History in the panel.

```rule
id: legal-review-answer.r.while-comments-history-panel-open-clicking
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.matt-opens-a-card]
sources:
  - pm:request-2026-11-30-review-tables.md "While the Comments and History panel is open, clicking another cell shows that cell in the panel."
```
#### legal-review-answer.r.keyboard-cell-takes-focus-arrows-move · Moving through cells with the keyboard
**When** a person uses the keyboard on the grid, **the system shall** give focus to one cell, move it with the arrows, and open the card on Enter or Space.

```rule
id: legal-review-answer.r.keyboard-cell-takes-focus-arrows-move
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.matt-opens-a-card]
sources:
  - pm:request-2026-11-30-review-tables.md "**Keyboard:** one cell takes focus; the arrows move; Enter or Space opens the card."
```
#### legal-review-answer.r.the-card-opens-at-the-cell · The card opens at the cell
**When** a card opens, **the system shall** place it over the grid at the cell, wherever there is room, and first scroll the grid sideways to bring the cell into view when it is off screen.

```rule
id: legal-review-answer.r.the-card-opens-at-the-cell
ears: event
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.matt-opens-a-card]
sources:
  - pm:request-2026-11-30-review-tables.md "Opens over the grid at the cell, wherever there is room; if the cell is off screen sideways, the grid scrolls it into view first."
```
```example
id: legal-review-answer.x.matt-opens-a-card
rules: [legal-review-answer.r.a-click-opens-the-card, legal-review-answer.r.while-comments-history-panel-open-clicking, legal-review-answer.r.keyboard-cell-takes-focus-arrows-move, legal-review-answer.r.the-card-opens-at-the-cell]
case: keyboard
states: []
given:
  - Matt has Edit on Supplier renewals; the Liability cap column is off screen to the right
when: Matt moves focus with the arrows to Brightline's Liability cap and presses Enter, opens History, then clicks Pylon's Liability cap
then:
  - the grid scrolls the column into view and the card opens over the grid at the cell
  - History opens in the panel in place of the card
  - clicking Pylon's cell shows Pylon's answer in the panel
  - clicking outside the panel and card closes them
proof: none
```
#### legal-review-answer.r.each-card-tool-shows-only-to-who-may · Each card tool shows only to who may use it
**While** a card is open, **the system shall** show its header as the column's name with its mark, then the tools as icons, in this order, each only to who may use it: Verify or Verified, Flag or Flagged, History and Re-run, then Close; Verify, Flag and Re-run to the owner, Edit and Legal Admins on every row and to a Review person on their own rows (legal-review-table.c.may-review-the-row); History to everyone; Close to everyone; and no Re-run on an unreadable row.

```rule
id: legal-review-answer.r.each-card-tool-shows-only-to-who-may
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.f.unreadable]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Cell card: the column name with its mark, then Verify, Flag, History, Re-run and Close as icons; Answer; Reasoning with citation numbers; the comments, and Add a comment."
  - pm:request-2026-11-30-review-tables.md "The column's type icon and name, then the tools. Each tool shows only to who may use it (owner, Edit, Legal Admin on every row; Review on own rows):"
  - pm:request-2026-11-30-review-tables.md "**History** — for everyone; opens the panel's History tab (20.3)."
  - pm:request-2026-11-30-review-tables.md "**Re-run** — this answer only (15.6); not on an unreadable row."
```
#### legal-review-answer.r.the-answer-head · The answer head on the card
**While** a card is open, **the system shall** show Answer, with the Needs review mark beside it when it applies, and, for who may edit the answer, a pencil on the answer (Edit answer) that turns it into its field (legal-review-answer.edit.r.edit-turns-the-answer-into-its-field).

```rule
id: legal-review-answer.r.the-answer-head
ears: state
uses: [legal-review-answer.f.needs-review, legal-review-table.c.may-review-the-row]
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a pencil on the answer in the cell card (Edit answer), or a double-click on the cell."
  - pm:request-2026-11-30-review-tables.md "with the **Needs review** mark beside it when it applies, and **Edit** on the right (who may edit)."
```
#### legal-review-answer.r.the-answer-or-its-empty-word · The answer or its empty word
**While** a card is open, **the system shall** show under the head the answer itself, or Not found, Not applicable or Unreadable.

```rule
id: legal-review-answer.r.the-answer-or-its-empty-word
ears: state
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The answer itself, or "
```
#### legal-review-answer.r.the-reasoning-on-the-card · The reasoning on the card
**While** a card is open, **the system shall** show Reasoning: Clavia's few sentences on what it found, where, and what it isn't sure of, each fact ending with a citation number; how Clavia writes it is conv.review-reading.r.reasoning-few-sentences-document-says-clavia.

```rule
id: legal-review-answer.r.the-reasoning-on-the-card
ears: state
uses: [legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia's explanation in a few sentences of what it found, where, and what it isn't sure of (B8.3). Each fact ends with a citation number."
```
#### legal-review-answer.r.hovering-a-number-previews-the-clause · Hovering a number previews the clause
**When** a person who may open the document hovers a citation number, **the system shall** show a preview beside the card with the file name, Page N · clause X, the cited paragraph with the words highlighted, and Open in the document.

```rule
id: legal-review-answer.r.hovering-a-number-previews-the-clause
ears: event
uses: [legal-review-table.c.may-open-a-citation, legal-review-answer.f.citations]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "**Hover a number** (who may open the document): a preview beside the card with the file name, "
  - pm:request-2026-11-30-review-tables.md "the cited paragraph with the words highlighted, and **Open in the document**."
```
#### legal-review-answer.r.clicking-a-number-opens-the-document-at-the-clause · Clicking a number opens the document at the clause
**When** a person who may open the document clicks a citation number, or Open in the document, **the system shall** open the document view at that clause, highlighted.

```rule
id: legal-review-answer.r.clicking-a-number-opens-the-document-at-the-clause
ears: event
uses: [legal-review-table.c.may-open-the-document, legal-review-answer.f.citations]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "**Click a number**, or Open in the document: the document view at that clause (section 21)."
```
#### legal-review-answer.r.an-empty-answer-cites-where-clavia-looked · An empty answer cites where Clavia looked
**The system shall** give a Not found or Not applicable answer reasoning that says where Clavia looked, with citation numbers to those places, so the document can be opened from it.

```rule
id: legal-review-answer.r.an-empty-answer-cites-where-clavia-looked
ears: ubiquitous
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.citations]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.two-empty-answers-cite]
sources:
  - pm:request-2026-11-30-review-tables.md "An empty answer (Not found, Not applicable) still has reasoning saying where Clavia looked, with numbers to those places, so the document can be opened from it."
```
```example
id: legal-review-answer.x.two-empty-answers-cite
rules: [legal-review-answer.r.an-empty-answer-cites-where-clavia-looked]
case: n/a: an always-true rule, not a case
states: []
given:
  - Kestrel NDA's Fees is Not found
when: Grace opens its card
then:
  - the reasoning says Clavia looked at the payment and term clauses and found no fees, with numbers [1] and [2] to clause 4 and clause 9
  - clicking [1] opens the document at clause 4
proof: none
```
#### legal-review-answer.r.the-read-only-card · The read-only card
**While** a person has View on the table, or has Review and the row is not assigned to them, **the system shall** open the cell's card read only (legal-review-table.c.may-open-a-card true, legal-review-table.c.may-review-the-row false): with the answer, its review state and the reasoning, nothing to act on but the comment box, and no hover preview and no document.

```rule
id: legal-review-answer.r.the-read-only-card
ears: state
uses: [legal-review-table.c.may-open-a-card, legal-review-table.c.may-review-the-row, legal-review-table.c.may-comment]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "For **View**, and for **Review** on rows not assigned to them:"
  - pm:request-2026-11-30-review-tables.md "P3 Review on rows not assigned to them: whole grid, sort/filter/search all; card opens read only, no action, no hover snippet, no document. Can comment (Q2)."
```
#### legal-review-answer.r.card-opens-answer-review-state-reasoning · A read-only card shows the answer, its state and the reasoning
**While** a card is read only, **the system shall** open it with the answer, its review state and the reasoning.

```rule
id: legal-review-answer.r.card-opens-answer-review-state-reasoning
ears: state
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.reasoning]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The card opens with the answer, its review state and the reasoning."
```
#### legal-review-answer.r.nothing-can-acted-except-comment-box · Only the comment box acts on a read-only card
**While** a card is read only, **the system shall** offer nothing to act on except the comment box: no Verify, Flag, Edit or Re-run, and citation numbers neither preview on hover nor open.

```rule
id: legal-review-answer.r.nothing-can-acted-except-comment-box
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-table.c.may-open-a-citation, legal-review-table.c.may-comment]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing on it can be acted on except the comment box: no Verify, Flag, Edit or Re-run, and citation numbers neither preview on hover nor open."
```
#### legal-review-answer.r.history-comments-can-read · History and comments read on a read-only card
**While** a card is read only, **the system shall** still let the person read its History and its comments.

```rule
id: legal-review-answer.r.history-comments-can-read
ears: state
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-reviews-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "History and the comments can be read."
```
```example
id: legal-review-answer.x.lena-reviews-her-rows
rules: [legal-review-answer.r.everyone-on-the-table-sees-every-answer-and-its-state, legal-review-answer.r.each-card-tool-shows-only-to-who-may, legal-review-answer.r.the-answer-head, legal-review-answer.r.the-answer-or-its-empty-word, legal-review-answer.r.the-reasoning-on-the-card, legal-review-answer.r.hovering-a-number-previews-the-clause, legal-review-answer.r.clicking-a-number-opens-the-document-at-the-clause, legal-review-answer.r.the-read-only-card, legal-review-answer.r.card-opens-answer-review-state-reasoning, legal-review-answer.r.nothing-can-acted-except-comment-box, legal-review-answer.r.history-comments-can-read]
case: who-may
states: [legal-review-answer.s.not-yet-verified]
given:
  - Lena has Review on Supplier renewals; Pylon MSA is assigned to her, Brightline is not
  - both rows' Notice period answers are Not yet verified with Needs review
when: Lena opens the card of Pylon's Notice period, hovers [1], then opens the card of Brightline's Notice period and hovers [1]
then:
  - Pylon's card: Notice period with its mark, then the icons Verify, Flag, History, Re-run and Close; Answer with Needs review and a pencil on the answer (Edit answer); 90 days; the reasoning with numbers
  - hovering [1] on Pylon shows the preview with the file name, Page 7 · clause 14.2, the paragraph highlighted and Open in the document; clicking it opens the document at clause 14.2
  - Brightline's card shows 60 days or 90 days, Not yet verified, Needs review and the reasoning, with no Verify, Flag, Edit or Re-run; [1] neither previews nor opens
  - on Brightline Lena can still read History and the comments, and can comment
proof: none
```
#### legal-review-answer.r.owner-edit-legal-admin-row-review · Who may open the document view
**The system shall** open the document view for the owner, Edit and Legal Admins on any row and for a Review person on their own rows (legal-review-table.c.may-open-the-document), and never for View; the server checks each open.

```rule
id: legal-review-answer.r.owner-edit-legal-admin-row-review
ears: ubiquitous
uses: [legal-review-table.c.may-open-the-document]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit and Legal Admin, on any row; Review on own rows; never View."
```
#### legal-review-answer.r.citation-number-preview-open-document-opens · The ways into the document view
**When** a person who may open the document clicks a citation number or its preview's Open in the document, **the system shall** open the document view at that clause, highlighted; from a document's name in the table, row ⋯ › Open document or the selection bar's Open, at the top of the document with every answer closed; and from review mode as legal-review-answer.r.opens-three-pane-document-view-first says.

```rule
id: legal-review-answer.r.citation-number-preview-open-document-opens
ears: event
uses: [legal-review-table.c.may-open-the-document]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "From a citation number or its preview's **Open in the document** (opens at that clause, highlighted); clicking a document's name in the table, row ⋯ › **Open document**, or the selection bar's **Open** (opens with every answer closed, at the top of the document); or review mode (22)."
```
#### legal-review-answer.r.the-name-opens-the-document-view-at-the-top · Clicking a name opens the document at the top
**When** a person who may open it clicks a document's name or file icon in the table, **the system shall** open the document view at that row, with every answer closed, at the top of the document.

```rule
id: legal-review-answer.r.the-name-opens-the-document-view-at-the-top
ears: event
uses: [legal-review-table.c.may-open-the-document]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "**Clicking the name** (or the file icon) opens the document view at that row, every answer closed, at the top of the document (21.1), for who may open it."
```
#### legal-review-answer.r.normally-panes-document-answers-panel-beside · Two panes, normally
**While** the document view is open outside review mode, **the system shall** show two panes, the document and the answers panel beside it, with the chat beside them.

```rule
id: legal-review-answer.r.normally-panes-document-answers-panel-beside
ears: state
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "**Normally, two panes:** the document, and the answers panel beside it. The chat stays beside them."
```
#### legal-review-answer.r.review-mode-three-panes-documents-list · Three panes, in review mode
**While** review mode is on, **the system shall** show three panes: the documents list on the left, the document, and the answers panel.

```rule
id: legal-review-answer.r.review-mode-three-panes-documents-list
ears: state
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "**In review mode, three panes:** the **documents list** on the left, the document, and the answers panel (22)."
```
#### legal-review-answer.r.no-zoom-no-page-picker-document · No zoom, no page picker
**The system shall** show the document with no zoom and no page picker: it scrolls, and each page is numbered at its foot.

```rule
id: legal-review-answer.r.no-zoom-no-page-picker-document
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "No zoom and no page picker: the document scrolls, and each page is numbered at its foot."
```
#### legal-review-answer.r.the-answers-panel-head · The answers panel head
**While** the answers panel is open, **the system shall** show at its head Answers N ▾ on the left, a list of every shown column with its mark where picking one opens that answer and keeps it open when the document changes (a kept answer wins over the switcher's first answer that needs review); and on the right Assign (owner, Edit, Legal Admin) showing the assignee, and Verify all while any answer there can be verified (legal-review-answer.c.verify-all-takes-it), or the words All verified when none is left, which is a state and not a button.

```rule
id: legal-review-answer.r.the-answers-panel-head
ears: state
uses: [legal-review-answer.c.verify-all-takes-it, legal-review-table.c.may-assign, legal-review-table.c.may-use-review-mode]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
remembers: the answer picked in Answers N ▾, kept in the open document view until the person picks another or leaves the view
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The answers panel: Answers N ▾, Assign, and Verify all."
  - pm:request-2026-11-30-review-tables.md "**Head:** **Answers N ▾** on the left (a list of every shown column with its mark; picking one opens that answer and keeps it open when the document changes; a kept answer wins over the switcher's "
  - pm:request-2026-11-30-review-tables.md "**Assign** (owner, Edit, Legal Admin) showing the assignee, and **Verify all** while any answer here can be verified, or the words **All verified** when none is left (a state, not a button. Fixes the prototype, where clicking it unverified the whole row) on the right."
```
#### legal-review-answer.r.one-entry-per-shown-column · One entry per shown column
**While** the answers panel is open, **the system shall** show one entry per shown column: closed, its type icon, name, mark and the whole answer, with Verify and Flag on hover for who may; open (several may be open), Verify or Verified, Flag or Flagged, Fold, Answer with Needs review and Edit, the answer (Single select and Multi-select as chips), the re-run outcome line and the reasoning with numbers.

```rule
id: legal-review-answer.r.one-entry-per-shown-column
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.f.rerun-outcome]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "**One entry per shown column.** Closed: type icon, name, mark, and the whole answer; hovering it shows **Verify** and **Flag** (who may). Open (several can be open): Verify / Verified, Flag / Flagged, Fold;"
```
#### legal-review-answer.r.opening-answer-moves-document-first-citation · Opening an answer moves the document
**When** a person opens an answer in the answers panel, **the system shall** move the document to its first citation; and when they click a number, move to that clause and highlight it.

```rule
id: legal-review-answer.r.opening-answer-moves-document-first-citation
ears: event
uses: [legal-review-answer.f.citations]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "Opening an answer moves the document to its first citation. Clicking a number moves to that clause and highlights it."
```
#### legal-review-answer.r.the-document-switcher · The document switcher
**When** a person opens the document name ▾ outside review mode, **the system shall** show Search documents, the chips All N, Needs review N and Flagged N, and the documents in table order with their marks and the current one marked (a Review person, only their rows), No documents match. when none fits, and open a picked one at its first answer that needs review; the document view has no Previous or Next, in or out of review mode (legal-review-answer.r.review-mode-moves-by-the-documents-list).

```rule
id: legal-review-answer.r.the-document-switcher
ears: event
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.f.needs-review]
cases: [figures]
states: []
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "the back arrow, and the document name ▾ to pick another document, stay"
  - pm:request-2026-11-30-review-tables.md "chips **All N**, **Needs review N**, **Flagged N**; the documents in table order, each with its marks, the current one marked. A Review person sees only their rows. "
  - pm:request-2026-11-30-review-tables.md "Picking one opens it at its first answer that needs review."
  - pm:request-2026-11-30-review-tables.md "S9 ‹ › only in review mode (previous/next answer to review); the normal document view switches documents with the name ▾."
```

The decisions log's E10/Q5 put ‹ › in the normal document view; round 7's S9 replaced it, so the normal view switches documents only with the name ▾. The request of 2026-12-02 took Previous and Next out of review mode too (dec.2026-12-02.the-document-view-has-no-previous-next-or-done).
#### legal-review-answer.r.back-escape-returns-table-brings-back · Back returns to the cell you came from
**When** a person presses the back arrow ‹ or Escape in the document view, **the system shall** return to the table and bring back the cell they came from.

```rule
id: legal-review-answer.r.back-escape-returns-table-brings-back
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
remembers: the cell the person came from, kept while the document view is open
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "the back arrow, and the document name ▾ to pick another document, stay"
  - pm:request-2026-11-30-review-tables.md "**Back** or Escape returns to the table and brings back the cell you came from."
```
#### legal-review-answer.r.the-document-views-top-line · The document view's top line
**While** the document view is open, **the system shall** show on its top line ‹ (back to the table), then the table's name / the document's name with its file kind ▾ (the document switcher, legal-review-answer.r.the-document-switcher), then Show chat, Download and Full screen; and no Previous, Next or Done.

```rule
id: legal-review-answer.r.the-document-views-top-line
ears: state
uses: [legal-review-table.c.may-open-the-document]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "the table's name / the document's name with its kind ▾, then Show chat, Download and Full screen."
  - pm:request-2026-12-02-review-tables-new-design.md "the document view's Previous, Next and Done"
```
#### legal-review-answer.r.unreadable-file-shows-no-text-could · An unreadable file in the document view
**The system shall** show an unreadable file in the document view as No text could be read from this file.

```rule
id: legal-review-answer.r.unreadable-file-shows-no-text-could
ears: ubiquitous
uses: [legal-review-answer.f.unreadable]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-opens-the-document]
sources:
  - pm:request-2026-11-30-review-tables.md "An unreadable file shows "
  - pm:request-2026-11-30-review-tables.md "No text could be read from this file."
```
```example
id: legal-review-answer.x.grace-opens-the-document
rules: [legal-review-answer.r.owner-edit-legal-admin-row-review, legal-review-answer.r.citation-number-preview-open-document-opens, legal-review-answer.r.the-name-opens-the-document-view-at-the-top, legal-review-answer.r.normally-panes-document-answers-panel-beside, legal-review-answer.r.no-zoom-no-page-picker-document, legal-review-answer.r.the-answers-panel-head, legal-review-answer.r.one-entry-per-shown-column, legal-review-answer.r.opening-answer-moves-document-first-citation, legal-review-answer.r.the-document-switcher, legal-review-answer.r.back-escape-returns-table-brings-back, legal-review-answer.r.the-document-views-top-line, legal-review-answer.r.unreadable-file-shows-no-text-could]
case: who-may
states: []
given:
  - Grace owns Supplier renewals; she was on Brightline's Liability cap cell
  - Sam has View on the table
when: Grace clicks the name Pylon MSA, opens its Notice period, uses the name ▾ to pick Orion lease, then presses Escape; Sam clicks the name Pylon MSA
then:
  - Pylon opens at the top of the document with every answer closed: the document, which scrolls with page numbers at each foot and no zoom, the answers panel beside it and the chat beside both
  - the top line reads ‹, Supplier renewals / Pylon MSA PDF ▾, then Show chat, Download and Full screen; there is no Previous, Next or Done
  - the panel's head shows Answers 2 ▾, Assign with Lena's face and Verify all; each shown column has one entry; opening Notice period moves the document to clause 14.2
  - the name ▾ lists Search documents, All 5, Needs review 2, Flagged 1 and the documents in table order; picking Orion shows No text could be read from this file.
  - Escape (or ‹) returns Grace to the table with Brightline's Liability cap cell brought back
  - for Sam the name opens nothing: View never opens the document view
proof: none
```
#### legal-review-answer.r.review-mode-toolbar-hover-review-answers · Review mode on the toolbar
**While** a person may use review mode (legal-review-table.c.may-use-review-mode), **the system shall** show Review mode N on the toolbar, with the hover Review N answers, or Review your N for a Review person, N being the answers in their queue (legal-review-answer.c.is-in-the-queue).

```rule
id: legal-review-answer.r.review-mode-toolbar-hover-review-answers
ears: state
uses: [legal-review-table.c.may-use-review-mode, legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Toolbar: Filter, Add files, Add columns (a menu: With AI · Manually · From a template), Assign, Sync, View options (holding Wrap text), Review mode N."
  - pm:request-2026-11-30-review-tables.md "**Review mode** on the toolbar (hover "
  - pm:request-2026-11-30-review-tables.md "Review N answers"
  - pm:request-2026-11-30-review-tables.md "Review your N"
```
#### legal-review-answer.r.opens-three-pane-document-view-first · Review mode opens at the first document with an answer in the queue
**When** a person starts review mode, **the system shall** open the three-pane document view at the first document, in table order, that has an answer in the queue, with every answer closed and the document at the top.

```rule
id: legal-review-answer.r.opens-three-pane-document-view-first
ears: event
uses: [legal-review-answer.c.is-in-the-queue]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "Opens the three-pane document view (21.2) at the first document, in table order, with an answer in the queue, with every answer closed and the document at the top."
```
#### legal-review-answer.r.the-review-queue · The review queue
**The system shall** put in the review queue every answer in a shown column that is Needs review and not verified, and every Flagged answer, with its flag's comment; for a Review person only their own rows; the toolbar's hover and the documents list count the same answers (legal-review-answer.c.is-in-the-queue).

```rule
id: legal-review-answer.r.the-review-queue
ears: ubiquitous
uses: [legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode, legal-review-answer.x.ninas-counts-are-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "E9/Q6 Queue includes flagged answers (with their flag comment). Button and bar same count. For Review, own rows only."
  - pm:request-2026-11-30-review-tables.md "The toolbar's hover and the documents list count the same answers."
```
#### legal-review-answer.r.every-answer-shown-column-needs-review · What the queue holds
**The system shall** hold in the queue every answer in a shown column that is Needs review and not verified, and every Flagged answer; for a Review person, only their own rows.

```rule
id: legal-review-answer.r.every-answer-shown-column-needs-review
ears: ubiquitous
uses: [legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "Every answer in a shown column that is **Needs review** and not verified, and every **Flagged** answer. For a Review person, only their own rows."
```
#### legal-review-answer.r.toolbar-hover-documents-list-count-same · The toolbar and the documents list count the same
**The system shall** count the same answers in the toolbar's Review mode hover and in review mode's documents list.

```rule
id: legal-review-answer.r.toolbar-hover-documents-list-count-same
ears: ubiquitous
uses: [legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "The toolbar's hover and the documents list count the same answers."
```
#### legal-review-answer.r.flagged-answer-shown-flag-comment · A flagged answer shows its flag's comment
**While** a Flagged answer is shown in review mode, **the system shall** show it with its flag's comment (the thread sent from the flag's comment box, legal-review-comment.f.flag-reason).

```rule
id: legal-review-answer.r.flagged-answer-shown-flag-comment
ears: state
uses: [legal-review-comment.f.flag-reason]
cases: []
states: [legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "A flagged answer is shown with its flag's comment."
```
#### legal-review-answer.r.the-documents-list-in-review-mode · The documents list in review mode
**While** review mode is on, **the system shall** show Documents N on the left: every document (a Review person, their rows), each with a mark when it has answers to review and its progress, the current one marked; above it Sort (A to Z, Z to A), Add documents (the Add files menu, for who may) and Search (Search documents); clicking a document opens it.

```rule
id: legal-review-answer.r.the-documents-list-in-review-mode
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-table.c.may-change-documents]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "**Documents N** on the left: every document (a Review person: their rows), each with a mark when it has answers to review and its progress; the current one marked. Above the list: **Sort** (A to Z, Z to A), **Add documents** (the Add files menu, who may) and **Search** ("
  - pm:request-2026-11-30-review-tables.md "Clicking a document opens it."
```
#### legal-review-answer.r.document-middle-answers-right · The document in the middle, the answers on the right
**While** review mode is on, **the system shall** show the document in the middle and the answers panel on the right.

```rule
id: legal-review-answer.r.document-middle-answers-right
ears: state
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "The document in the middle, the answers on the right (21.3)."
```
#### legal-review-answer.r.previous-and-next-step-through-the-queue · Previous and Next step through the queue (removed)
Removed on 2026-12-02: the document view has no Previous, Next or Done (dec.2026-12-02.the-document-view-has-no-previous-next-or-done). How review mode moves on and ends now is legal-review-answer.r.review-mode-moves-by-the-documents-list. What it said: **When** a person presses ‹ Previous or Next › in review mode, **the system shall** move to the previous or next answer in the queue, moving document as needed, Next leaving the skipped answer as it is; both are off at the ends, and Done ends review mode and goes back to the table.

```rule
id: legal-review-answer.r.previous-and-next-step-through-the-queue
ears: event
uses: [legal-review-answer.c.is-in-the-queue]
cases: []
states: []
status: removed
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: []
sources:
  - pm:request-2026-11-30-review-tables.md "In the bar over the document: **‹ Previous** and **Next ›** step through the queue, moving document as needed (Next skips an answer and leaves it as it is); **Done** ends review mode and goes back to the table. Off at the ends."
  - pm:request-2026-11-30-review-tables.md "S9 ‹ › only in review mode (previous/next answer to review); the normal document view switches documents with the name ▾."
```

The decisions log's E10/Q5 made ‹ › step through documents in the current filter and sort in the normal view; S9 replaced it: they step through the queue, in review mode only. The request of 2026-12-02 then took them out.
#### legal-review-answer.r.review-mode-moves-by-the-documents-list · Review mode moves on by its acts and its documents list
**While** review mode is on, **the system shall** move the person on only when Verify or a saved edit moves them on (legal-review-answer.verify.r.in-review-mode-verify-moves-on, legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on), or when they pick a document in the documents list or in the document name ▾, which opens it at its first answer in the queue; it shows no Previous, Next or Done.

```rule
id: legal-review-answer.r.review-mode-moves-by-the-documents-list
ears: state
uses: [legal-review-answer.c.is-in-the-queue]
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "the document view's Previous, Next and Done"
  - pm:request-2026-12-02-review-tables-new-design.md "the back arrow, and the document name ▾ to pick another document, stay"
```
#### legal-review-answer.r.escape-leaves-review-mode · Escape or ‹ leaves review mode
**When** a person presses Escape or the back arrow ‹ in review mode, **the system shall** leave review mode and go back to the table.

```rule
id: legal-review-answer.r.escape-leaves-review-mode
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
questions: []
examples: [legal-review-answer.x.lena-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "Escape leaves review mode."
  - pm:request-2026-12-02-review-tables-new-design.md "the back arrow, and the document name ▾ to pick another document, stay"
```
```example
id: legal-review-answer.x.lena-in-review-mode
rules: [legal-review-answer.r.review-mode-three-panes-documents-list, legal-review-answer.r.review-mode-toolbar-hover-review-answers, legal-review-answer.r.opens-three-pane-document-view-first, legal-review-answer.r.the-review-queue, legal-review-answer.r.every-answer-shown-column-needs-review, legal-review-answer.r.toolbar-hover-documents-list-count-same, legal-review-answer.r.flagged-answer-shown-flag-comment, legal-review-answer.r.the-documents-list-in-review-mode, legal-review-answer.r.document-middle-answers-right, legal-review-answer.r.review-mode-moves-by-the-documents-list, legal-review-answer.r.escape-leaves-review-mode]
case: figures
states: [legal-review-answer.s.flagged, legal-review-answer.s.not-yet-verified]
given:
  - Lena has Review; rows 2 (Pylon) and 4 (Ridge) are hers
  - Pylon has one Needs review answer; Ridge has a Flagged answer with Matt's flag comment the cap looks wrong, and a Needs review answer in a hidden column
  - Brightline, not hers, has 3 Needs review answers
when: Lena hovers Review mode, starts it, picks Ridge in the documents list, then presses ‹
then:
  - the hover reads Review your 2, and the documents list counts the same 2 (the hidden column's answer is not counted)
  - the three panes open at Pylon, the first of her documents in table order with an answer in the queue, every answer closed, the document at the top; Documents 2 lists only Pylon and Ridge
  - there is no Previous, Next or Done; picking Ridge opens it at its flagged answer, shown with Matt's flag comment
  - ‹ leaves review mode and goes back to the table; Brightline was never in her queue
proof: none
```

### What every review act on an answer shares
These rules hold for every act that changes an answer from a screen or the chat: Verify, Unverify, Flag, Remove
the flag, Edit, Use, Restore, Accept, Reject, Re-run on one answer, Verify all and Verify all in this column. Each act's page names them in
its Other cases.

#### legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer · Only who may review the row acts on its answers
**If** someone who may not review the answer's row (legal-review-table.c.may-review-the-row is false: View; Review on a row not assigned to them; anyone while the table is Archived) sends a review act on an answer, **then the system shall** show them no control for it, refuse the call on the server, and leave the answer, its review state and who set it unchanged; they may still comment (legal-review-table.c.may-comment).

```rule
id: legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer
ears: unwanted
uses: [legal-review-table.c.may-review-the-row, legal-review-table.c.is-read-only, legal-review-row.f.assignee, legal-review-answer.f.review-state, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.lena-is-refused-on-brightline, legal-review-answer.x.an-archived-table-refuses-a-verify, legal-review-answer.verify.x.lena-verifies-her-own-row]
sources:
  - pm:request-2026-11-30-review-tables.md "One review state at a time (2.5). Who may: owner, Edit, Legal Admin on every row; Review on own rows."
  - pm:request-2026-11-30-review-tables.md "Nothing on it can be acted on except the comment box: no Verify, Flag, Edit or Re-run, and citation numbers neither preview on hover nor open."
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

A Review person who asks the chat to act on another person's rows is answered by
conv.review-table-chat.r.a-review-person-acts-only-on-their-rows.
```example
id: legal-review-answer.x.lena-is-refused-on-brightline
rules: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer]
case: who-may
states: [legal-review-answer.s.not-yet-verified]
given:
  - Lena has Review on Supplier renewals; Brightline is assigned to Matt, not to her
when: Lena opens the card of Brightline's Liability cap, and a verify call and a flag call for it reach the server in her name
then:
  - the card shows no Verify, Flag, Edit or Re-run; the comment box is there
  - both calls are refused; the answer stays Not yet verified, with no one recorded as having verified or flagged it
  - read back: Matt opens the same card; its History has no line from Lena
proof: none
```
```example
id: legal-review-answer.x.an-archived-table-refuses-a-verify
rules: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer]
case: who-may
states: [legal-review-table.s.archived]
given:
  - Grace owns Supplier renewals, which she archived; Pylon MSA's Renewal date is Not yet verified
when: Grace opens its card, and a verify call for it reaches the server
then:
  - the card shows the answer read only, with no Verify, and the call is refused
  - read back: after Grace restores the table, the same card offers Verify again and the answer is still Not yet verified
proof: none
```

#### legal-review-answer.r.two-review-acts-at-once · Two review acts on one answer at once
**When** two people act on the same answer a moment apart (one verifies while the other flags, or both press Verify), **the system shall** let the later act stand, write each act's own History line, and change the earlier person's card live to the new state; an edit of the answer by two people follows legal-review-answer.edit.r.the-later-save-wins.

```rule
id: legal-review-answer.r.two-review-acts-at-once
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by]
cases: [same-time]
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.matt-and-lena-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "Two people editing the same answer: the later save wins, and the earlier editor sees "
  - pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)"
```
```example
id: legal-review-answer.x.matt-and-lena-at-once
rules: [legal-review-answer.r.two-review-acts-at-once]
case: same-time
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
given:
  - Matt (Edit) and Lena (Review, her row) both have Pylon MSA's Liability cap open, Not yet verified
when: Lena presses Verify and, a moment later, Matt presses Flag
then:
  - the later act stands: the answer is Flagged by Matt, its verification removed
  - History reads Lena verified it, then Matt flagged it and removed the verification; Lena's card changes live to Flagged
  - read back: Grace opens the card later and it shows Flagged
proof: none
```

#### legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing · An act on an answer whose row or column is gone
**If** a review act arrives for an answer whose row or column was removed, or whose table was deleted, a moment before, **then the system shall** refuse it and write nothing, take the row or column off the person's screen live, and close an open card on it.

```rule
id: legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing
ears: unwanted
uses: [legal-review-answer.l.row, legal-review-answer.l.column]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.the-row-goes-under-matt, legal-review-answer.verify.x.grace-verifies-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```
```example
id: legal-review-answer.x.the-row-goes-under-matt
rules: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing]
case: deleted-link
states: []
given:
  - Matt has the card of Kestrel NDA's Fees open; Grace removes Kestrel NDA from the table
when: Matt presses Verify a moment later, before his screen has caught up
then:
  - the call is refused and nothing is written; the row leaves Matt's grid live and the card closes
  - read back: Matt reloads the table; Kestrel NDA is not in it
proof: none
```

#### legal-review-answer.r.what-an-undo-writes-in-history · What an Undo writes in History
**When** a person presses Undo on a message of a review act (Verify, Unverify, Edit, Use, Restore, Verify all, a bulk edit by chat, Accept, or a re-run that updated the answer), **the system shall** keep the act's History line and add a line of what Undo put back, in that act's own words (Verify's Undo adds removed the verification; an Edit's Undo adds restored <old>); a re-run's Undo writes undid the re-run and went back to <old>, as the request says (legal-review-answer.reread.r.undo-puts-the-old-answer-back).

```rule
id: legal-review-answer.r.what-an-undo-writes-in-history
ears: event
uses: [legal-review-answer.r.an-answer-keeps-a-history-of-every-act]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.grace-undoes-a-verify-history]
sources:
  - pm:request-2026-11-30-review-tables.md "An answer keeps a **History** of every reading, change and review act, with Restore (20.3)."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```
```example
id: legal-review-answer.x.grace-undoes-a-verify-history
rules: [legal-review-answer.r.what-an-undo-writes-in-history]
case: time
states: [legal-review-answer.s.not-yet-verified]
given:
  - Pylon MSA's Liability cap is Not yet verified
when: Grace verifies it and presses Undo 3 seconds later
then:
  - History keeps You verified it and adds You removed the verification above it
  - read back: Matt opens the answer's History and reads both lines
proof: none
```
#### legal-review-answer.r.under-grid-everyone-least-column-shown · The table's footer under the grid
**While** at least one column is shown, **the system shall** show everyone, in the table's footer under the grid, a progress bar and X of N answers verified, then N documents · N columns (legal-review-answer.r.the-footer-documents-columns-and-comments), then the counts N need review, N verified, N flagged and N comments, each a button that filters the rows (legal-review-view.filter.r.the-footer-counts-filter), only the counts that are not zero. X and N count the answers of legal-review-answer.c.is-counted, in the columns shown to that person, over the whole table for the owner, Edit, Legal Admins and View and over only the rows assigned to them for a Review person; N verified is X; N need review and N flagged count the answers of legal-review-answer.c.is-in-the-queue; so every count of a Review person's footer covers their own rows and agrees with their queue and with Clavia. The footer has no N assigned to you; the filter field Assigned to stays (legal-review-view.filter.r.the-fields). When N is 0, what the footer shows is legal-review-answer.r.when-no-answer-is-counted.

```rule
id: legal-review-answer.r.under-grid-everyone-least-column-shown
ears: state
uses: [legal-review-answer.c.is-counted, legal-review-answer.c.is-in-the-queue, legal-review-answer.f.review-state]
cases: [figures]
states: []
status: decided
decision: dec.2026-12-02.the-footer-shows-progress-and-count-filters
questions: []
examples: [legal-review-answer.x.the-counts-agree, legal-review-answer.x.ninas-counts-are-her-rows]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a progress bar and"
  - pm:request-2026-12-02-review-tables-new-design.md "clickable counts that filter the rows: N need review, N verified, N flagged, N comments."
  - pm:request-2026-12-02-review-tables-new-design.md "goes from the footer."
  - pm:request-2026-11-30-review-tables.md "T counts every answer in the columns shown to that person, except unreadable cells, so these counts and review mode's queue (22.2) always agree."
  - pm:request-2026-11-30-review-tables.md "Every answer in a shown column that is **Needs review** and not verified, and every **Flagged** answer. For a Review person, only their own rows."
  - pm:request-2026-11-30-review-tables.md "Under the grid, for everyone, when at least one column is shown: a thin bar and "
  - pm:request-2026-11-30-review-tables.md "**V of T answers verified**"
  - pm:request-2026-11-30-review-tables.md "(non-zero parts only)"
  - pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)"
  - pm:request-2026-11-30-review-tables.md "for a Review person, the progress line and Clavia both count only their own rows"
```

The answer of 30 Nov narrows §23 for a Review person. §23's T line puts no row limit on T, while B6.7 has Clavia
count only a Review person's rows. Hitansh Chandra chose own rows for both:
pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)". So a Review person's X and N (V and T before 2026-12-02), like their N need review and N flagged, cover only the rows assigned
to them, and their footer, their queue and Clavia's answer always give the same numbers.

#### legal-review-answer.r.the-footer-documents-columns-and-comments · N documents · N columns, and N comments, in the footer
**While** the footer shows, **the system shall** show N documents · N columns counting the rows and columns this person sees (their own filters and hidden columns, and for a Review person the rows they may see), and N comments counting the answers with open threads only, as a count that keeps only the rows holding such an answer when pressed.

```rule
id: legal-review-answer.r.the-footer-documents-columns-and-comments
ears: state
uses: [legal-review-answer.c.is-counted]
cases: [figures]
states: []
status: decided
decision: dec.2026-12-02.the-footer-shows-progress-and-count-filters
questions: []
examples: [legal-review-answer.x.the-counts-agree]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "N documents · N columns"
  - pm:request-2026-12-02-review-tables-new-design.md "clickable counts that filter the rows: N need review, N verified, N flagged, N comments."
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-footer-documents-and-columns: counts what this person sees."
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-footer-comments-count: answers with open threads only."
```

#### legal-review-answer.r.when-no-answer-is-counted · The footer when no answer is counted
**While** at least one column is shown and no answer is counted for the person (every row Unreadable, no row yet, or for a Review person no row assigned to them), **the system shall** show the footer as X of N answers verified with X and N both 0 and an empty bar, and no count after it.

```rule
id: legal-review-answer.r.when-no-answer-is-counted
ears: state
uses: [legal-review-answer.c.is-counted]
cases: [figures, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.no-answer-is-counted]
sources:
  - pm:request-2026-11-30-review-tables.md "Under the grid, for everyone, when at least one column is shown: a thin bar and "
  - pm:request-2026-11-30-review-tables.md "(non-zero parts only)"
  - pm:request-2026-11-30-review-tables.md "New one replaces"
```

Group 5's answer settles it to
q.legal-review-answer-progress-line-when-t-is-0, which the request supports: it shows the line whenever a column is
shown and drops only the zero parts after it. The request of 2026-12-02 renamed the line the footer and V of T X of N.
#### legal-review-answer.r.counts-every-answer-columns-shown-person · What T counts
**The system shall** count in T every answer in the columns shown to that person, except unreadable cells (legal-review-answer.c.is-counted): on every row of the table for the owner, Edit, Legal Admins and View, and only on the rows assigned to them for a Review person, so the footer's counts, review mode's queue (legal-review-answer.c.is-in-the-queue) and Clavia's counts always agree.

```rule
id: legal-review-answer.r.counts-every-answer-columns-shown-person
ears: ubiquitous
uses: [legal-review-answer.c.is-counted, legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.the-counts-agree, legal-review-answer.x.ninas-counts-are-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "T counts every answer in the columns shown to that person, except unreadable cells, so these counts and review mode's queue (22.2) always agree."
  - pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)"
  - pm:request-2026-11-30-review-tables.md "for a Review person, the progress line and Clavia both count only their own rows"
```

The answer of 30 Nov narrows §23 for a Review person. §23 puts no row limit on T, while Hitansh Chandra's answer
(Both own rows) limits a Review person's T to the rows assigned to them.
#### legal-review-answer.r.same-counts-used-chat-export-message · The chat and the export use the same counts
**The system shall** use the footer's counts, by the same conditions, in the chat's answers and in the export message; for a Review person the footer and the chat's review questions and not-verified notes all count only their own rows, so the numbers always agree (legal-review-chat.answer-review-questions.r.everyone-chat-review-person-answers-cover, legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows).

```rule
id: legal-review-answer.r.same-counts-used-chat-export-message
ears: ubiquitous
uses: [legal-review-answer.c.is-counted, legal-review-answer.c.is-in-the-queue]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.x.the-counts-agree, legal-review-answer.x.ninas-counts-are-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "The same counts are used in the chat (B7.4), the export message (26.4)."
  - pm:request-2026-11-30-review-tables.md "For everyone with a chat (a Review person's answers cover their own rows only, B5.4). Clavia answers from the review states; nothing is changed."
  - pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)"
  - pm:request-2026-11-30-review-tables.md "for a Review person, the progress line and Clavia both count only their own rows"
```
```example
id: legal-review-answer.x.the-counts-agree
rules: [legal-review-answer.r.under-grid-everyone-least-column-shown, legal-review-answer.r.counts-every-answer-columns-shown-person, legal-review-answer.r.same-counts-used-chat-export-message, legal-review-answer.r.the-footer-documents-columns-and-comments]
case: figures
states: []
given:
  - a table of 59 agreements and 7 columns; Matt hides 2 columns for himself; 1 agreement is Unreadable
  - in Matt's 5 shown columns: 120 verified, 65 Needs review and not verified, 4 flagged; 3 rows are assigned to him
when: Matt reads the footer, then asks the chat how many answers are verified
then:
  - the footer reads 120 of 290 answers verified (58 readable rows × 5 shown columns), then its documents and columns, then 65 need review · 120 verified · 4 flagged and the comments count; there is no assigned to you
  - Review mode's hover reads Review 69 answers
  - the chat says 120 of 290 answers are verified, 65 need review and 4 are flagged, the same numbers
proof: none
```

```example
id: legal-review-answer.x.ninas-counts-are-her-rows
rules: [legal-review-answer.r.under-grid-everyone-least-column-shown, legal-review-answer.r.counts-every-answer-columns-shown-person, legal-review-answer.r.same-counts-used-chat-export-message, legal-review-answer.r.the-review-queue]
case: figures
states: []
given:
  - the same table of 59 agreements, all 7 columns shown to Nina, a Review person; 1 agreement is Unreadable; 3 rows are assigned to her
  - the whole table, in her 7 shown columns, has 406 answers (58 readable rows × 7), 150 verified
  - in her 3 rows: 21 answers, 9 verified, 10 Needs review and not verified, 2 flagged
when: Nina reads the footer, hovers Review mode and asks the chat how many answers are verified
then:
  - the footer reads 9 of 21 answers verified, then 10 need review · 9 verified · 2 flagged; the other 385 answers are not in it
  - Review mode's hover reads Review your 12, and its documents list holds her 3 documents
  - the chat says 9 of 21 answers are verified. 10 need review and 2 are flagged., the same numbers
proof: none
```

```example
id: legal-review-answer.x.no-answer-is-counted
rules: [legal-review-answer.r.when-no-answer-is-counted]
case: figures
states: []
given:
  - Matt made "Supplier renewals" with 7 columns, and its only 3 documents are scans with no text, so every row is Unreadable
when: he opens the table
then:
  - the footer reads 0 of 0 answers verified, with an empty bar and no count after it
proof: none
```
## 10. Actions
Each action below comes from the request alone and nothing of it is in the code yet, so every page is marked
`ours: no-code-yet`; rt-answer-writer writes the pages in wave 2. Opening a card, the document view and review mode write nothing and are not actions (plan §4.2).
Two actions have no screen control of their own, only other actions that start them, so each has a row of its own (verb `domain`) rather than an update row: legal-review-answer.reread (a reading starts it) and legal-review-answer.mark-a-mentioning-answer (a change of a mentioned answer starts it).

| verb | action | source |
|---|---|---|
| create | legal-review-answer.read | pm:request-2026-11-30-review-tables.md "Clavia reads every document and fills in every cell, with the clause it took the answer from." |
| update | legal-review-answer.edit | pm:request-2026-11-30-review-tables.md "Saving a changed answer: the new answer replaces it, is **Verified** by the person, and any flag is removed." |
| read an answer again | legal-review-answer.reread | pm:request-2026-11-30-review-tables.md "**What a re-run is.** Clavia reads again." |
| update | legal-review-answer.rerun-one | pm:request-2026-11-30-review-tables.md "**Re-run** — this answer only (15.6); not on an unreadable row." |
| update | legal-review-answer.accept-rerun | pm:request-2026-11-30-review-tables.md "**Accept** (who may edit the answer): the new reading becomes the answer, **Not yet verified**, with its own reasoning" |
| update | legal-review-answer.reject-rerun | pm:request-2026-11-30-review-tables.md "**Reject**: the answer stays; the new reading is dropped." |
| update | legal-review-answer.verify | pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one." |
| update | legal-review-answer.unverify | pm:request-2026-11-30-review-tables.md "Clicking **Verified** sets **Not yet verified**; the answer keeps its value." |
| update | legal-review-answer.flag | pm:request-2026-11-30-review-tables.md "On any answer, verified or not. Sets **Flagged**" |
| update | legal-review-answer.remove-flag | pm:request-2026-11-30-review-tables.md "**Remove the flag** (click Flagged): back to Not yet verified." |
| update | legal-review-answer.choose-an-answer | pm:request-2026-11-30-review-tables.md "**Two possible answers:** each is shown with its clause and page, and **Use**" |
| update | legal-review-answer.restore | pm:request-2026-11-30-review-tables.md "The answer goes back to that value, **Not yet verified**" |
| update | legal-review-answer.verify-all | pm:request-2026-11-30-review-tables.md "**Verify all** verifies every answer left in the row" |
| update | legal-review-answer.verify-all-in-a-column | pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified." |
| update | legal-review-answer.change-from-chat | pm:request-2026-11-30-review-tables.md "The one way the chat changes answers is a **bulk edit the person confirms** (B6.4)" |
| mark a mentioning answer Needs review | legal-review-answer.mark-a-mentioning-answer | pm:request-2026-11-30-review-tables.md "When a mentioned answer changes (edited, re-run, restored), that row's answer in the mentioning column is marked **Needs review** if it is not verified." |
| delete | n/a: an answer is never deleted on its own; it goes with its row or its column (section 6) | pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included." |
| archive | n/a: an answer has no archive; archiving the table keeps it read only | pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." |
| restore | n/a: an answer is never archived, so nothing restores it; Restore this answer is an update (legal-review-answer.restore) | pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." |
| move | n/a: an answer belongs to its one row and column | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time." |
| copy | n/a: an answer is never copied; a duplicated table reads its answers again | pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history." |
| merge | n/a: answers are never merged | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-answer.history.events | legal-review-answer.read, legal-review-answer.reread, legal-review-answer.accept-rerun, legal-review-answer.reject-rerun, legal-review-answer.verify, legal-review-answer.unverify, legal-review-answer.flag, legal-review-answer.remove-flag, legal-review-answer.edit, legal-review-answer.choose-an-answer, legal-review-answer.restore, legal-review-answer.verify-all, legal-review-answer.verify-all-in-a-column, legal-review-answer.change-from-chat, legal-review-answer.mark-a-mentioning-answer; and on this answer's History, legal-review-comment.add, legal-review-comment.reply, legal-review-comment.resolve, legal-review-comment.reopen, legal-review-comment.delete, legal-review-row.assign, legal-review-row.unassign | one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers' | legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read | as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer) | pm:request-2026-11-30-review-tables.md "Clavia read <value>" |

A line that names a person (Edited by <name>, assigned the row to <name>) keeps the person's user id, as legal-review-answer.f.verified-by and legal-review-answer.f.flagged-by do, and shows the name when it is read. That is a copy of a personal field into history, which the PM allowed in dec.2026-11-30.answer-history-lives-as-long-as-the-answer. The line keeps the id for as long as the answer, and goes with the row, the column or the table; conflict row legal-review-answer.conflict.history-names-people is settled by it. A document download writes no line: the PM's answer to q.legal-review-row-download-is-recorded (Hitansh Chandra, 2026-11-30), pm:request-2026-11-30-review-tables.md "our recommendation, but in case when activity at table level comes, we can show"; a download may show in table-level activity when that comes (feat.review-table-documents.scope.table-activity, later).

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-answer.keep.with-its-row-and-column | An answer is kept as long as its row and its column: removing the row (legal-review-row.remove) or the column (legal-review-column.remove), or deleting the table (legal-review-table.delete), erases it with its History lines, its waiting re-run reading and Clavia's kept reading; the Undo of a remove brings them back while it lasts. Archiving the table keeps it, read only. Its personal fields (legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by) are emptied by unverify and remove-flag, and erased with the answer. History lines stay as long as the answer and go with it (dec.2026-11-30.answer-history-lives-as-long-as-the-answer) | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from." |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-review-answer.conflict.history-names-people | the request: History shows who acted, by name ("Edited by <name> · Clavia read <value>", "assigned the row to <name>"), so each line keeps a person's id (legal-review-answer.history.events copies legal-review-answer.f.verified-by and legal-review-answer.f.flagged-by) | the book: a history row never copies a personal field | settled by dec.2026-11-30.answer-history-lives-as-long-as-the-answer (q.legal-review-answer-history-store-and-keep answered): each line keeps person ids for as long as the answer | pm:request-2026-11-30-review-tables.md "Clavia read <value>" |

## 14. Open questions

```question
id: q.legal-review-answer-progress-line-when-t-is-0
blocks: [legal-review-answer.r.when-no-answer-is-counted]
ask: A column is shown, but no answer is counted for the person (every row is Unreadable, the table has no rows yet, or a Review person has no row assigned to them). What does the progress line under the grid show?
options: [0 of 0 answers verified, with an empty bar and no other part (recommended) | no progress line until an answer is counted]
recommended: 0 of 0 answers verified, with an empty bar and no other part
default_if_no_answer: 0 of 0 answers verified, with an empty bar and no other part
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "New one replaces": Hitansh Chandra, 2026-11-30, his answer for group 5 of the open-question groups, given for every question of the group (owner rule: a new filter from a progress-line button or the chat replaces the person's filter rules; the plain view has no wrap, sort, filter or hidden column and standard widths; Clear all empties the builder until Apply; a view is the person's own on any table they can open, archived included); for this question it means the recommended option: 0 of 0 answers verified, with an empty bar and no other part, carried into legal-review-answer.r.when-no-answer-is-counted
```

```question
id: q.legal-review-answer-history-store-and-keep
blocks: [legal-review-answer.history.events, legal-review-answer.conflict.history-names-people, legal-review-answer.keep.with-its-row-and-column]
ask: Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document).
options: [person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (recommended) | the same, but a person's id is dropped from the line when they leave the company, and the line says a former user | kept a fixed time (one year), then erased, whatever happens to the answer]
recommended: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table
default_if_no_answer: wait
door: one-way
level: main
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; History lines keep person ids and the event, with the values in bold as the request shows them (contract values, not personal data), and stay as long as the answer, erased with the row or the table. Carried by dec.2026-11-30.answer-history-lives-as-long-as-the-answer
```

One-way: it decides what stored history holds about people, which is privacy. Recommended because the request shows who acted on every line, and the values are the contract's own terms.
```question
id: q.legal-review-row-download-is-recorded
blocks: [legal-review-answer.history.events]
ask: A person downloads a row's document from the document view (Download, for who may open it). Is the download written in the answer's History?
options: [no (recommended) | yes: one line on every answer of the row, downloaded the document]
recommended: no
default_if_no_answer: no
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "our recommendation, but in case when activity at table level comes, we can show": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option, no: a download writes no History line; when table-level activity comes (later, feat.review-table-documents.scope.table-activity) a download can show there, carried into legal-review-answer.history.events
```

The request's History table lists no download event.

```question
id: q.legal-review-answer-not-run-for-a-column-condition
blocks: [legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run]
ask: The request of 2 Dec says a cell can be Not run, for example in a column whose condition is not met. The book has no column condition today. May a column carry a condition (such as: read only where Our side is Buyer), so that Clavia does not read the rows where it is not met and their cells show Not run?
options: [no column conditions in this version: a cell is Not run only where Clavia has not read it yet (a stopped reading, a preview's other rows) (recommended) | yes: a column may carry one condition on another column's answer, kept on the column; rows where it is not met are not read and show Not run, and are read when it becomes met]
recommended: no column conditions in this version: a cell is Not run only where Clavia has not read it yet (a stopped reading, a preview's other rows)
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "no column conditions in this version (@ mentions only). A cell is Not run only where Clavia has not read it yet, for example a stopped reading or the rows outside a preview.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, a one-way door decided as dec.2026-12-02.no-column-conditions-in-this-version, carried into legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run
```

One-way: a column condition is a new stored part of a column (stored data shape), and it decides which documents Clavia reads.

```question
id: q.legal-review-answer-footer-documents-and-columns
blocks: [legal-review-answer.r.the-footer-documents-columns-and-comments]
ask: The footer shows N documents · N columns. For a Review person, and for a person who hid columns, which documents and columns does it count?
options: [the documents and columns this person sees counted the way X of N counts them: a Review person's own rows, and only the columns shown to the person (recommended) | every document and every column of the table, for everyone]
recommended: the documents and columns this person sees counted the way X of N counts them: a Review person's own rows, and only the columns shown to the person
default_if_no_answer: the documents and columns this person sees counted the way X of N counts them: a Review person's own rows, and only the columns shown to the person
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-footer-documents-and-columns: counts what this person sees.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-answer.r.the-footer-documents-columns-and-comments
```

```question
id: q.legal-review-answer-footer-comments-count
blocks: [legal-review-answer.r.the-footer-documents-columns-and-comments]
ask: The footer's N comments is a count that filters the rows. What does it count, and which rows does its filter keep?
options: [the answers with open comment threads in the columns shown to the person (a Review person: their rows), as the cell's comment mark shows; the filter keeps the rows with such an answer (recommended) | every comment thread, open or resolved; the filter keeps the rows with any thread]
recommended: the answers with open comment threads in the columns shown to the person (a Review person: their rows), as the cell's comment mark shows; the filter keeps the rows with such an answer
default_if_no_answer: the answers with open comment threads in the columns shown to the person (a Review person: their rows), as the cell's comment mark shows; the filter keeps the rows with such an answer
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-answer-footer-comments-count: answers with open threads only.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-answer.r.the-footer-documents-columns-and-comments
```
```question
id: q.legal-review-answer-a-renamed-option
blocks: [legal-review-answer.f.value]
ask: An option of a Pick list column (now Single select or Multi-select) is renamed in Edit column (now Edit question). What happens to the answers that picked it?
options: [they follow the new name: an answer names its option by a key inside the column's options (recommended) | they keep the old words, and no longer match an option]
recommended: they follow the new name: an answer names its option by a key inside the column's options
default_if_no_answer: they follow the new name: an answer names its option by a key inside the column's options
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: they follow the new name: an answer names its option by a key inside the column's options, carried into legal-review-answer.f.value, legal-review-column.edit.r.a-renamed-option-keeps-its-answers
```

The request says new options are added from Edit column (Edit question since 2026-12-02) and a pick-list answer is never a value outside the options; it does not say what a rename does.
```question
id: q.legal-review-answer-use-counts-as-an-edit
blocks: [legal-review-answer.f.edited-by-hand]
ask: A person picks one of two possible answers with Use. Does that count as an answer edited by hand, so that a later re-run that reads differently waits for Accept or Reject?
options: [no: Use keeps one of Clavia's readings, and the answer is Verified, which already makes a different re-run wait (recommended) | yes: it counts as a hand edit]
recommended: no: Use keeps one of Clavia's readings, and the answer is Verified, which already makes a different re-run wait
default_if_no_answer: no: Use keeps one of Clavia's readings, and the answer is Verified, which already makes a different re-run wait
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no: Use keeps one of Clavia's readings, and the answer is Verified, which already makes a different re-run wait, carried into legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand, legal-review-answer.f.edited-by-hand
```
```question
id: q.legal-review-answer-two-review-acts-at-once
blocks: [legal-review-answer.r.two-review-acts-at-once]
ask: Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show?
options: [the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state (recommended) | the first act stands; the later call is refused and its person sees the answer's new state | both stand in turn, but a second Verify of a Verified answer changes nothing and writes no line]
recommended: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state
default_if_no_answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 13 of the open-question groups, given for every question of the group (owner rule: the later save wins and both see it live; each act writes its own History line; two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy); for this question it means the recommended option: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state, carried into legal-review-answer.r.two-review-acts-at-once
```

The request settles only two edits of the same answer (the later save wins, legal-review-answer.edit.r.the-later-save-wins).
```question
id: q.legal-review-answer-an-act-on-a-removed-answer
blocks: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing]
ask: A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act?
options: [it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes (recommended) | it is refused with a message that the document or column was removed]
recommended: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes
default_if_no_answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes, carried into legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing
```
```question
id: q.legal-review-answer-what-undo-writes-in-history
blocks: [legal-review-answer.r.what-an-undo-writes-in-history]
ask: A person undoes a review act (Verify, Unverify, Edit, Use, Restore, Verify all, a bulk edit by chat, Accept) from its message. The request's History lists a line only for undoing a re-run (undid the re-run and went back to <old>). What does History show after any other Undo?
options: [it keeps the line of the act and adds the line of what Undo put back, in that act's own words (Verify's Undo adds removed the verification; an Edit's Undo adds restored <old>) (recommended) | the line of the undone act is taken off, as if it never happened | it keeps the act's line and adds undid it]
recommended: it keeps the line of the act and adds the line of what Undo put back, in that act's own words (Verify's Undo adds removed the verification; an Edit's Undo adds restored <old>)
default_if_no_answer: it keeps the line of the act and adds the line of what Undo put back, in that act's own words (Verify's Undo adds removed the verification; an Edit's Undo adds restored <old>)
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: it keeps the line of the act and adds the line of what Undo put back, in that act's own words (Verify's Undo adds removed the verification; an Edit's Undo adds restored <old>), carried into legal-review-answer.r.what-an-undo-writes-in-history
```

Recommended because the request records the Undo of a re-run, and an answer's History keeps every act (legal-review-answer.r.an-answer-keeps-a-history-of-every-act).
