---
id: book.answer-legal-template-comment-reopen
kind: generated
title: What happens when someone does this: Reopen a resolved comment thread on a template
status: generated
---

# What happens when: Reopen a resolved comment thread on a template

Action `legal-template-comment.reopen`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-comment/reopen.md](../part-3-templates/legal-template-comment/reopen.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Reopen thread" on Comments pane (ours: a resolved thread's ⋯, in Resolve thread's place); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the reopened a comment kind on Template activity events.
- **Where the code starts it:** `screen.template-comments.thread-reopen`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

From a resolved thread's ⋯ in the Comments pane, a person picks **Reopen thread**. The thread is Open
again: it moves back among the open threads, in the order of its words, and the Comments button
counts it again. "Thread reopened" shows with Undo for 10 seconds.

Who may reopen is the same open question as resolve
(legal-template-comment.resolve.r.who-may-resolve-and-reopen). Nothing of it is built
(`ours: no-code-yet`).

(from [part-3-templates/legal-template-comment/reopen.md](../part-3-templates/legal-template-comment/reopen.md))

## 2. Rules it follows

#### legal-template-comment.reopen.r.reopen-opens-the-thread-again · Reopen thread makes the thread open again
**When** a person who may reopen picks Reopen thread on a resolved thread, **the system shall** set it to Open, list it among the open threads in the order of its words, count it again on the Comments button, keep its author, comments and replies, and say "Thread reopened" with Undo for 10 seconds.
- Status: decided.
- Example legal-template-comment.reopen.x.matt-reopens-his-thread: Given on "Mutual NDA (UK)", Lena's thread on the whole template is Open and Matt's thread on clause 7 is Resolved; the Comments button shows 1. When Matt, an Editor, picks Reopen thread in the ⋯ of his thread. Then "Thread reopened" shows with Undo for 10 seconds; the tabs read All 2, Open 2, Resolved 0, and the Comments button shows 2; Activity has a new line: Matt Rivera reopened a comment; read back: Roger reopens the pane and finds Matt's thread under Open.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- reopened a comment (kind.legal-template-activity.comment-reopened): the reopened a comment kind on Template activity events. Home: [kind.legal-template-activity.comment-reopened](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- reopened a comment (kind.legal-template-activity.comment-reopened). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.comment-reopened](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.comment-reopened: who reopened it and when, and the thread's id. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type reopened a comment (kind.legal-template-activity.comment-reopened); see [kind.legal-template-activity.comment-reopened](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- **copy**: n/a, a thread is never copied; a clone carries no comments.
- **deleted-link**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **empty-input**: n/a, Reopen thread takes no input; it acts on the thread whose ⋯ was opened.
- **outside**: n/a, nothing is sent out of the app; no one is told a thread was reopened.
- **read-cap**: n/a, it writes one thread of the one template open; no list of rows is read.
- **read-only**: [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- **same-time**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **server-check**: [legal-template-comment.resolve.r.who-may-resolve-and-reopen](../part-3-templates/legal-template-comment/resolve.md) · Who may resolve and reopen a thread (decided).
- **time**: [legal-template-comment.reopen.r.reopen-opens-the-thread-again](../part-3-templates/legal-template-comment/reopen.md) · Reopen thread makes the thread open again (decided).
- **who-may**: [legal-template-comment.resolve.r.who-may-resolve-and-reopen](../part-3-templates/legal-template-comment/resolve.md) · Who may resolve and reopen a thread (decided).

## 8. Where the screen says something else

- screen.template-comments.thread-reopen shows: Thread reopened. What really happens: the thread is Open again, listed among the open threads and counted on the Comments button; Undo for 10 seconds puts it back Resolved (rule [legal-template-comment.reopen.r.reopen-opens-the-thread-again](../part-3-templates/legal-template-comment/reopen.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- [legal-template-comment.resolve.r.who-may-resolve-and-reopen](../part-3-templates/legal-template-comment/resolve.md) · Who may resolve and reopen a thread (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.

See also: [the legal-template-comment page](../part-3-templates/legal-template-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
