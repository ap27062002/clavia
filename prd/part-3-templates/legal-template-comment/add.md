---
id: legal-template-comment.add
kind: action
thing: legal-template-comment
verb: create
title: Start a comment thread on a template, on selected words or on the whole template
feature: feat.template-review.scope.comments
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-comments.comment-send]
started_by: []
touches: [legal-template-comment.l.template, legal-template-comment.l.author]
writes_fields: [legal-template-comment.f.template, legal-template-comment.f.anchor, legal-template-comment.f.words, legal-template-comment.f.author, legal-template-comment.f.made-on, legal-template-comment.f.state]
writes_history: [kind.legal-template-activity.commented]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: [legal-template-comment.add.r.other-comment-actions-write-no-activity-line -> legal-template-comment.add.r.each-comment-action-writes-its-own-line]
---

# Start a comment thread on a template, on selected words or on the whole template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-comment-add.md](../../answers/legal-template-comment-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On the template page, a person who may comment starts a thread in one of two ways: they select
words in the wording and press the **Comment** button that shows (screen.template-page.comment-on-selection),
or they press **+ Comment** in the Comments pane (screen.template-comments.add-comment) to comment on
the template as a whole. They write the comment and send it (screen.template-comments.comment-send).
The thread is Open, listed in the Comments pane for everyone who can see the template, and the
template's Activity gains a "commented" line.

The owner, Legal Admins, Editors and Commenters comment, in Clavia only (legal-template.c.may-comment).
Who sees threads, their order, the lit words and the empty pane are the thing's own rules
(legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template,
legal-template-comment.r.threads-open-first-then-in-wording-order,
legal-template-comment.r.a-thread-highlights-its-words,
legal-template-comment.r.the-empty-pane-says-how-to-comment). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-template-comment.add.r.a-comment-on-selected-words · A comment on selected words is tied to them
**When** a person who may comment selects words in the wording, presses Comment, writes a comment and sends it, **the system shall** start an Open thread on the template, tied to those words, with that person as its author and the time it was sent, list it in the Comments pane, and say "Comment added".

```rule
id: legal-template-comment.add.r.a-comment-on-selected-words
ears: event
uses: [legal-template.c.may-comment, legal-template-comment.f.anchor, legal-template-comment.f.words, legal-template-comment.f.author, legal-template-comment.f.state]
cases: []
states: [legal-template-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.matt-comments-on-fourteen-days]
sources:
  - pm:request-2026-11-26-templates.md "Selecting words in the wording shows a **Comment** button; the comment is tied to those words."
  - pm:request-2026-11-26-templates.md "Comment added"
```

The message shows in the one message area (conv.messages.r.every-message-uses-the-one-message-area)
and has no Undo: the request gives Undo to "Thread resolved", "Thread reopened" and "Thread deleted"
only. The thread's author is written once and never changes; it is the person who may delete the
thread besides the owner and Legal Admins (legal-template-comment.delete.r.who-may).

#### legal-template-comment.add.r.plus-comment-is-on-the-whole-template · + Comment is on the template as a whole
**When** a person who may comment presses + Comment in the Comments pane, writes a comment and sends it, **the system shall** start an Open thread on the template as a whole, tied to no words, and say "Comment added".

```rule
id: legal-template-comment.add.r.plus-comment-is-on-the-whole-template
ears: event
uses: [legal-template.c.may-comment, legal-template-comment.f.anchor, legal-template-comment.f.author]
cases: []
states: [legal-template-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.lena-comments-on-the-whole-nda]
sources:
  - pm:request-2026-11-26-templates.md "**+ Comment** (on the template as a whole) and ×."
```

Clicking such a thread lights nothing (legal-template-comment.r.a-thread-highlights-its-words).

#### legal-template-comment.add.r.where-a-whole-template-thread-sits · Where a thread on the whole template sits in the pane
**While** a thread is on the template as a whole, **the system shall** list it at the top of its group, open or resolved, before the threads tied to words, newest first among such threads.

