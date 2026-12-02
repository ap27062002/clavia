---
id: legal-template-comment
kind: thing
title: Template comment thread
part: part-3-templates
features: [feat.template-review]
stored_as: planned, a `legal_comment` row with a template id (dec.2026-11-29.template-threads-are-legal-comment-rows)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Template comment thread

## 1. What it is
One comment thread on a template: a first comment, tied to words of the wording or made on the
template as a whole, and the replies under it. It is Open or Resolved. The Comments pane on the
template page shows every thread to everyone who can see the template
(legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template). The owner, Legal
Admins, Editors and Commenters comment, in Clavia only (legal-template.c.may-comment); a thread is
added, replied to, resolved, reopened and deleted by itself (legal-template-comment.add,
legal-template-comment.reply, legal-template-comment.resolve, legal-template-comment.reopen,
legal-template-comment.delete).

Its folder is in part-3, as the PM chose at the plan check (dec.2026-11-26.template-comments-live-in-part-3).
A thread is stored as one of part-4's `legal_comment` rows with a template id, as playbook comments
are (dec.2026-11-02.playbook-comments-are-legal-comments): one row is one thread, with its replies
inside (dec.2026-11-29.template-threads-are-legal-comment-rows). Nothing of it is built.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.f.template | template | planned `templateId` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | id | yes | no | legal-template-comment.l.template | the template the thread is on. Written once by legal-template-comment.add | pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template." |
| legal-template-comment.f.anchor | words it is on | planned `quote` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | text | no | no | n/a: words of the template and their place in it, by paragraph handle; no record's id | the words of the wording the thread is tied to and where they sit, when the comment was made on a selection; empty for a comment made with + Comment on the template as a whole. Written once by legal-template-comment.add, never moved: when the words are changed away the thread stays, with nothing lit (legal-template-comment.r.a-thread-outlives-its-words). It is template wording, not something a person said | pm:request-2026-11-26-templates.md "Selecting words in the wording shows a **Comment** button; the comment is tied to those words." · pm:request-2026-11-26-templates.md "(on the template as a whole)" |
| legal-template-comment.f.words | comment | planned `text` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | text | yes | yes | n/a: words, not an id | the first comment of the thread, as typed. Written by legal-template-comment.add; what an empty comment does is legal-template-comment.add.r.an-empty-comment-is-not-sent (open). Marked personal: free text a person wrote, which may name people | pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane." |
| legal-template-comment.f.author | author | planned `authorId` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | id | yes | yes | legal-template-comment.l.author | who wrote the first comment. The author may delete the thread, as may the owner and a Legal Admin (legal-template-comment.delete). Written once by legal-template-comment.add. Marked personal: it names a person | pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)." |
| legal-template-comment.f.replies | replies | planned `replies` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | json | no | yes | legal-template-comment.l.reply-author | the replies under the first comment, oldest first, each with its author's user id, its words and when it was sent. Written by legal-template-comment.reply. Marked personal: each holds a person's id and free text they wrote | pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)." |
| legal-template-comment.f.made-on | made on | planned `at` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | date | yes | no | n/a: a timestamp, not an id | when the thread was started. Written once | pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane." |
| legal-template-comment.f.state | state | planned `status` on `legal_comment` (dec.2026-11-29.template-threads-are-legal-comment-rows) | choice: open, resolved | yes | no | n/a: a choice, not an id | Open or Resolved, the two states in section 3. Open when it is added; set by legal-template-comment.resolve and legal-template-comment.reopen | pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template-comment.s.open | Open | the point is not settled. Listed under All and Open, and counted on the Comments button | `state = open` | legal-template-comment.add; legal-template-comment.reopen, from Resolved | legal-template-comment.resolve; legal-template-comment.delete | no | pm:request-2026-11-26-templates.md "**Comments** (with the number of open threads)" |
| legal-template-comment.s.resolved | Resolved | the point is settled. Listed under All and Resolved, after the open threads | `state = resolved` | legal-template-comment.resolve, from Open | legal-template-comment.reopen; legal-template-comment.delete | no | pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**" |

