---
id: book.answer-legal-template-comment-resolve
kind: generated
title: What happens when someone does this: Resolve a template's comment thread
status: generated
---

# What happens when: Resolve a template's comment thread

Action `legal-template-comment.resolve`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-comment/resolve.md](../part-3-templates/legal-template-comment/resolve.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Resolve thread" on Comments pane (ours: an open thread's ⋯); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); the resolved a comment kind on Template activity events.
- **Where the code starts it:** `screen.template-comments.thread-resolve`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

From an open thread's ⋯ in the Comments pane, a person picks **Resolve thread**. The thread becomes
Resolved: it moves out of Open into Resolved, after the open threads under All, and the Comments
button counts one open thread fewer. Its comments and replies stay. "Thread resolved" shows with
Undo for 10 seconds. Reopen thread brings it back (legal-template-comment.reopen).

The template's owner, Legal Admins and the thread's author resolve and reopen a thread, as Hitansh
Chandra answered on 2026-11-27 (legal-template-comment.resolve.r.who-may-resolve-and-reopen). Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-comment/resolve.md](../part-3-templates/legal-template-comment/resolve.md))

## 2. Rules it follows

#### legal-template-comment.resolve.r.resolve-settles-the-thread · Resolve thread settles the thread
**When** a person who may resolve picks Resolve thread on an open thread, **the system shall** set it to Resolved, list it under Resolved and after the open threads under All, count one open thread fewer on the Comments button, keep its author, comments and replies, and say "Thread resolved" with Undo for 10 seconds.
- Status: decided.
- Example legal-template-comment.resolve.x.roger-resolves-matts-thread: Given "Mutual NDA (UK)" has two open threads, Matt's on clause 7 and Lena's on the whole template; the Comments button shows 2. When Roger picks Resolve thread in the ⋯ of Matt's thread. Then "Thread resolved" shows with Undo for 10 seconds; the tabs read All 2, Open 1, Resolved 1; the Comments button shows 1; Matt's thread is listed after Lena's under All; Matt's comment and Roger's reply are still in the thread; Activity has a new line: Roger Bennett resolved a comment; it holds none of the thread's words; read back: Matt reopens the pane and finds his thread under Resolved.

#### legal-template-comment.resolve.r.who-may-resolve-and-reopen · Who may resolve and reopen a thread
**If** someone who is not the template's owner, a Legal Admin or the thread's author picks Resolve thread or Reopen thread, **then the system shall** offer them neither and refuse the call on the server; the owner, Legal Admins and the person who started the thread resolve and reopen it.
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-comment.resolve.x.priya-has-no-thread-menu: Given Priya, Non-legal and not on the share list, opens the Published "Mutual NDA (UK)". When she looks at Matt's open thread, and a resolve call for it is sent to the server in her name. Then the thread shows no ⋯ to her, and the call is refused; the thread stays Open; Lena, a Commenter who did not start Matt's thread, finds no Resolve thread in its ⋯ either; read back: Roger reopens the pane and Matt's thread is still under Open.
- Example legal-template-comment.resolve.x.roger-resolves-matts-thread: Given "Mutual NDA (UK)" has two open threads, Matt's on clause 7 and Lena's on the whole template; the Comments button shows 2. When Roger picks Resolve thread in the ⋯ of Matt's thread. Then "Thread resolved" shows with Undo for 10 seconds; the tabs read All 2, Open 1, Resolved 1; the Comments button shows 1; Matt's thread is listed after Lena's under All; Matt's comment and Roger's reply are still in the thread; Activity has a new line: Roger Bennett resolved a comment; it holds none of the thread's words; read back: Matt reopens the pane and finds his thread under Resolved.
- Example legal-template-comment.reopen.x.matt-reopens-his-thread: Given on "Mutual NDA (UK)", Lena's thread on the whole template is Open and Matt's thread on clause 7 is Resolved; the Comments button shows 1. When Matt, an Editor, picks Reopen thread in the ⋯ of his thread. Then "Thread reopened" shows with Undo for 10 seconds; the tabs read All 2, Open 2, Resolved 0, and the Comments button shows 2; Activity has a new line: Matt Rivera reopened a comment; read back: Roger reopens the pane and finds Matt's thread under Open.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- resolved a comment (kind.legal-template-activity.comment-resolved): the resolved a comment kind on Template activity events. Home: [kind.legal-template-activity.comment-resolved](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- resolved a comment (kind.legal-template-activity.comment-resolved). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.comment-resolved](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.comment-resolved: who resolved it and when, and the thread's id. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type resolved a comment (kind.legal-template-activity.comment-resolved); see [kind.legal-template-activity.comment-resolved](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- **copy**: n/a, a thread is never copied; a clone carries no comments.
- **deleted-link**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **empty-input**: n/a, Resolve thread takes no input; it acts on the thread whose ⋯ was opened.
- **outside**: n/a, nothing is sent out of the app; no one is told a thread was resolved.
- **read-cap**: n/a, it writes one thread of the one template open; no list of rows is read.
- **read-only**: [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- **same-time**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **server-check**: [legal-template-comment.resolve.r.who-may-resolve-and-reopen](../part-3-templates/legal-template-comment/resolve.md) · Who may resolve and reopen a thread (decided).
- **time**: [legal-template-comment.resolve.r.resolve-settles-the-thread](../part-3-templates/legal-template-comment/resolve.md) · Resolve thread settles the thread (decided).
- **who-may**: [legal-template-comment.resolve.r.who-may-resolve-and-reopen](../part-3-templates/legal-template-comment/resolve.md) · Who may resolve and reopen a thread (decided).

## 8. Where the screen says something else

- screen.template-comments.thread-resolve shows: Thread resolved. What really happens: the thread is Resolved, moved under Resolved and no longer counted on the Comments button; its comments stay; Undo for 10 seconds brings it back Open (rule [legal-template-comment.resolve.r.resolve-settles-the-thread](../part-3-templates/legal-template-comment/resolve.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-comment-who-resolves](../part-3-templates/legal-template-comment/resolve.md) (two-way door, answered): The request says who may delete a comment thread (its author, the owner or a Legal Admin) but not who may resolve or reopen one. Who may? If no answer: everyone who may comment: the owner, Legal Admins, Editors and Commenters, on any thread.

See also: [the legal-template-comment page](../part-3-templates/legal-template-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
