---
id: legal-template-comment.reply
kind: action
thing: legal-template-comment
verb: update
title: Reply in a template's comment thread
feature: feat.template-review.scope.comments
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-comments.reply-send]
started_by: []
touches: [legal-template-comment.l.reply-author]
writes_fields: [legal-template-comment.f.replies]
writes_history: [kind.legal-template-activity.comment-replied]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Reply in a template's comment thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-comment-reply.md](../../answers/legal-template-comment-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Comments pane, a thread shows its replies and a Reply box. A person who may comment types a
reply and presses Enter; Shift+Enter starts a new line instead. The reply is added at the end of the
thread with their name and when, for everyone who can see the template. Nothing else about the
thread changes: its author, its words and its state stay as they were, and no message shows.

Who may reply, an empty reply and a lost answer are written once on the add page
(legal-template-comment.add.r.only-those-who-may-comment, legal-template-comment.add.r.an-empty-comment-is-not-sent,
legal-template-comment.add.r.a-lost-answer). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template-comment.reply.r.a-reply-joins-the-thread · A reply is added at the end of the thread
**When** a person who may comment types in a thread's Reply box and presses Enter, **the system shall** add the reply at the end of the thread's replies with that person and the time it was sent, show it to everyone who can see the template, leave the thread's author, its first comment and whether it is Open or Resolved unchanged, and show no message; Shift+Enter starts a new line in the box and sends nothing.

```rule
id: legal-template-comment.reply.r.a-reply-joins-the-thread
ears: event
uses: [legal-template.c.may-comment, legal-template-comment.f.replies, legal-template-comment.f.author, legal-template-comment.f.state]
cases: []
states: [legal-template-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.reply.x.roger-answers-matt]
sources:
  - pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)."
  - pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane."
```

The request's messages for comments are "Comment added", "Thread resolved", "Thread reopened" and
"Thread deleted"; a reply has none, and shows in the thread instead. A reply never changes who
started the thread, so it never changes who may delete it (legal-template-comment.delete.r.who-may).
A single reply cannot be deleted on its own (legal-template-comment.keep.with-its-template).

#### legal-template-comment.reply.r.a-resolved-thread-takes-no-reply · A resolved thread takes no reply until it is reopened
**While** a thread is Resolved, **the system shall** show its replies with no Reply box, so a reply needs Reopen thread first.

```rule
id: legal-template-comment.reply.r.a-resolved-thread-takes-no-reply
ears: state
uses: [legal-template-comment.f.state, legal-template-comment.f.replies]
cases: []
states: [legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.reply.x.lena-on-a-resolved-thread]
sources:
  - pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**"
  - pm:answers.md "no: a resolved thread shows no Reply box until it is reopened"
```

#### legal-template-comment.reply.r.two-people-on-one-thread · Two people act on one thread at once
**If** a reply, a resolve, a reopen or a delete arrives for a thread that another person changed a moment before, **then the system shall** act on the thread as it stands when the call arrives: a reply is added, a resolve or reopen sets the state it names, and a call on a thread already deleted changes nothing; in each case the person is told the thread changed, and their pane shows it as it now stands.

```rule
id: legal-template-comment.reply.r.two-people-on-one-thread
ears: unwanted
uses: [legal-template-comment.f.state, legal-template-comment.f.replies]
cases: [same-time, deleted-link]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.reply.x.matt-replies-as-roger-deletes]
sources:
  - pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane."
  - pm:answers.md "each acts on the thread as it is when it arrives; an action on a deleted thread does nothing; the person is told the thread changed"
  - pm:answers.md "Yes and can tell thread changed"
```

#### legal-template-comment.reply.r.what-the-open-pane-shows-of-others · What an open Comments pane shows of other people's changes
**While** the Comments pane is open, **the system shall** show other people's new threads, replies and state changes when the pane is next opened or the page reloaded, and never drop a reply being typed.

```rule
id: legal-template-comment.reply.r.what-the-open-pane-shows-of-others
ears: state
uses: [legal-template-comment.f.replies, legal-template-comment.f.state]
cases: [changed-while-open]
states: [legal-template-comment.s.open]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.reply.x.lena-types-while-matt-replies]
sources:
  - pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane."
  - pm:answers.md "when the pane is next opened or the page reloaded; a reply being typed is never lost"
```

## 3. Examples

```example
id: legal-template-comment.reply.x.roger-answers-matt
rules: [legal-template-comment.reply.r.a-reply-joins-the-thread, legal-template-comment.add.r.only-those-who-may-comment]
case: happy path
states: [legal-template-comment.s.open]
given:
  - Matt Rivera's open thread on clause 7 of "Mutual NDA (UK)" reads "Market standard is 30 days"
when: Roger types "Agreed," presses Shift+Enter, types "I'll change it." and presses Enter
then:
  - one reply of two lines by Roger is added under Matt's comment; no message shows
  - the thread is still Open and still Matt's
  - read back: Matt reopens the Comments pane and reads Roger's reply under his comment
proof: none
```

```example
id: legal-template-comment.reply.x.lena-on-a-resolved-thread
rules: [legal-template-comment.reply.r.a-resolved-thread-takes-no-reply]
case: n/a: a resolved thread
states: [legal-template-comment.s.resolved]
given:
  - Matt's thread on clause 7 is Resolved; Lena is a Commenter
when: Lena opens it under Resolved
then:
  - she reads its replies and sees no Reply box; Reopen thread is in its ⋯
  - read back: after she reopens the thread and reloads the pane, the thread is under Open with a Reply box
proof: none
```