## 4. Part-way states
None: a thread holds nobody part way through anything; it waits for no one.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template-comment.l.template | legal-template | planned `templateId` | one | nothing | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged | n/a: a thread is never copied; a clone carries no comments (legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing) | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| legal-template-comment.l.author | n/a: a platform user of the tenant, which is not a record of this app and has no page | planned `authorId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays, and the thread shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)." |
| legal-template-comment.l.reply-author | n/a: a platform user of the tenant, which is not a record of this app and has no page | planned `replies[].authorId` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the reply stays and shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Start a comment thread on a template, on selected words or on the whole template](../../answers/legal-template-comment-add.md), [Delete a comment thread on a template](../../answers/legal-template-comment-delete.md), [Reopen a resolved comment thread on a template](../../answers/legal-template-comment-reopen.md), [Reply in a template's comment thread](../../answers/legal-template-comment-reply.md), [Resolve a template's comment thread](../../answers/legal-template-comment-resolve.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template.archive (Archive a template, with Undo) | legal-template-comment.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-comment.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-comment.l.template | keep | every thread is kept, open or resolved, with its replies | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-comment.l.template | keep | the original's threads stay on it; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-comment.l.template | cascade | every thread and its replies go with the template | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.reclaim-into-the-draft (Bring a closed Word session's changes into the draft) | legal-template-comment.l.template | keep | a thread whose words were changed away in Word stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | [open](../../answers/legal-template-reclaim-into-the-draft.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template-comment.l.template | keep | a thread whose words the restore took away stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | [open](../../answers/legal-template-restore-a-version.md) |
| legal-template.restore (Restore an archived template as a draft) | legal-template-comment.l.template | keep | every thread is as the archive kept it, and can be replied to, resolved or reopened again | legal-template.restore.r.restore-always-comes-back-as-a-draft | [open](../../answers/legal-template-restore.md) |
| legal-template.update (Type into a template's wording, or rename it) | legal-template-comment.l.template | keep | a thread whose words are changed away stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | [open](../../answers/legal-template-update.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the commented (never the comment's words) kind on Template activity events (`kind.legal-template-activity.commented`) | legal-template-comment.add | [open](../../answers/legal-template-comment-add.md) |
| the deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) kind on Template activity events (`kind.legal-template-activity.comment-deleted`) | legal-template-comment.delete | [open](../../answers/legal-template-comment-delete.md) |
| the reopened a comment kind on Template activity events (`kind.legal-template-activity.comment-reopened`) | legal-template-comment.reopen | [open](../../answers/legal-template-comment-reopen.md) |
| the replied to a comment (never the reply's words) kind on Template activity events (`kind.legal-template-activity.comment-replied`) | legal-template-comment.reply | [open](../../answers/legal-template-comment-reply.md) |
| the resolved a comment kind on Template activity events (`kind.legal-template-activity.comment-resolved`) | legal-template-comment.resolve | [open](../../answers/legal-template-comment-resolve.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may comment is legal-template.c.may-comment, on the template; who may delete a thread is
one rule on its delete page (legal-template-comment.delete.r.who-may).

## 9. Always-true rules

#### legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template · Comments are seen by everyone who sees the template
**The system shall** show every thread of a template, whoever wrote it, to everyone who can see the template, and let only the owner, Legal Admins, Editors and Commenters write one, in Clavia only; unless the person sees only the published version, which is legal-template-comment.r.who-sees-the-threads-on-the-draft.

```rule
id: legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template
ears: ubiquitous
uses: [legal-template.c.may-see, legal-template.c.may-comment, legal-template-comment.f.author]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.priya-reads-lenas-comment]
sources:
  - pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template. Commenters comment in Clavia only."
  - pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane."
