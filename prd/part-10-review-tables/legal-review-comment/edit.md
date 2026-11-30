---
id: legal-review-comment.edit
kind: action
thing: legal-review-comment
verb: update
title: Edit your own comment on a review-table answer
feature: feat.review-table-comments.scope.thread-actions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-side-panel.edit]
started_by: []
touches: [legal-review-comment.l.answer, legal-review-comment.l.mentions]
writes_fields: [legal-review-comment.f.words, legal-review-comment.f.mentions, legal-review-comment.f.edited]
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Edit your own comment on a review-table answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-edit.md](../../answers/legal-review-comment-edit.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Comments tab, a comment's ⋯ holds Edit for its author only. Edit turns the comment into a box with its
words; saving replaces them, and the comment then shows (edited). Nobody else may edit it, the owner and Legal
Admins included. Editing a comment changes nothing of the answer and verifies nothing (the request: "Editing a
comment, a column or anything else does not"). A reply is edited on its own by its author, the same way
(legal-review-comment.edit.r.a-reply-is-edited-by-its-author). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.edit.r.saving-an-edit-changes-the-words · Saving an edit replaces the words and marks the comment (edited)
**When** the author edits their comment and saves it, **the system shall** replace its words with the new ones, keep its mentions as the new words hold them, mark it edited so it shows (edited), and leave its author, its time and its thread's state as they were, with no message and no History line.

```rule
id: legal-review-comment.edit.r.saving-an-edit-changes-the-words
ears: event
uses: [legal-review-comment.f.words, legal-review-comment.f.mentions, legal-review-comment.f.edited, legal-review-comment.f.author]
cases: []
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.edit.x.matt-fixes-a-word]
sources:
  - pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows "
  - pm:request-2026-11-30-review-tables.md "Only an edit of the **answer** verifies. Editing a comment, a column or anything else does not."
```

The answer's History lists commented, replied, resolved a comment, reopened a comment and deleted a comment, and
no edit of a comment (kinds-legal-review-answer-event.md). The message list has none for it either. Who is told
of a mention the edit adds is legal-review-comment.edit.r.a-mention-added-by-an-edit.

#### legal-review-comment.edit.r.a-reply-is-edited-by-its-author · A reply is edited on its own, by its author
**When** the author of a reply edits it and saves it, **the system shall** replace that reply's words, keep its mentions as the new words hold them and show it (edited), as for a first comment, leaving the first comment and the other replies as they were.

```rule
id: legal-review-comment.edit.r.a-reply-is-edited-by-its-author
ears: event
uses: [legal-review-comment.f.replies]
cases: []
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
status: decided
decision: dec.2026-11-30.deleting-a-first-comment-deletes-its-replies
questions: []
examples: [legal-review-comment.edit.x.lee-fixes-his-reply]
sources:
  - pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author"
```

Only the reply's author edits it (legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited holds for a
reply too).

#### legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited · Only the author edits a comment
**If** anyone but a comment's author tries to edit it, the owner and Legal Admins included, or the author tries while the table is archived, **then the system shall** show them no Edit and refuse the call on the server.

```rule
id: legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited
ears: unwanted
uses: [legal-review-comment.f.author, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.edit.x.roger-cannot-edit-matts-comment, legal-review-comment.edit.x.matt-fixes-a-word]
sources:
  - pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows "
  - pm:request-2026-11-30-review-tables.md "Edit own; delete own (owner and Legal Admins any)."
```

#### legal-review-comment.edit.r.a-mention-added-by-an-edit · A mention added by an edit
**When** an edit adds an @mention of someone the comment did not mention before, **the system shall** treat that person as a new comment's mention: the share ask if they can't open the table and the author may share it (legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view), then a notice to them; people mentioned before are not told again, and a mention taken out tells nobody.

```rule
id: legal-review-comment.edit.r.a-mention-added-by-an-edit
ears: event
uses: [legal-review-comment.f.mentions]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-11-30.a-mention-added-by-an-edit-is-a-new-mention
questions: []
examples: [legal-review-comment.edit.x.matt-adds-roger]
sources:
  - pm:request-2026-11-30-review-tables.md "Like a new mention (Rec.)"
  - pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email."
```

The request tells people of a mention when a comment is sent, and says nothing of an edit; the PM's answer is that a mention an edit
adds is treated as a new one. An author who may not share is offered no Legal person
without access in the @ list, so their edit can add no such mention.

#### legal-review-comment.edit.r.an-empty-edit-is-not-saved · An edit that leaves the comment empty is not saved
**If** an edit leaves the comment empty or only spaces, **then the system shall** keep Save off and leave the comment as it was; deleting it is Delete (legal-review-comment.delete).

```rule
id: legal-review-comment.edit.r.an-empty-edit-is-not-saved
ears: unwanted
uses: [legal-review-comment.f.words]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.edit.x.matt-clears-the-box, legal-review-comment.edit.x.matt-fixes-a-word]
sources:
  - pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows "
  - pm:request-2026-11-30-review-tables.md "No limit (Rec.)"
```

## 3. Examples

```example
id: legal-review-comment.edit.x.matt-fixes-a-word
rules: [legal-review-comment.edit.r.saving-an-edit-changes-the-words, legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited, legal-review-comment.edit.r.an-empty-edit-is-not-saved]
case: happy path
states: [legal-review-comment.s.open]
given:
  - Matt's open thread on Brightline's Liability cap reads Is the data breach cap in Schedule 2 the one that applies?
when: Matt picks ⋯ Edit, changes Schedule 2 to Schedule 3 and saves
then:
  - the comment reads Schedule 3 and shows (edited); no message shows
  - the answer's value and review state stay as they were, and its History gains no line
  - read back: Grace reopens the panel; Matt's comment shows the new words with (edited), and its time is the one it was sent at
proof: none
```

```example
id: legal-review-comment.edit.x.lee-fixes-his-reply
rules: [legal-review-comment.edit.r.a-reply-is-edited-by-its-author]
case: happy path
states: [legal-review-comment.s.open]
given:
  - Matt's thread on Brightline's Liability cap has Lee's reply "cap is 2x fees"
when: Lee picks ⋯ Edit on his reply, changes it to "cap is 1x fees" and saves
then:
  - his reply reads cap is 1x fees (edited); Matt's comment is unchanged
  - read back: Grace reopens the thread; Lee's reply shows the new words with (edited)
proof: none
```

```example
id: legal-review-comment.edit.x.roger-cannot-edit-matts-comment
rules: [legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Roger is a Legal Admin on Supplier renewals; Matt wrote a comment on Brightline's Liability cap
when: Roger opens the comment's ⋯, and an edit call is sent to the server in his name
then:
  - his ⋯ shows Delete and no Edit; the call is refused and the words stay
  - read back: Matt reopens the panel; his comment reads as he wrote it, without (edited)
proof: none
```

```example
id: legal-review-comment.edit.x.matt-adds-roger
rules: [legal-review-comment.edit.r.a-mention-added-by-an-edit]
case: outside
states: [legal-review-comment.s.open]
given:
  - Matt's comment mentions @Grace Lee
when: Matt edits it to add @Roger Hale and saves
then:
  - Roger gets a notice in the app and an email; Grace is not told again
  - read back: Roger opens his notices; one notice for Matt's comment is there
proof: none
```

```example
id: legal-review-comment.edit.x.matt-clears-the-box
rules: [legal-review-comment.edit.r.an-empty-edit-is-not-saved]
case: empty-input
states: []
given:
  - Matt is editing his comment
when: he deletes every word
then:
  - Save stays off; on Escape the comment stays as it was
  - read back: Grace reopens the panel; Matt's comment is unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.edit~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value, review state and History stay as they were | legal-review-comment.edit.r.saving-an-edit-changes-the-words | decided | see legal-review-comment.edit.r.saving-an-edit-changes-the-words |
| legal-review-comment.edit~legal-review-comment.l.mentions | legal-review-comment.l.mentions | keep | the comment now names the people the new words mention; a person newly mentioned is told, after the share ask when they can't open the table, and people mentioned before are not told again | legal-review-comment.edit.r.a-mention-added-by-an-edit | decided | see legal-review-comment.edit.r.a-mention-added-by-an-edit |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.edit.k.same-time | same-time | legal-review-comment.edit.r.a-mention-added-by-an-edit |
| legal-review-comment.edit.k.copy | copy | n/a: a thread is never copied |
| legal-review-comment.edit.k.outside | outside | legal-review-comment.edit.r.a-mention-added-by-an-edit |
| legal-review-comment.edit.k.who-receives | who-receives | legal-review-comment.edit.r.a-mention-added-by-an-edit |
| legal-review-comment.edit.k.who-may | who-may | legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited |
| legal-review-comment.edit.k.server-check | server-check | legal-review-comment.edit.r.your-own-comment-only-and-it-shows-edited |
| legal-review-comment.edit.k.time | time | n/a: an edit is saved when it is saved; no timer or date changes it, and the comment keeps the time it was sent |
| legal-review-comment.edit.k.changed-while-open | changed-while-open | n/a: threads show live without a reload (the request's section 29); a reply that arrives while the author edits shows under the comment and leaves the box as typed |
| legal-review-comment.edit.k.input-while-busy | input-while-busy | n/a: Save turns off while the call runs; the words stay in the box until it answers |
| legal-review-comment.edit.k.empty-input | empty-input | legal-review-comment.edit.r.an-empty-edit-is-not-saved |
| legal-review-comment.edit.k.deleted-link | deleted-link | n/a: a comment deleted meanwhile, by the owner or a Legal Admin, is gone from the panel with its Edit; the save is refused as its words are gone |
| legal-review-comment.edit.k.read-cap | read-cap | n/a: it reads the one comment and its table's people; no list of rows is read |
| legal-review-comment.edit.k.outside-value | outside-value | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |
| legal-review-comment.edit.k.outside-must-not-hold | outside-must-not-hold | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.edit.t.edited | screen.review-side-panel.edit | (edited) | the author changed the words after sending; the time shown is still when it was first sent, and the earlier words are not kept anywhere | legal-review-comment.edit.r.saving-an-edit-changes-the-words | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-comment-a-mention-added-by-an-edit
blocks: [legal-review-comment.edit.r.a-mention-added-by-an-edit, legal-review-comment.edit~legal-review-comment.l.mentions]
ask: An author edits a comment and adds an @mention of someone it did not mention before. Is that person told, and asked about first if they can't open the table?
options: [yes: as a new comment's mention, the share ask then a notice; people mentioned before are not told again (recommended) | no: only sending a comment or a reply tells anyone]
recommended: yes: as a new comment's mention, the share ask then a notice; people mentioned before are not told again
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Like a new mention (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; a person newly mentioned by an edit gets the share ask and a notice as a new comment's mention; people mentioned before are not told again. Carried by dec.2026-11-30.a-mention-added-by-an-edit-is-a-new-mention
```

One-way: it sends messages to real people. Recommended because a mention a person never hears of is a mention
that did nothing.