```example
id: legal-template-comment.reply.x.matt-replies-as-roger-deletes
rules: [legal-template-comment.reply.r.two-people-on-one-thread]
case: same-time
states: [legal-template-comment.s.open]
given:
  - Roger and Matt both have the Comments pane open on Matt's thread on clause 7
when: Roger deletes the thread, and a moment later Matt sends a reply to it
then:
  - Matt's reply is not saved, he is told the thread changed, and the thread leaves his pane
  - read back: Roger reopens the pane and no thread on clause 7 is listed
proof: none
```

```example
id: legal-template-comment.reply.x.lena-types-while-matt-replies
rules: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others]
case: changed-while-open
states: [legal-template-comment.s.open]
given:
  - Lena is typing a reply in Matt's thread on clause 7
when: Matt sends a reply to the same thread from his own screen
then:
  - Lena's words stay in her box; she sees Matt's reply once she reopens the pane or reloads
  - read back: after Lena sends hers and reloads, the thread lists Matt's reply, then hers
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-comment.reply~legal-template-comment.l.reply-author | legal-template-comment.l.reply-author | keep | the person's user record is not touched; the reply keeps their id as its author | legal-template-comment.reply.r.a-reply-joins-the-thread | decided | see legal-template-comment.reply.r.a-reply-joins-the-thread |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-template-comment, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-comment.reply.k.same-time | same-time | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.reply.k.copy | copy | n/a: a reply is never copied; a clone carries no comments |
| legal-template-comment.reply.k.outside | outside | n/a: nothing is sent out of the app; no one is told of a reply, as for a new thread (legal-template-comment.add.r.writes-a-commented-line) |
| legal-template-comment.reply.k.who-may | who-may | legal-template-comment.add.r.only-those-who-may-comment |
| legal-template-comment.reply.k.server-check | server-check | legal-template-comment.add.r.only-those-who-may-comment |
| legal-template-comment.reply.k.time | time | n/a: the reply is added when it is sent; no timer or date changes it |
| legal-template-comment.reply.k.changed-while-open | changed-while-open | legal-template-comment.reply.r.what-the-open-pane-shows-of-others |
| legal-template-comment.reply.k.empty-input | empty-input | legal-template-comment.add.r.an-empty-comment-is-not-sent |
| legal-template-comment.reply.k.deleted-link | deleted-link | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.reply.k.read-only | read-only | legal-template-comment.r.an-archived-templates-threads-are-read-only |
| legal-template-comment.reply.k.read-cap | read-cap | n/a: it writes one thread of the one template open; no list of rows is read |
| legal-template-comment.reply.k.activity | activity | legal-template-comment.add.r.each-comment-action-writes-its-own-line |
| legal-template-comment.reply.k.lost-answer | lost-answer | legal-template-comment.add.r.a-lost-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-comment.reply.t.reply-box | screen.template-comments.reply-box | Reply | Enter sends the reply at once; Shift+Enter starts a new line; shown only to the owner, Legal Admins, Editors and Commenters | legal-template-comment.reply.r.a-reply-joins-the-thread | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-comment-reply-on-a-resolved-thread
blocks: [legal-template-comment.reply.r.a-resolved-thread-takes-no-reply]
ask: May people reply to a Resolved thread?
options: [no: a resolved thread shows no Reply box until it is reopened | yes, and the thread stays Resolved | yes, and a reply reopens the thread]
recommended: no: a resolved thread shows no Reply box until it is reopened
default_if_no_answer: no: a resolved thread shows no Reply box until it is reopened
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "no: a resolved thread shows no Reply box until it is reopened"
```

```question
id: q.legal-template-comment-two-people-at-once
blocks: [legal-template-comment.reply.r.two-people-on-one-thread]
ask: Two people act on the same thread a moment apart: one resolves as the other reopens, or one deletes as the other replies. What happens?
options: [each call acts on the thread as it stands when it arrives; a resolve or reopen sets the state it names; a call on a deleted thread changes nothing and the thread leaves that person's pane | the second call is refused with a message that the thread changed, and the pane reloads it]
recommended: each call acts on the thread as it stands when it arrives; a resolve or reopen sets the state it names; a call on a deleted thread changes nothing and the thread leaves that person's pane
default_if_no_answer: each call acts on the thread as it stands when it arrives; a resolve or reopen sets the state it names; a call on a deleted thread changes nothing and the thread leaves that person's pane
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, and the person is told the thread changed, Hitansh Chandra on 2026-11-27 - pm:answers.md "each acts on the thread as it is when it arrives; an action on a deleted thread does nothing; the person is told the thread changed"
```

```question
id: q.legal-template-comment-pane-shows-others-live
blocks: [legal-template-comment.reply.r.what-the-open-pane-shows-of-others]
ask: While a person has the Comments pane open, others add threads, reply, resolve or delete. When does the open pane show those changes?
options: [when the pane is next opened or the page reloaded; a reply being typed is never lost | at once, as they happen; a reply being typed is never lost]
recommended: when the pane is next opened or the page reloaded; a reply being typed is never lost
default_if_no_answer: when the pane is next opened or the page reloaded; a reply being typed is never lost
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "when the pane is next opened or the page reloaded; a reply being typed is never lost"
```