```

#### legal-template-comment.r.who-sees-the-threads-on-the-draft · Threads on the draft and people who see only the published version
**While** a person may see a template but not its draft (legal-template.c.may-see true, legal-template.c.may-see-the-draft false), **the system shall** show them none of its threads, no open-thread count on the Comments button and none of the draft's words through a thread, because every thread is made on the draft's words.

```rule
id: legal-template-comment.r.who-sees-the-threads-on-the-draft
ears: state
uses: [legal-template.c.may-see, legal-template.c.may-see-the-draft, legal-template-comment.add.r.comments-on-an-older-version]
cases: [who-may]
states: [legal-template.s.published]
status: decided
decision: dec.2026-11-27.only-who-sees-the-draft-sees-its-threads
questions: []
examples: [legal-template-comment.x.priya-reads-lenas-comment]
sources:
  - pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template. Commenters comment in Clavia only."
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version."
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
  - pm:answers.md "no: only people who can see the draft see its threads; the others see no thread and no count"
```

The request says comments are seen by everyone who sees the template, and also that only the people
the template is shared with see its draft. A thread quotes and lights the draft's words, which may be
words the published version does not have, so the two cannot both hold for a person who sees only the
published version. Hitansh Chandra decided it on 2026-11-27 (dec.2026-11-27.only-who-sees-the-draft-sees-its-threads):
only the people who can see the draft see its threads.

```example
id: legal-template-comment.x.priya-reads-lenas-comment
rules: [legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template, legal-template-comment.r.who-sees-the-threads-on-the-draft]
case: who-may
states: [legal-template-comment.s.open]
given:
  - Lena, a Commenter on the Published "Mutual NDA (UK)", left a thread on clause 4
  - Matt Rivera is on its share list as Editor; Priya, Non-legal, is not on its share list
when: Matt and then Priya open the template and its Comments pane
then:
  - Matt reads Lena's thread and may reply to it
  - Priya has no + Comment, no Comment on a selection and no Reply box
  - Priya sees no thread and no count on the Comments button
proof: none
```

#### legal-template-comment.r.threads-open-first-then-in-wording-order · Open threads first, then in the order of their words
**The system shall** show the Comments pane with tabs All, Open and Resolved, each with its count, list open threads before resolved ones and, within each, in the order their words appear in the template, and show the number of open threads on the Comments button.

```rule
id: legal-template-comment.r.threads-open-first-then-in-wording-order
ears: ubiquitous
uses: [legal-template-comment.f.state, legal-template-comment.f.anchor]
cases: [figures]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.three-threads]
sources:
  - pm:request-2026-11-26-templates.md "Open threads first, then in the order their words appear in the template."
  - pm:request-2026-11-26-templates.md "Tabs **All**, **Open**, **Resolved**, with counts."
  - pm:request-2026-11-26-templates.md "**Comments** (with the number of open threads)"
```

```example
id: legal-template-comment.x.three-threads
rules: [legal-template-comment.r.threads-open-first-then-in-wording-order]
case: figures
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
given:
  - threads on clause 2 (resolved), clause 7 (open) and clause 3 (open)
when: Roger opens Comments on All
then:
  - the tabs read All 3, Open 2, Resolved 1, and the Comments button shows 2
  - the list shows clause 3, clause 7, then clause 2
proof: none
```

A thread made with + Comment is on the template as a whole and has no words to order it by; where it
sits is legal-template-comment.add.r.where-a-whole-template-thread-sits (open).

#### legal-template-comment.r.a-thread-highlights-its-words · A thread is tied to its words and lights them
**When** a person clicks a thread in the Comments pane, **the system shall** light the words it is tied to and scroll the wording to them; a thread made on a selection is tied to those words, and one made with + Comment is on the template as a whole and lights nothing.

```rule
id: legal-template-comment.r.a-thread-highlights-its-words
ears: event
uses: [legal-template-comment.f.anchor]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.clicking-the-clause-7-thread]
sources:
  - pm:request-2026-11-26-templates.md "Selecting words in the wording shows a **Comment** button; the comment is tied to those words. Clicking a thread highlights its words and scrolls to them."
