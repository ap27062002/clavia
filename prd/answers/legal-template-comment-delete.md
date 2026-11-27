---
id: book.answer-legal-template-comment-delete
kind: generated
title: What happens when someone does this: Delete a comment thread on a template
status: generated
---

# What happens when: Delete a comment thread on a template

Action `legal-template-comment.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-comment/delete.md](../part-3-templates/legal-template-comment/delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Delete" on Delete thread dialog (ours: the dialog's buttons, second); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) kind on Template activity events.
- **Where the code starts it:** `screen.template-thread-delete-dialog.delete`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-comment.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

From a thread's ⋯ in the Comments pane, its author, the template's owner or a Legal Admin picks
**Delete thread**, and a small dialog asks "Delete this thread?"; on Delete the thread goes, with its first comment and every reply, for everyone who can see
the template; its words are no longer lit, and the counts and the Comments button drop if it was open.
"Thread deleted" shows with Undo for 10 seconds. A single reply cannot be deleted on its own.

What the delete erases, and when, is the thread's keep rule (legal-template-comment.keep.with-its-template):
the delete is made at once, Undo's second call puts the thread back (legal-template.r.what-undo-takes-back),
and the thread is erased once the message goes. Once the Undo is gone, the template's "commented" line for the
thread stays with a deleted mark, and the delete writes its own Activity line, "deleted a comment"
(legal-template-comment.delete.r.the-commented-line-stays). Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-comment/delete.md](../part-3-templates/legal-template-comment/delete.md))

## 2. Rules it follows

#### legal-template-comment.delete.r.who-may · A thread is deleted by its author, the owner or a Legal Admin
**If** someone who is not the thread's author, the template's owner or a Legal Admin tries to delete a thread, **then the system shall** offer them no Delete thread and refuse the call on the server, leaving the thread as it was.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-comment.delete.x.lena-cannot-delete-matts: Given Lena, a Commenter, and Matt, an Editor, are on "Mutual NDA (UK)"; Matt started the thread on clause 7. When Lena opens that thread's ⋯, and a delete call for it reaches the server in her name. Then her menu has no Delete thread; the call is refused and the thread stays; read back: Roger reopens the pane and Matt's thread is still listed.
- Example legal-template-comment.delete.x.matt-deletes-his-thread: Given Matt Rivera started an open thread on "fourteen days" in clause 7 of "Mutual NDA (UK)", and Roger replied in it; it is the only thread. When Matt picks Delete thread in its ⋯ and lets the message go. Then a small dialog asks "Delete this thread?"; Matt presses Delete, and "Thread deleted" shows with Undo for 10 seconds; the pane reads "No comments yet"; "fourteen days" is no longer lit; the Comments button shows no count; once the Undo is gone, Activity still reads Matt Rivera commented, now with a deleted mark, and a newer line says Matt Rivera deleted a comment; read back: Roger reopens the template's Comments pane and it reads "No comments yet".
- Example legal-template-comment.delete.x.asha-deletes-lenas: Given Lena started a thread on "DPA (EU)", now Resolved; Asha is a Legal Admin and not its owner. When Asha picks Delete thread in its ⋯, then presses Undo 3 seconds later. Then the thread goes from the pane, then comes back under Resolved, with its replies, when Undo is pressed; read back: Lena reopens the pane and her thread is under Resolved.

#### legal-template-comment.delete.r.delete-takes-the-whole-thread · Delete thread takes the thread and all its replies
**When** a person who may delete a thread picks Delete thread, **the system shall** take the thread, with its first comment and every reply, out of the Comments pane for everyone, light its words no more, take it out of the counts, and say "Thread deleted" with Undo for 10 seconds.
- Status: decided.
- Example legal-template-comment.delete.x.matt-deletes-his-thread: Given Matt Rivera started an open thread on "fourteen days" in clause 7 of "Mutual NDA (UK)", and Roger replied in it; it is the only thread. When Matt picks Delete thread in its ⋯ and lets the message go. Then a small dialog asks "Delete this thread?"; Matt presses Delete, and "Thread deleted" shows with Undo for 10 seconds; the pane reads "No comments yet"; "fourteen days" is no longer lit; the Comments button shows no count; once the Undo is gone, Activity still reads Matt Rivera commented, now with a deleted mark, and a newer line says Matt Rivera deleted a comment; read back: Roger reopens the template's Comments pane and it reads "No comments yet".
- Example legal-template-comment.delete.x.asha-deletes-lenas: Given Lena started a thread on "DPA (EU)", now Resolved; Asha is a Legal Admin and not its owner. When Asha picks Delete thread in its ⋯, then presses Undo 3 seconds later. Then the thread goes from the pane, then comes back under Resolved, with its replies, when Undo is pressed; read back: Lena reopens the pane and her thread is under Resolved.

#### legal-template-comment.delete.r.delete-thread-asks-first · Delete thread asks first, then offers Undo
**When** a person who may delete a thread picks Delete thread, **the system shall** first open a small dialog, "Delete this thread?" with Cancel and Delete; Cancel closes it and changes nothing, and Delete deletes the thread and shows "Thread deleted" with Undo for 10 seconds.
- Status: decided.
- Example legal-template-comment.delete.x.matt-deletes-his-thread: Given Matt Rivera started an open thread on "fourteen days" in clause 7 of "Mutual NDA (UK)", and Roger replied in it; it is the only thread. When Matt picks Delete thread in its ⋯ and lets the message go. Then a small dialog asks "Delete this thread?"; Matt presses Delete, and "Thread deleted" shows with Undo for 10 seconds; the pane reads "No comments yet"; "fourteen days" is no longer lit; the Comments button shows no count; once the Undo is gone, Activity still reads Matt Rivera commented, now with a deleted mark, and a newer line says Matt Rivera deleted a comment; read back: Roger reopens the template's Comments pane and it reads "No comments yet".

#### legal-template-comment.delete.r.the-commented-line-stays · The template's commented line stays, marked deleted, and the delete writes its own line
**When** a thread is deleted and its Undo is gone, **the system shall** keep the template's Activity line that the thread was started ("commented", who and when, ids only, never its words), shown with a deleted mark and no link to the gone thread, and write a new Activity line that a comment was deleted (who deleted it and when, ids only, never its words).
- Status: decided.
- Example legal-template-comment.delete.x.matt-deletes-his-thread: Given Matt Rivera started an open thread on "fourteen days" in clause 7 of "Mutual NDA (UK)", and Roger replied in it; it is the only thread. When Matt picks Delete thread in its ⋯ and lets the message go. Then a small dialog asks "Delete this thread?"; Matt presses Delete, and "Thread deleted" shows with Undo for 10 seconds; the pane reads "No comments yet"; "fourteen days" is no longer lit; the Comments button shows no count; once the Undo is gone, Activity still reads Matt Rivera commented, now with a deleted mark, and a newer line says Matt Rivera deleted a comment; read back: Roger reopens the template's Comments pane and it reads "No comments yet".

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. The template's wording, fields, details and Last updated stay as they were; it has one thread fewer, its commented line stays with a deleted mark, and a line that a comment was deleted is added to its Activity.
  - Rule [legal-template-comment.delete.r.the-commented-line-stays](../part-3-templates/legal-template-comment/delete.md) · The template's commented line stays, marked deleted, and the delete writes its own line (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) (kind.legal-template-activity.comment-deleted): the deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) kind on Template activity events. Home: [kind.legal-template-activity.comment-deleted](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) (kind.legal-template-activity.comment-deleted). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.comment-deleted](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.comment-deleted: who deleted it and when, and the thread's id; never the comment's words. The thread's commented line is shown with a deleted mark from then on, since its thread is gone. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type deleted a comment (never the comment's words; the thread's commented line then shows a deleted mark) (kind.legal-template-activity.comment-deleted); see [kind.legal-template-activity.comment-deleted](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- **confirm-first**: [legal-template-comment.delete.r.delete-thread-asks-first](../part-3-templates/legal-template-comment/delete.md) · Delete thread asks first, then offers Undo (decided).
- **copy**: n/a, a thread is never copied; a clone carries no comments.
- **deleted-link**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **empty-input**: n/a, Delete thread takes no input; it acts on the thread whose ⋯ was opened.
- **outside**: n/a, nothing is sent out of the app; no one is told a thread was deleted.
- **read-cap**: n/a, it deletes one thread of the one template open; no list of rows is read.
- **read-only**: [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- **same-time**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **server-check**: [legal-template-comment.delete.r.who-may](../part-3-templates/legal-template-comment/delete.md) · A thread is deleted by its author, the owner or a Legal Admin (decided).
- **time**: [legal-template-comment.delete.r.delete-takes-the-whole-thread](../part-3-templates/legal-template-comment/delete.md) · Delete thread takes the thread and all its replies (decided).
- **who-may**: [legal-template-comment.delete.r.who-may](../part-3-templates/legal-template-comment/delete.md) · A thread is deleted by its author, the owner or a Legal Admin (decided).

## 8. Where the screen says something else

- screen.template-comments.thread-delete shows: Thread deleted. What really happens: the thread and every reply in it are gone for everyone; Undo for 10 seconds puts it back, and after that it is erased (rule [legal-template-comment.delete.r.delete-takes-the-whole-thread](../part-3-templates/legal-template-comment/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-comment-delete-and-its-activity-line](../part-3-templates/legal-template-comment/delete.md) (one-way door, answered): A thread is deleted, and its Undo is gone. The template's Activity has a line saying who commented and when (ids only, never the words). Does that line stay? If no answer: wait.
- [q.legal-template-comment-delete-asks-first](../part-3-templates/legal-template-comment/delete.md) (two-way door, answered): Does Delete thread ask before it deletes a thread and its replies? If no answer: no: it deletes at once, and Undo shows for 10 seconds.

See also: [the legal-template-comment page](../part-3-templates/legal-template-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
