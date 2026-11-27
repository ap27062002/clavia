---
id: book.answer-legal-template-comment-reply
kind: generated
title: What happens when someone does this: Reply in a template's comment thread
status: generated
---

# What happens when: Reply in a template's comment thread

Action `legal-template-comment.reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-comment/reply.md](../part-3-templates/legal-template-comment/reply.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Enter in the Reply box, or its send arrow" on Comments pane (ours: the Reply box); the replied to a comment (never the reply's words) kind on Template activity events.
- **Where the code starts it:** `screen.template-comments.reply-send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-comment.l.reply-author → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the Comments pane, a thread shows its replies and a Reply box. A person who may comment types a
reply and presses Enter; Shift+Enter starts a new line instead. The reply is added at the end of the
thread with their name and when, for everyone who can see the template. Nothing else about the
thread changes: its author, its words and its state stay as they were, and no message shows.

Who may reply, an empty reply and a lost answer are written once on the add page
(legal-template-comment.add.r.only-those-who-may-comment, legal-template-comment.add.r.an-empty-comment-is-not-sent,
legal-template-comment.add.r.a-lost-answer). Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-comment/reply.md](../part-3-templates/legal-template-comment/reply.md))

## 2. Rules it follows

#### legal-template-comment.reply.r.a-reply-joins-the-thread · A reply is added at the end of the thread
**When** a person who may comment types in a thread's Reply box and presses Enter, **the system shall** add the reply at the end of the thread's replies with that person and the time it was sent, show it to everyone who can see the template, leave the thread's author, its first comment and whether it is Open or Resolved unchanged, and show no message; Shift+Enter starts a new line in the box and sends nothing.
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example legal-template-comment.reply.x.roger-answers-matt: Given Matt Rivera's open thread on clause 7 of "Mutual NDA (UK)" reads "Market standard is 30 days". When Roger types "Agreed," presses Shift+Enter, types "I'll change it." and presses Enter. Then one reply of two lines by Roger is added under Matt's comment; no message shows; the thread is still Open and still Matt's; read back: Matt reopens the Comments pane and reads Roger's reply under his comment.

#### legal-template-comment.reply.r.a-resolved-thread-takes-no-reply · A resolved thread takes no reply until it is reopened
**While** a thread is Resolved, **the system shall** show its replies with no Reply box, so a reply needs Reopen thread first.
- Status: decided.
- Example legal-template-comment.reply.x.lena-on-a-resolved-thread: Given Matt's thread on clause 7 is Resolved; Lena is a Commenter. When Lena opens it under Resolved. Then she reads its replies and sees no Reply box; Reopen thread is in its ⋯; read back: after she reopens the thread and reloads the pane, the thread is under Open with a Reply box.

#### legal-template-comment.reply.r.two-people-on-one-thread · Two people act on one thread at once
**If** a reply, a resolve, a reopen or a delete arrives for a thread that another person changed a moment before, **then the system shall** act on the thread as it stands when the call arrives: a reply is added, a resolve or reopen sets the state it names, and a call on a thread already deleted changes nothing; in each case the person is told the thread changed, and their pane shows it as it now stands.
- Status: decided.
- Example legal-template-comment.reply.x.matt-replies-as-roger-deletes: Given Roger and Matt both have the Comments pane open on Matt's thread on clause 7. When Roger deletes the thread, and a moment later Matt sends a reply to it. Then Matt's reply is not saved, he is told the thread changed, and the thread leaves his pane; read back: Roger reopens the pane and no thread on clause 7 is listed.