```

```example
id: legal-template-comment.x.clicking-the-clause-7-thread
rules: [legal-template-comment.r.a-thread-highlights-its-words]
case: n/a: an always-true rule, not a case
states: [legal-template-comment.s.open]
given:
  - Matt selected "fourteen days" in clause 7 and commented
when: Roger, reading clause 1, clicks that thread
then:
  - the wording scrolls to clause 7 and "fourteen days" is lit
proof: none
```

#### legal-template-comment.r.a-thread-outlives-its-words · A thread outlives its words
**When** the words a thread is tied to are changed away, **the system shall** keep the thread, with its comments and replies, and light nothing when it is clicked.

```rule
id: legal-template-comment.r.a-thread-outlives-its-words
ears: event
uses: [legal-template-comment.f.anchor]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.fourteen-days-rewritten]
sources:
  - pm:request-2026-11-26-templates.md "If the words a thread is tied to are later changed away, the thread stays, with nothing highlighted."
```

```example
id: legal-template-comment.x.fourteen-days-rewritten
rules: [legal-template-comment.r.a-thread-outlives-its-words]
case: deleted-link
states: [legal-template-comment.s.open]
given:
  - Matt's thread is tied to "fourteen days" in clause 7
when: Roger rewrites clause 7 without those words, then clicks the thread
then:
  - the thread and its replies are still listed, and nothing in the wording is lit
proof: none
```

#### legal-template-comment.r.the-empty-pane-says-how-to-comment · The empty pane says how to comment
**While** a template has no thread, **the system shall** show "No comments yet" in the Comments pane, with "Select any words in the template and choose Comment.".

```rule
id: legal-template-comment.r.the-empty-pane-says-how-to-comment
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.a-new-template-has-no-comments]
sources:
  - pm:request-2026-11-26-templates.md "No comments yet"
  - pm:request-2026-11-26-templates.md "Select any words in the template and choose Comment."
```

```example
id: legal-template-comment.x.a-new-template-has-no-comments
rules: [legal-template-comment.r.the-empty-pane-says-how-to-comment]
case: empty-input
states: []
given:
  - Grace's new "Mutual NDA" has no comments
when: she opens Comments
then:
  - the pane reads "No comments yet" and "Select any words in the template and choose Comment."
proof: none
```

#### legal-template-comment.r.an-archived-templates-threads-are-read-only · An Archived template's threads are read only
**While** a template is Archived, **the system shall** show its threads to those who may see it and take no new comment, reply, resolve, reopen or delete on them.

```rule
id: legal-template-comment.r.an-archived-templates-threads-are-read-only
ears: state
uses: [legal-template.c.is-read-only, legal-template.c.may-comment]
cases: []
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.x.old-msa-comments]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:answers.md "no: its threads are read only until it is restored"
```

```example
id: legal-template-comment.x.old-msa-comments
rules: [legal-template-comment.r.an-archived-templates-threads-are-read-only]
case: n/a: an always-true rule, not a case
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived with two open threads
when: Roger opens its Comments pane
then:
  - he reads both threads, and the pane offers no + Comment, Reply box or thread ⋯
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-template-comment.add | pm:request-2026-11-26-templates.md "Selecting words in the wording shows a **Comment** button; the comment is tied to those words." |
| update | legal-template-comment.reply | pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)." |
| update | legal-template-comment.resolve | pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**" |
| update | legal-template-comment.reopen | pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**" |
| delete | legal-template-comment.delete | pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)." |
| archive | n/a: a thread has no archive; Resolve settles it, and archiving its template keeps it | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| restore | n/a: a deleted thread comes back only by Undo while its message shows (legal-template.r.what-undo-takes-back); a resolved one is reopened (legal-template-comment.reopen) | pm:request-2026-11-26-templates.md "Messages with Undo:" |
| move | n/a: a thread belongs to the one template it was made on | pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template." |
| copy | n/a: a thread is never copied; a clone carries no comments | pm:request-2026-11-26-templates.md "It carries **no** comments, activity, versions or sharing." |
| merge | n/a: threads are never merged | pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template-comment.history.none | n/a: no history row is about a thread alone; adding one writes the template's Activity line legal-template.history.commented, by ids only and never the comment's words | n/a: that line is the template's history row, on its page | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template-comment.keep.with-its-template | A thread is kept as long as its template, open or resolved, whether or not its words are still in the wording; archiving the template keeps it. Its personal fields are its words, its author and its replies. They are erased when the thread is deleted (legal-template-comment.delete, once its Undo is gone, q.legal-template-what-undo-takes-back) or when the template is deleted (legal-template.delete.r.what-a-delete-takes). A single reply cannot be deleted on its own | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "keeps its versions, comments and activity. Documents already drafted from it are not touched." |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-template-comment.conflict.two-homes-for-comments | the PM: template comment threads have a part-3 folder of their own, with their own actions (dec.2026-11-26.template-comments-live-in-part-3) | the book's split rule: a thing's id is its table, and playbook comments are part-4's `legal_comment` rows (dec.2026-11-02.playbook-comments-are-legal-comments), so the recommended store would put template threads in part-4's table | n/a: settled by dec.2026-11-29.template-threads-are-legal-comment-rows: threads are `legal_comment` rows with a template id, and the folder stays in part-3, as playbook comments are `legal_comment` rows with their pages in part-2. part-4's legal-comment page lists neither the playbook nor the template columns yet (finding `f.legal-comment-page-lists-no-playbook-or-template-columns`) | pm:request-2026-11-26-templates.md "In Templates (Recommended)" · pm:answers.md "rows with a template id, as playbook comments are; one row is one thread, with its replies inside" |

