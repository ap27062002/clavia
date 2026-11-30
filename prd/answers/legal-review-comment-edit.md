---
id: book.answer-legal-review-comment-edit
kind: generated
title: What happens when someone does this: Edit your own comment on a review-table answer
status: generated
---

# What happens when: Edit your own comment on a review-table answer

Action `legal-review-comment.edit`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/edit.md](../part-10-review-tables/legal-review-comment/edit.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Edit" on Comments and History panel (ours: a comment's ⋯ menu; your own comment only).
- **Where the code starts it:** `screen.review-side-panel.edit`.
- **Its own rules:** 4 (2 decided, 2 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep; legal-review-comment.l.mentions → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the Comments tab, a comment's ⋯ holds Edit for its author only. Edit turns the comment into a box with its
words; saving replaces them, and the comment then shows (edited). Nobody else may edit it, the owner and Legal
Admins included. Editing a comment changes nothing of the answer and verifies nothing (the request: "Editing a
comment, a column or anything else does not"). Whether a reply can be edited on its own is
q.legal-review-comment-a-reply-on-its-own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/edit.md](../part-10-review-tables/legal-review-comment/edit.md))

## 2. Rules it follows

#### legal-review-comment.edit.r.saving-an-edit-changes-the-words · Saving an edit replaces the words and marks the comment (edited)
**When** the author edits their comment and saves it, **the system shall** replace its words with the new ones, keep its mentions as the new words hold them, mark it edited so it shows (edited), and leave its author, its time and its thread's state as they were, with no message and no History line.
- Status: decided.
- Example legal-review-comment.edit.x.matt-fixes-a-word: Given Matt's open thread on Brightline's Liability cap reads Is the data breach cap in Schedule 2 the one that applies?. When Matt picks ⋯ Edit, changes Schedule 2 to Schedule 3 and saves. Then the comment reads Schedule 3 and shows (edited); no message shows; the answer's value and review state stay as they were, and its History gains no line; read back: Grace reopens the panel; Matt's comment shows the new words with (edited), and its time is the one it was sent at.

#### legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited · Only the author edits a comment
**If** anyone but a comment's author tries to edit it, the owner and Legal Admins included, or the author tries while the table is archived, **then the system shall** show them no Edit and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.edit.x.roger-cannot-edit-matts-comment: Given Roger is a Legal Admin on Supplier renewals; Matt wrote a comment on Brightline's Liability cap. When Roger opens the comment's ⋯, and an edit call is sent to the server in his name. Then his ⋯ shows Delete and no Edit; the call is refused and the words stay; read back: Matt reopens the panel; his comment reads as he wrote it, without (edited).
- Example legal-review-comment.edit.x.matt-fixes-a-word: Given Matt's open thread on Brightline's Liability cap reads Is the data breach cap in Schedule 2 the one that applies?. When Matt picks ⋯ Edit, changes Schedule 2 to Schedule 3 and saves. Then the comment reads Schedule 3 and shows (edited); no message shows; the answer's value and review state stay as they were, and its History gains no line; read back: Grace reopens the panel; Matt's comment shows the new words with (edited), and its time is the one it was sent at.

#### legal-review-comment.edit.r.a-mention-added-by-an-edit · A mention added by an edit
**When** an edit adds an @mention of someone the comment did not mention before, **the system shall** treat that person as a new comment's mention: the share ask if they can't open the table, then a notice to them; people mentioned before are not told again, and a mention taken out tells nobody.
- Status: unknown; open: q.legal-review-comment-a-mention-added-by-an-edit.
- Example legal-review-comment.edit.x.matt-adds-roger: Given Matt's comment mentions @Grace Lee. When Matt edits it to add @Roger Hale and saves. Then Roger gets a notice in the app and an email; Grace is not told again; read back: Roger opens his notices; one notice for Matt's comment is there.

#### legal-review-comment.edit.r.an-empty-edit-is-not-saved · An edit that leaves the comment empty is not saved
**If** an edit leaves the comment empty or only spaces, **then the system shall** keep Save off and leave the comment as it was; deleting it is Delete (legal-review-comment.delete).
- Status: unknown; open: q.legal-review-comment-empty-and-long.
- Example legal-review-comment.edit.x.matt-clears-the-box: Given Matt is editing his comment. When he deletes every word. Then Save stays off; on Escape the comment stays as it was; read back: Grace reopens the panel; Matt's comment is unchanged.
- Example legal-review-comment.edit.x.matt-fixes-a-word: Given Matt's open thread on Brightline's Liability cap reads Is the data breach cap in Schedule 2 the one that applies?. When Matt picks ⋯ Edit, changes Schedule 2 to Schedule 3 and saves. Then the comment reads Schedule 3 and shows (edited); no message shows; the answer's value and review state stay as they were, and its History gains no line; read back: Grace reopens the panel; Matt's comment shows the new words with (edited), and its time is the one it was sent at.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value, review state and History stay as they were.
  - Rule [legal-review-comment.edit.r.saving-an-edit-changes-the-words](../part-10-review-tables/legal-review-comment/edit.md) · Saving an edit replaces the words and marks the comment (edited) (its words are above).
- **legal-review-comment.l.mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **unknown**. The comment now names the people the new words mention; whether a person newly mentioned is told is open.
  - Not decided: [q.legal-review-comment-a-mention-added-by-an-edit](../part-10-review-tables/legal-review-comment/edit.md). Open question: An author edits a comment and adds an @mention of someone it did not mention before. Is that person told, and asked about first if they can't open the table?

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, threads show live without a reload (the request's section 29); a reply that arrives while the author edits shows under the comment and leaves the box as typed.
- **copy**: n/a, a thread is never copied.
- **deleted-link**: n/a, a comment deleted meanwhile, by the owner or a Legal Admin, is gone from the panel with its Edit; the save is refused as its words are gone.
- **empty-input**: [legal-review-comment.edit.r.an-empty-edit-is-not-saved](../part-10-review-tables/legal-review-comment/edit.md) · An edit that leaves the comment empty is not saved (unknown; open: q.legal-review-comment-empty-and-long).
- **input-while-busy**: n/a, Save turns off while the call runs; the words stay in the box until it answers.
- **outside**: [legal-review-comment.edit.r.a-mention-added-by-an-edit](../part-10-review-tables/legal-review-comment/edit.md) · A mention added by an edit (unknown; open: q.legal-review-comment-a-mention-added-by-an-edit).
- **outside-must-not-hold**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **outside-value**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **read-cap**: n/a, it reads the one comment and its table's people; no list of rows is read.
- **same-time**: [legal-review-comment.edit.r.a-mention-added-by-an-edit](../part-10-review-tables/legal-review-comment/edit.md) · A mention added by an edit (unknown; open: q.legal-review-comment-a-mention-added-by-an-edit).
- **server-check**: [legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited](../part-10-review-tables/legal-review-comment/edit.md) · Only the author edits a comment (decided).
- **time**: n/a, an edit is saved when it is saved; no timer or date changes it, and the comment keeps the time it was sent.
- **who-may**: [legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited](../part-10-review-tables/legal-review-comment/edit.md) · Only the author edits a comment (decided).
- **who-receives**: [legal-review-comment.edit.r.a-mention-added-by-an-edit](../part-10-review-tables/legal-review-comment/edit.md) · A mention added by an edit (unknown; open: q.legal-review-comment-a-mention-added-by-an-edit).

## 8. Where the screen says something else

- screen.review-side-panel.edit shows: (edited). What really happens: the author changed the words after sending; the time shown is still when it was first sent, and the earlier words are not kept anywhere (rule [legal-review-comment.edit.r.saving-an-edit-changes-the-words](../part-10-review-tables/legal-review-comment/edit.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).

## 10. Open questions on the way

- [q.legal-review-comment-a-mention-added-by-an-edit](../part-10-review-tables/legal-review-comment/edit.md) (one-way door, open): An author edits a comment and adds an @mention of someone it did not mention before. Is that person told, and asked about first if they can't open the table? If no answer: wait.
- [q.legal-review-comment-mention-notice-words](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) (one-way door, open): What does a mention notice say, in the bell and in the email, and may the email hold the comment's words? If no answer: wait.
- [q.legal-review-comment-empty-and-long](../part-10-review-tables/legal-review-comment/add.md) (two-way door, open): What may a comment, a reply or an edit hold? An empty one, one of only spaces, and a very long one. If no answer: Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