#### legal-template-comment.reply.r.what-the-open-pane-shows-of-others · What an open Comments pane shows of other people's changes
**While** the Comments pane is open, **the system shall** show other people's new threads, replies and state changes when the pane is next opened or the page reloaded, and never drop a reply being typed.
- Status: decided.
- Example legal-template-comment.reply.x.lena-types-while-matt-replies: Given Lena is typing a reply in Matt's thread on clause 7. When Matt sends a reply to the same thread from his own screen. Then Lena's words stay in her box; she sees Matt's reply once she reopens the pane or reloads; read back: after Lena sends hers and reloads, the thread lists Matt's reply, then hers.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.reply-author** (legal-template-comment → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the reply keeps their id as its author.
  - Rule [legal-template-comment.reply.r.a-reply-joins-the-thread](../part-3-templates/legal-template-comment/reply.md) · A reply is added at the end of the thread (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- replied to a comment (never the reply's words) (kind.legal-template-activity.comment-replied): the replied to a comment (never the reply's words) kind on Template activity events. Home: [kind.legal-template-activity.comment-replied](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- replied to a comment (never the reply's words) (kind.legal-template-activity.comment-replied). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.comment-replied](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.comment-replied: who replied and when, and the thread's id; never the reply's words. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type replied to a comment (never the reply's words) (kind.legal-template-activity.comment-replied); see [kind.legal-template-activity.comment-replied](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **activity**: [legal-template-comment.add.r.each-comment-action-writes-its-own-line](../part-3-templates/legal-template-comment/add.md) · A new thread, a reply, a resolve, a reopen and a delete each write their own Activity line (decided).
- **changed-while-open**: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others](../part-3-templates/legal-template-comment/reply.md) · What an open Comments pane shows of other people's changes (decided).
- **copy**: n/a, a reply is never copied; a clone carries no comments.
- **deleted-link**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **empty-input**: [legal-template-comment.add.r.an-empty-comment-is-not-sent](../part-3-templates/legal-template-comment/add.md) · An empty comment or reply is not sent (decided).
- **lost-answer**: [legal-template-comment.add.r.a-lost-answer](../part-3-templates/legal-template-comment/add.md) · A comment whose answer is lost is looked for once before it is called not sent (decided).
- **outside**: n/a, nothing is sent out of the app; no one is told of a reply, as for a new thread (legal-template-comment.add.r.writes-a-commented-line).
- **read-cap**: n/a, it writes one thread of the one template open; no list of rows is read.
- **read-only**: [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- **same-time**: [legal-template-comment.reply.r.two-people-on-one-thread](../part-3-templates/legal-template-comment/reply.md) · Two people act on one thread at once (decided).
- **server-check**: [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md) · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread (decided).
- **time**: n/a, the reply is added when it is sent; no timer or date changes it.
- **who-may**: [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md) · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread (decided).

## 8. Where the screen says something else

- screen.template-comments.reply-box shows: Reply. What really happens: Enter sends the reply at once; Shift+Enter starts a new line; shown only to the owner, Legal Admins, Editors and Commenters (rule [legal-template-comment.reply.r.a-reply-joins-the-thread](../part-3-templates/legal-template-comment/reply.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.add.r.each-comment-action-writes-its-own-line](../part-3-templates/legal-template-comment/add.md) · A new thread, a reply, a resolve, a reopen and a delete each write their own Activity line (decided).
- [legal-template-comment.add.r.an-empty-comment-is-not-sent](../part-3-templates/legal-template-comment/add.md) · An empty comment or reply is not sent (decided).
- [legal-template-comment.add.r.a-lost-answer](../part-3-templates/legal-template-comment/add.md) · A comment whose answer is lost is looked for once before it is called not sent (decided).
- [legal-template-comment.add.r.writes-a-commented-line](../part-3-templates/legal-template-comment/add.md) · A new thread writes a commented line in Activity (decided).
- [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md) · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-comment-pane-shows-others-live](../part-3-templates/legal-template-comment/reply.md) (two-way door, answered): While a person has the Comments pane open, others add threads, reply, resolve or delete. When does the open pane show those changes? If no answer: when the pane is next opened or the page reloaded; a reply being typed is never lost.
- [q.legal-template-comment-reply-on-a-resolved-thread](../part-3-templates/legal-template-comment/reply.md) (two-way door, answered): May people reply to a Resolved thread? If no answer: no: a resolved thread shows no Reply box until it is reopened.
- [q.legal-template-comment-two-people-at-once](../part-3-templates/legal-template-comment/reply.md) (two-way door, answered): Two people act on the same thread a moment apart: one resolves as the other reopens, or one deletes as the other replies. What happens? If no answer: each call acts on the thread as it stands when it arrives; a resolve or reopen sets the state it names; a call on a deleted thread changes nothing and the thread leaves that person's pane.

See also: [the legal-template-comment page](../part-3-templates/legal-template-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
