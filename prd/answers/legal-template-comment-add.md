---
id: book.answer-legal-template-comment-add
kind: generated
title: What happens when someone does this: Start a comment thread on a template, on selected words or on the whole template
status: generated
---

# What happens when: Start a comment thread on a template, on selected words or on the whole template

Action `legal-template-comment.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-comment/add.md](../part-3-templates/legal-template-comment/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Send, or Enter, on a new comment" on Comments pane (ours: the box of a new comment, opened by Comment on selected words or by + Comment; off while it is empty (legal-template-comment.add.r.an-empty-comment-is-not-sent)); the commented (never the comment's words) kind on Template activity events.
- **Where the code starts it:** `screen.template-comments.comment-send`.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-comment.l.author → keep; legal-template-comment.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-3-templates/legal-template-comment/add.md](../part-3-templates/legal-template-comment/add.md))

## 2. Rules it follows

#### legal-template-comment.add.r.a-comment-on-selected-words · A comment on selected words is tied to them
**When** a person who may comment selects words in the wording, presses Comment, writes a comment and sends it, **the system shall** start an Open thread on the template, tied to those words, with that person as its author and the time it was sent, list it in the Comments pane, and say "Comment added".
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example legal-template-comment.add.x.matt-comments-on-fourteen-days: Given Matt Rivera is an Editor of "Mutual NDA (UK)", which has no comments. When Matt selects "fourteen days" in clause 7, presses Comment, types "Market standard is 30 days" and sends it. Then "Comment added" shows, with no Undo; the pane lists one open thread by Matt on "fourteen days"; the tabs read All 1, Open 1, Resolved 0, and the Comments button shows 1; Activity has a new line: Matt Rivera commented; it holds none of his words; no one is emailed or notified; read back: Lena, a Commenter, opens the template's Comments pane and reads Matt's thread; clicking it lights "fourteen days".

#### legal-template-comment.add.r.plus-comment-is-on-the-whole-template · + Comment is on the template as a whole
**When** a person who may comment presses + Comment in the Comments pane, writes a comment and sends it, **the system shall** start an Open thread on the template as a whole, tied to no words, and say "Comment added".
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example legal-template-comment.add.x.lena-comments-on-the-whole-nda: Given Lena is a Commenter on "Mutual NDA (UK)", which has Matt's open thread on clause 7. When Lena presses + Comment, types "Do we need a UK GDPR clause?" and sends it. Then a thread on the template as a whole is added; clicking it lights nothing; it is listed first under Open, above Matt's thread; read back: Roger reloads the template and its Comments pane lists Lena's thread, then Matt's.

#### legal-template-comment.add.r.where-a-whole-template-thread-sits · Where a thread on the whole template sits in the pane
**While** a thread is on the template as a whole, **the system shall** list it at the top of its group, open or resolved, before the threads tied to words, newest first among such threads.
- Status: decided.
- Example legal-template-comment.add.x.lena-comments-on-the-whole-nda: Given Lena is a Commenter on "Mutual NDA (UK)", which has Matt's open thread on clause 7. When Lena presses + Comment, types "Do we need a UK GDPR clause?" and sends it. Then a thread on the template as a whole is added; clicking it lights nothing; it is listed first under Open, above Matt's thread; read back: Roger reloads the template and its Comments pane lists Lena's thread, then Matt's.

#### legal-template-comment.add.r.only-those-who-may-comment · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread
**If** someone who is not the template's owner, a Legal Admin, an Editor or a Commenter of it tries to start a thread or reply to one, **then the system shall** offer them no Comment button on selected words, no + Comment and no Reply box, and refuse the call on the server.
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example legal-template-comment.add.x.priya-reads-but-cannot-comment: Given Priya, Non-legal, is not on the share list of the Published "Mutual NDA (UK)", which has Matt's open thread. When Priya opens the template, selects words, opens the Comments pane, and an add call is sent to the server in her name. Then she reads Matt's thread; no Comment button shows on her selection; the pane has no + Comment and the thread no Reply box; the call is refused and no thread is added; read back: Roger reopens the pane and it still lists one thread.
- Example legal-template-comment.add.x.lena-comments-on-the-whole-nda: Given Lena is a Commenter on "Mutual NDA (UK)", which has Matt's open thread on clause 7. When Lena presses + Comment, types "Do we need a UK GDPR clause?" and sends it. Then a thread on the template as a whole is added; clicking it lights nothing; it is listed first under Open, above Matt's thread; read back: Roger reloads the template and its Comments pane lists Lena's thread, then Matt's.
- Example legal-template-comment.reply.x.roger-answers-matt: Given Matt Rivera's open thread on clause 7 of "Mutual NDA (UK)" reads "Market standard is 30 days". When Roger types "Agreed," presses Shift+Enter, types "I'll change it." and presses Enter. Then one reply of two lines by Roger is added under Matt's comment; no message shows; the thread is still Open and still Matt's; read back: Matt reopens the Comments pane and reads Roger's reply under his comment.

#### legal-template-comment.add.r.writes-a-commented-line · A new thread writes a commented line in Activity
**When** a thread is started, **the system shall** write one line in the template's Activity, "commented", naming who and when and never the comment's words, and send no message, email or notification to anyone.
- Status: decided.
- Example legal-template-comment.add.x.matt-comments-on-fourteen-days: Given Matt Rivera is an Editor of "Mutual NDA (UK)", which has no comments. When Matt selects "fourteen days" in clause 7, presses Comment, types "Market standard is 30 days" and sends it. Then "Comment added" shows, with no Undo; the pane lists one open thread by Matt on "fourteen days"; the tabs read All 1, Open 1, Resolved 0, and the Comments button shows 1; Activity has a new line: Matt Rivera commented; it holds none of his words; no one is emailed or notified; read back: Lena, a Commenter, opens the template's Comments pane and reads Matt's thread; clicking it lights "fourteen days".

#### legal-template-comment.add.r.each-comment-action-writes-its-own-line · A new thread, a reply, a resolve, a reopen and a delete each write their own Activity line
**When** a person starts a thread, replies to one, resolves, reopens or deletes it, **the system shall** write one Activity line for that action, who and when and the thread's id, never the comment's words: "commented", "replied to a comment", "resolved a comment", "reopened a comment" or "deleted a comment".
- Status: decided.
- Example legal-template-comment.add.x.matt-comments-on-fourteen-days: Given Matt Rivera is an Editor of "Mutual NDA (UK)", which has no comments. When Matt selects "fourteen days" in clause 7, presses Comment, types "Market standard is 30 days" and sends it. Then "Comment added" shows, with no Undo; the pane lists one open thread by Matt on "fourteen days"; the tabs read All 1, Open 1, Resolved 0, and the Comments button shows 1; Activity has a new line: Matt Rivera commented; it holds none of his words; no one is emailed or notified; read back: Lena, a Commenter, opens the template's Comments pane and reads Matt's thread; clicking it lights "fourteen days".

#### legal-template-comment.add.r.an-empty-comment-is-not-sent · An empty comment or reply is not sent
**If** a comment or a reply is empty or only spaces, **then the system shall** keep its send off and make nothing; spaces at either end of a comment are dropped when it is sent, its line breaks kept, and it has no length limit beyond what Intake's comments take.
- Status: decided.
- Example legal-template-comment.add.x.matt-sends-only-spaces: Given Matt has selected words in clause 2 and pressed Comment. When he types three spaces. Then the send stays off and no thread is made; read back: the pane's All tab count is unchanged.
- Example legal-template-comment.add.x.matt-comments-on-fourteen-days: Given Matt Rivera is an Editor of "Mutual NDA (UK)", which has no comments. When Matt selects "fourteen days" in clause 7, presses Comment, types "Market standard is 30 days" and sends it. Then "Comment added" shows, with no Undo; the pane lists one open thread by Matt on "fourteen days"; the tabs read All 1, Open 1, Resolved 0, and the Comments button shows 1; Activity has a new line: Matt Rivera commented; it holds none of his words; no one is emailed or notified; read back: Lena, a Commenter, opens the template's Comments pane and reads Matt's thread; clicking it lights "fourteen days".

#### legal-template-comment.add.r.a-comment-made-in-word · A comment made in Word comes back as a thread, and threads show in Word
**When** the owner, a Legal Admin or an Editor adds a comment in Word while the template is open there, **the system shall** bring it back as a thread tied to its words, with them as its author, when the Word session's changes come back, and show the template's threads in the Word file, both ways as Intake carries comments between Word and the app; a Commenter cannot open the template in Word, so comments only in Clavia.
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Example legal-template-comment.add.x.roger-comments-in-word: Given Roger opens "Mutual NDA (UK)" in Word, in Editing mode. When he adds a Word comment on "governing law" in clause 15 and closes Word. Then an open thread by Roger, tied to "governing law", is in the Comments pane; read back: Roger reopens the template page and the pane lists that thread.

#### legal-template-comment.add.r.comments-on-an-older-version · No comment on an older version's words
**While** an older version is on show, **the system shall** offer no Comment on its selected words, and keep + Comment, replies and the thread ⋯ as on the latest.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-comment.add.x.roger-looks-at-v1: Given "Mutual NDA (UK)" is at v2; Roger opens v1 from Name ▾ → Versions. When he selects words in v1's clause 3. Then no Comment button shows; + Comment in the pane still works; read back: after Roger picks Back to latest and reopens the pane, it lists no thread on v1's words.

#### legal-template-comment.add.r.a-lost-answer · A comment whose answer is lost is looked for once before it is called not sent
**If** the answer to a comment or a reply is lost (a timeout, a 502 or 504), **then the system shall** look for the thread again once after a few seconds, show it if it was saved, and otherwise keep the words in the box and say the comment was not sent, so a second press makes no copy.
- Status: decided.
- Example legal-template-comment.add.x.the-answer-is-lost: Given Matt sends a comment on clause 7; the server saves it, but its answer never reaches his browser. When the call times out. Then the pane looks again once, finds the thread and shows it; no second thread is made; read back: Roger opens the pane and sees one thread from Matt on clause 7.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.author** (legal-template-comment → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the thread keeps their id as its author.
  - Rule [legal-template-comment.add.r.a-comment-on-selected-words](../part-3-templates/legal-template-comment/add.md) · A comment on selected words is tied to them (its words are above).
- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. The template's wording, fields, details and Last updated stay as they were; only its Activity gains a line and its Comments count moves.
  - Rule [legal-template-comment.add.r.writes-a-commented-line](../part-3-templates/legal-template-comment/add.md) · A new thread writes a commented line in Activity (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- commented (never the comment's words) (kind.legal-template-activity.commented): the commented (never the comment's words) kind on Template activity events. Home: [kind.legal-template-activity.commented](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- commented (never the comment's words) (kind.legal-template-activity.commented). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.commented](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.commented: who and when, and the thread's id; never the comment's words. It stays when the thread is deleted, shown with a deleted mark (legal-template-comment.delete.r.the-commented-line-stays). Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type commented (never the comment's words) (kind.legal-template-activity.commented); see [kind.legal-template-activity.commented](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **copy**: n/a, a thread is never copied; a clone carries no comments (legal-template-comment.l.template).
- **deleted-link**: [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- **empty-input**: [legal-template-comment.add.r.an-empty-comment-is-not-sent](../part-3-templates/legal-template-comment/add.md) · An empty comment or reply is not sent (decided).
- **lands-where**: n/a, a thread is filed on the template open on the page, the only place it can go; the person cannot pick another.
- **lost-answer**: [legal-template-comment.add.r.a-lost-answer](../part-3-templates/legal-template-comment/add.md) · A comment whose answer is lost is looked for once before it is called not sent (decided).
- **outside**: n/a, nothing is sent out of the app; no one is told of a comment (legal-template-comment.add.r.writes-a-commented-line).
- **read-cap**: n/a, it reads the one template it is made on; no list of rows is read.
- **read-only**: [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).
- **same-time**: n/a, two people who send at once make two threads; neither reads or changes the other.
- **server-check**: [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md) · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread (decided).
- **time**: n/a, the thread is made when it is sent; no timer or date changes it.
- **who-may**: [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md) · Only the owner, Legal Admins, Editors and Commenters start or reply to a thread (decided).

## 8. Where the screen says something else

- screen.template-comments.comment-send shows: Comment added. What really happens: an Open thread is on the template, seen by everyone who can see it; nothing can take it back but Delete thread (rule [legal-template-comment.add.r.a-comment-on-selected-words](../part-3-templates/legal-template-comment/add.md)).
- screen.template-page.comment-on-selection shows: Comment. What really happens: opens a new comment tied to the selected words; shown only to the owner, Legal Admins, Editors and Commenters (rule [legal-template-comment.add.r.only-those-who-may-comment](../part-3-templates/legal-template-comment/add.md)).
- screen.template-comments.add-comment shows: + Comment. What really happens: opens a new comment on the template as a whole, tied to no words (rule [legal-template-comment.add.r.plus-comment-is-on-the-whole-template](../part-3-templates/legal-template-comment/add.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.delete.r.the-commented-line-stays](../part-3-templates/legal-template-comment/delete.md) · The template's commented line stays, marked deleted, and the delete writes its own line (decided).
- [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- [legal-template-comment.r.an-archived-templates-threads-are-read-only](../part-3-templates/legal-template-comment/00-about.md) · An Archived template's threads are read only (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-comment-empty-and-long](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): What may a comment or a reply hold? An empty one, one of only spaces, and a very long one. If no answer: send stays off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take.
- [q.legal-template-comment-lost-answer](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): A comment or a reply is sent, and its answer is lost (a timeout, a 502 or 504), though the save may still land. What does the pane do? If no answer: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent.
- [q.legal-template-comment-made-in-word](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): The owner, Legal Admins and Editors may open a template in Word. A comment they add in Word: does it come back as a thread in the Comments pane? And does a thread made in Clavia show in Word? If no answer: yes, both ways, as Intake carries comments between Word and the app.
- [q.legal-template-comment-on-an-older-version](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): While an older version of a template is on show, read only, may people comment on its words? If no answer: no Comment on an older version's words; + Comment, replies and the thread menu work as on the latest.
- [q.legal-template-comment-where-a-whole-template-thread-sits](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): Threads are listed open first, then in the order their words appear. Where does a thread made with + Comment, on the template as a whole, sit? If no answer: at the top of its group, before the threads tied to words, newest first among such threads.
- [q.legal-template-comment-which-actions-write-activity](../part-3-templates/legal-template-comment/add.md) (two-way door, answered): Activity lists "commented" among its events. Does a reply, a resolve, a reopen or a delete of a thread write an Activity line too? If no answer: no: only a new thread writes commented.

See also: [the legal-template-comment page](../part-3-templates/legal-template-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