```rule
id: legal-template-comment.add.r.where-a-whole-template-thread-sits
ears: state
uses: [legal-template-comment.f.anchor, legal-template-comment.f.state, legal-template-comment.f.made-on]
cases: []
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.lena-comments-on-the-whole-nda]
sources:
  - pm:request-2026-11-26-templates.md "Open threads first, then in the order their words appear in the template."
  - pm:answers.md "at the top of its group, before the threads tied to words, newest first among such threads"
```

The request orders threads by where their words appear; a thread on the whole template has no words.

#### legal-template-comment.add.r.only-those-who-may-comment · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread
**If** someone who is not the template's owner, a Legal Admin, an Editor or a Commenter of it tries to start a thread or reply to one, **then the system shall** offer them no Comment button on selected words, no + Comment and no Reply box, and refuse the call on the server.

```rule
id: legal-template-comment.add.r.only-those-who-may-comment
ears: unwanted
uses: [legal-template.c.may-comment, legal-template.f.shared-with, legal-template-comment.f.author]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.priya-reads-but-cannot-comment, legal-template-comment.add.x.lena-comments-on-the-whole-nda, legal-template-comment.reply.x.roger-answers-matt]
sources:
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins, Editors and Commenters (in Clavia only)"
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

A Commenter's comment is the same as anyone's: Commenters read the draft and comment, and change
nothing else (legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only). A person
taken off the share list while the pane is open is refused from that moment
(pm:request-2026-11-26-templates.md "Removing someone takes their access away at once.").

#### legal-template-comment.add.r.writes-a-commented-line · A new thread writes a commented line in Activity
**When** a thread is started, **the system shall** write one line in the template's Activity, "commented", naming who and when and never the comment's words, and send no message, email or notification to anyone.

```rule
id: legal-template-comment.add.r.writes-a-commented-line
ears: event
uses: [legal-template-comment.f.author, legal-template-comment.f.made-on]
cases: []
states: [legal-template-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.matt-comments-on-fourteen-days]
sources:
  - pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented."
  - pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments."
```

The line is legal-template.history.commented, by ids only. Telling anyone of a comment is planned for
later (feat.template-review.scope.notifications, out).

#### legal-template-comment.add.r.each-comment-action-writes-its-own-line · A new thread, a reply, a resolve, a reopen and a delete each write their own Activity line
**When** a person starts a thread, replies to one, resolves, reopens or deletes it, **the system shall** write one Activity line for that action, who and when and the thread's id, never the comment's words: "commented", "replied to a comment", "resolved a comment", "reopened a comment" or "deleted a comment".

```rule
id: legal-template-comment.add.r.each-comment-action-writes-its-own-line
ears: event
uses: [legal-template-comment.f.replies, legal-template-comment.f.state, kind.legal-template-activity.commented, kind.legal-template-activity.comment-replied, kind.legal-template-activity.comment-resolved, kind.legal-template-activity.comment-reopened, kind.legal-template-activity.comment-deleted]
cases: [activity]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.matt-comments-on-fourteen-days]
sources:
  - pm:request-2026-11-26-templates.md "One line per event, newest first: face, who"
  - pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented."
  - pm:answers.md "a new thread, a reply, resolve, reopen and delete each write their own Activity line"
  - pm:answers.md "each logs its own line"
```

The request's list of Activity events names "commented" and no other comment event.

#### legal-template-comment.add.r.an-empty-comment-is-not-sent · An empty comment or reply is not sent
**If** a comment or a reply is empty or only spaces, **then the system shall** keep its send off and make nothing; spaces at either end of a comment are dropped when it is sent, its line breaks kept, and it has no length limit beyond what Intake's comments take.

```rule
id: legal-template-comment.add.r.an-empty-comment-is-not-sent
ears: unwanted
uses: [legal-template-comment.f.words, legal-template-comment.f.replies]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.matt-sends-only-spaces, legal-template-comment.add.x.matt-comments-on-fourteen-days]
sources:
  - pm:request-2026-11-26-templates.md "A thread shows replies and a Reply box (Enter sends, Shift+Enter new line)."
  - pm:answers.md "send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take"