## 14. Open questions

```question
id: q.legal-template-comment-store
blocks: [legal-template-comment.f.template, legal-template-comment.f.anchor, legal-template-comment.f.words, legal-template-comment.f.author, legal-template-comment.f.replies, legal-template-comment.f.made-on, legal-template-comment.f.state, legal-template-comment.l.template, legal-template-comment.l.author, legal-template-comment.l.reply-author, legal-template-comment.conflict.two-homes-for-comments]
ask: How are a template's comment threads stored: as part-4's `legal_comment` rows with a template id, or as a table of their own?
options: [`legal_comment` rows with a template id, as playbook comments are; one row is one thread, with its replies inside | a table of their own, one row per thread, with the same shape]
recommended: `legal_comment` rows with a template id, as playbook comments are; one row is one thread, with its replies inside
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "rows with a template id, as playbook comments are; one row is one thread, with its replies inside". Carried by dec.2026-11-29.template-threads-are-legal-comment-rows
```

```question
id: q.legal-template-comment-who-sees-threads-on-the-draft
blocks: [legal-template-comment.r.who-sees-the-threads-on-the-draft]
ask: Every thread on a template is made on its draft's words. A person who may see the Published template but not its draft (a Non-legal person, or a Legal Senior or Junior, not on its share list) opens it. Do they see its threads?
options: [no: only people who can see the draft see its threads; the others see no thread and no count (recommended) | yes, every thread, with the draft's words it is on quoted in the thread | only the threads whose words are also in the published version; the others are hidden from them]
recommended: no: only people who can see the draft see its threads; the others see no thread and no count
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "no: only people who can see the draft see its threads; the others see no thread and no count". Carried by dec.2026-11-27.only-who-sees-the-draft-sees-its-threads
```

Recommended because a thread shows the draft's words and what people say about them, and sharing is
what decides who sees the draft; showing threads to everyone would show unpublished wording to people
the template was never shared with.

```question
id: q.legal-template-comment-on-an-archived-template
blocks: [legal-template-comment.r.an-archived-templates-threads-are-read-only]
ask: An Archived template is read only and keeps its comments. May anyone still comment, reply, resolve, reopen or delete a thread on it?
options: [no: its threads are read only until it is restored | yes: comments go on as on any template | replies, resolve and reopen only; no new threads]
recommended: no: its threads are read only until it is restored
default_if_no_answer: no: its threads are read only until it is restored
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "no: its threads are read only until it is restored"
```