```

#### legal-template-comment.add.r.a-comment-made-in-word · (removed) A comment made in Word comes back as a thread, and threads show in Word
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: templates have no Open in Word, so every comment is made in Clavia. As it was: **When** the owner, a Legal Admin or an Editor adds a comment in Word while the template is open there, **the system shall** bring it back as a thread tied to its words, with them as its author, when the Word session's changes come back, and show the template's threads in the Word file, both ways as Intake carries comments between Word and the app; a Commenter cannot open the template in Word, so comments only in Clavia.

```rule
id: legal-template-comment.add.r.a-comment-made-in-word
ears: event
uses: [legal-template.c.may-comment, legal-template-comment.f.anchor, legal-template-comment.f.author]
cases: [outside]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template-comment.add.x.roger-comments-in-word]
sources:
  - pm:request-2026-11-26-templates.md "Yes, in Clavia only"
  - pm:request-2026-11-26-templates.md "Edits directly (Editing mode)"
  - pm:answers.md "yes, both ways, as Intake carries comments between Word and the app"
```

Every comment on a template is made in Clavia since 2026-12-03, for everyone. Intake still carries
comments both ways between Word and the app for a request's documents (dec.2026-10-31.comment-word-sync-in-full).

#### legal-template-comment.add.r.comments-on-an-older-version · No comment on an older version's words
**While** an older version is on show, **the system shall** offer no Comment on its selected words, and keep + Comment, replies and the thread ⋯ as on the latest.

```rule
id: legal-template-comment.add.r.comments-on-an-older-version
ears: state
uses: [legal-template.c.is-read-only, legal-template-comment.f.anchor]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.roger-looks-at-v1]
sources:
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
  - pm:answers.md "no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest"
```

The request makes Fields, Details and Activity read only on an older version and says nothing of
comments. A thread tied to words of an older version would light nothing on the latest.

#### legal-template-comment.add.r.a-lost-answer · A comment whose answer is lost is looked for once before it is called not sent
**If** the answer to a comment or a reply is lost (a timeout, a 502 or 504), **then the system shall** look for the thread again once after a few seconds, show it if it was saved, and otherwise keep the words in the box and say the comment was not sent, so a second press makes no copy.

```rule
id: legal-template-comment.add.r.a-lost-answer
ears: unwanted
uses: [legal-template-comment.f.words, legal-template-comment.f.replies]
cases: [lost-answer]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.add.x.the-answer-is-lost]
sources:
  - pm:request-2026-11-26-templates.md "Messages appear the same way as in Intake (same component, position and timing)."
  - pm:answers.md "look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent"
```

## 3. Examples

```example
id: legal-template-comment.add.x.matt-comments-on-fourteen-days
rules: [legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.writes-a-commented-line, legal-template-comment.add.r.each-comment-action-writes-its-own-line, legal-template-comment.add.r.an-empty-comment-is-not-sent]
case: happy path
states: [legal-template-comment.s.open]
given:
  - Matt Rivera is an Editor of "Mutual NDA (UK)", which has no comments
when: Matt selects "fourteen days" in clause 7, presses Comment, types "Market standard is 30 days" and sends it
then:
  - "Comment added" shows, with no Undo
  - the pane lists one open thread by Matt on "fourteen days"; the tabs read All 1, Open 1, Resolved 0, and the Comments button shows 1
  - Activity has a new line: Matt Rivera commented; it holds none of his words
  - no one is emailed or notified
  - read back: Lena, a Commenter, opens the template's Comments pane and reads Matt's thread; clicking it lights "fourteen days"
proof: none
```

```example
id: legal-template-comment.add.x.lena-comments-on-the-whole-nda
rules: [legal-template-comment.add.r.plus-comment-is-on-the-whole-template, legal-template-comment.add.r.where-a-whole-template-thread-sits, legal-template-comment.add.r.only-those-who-may-comment]
case: who-may
states: [legal-template-comment.s.open]
given:
  - Lena is a Commenter on "Mutual NDA (UK)", which has Matt's open thread on clause 7
when: Lena presses + Comment, types "Do we need a UK GDPR clause?" and sends it
then:
  - a thread on the template as a whole is added; clicking it lights nothing
  - it is listed first under Open, above Matt's thread
  - read back: Roger reloads the template and its Comments pane lists Lena's thread, then Matt's
proof: none
```

```example
id: legal-template-comment.add.x.priya-reads-but-cannot-comment
rules: [legal-template-comment.add.r.only-those-who-may-comment]
case: who-may
states: [legal-template-comment.s.open]
given:
  - Priya, Non-legal, is not on the share list of the Published "Mutual NDA (UK)", which has Matt's open thread
when: Priya opens the template, selects words, opens the Comments pane, and an add call is sent to the server in her name
then:
  - she reads Matt's thread; no Comment button shows on her selection; the pane has no + Comment and the thread no Reply box
  - the call is refused and no thread is added
  - read back: Roger reopens the pane and it still lists one thread
proof: none
```

```example
id: legal-template-comment.add.x.matt-sends-only-spaces
rules: [legal-template-comment.add.r.an-empty-comment-is-not-sent]
case: empty-input
states: []
given:
  - Matt has selected words in clause 2 and pressed Comment
when: he types three spaces
then:
  - the send stays off and no thread is made
  - read back: the pane's All tab count is unchanged
proof: none
```

```example
id: legal-template-comment.add.x.roger-comments-in-word
rules: [legal-template-comment.add.r.a-comment-made-in-word]
case: outside
states: [legal-template.s.open-in-word]
given:
  - Roger opens "Mutual NDA (UK)" in Word, in Editing mode
when: he adds a Word comment on "governing law" in clause 15 and closes Word
then:
  - an open thread by Roger, tied to "governing law", is in the Comments pane
  - read back: Roger reopens the template page and the pane lists that thread
proof: none
```

```example
id: legal-template-comment.add.x.roger-looks-at-v1
rules: [legal-template-comment.add.r.comments-on-an-older-version]
case: n/a: an older version on show
states: []
given:
  - "Mutual NDA (UK)" is at v2; Roger opens v1 from Name ▾ → Versions
when: he selects words in v1's clause 3
then:
  - no Comment button shows; + Comment in the pane still works
  - read back: after Roger picks Back to latest and reopens the pane, it lists no thread on v1's words
proof: none
```

```example
id: legal-template-comment.add.x.the-answer-is-lost
rules: [legal-template-comment.add.r.a-lost-answer]
case: lost-answer
states: []
given:
  - Matt sends a comment on clause 7; the server saves it, but its answer never reaches his browser
when: the call times out
then:
  - the pane looks again once, finds the thread and shows it; no second thread is made
  - read back: Roger opens the pane and sees one thread from Matt on clause 7
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-comment.add~legal-template-comment.l.template | legal-template-comment.l.template | keep | the template's wording, fields, details and Last updated stay as they were; only its Activity gains a line and its Comments count moves | legal-template-comment.add.r.writes-a-commented-line | decided | see legal-template-comment.add.r.writes-a-commented-line |
| legal-template-comment.add~legal-template-comment.l.author | legal-template-comment.l.author | keep | the person's user record is not touched; the thread keeps their id as its author | legal-template-comment.add.r.a-comment-on-selected-words | decided | see legal-template-comment.add.r.a-comment-on-selected-words |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-template-comment, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-comment.add.k.same-time | same-time | n/a: two people who send at once make two threads; neither reads or changes the other |
| legal-template-comment.add.k.copy | copy | n/a: a thread is never copied; a clone carries no comments (legal-template-comment.l.template) |
| legal-template-comment.add.k.outside | outside | n/a: nothing is sent out of the app; no one is told of a comment (legal-template-comment.add.r.writes-a-commented-line) |
| legal-template-comment.add.k.who-may | who-may | legal-template-comment.add.r.only-those-who-may-comment |
| legal-template-comment.add.k.server-check | server-check | legal-template-comment.add.r.only-those-who-may-comment |
| legal-template-comment.add.k.time | time | n/a: the thread is made when it is sent; no timer or date changes it |
| legal-template-comment.add.k.empty-input | empty-input | legal-template-comment.add.r.an-empty-comment-is-not-sent |
| legal-template-comment.add.k.deleted-link | deleted-link | legal-template.r.a-deleted-templates-link-says-so |
| legal-template-comment.add.k.read-only | read-only | legal-template-comment.r.an-archived-templates-threads-are-read-only |
| legal-template-comment.add.k.read-cap | read-cap | n/a: it reads the one template it is made on; no list of rows is read |
| legal-template-comment.add.k.lands-where | lands-where | n/a: a thread is filed on the template open on the page, the only place it can go; the person cannot pick another |
| legal-template-comment.add.k.lost-answer | lost-answer | legal-template-comment.add.r.a-lost-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-comment.add.t.comment-added | screen.template-comments.comment-send | Comment added | an Open thread is on the template, seen by everyone who can see it; nothing can take it back but Delete thread | legal-template-comment.add.r.a-comment-on-selected-words | n/a: no code yet |
| legal-template-comment.add.t.comment-button | screen.template-page.comment-on-selection | Comment | opens a new comment tied to the selected words; shown only to the owner, Legal Admins, Editors and Commenters | legal-template-comment.add.r.only-those-who-may-comment | n/a: no code yet |
| legal-template-comment.add.t.plus-comment | screen.template-comments.add-comment | + Comment | opens a new comment on the template as a whole, tied to no words | legal-template-comment.add.r.plus-comment-is-on-the-whole-template | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-comment-where-a-whole-template-thread-sits
blocks: [legal-template-comment.add.r.where-a-whole-template-thread-sits]
ask: Threads are listed open first, then in the order their words appear. Where does a thread made with + Comment, on the template as a whole, sit?
options: [at the top of its group, before the threads tied to words, newest first among such threads | at the end of its group, after the threads tied to words | by when it was made, among the others]
recommended: at the top of its group, before the threads tied to words, newest first among such threads
default_if_no_answer: at the top of its group, before the threads tied to words, newest first among such threads
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "at the top of its group, before the threads tied to words, newest first among such threads"
```

```question
id: q.legal-template-comment-which-actions-write-activity
blocks: [legal-template-comment.add.r.each-comment-action-writes-its-own-line]
ask: Activity lists "commented" among its events. Does a reply, a resolve, a reopen or a delete of a thread write an Activity line too?
options: [no: only a new thread writes commented | a reply writes commented too; resolve, reopen and delete write none | each writes its own line]
recommended: no: only a new thread writes commented
default_if_no_answer: no: only a new thread writes commented
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: each writes its own line, Hitansh Chandra on 2026-11-27 - pm:answers.md "a new thread, a reply, resolve, reopen and delete each write their own Activity line"
```

```question
id: q.legal-template-comment-empty-and-long
blocks: [legal-template-comment.add.r.an-empty-comment-is-not-sent]
ask: What may a comment or a reply hold? An empty one, one of only spaces, and a very long one.
options: [send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take | the same, with a limit of 2,000 characters and a count shown near it | anything may be sent, empty included]
recommended: send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take
default_if_no_answer: send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take"
```

```question
id: q.legal-template-comment-made-in-word
blocks: [legal-template-comment.add.r.a-comment-made-in-word]
ask: The owner, Legal Admins and Editors may open a template in Word. A comment they add in Word: does it come back as a thread in the Comments pane? And does a thread made in Clavia show in Word?
options: [yes, both ways, as Intake carries comments between Word and the app | Word comments come back as threads, but Clavia's threads do not show in Word | no: comments are made in Clavia only, and Word comments are dropped when the session's changes come back]
recommended: yes, both ways, as Intake carries comments between Word and the app
default_if_no_answer: yes, both ways, as Intake carries comments between Word and the app
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes, both ways, as Intake carries comments between Word and the app"
```

```question
id: q.legal-template-comment-on-an-older-version
blocks: [legal-template-comment.add.r.comments-on-an-older-version]
ask: While an older version of a template is on show, read only, may people comment on its words?
options: [no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest | comments work as on the latest, tied to the older version's words | no commenting at all while an older version is on show]
recommended: no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest
default_if_no_answer: no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest"
```

```question
id: q.legal-template-comment-lost-answer
blocks: [legal-template-comment.add.r.a-lost-answer]
ask: A comment or a reply is sent, and its answer is lost (a timeout, a 502 or 504), though the save may still land. What does the pane do?
options: [look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent | say it was not sent at once and keep the words, so a second press may make a copy | keep trying until an answer comes]
recommended: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent
default_if_no_answer: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent"
```
