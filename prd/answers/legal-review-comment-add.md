---
id: book.answer-legal-review-comment-add
kind: generated
title: What happens when someone does this: Comment on an answer of a review table, and @mention people
status: generated
---

# What happens when: Comment on an answer of a review table, and @mention people

Action `legal-review-comment.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/add.md](../part-10-review-tables/legal-review-comment/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send, or Enter" on Cell card (ours: the comment box's corner, after @); "Cancel" on Share with <name>? ask (ours: the ask's footer, first); "Share and send" on Share with <name>? ask (ours: the ask's footer, last); "Send, or Enter, in the comment box" on Comments and History panel (ours: the comment box's corner); the commented (a link that opens the Comments tab at that comment; never the comment's words) kind on Answer history events; the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with.
- **Where the code starts it:** `screen.review-cell-card.send`, `screen.review-side-panel.send`, `screen.review-share-mention-dialog.share-and-send`.
- **Its own rules:** 10 (9 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep; legal-review-comment.l.author → keep; legal-review-comment.l.mentions → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Who may comment is the thread's own rule: everyone on the table, on any row, whatever their role
(legal-review-comment.r.everyone-on-the-table-comments-on-any-row).
A person writes in the comment box at the foot of the cell's card (Add a comment) or at the foot of the
Comments tab of the side panel, may @mention people, and sends. That starts an Open thread on that answer, with
them as its author. A mention of a Legal person who can't open the table yet first asks to share it with them,
with View. Each person mentioned is told in the app and by email (legal-review-comment.tell-the-mentioned). The
answer's History gains a commented line. Where threads are stored is q.legal-review-comment-store. Nothing of it
is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/add.md](../part-10-review-tables/legal-review-comment/add.md))

## 2. Rules it follows

#### legal-review-comment.add.r.a-comment-starts-an-open-thread · Sending a comment starts an Open thread on the answer
**When** a person who may comment sends a comment on an answer, **the system shall** start an Open thread on that answer, with the words as written, its @mentions, the person as author and the time, show it at the top of the answer's threads, write commented in the answer's History, and say Comment added, or Comment added. <names> is notified. when it mentions people.
- Status: decided.
- Uses the test [legal-review-table.c.may-comment](../part-10-review-tables/legal-review-table/00-about.md) (may comment on any cell and reply): the person may see the table, whatever their role, on any row, and the table is not read only (legal-review-table.c.is-read-only). Commenting is the one act on a card that View and Review on other rows may do
- Example legal-review-comment.add.x.matt-comments-on-the-brightline-cap: Given Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread. When Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter. Then the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed; an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it; Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented; read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark.

#### legal-review-comment.add.r.everyone-on-the-table-comments · Only people on the table comment, and not while it is archived
**If** a person who may not comment sends a comment (a person not on the table, a Non-legal person, or anyone while the table is archived), **then the system shall** show them no comment box and refuse the call on the server, making no thread.
- Status: decided.
- Uses the test [legal-review-table.c.may-comment](../part-10-review-tables/legal-review-table/00-about.md) (may comment on any cell and reply): the person may see the table, whatever their role, on any row, and the table is not read only (legal-review-table.c.is-read-only). Commenting is the one act on a card that View and Review on other rows may do
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.add.x.priya-cannot-comment: Given Priya, Non-legal, is in a chat shared with her that holds Supplier renewals; Supplier renewals is archived and Roger, a Legal Admin, has it open. When a comment call on a Brightline answer is sent to the server in Priya's name, and Roger looks for a comment box. Then Priya's call is refused and no thread is made; she sees only A review table is here. Only the Legal team can open it.; Roger's card shows the threads with no comment box, as the table is read only; read back: Grace restores the table and opens the answer; it has no new thread.
- Example legal-review-comment.add.x.sam-comments-with-view: Given Sam has View on Supplier renewals; his card of Pylon's Cap amount is read only. When Sam types Why is this only in Schedule 2? in the comment box and sends it. Then the thread is added; the comment box is the one thing he can act on; read back: Matt opens the panel's Comments tab for that answer and sees Sam's open thread.

#### legal-review-comment.add.r.enter-sends-shift-enter-a-new-line · Enter sends; Shift+Enter makes a new line
**When** a person presses Enter in a comment box, **the system shall** send the comment; and on Shift+Enter, start a new line in it instead.
- Status: decided.
- Example legal-review-comment.add.x.matt-comments-on-the-brightline-cap: Given Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread. When Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter. Then the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed; an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it; Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented; read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark.

#### legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without · @ lists people with access, then Legal people without
**When** a person types @ in a comment box, **the system shall** list People with access, each with their role on the table, then, only to a person who may share the table (the owner, Edit and Legal Admins), the Legal people without access, and on a pick of a person with access insert @Full Name into the comment; what a pick of a Legal person without access does is legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Example legal-review-comment.add.x.matt-comments-on-the-brightline-cap: Given Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread. When Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter. Then the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed; an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it; Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented; read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark.
- Example legal-review-comment.add.x.lena-mentions-nadia: Given Lena has Review on Supplier renewals and may not share; Nadia Patel is not on the table. When Lena types @Nad in a comment box, then a comment call naming Nadia as a mention is sent to the server in her name. Then Lena's @ list shows only people with access; Nadia and every other Legal person without access are not listed, and no ask is shown; the server refuses the call; no comment is added and nothing is shared; read back: Grace opens Share; Nadia is not on the table.

#### legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view · Mentioning a Legal person without access asks, then shares with View
**When** a person who may share the table (the owner, Edit or a Legal Admin) sends a comment that mentions a Legal person who can't open the table yet, **the system shall** first ask Share with <name>? — <First> can’t open this table yet. Mentioning <First> shares it with View, so they can read the comment and the answer it is on. — with Cancel and Share and send; on Share and send, share the table with that person as View (legal-review-table.share) and send the comment. A View or Review person is never offered such a mention, and the server refuses a comment of theirs that mentions a person who can't open the table.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Example legal-review-comment.add.x.matt-mentions-nadia: Given Nadia Patel, a Legal Junior, is not on Supplier renewals; Matt has Edit. When Matt writes @Nadia Patel can you check this cap?, sends and presses Cancel on the ask; then he writes @Nadia Patel please look too, sends and presses Share and send. Then the ask reads Share with Nadia Patel? — Nadia can’t open this table yet. Mentioning Nadia shares it with View, so they can read the comment and the answer it is on.; after Cancel the comment is added with Nadia Patel as plain text and Comment added. shows; nobody is shared and Nadia is told nothing; after Share and send Nadia has View, the second thread is added, and Comment added. Nadia Patel is notified. shows; read back: Nadia opens Review Tables; Supplier renewals is on her list, and she can read Matt's thread on the card.
- Example legal-review-comment.add.x.lena-mentions-nadia: Given Lena has Review on Supplier renewals and may not share; Nadia Patel is not on the table. When Lena types @Nad in a comment box, then a comment call naming Nadia as a mention is sent to the server in her name. Then Lena's @ list shows only people with access; Nadia and every other Legal person without access are not listed, and no ask is shown; the server refuses the call; no comment is added and nothing is shared; read back: Grace opens Share; Nadia is not on the table.

#### legal-review-comment.add.r.cancel-on-the-share-ask · Cancel on the share ask sends the comment with the mention as plain text
**When** the person (the owner, Edit or a Legal Admin, the only ones who get the ask) presses Cancel on Share with <name>?, **the system shall** send the comment with that mention as plain text, start its thread and say Comment added., share the table with nobody, and tell the person named nothing of it.
- Status: decided.
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Example legal-review-comment.add.x.matt-mentions-nadia: Given Nadia Patel, a Legal Junior, is not on Supplier renewals; Matt has Edit. When Matt writes @Nadia Patel can you check this cap?, sends and presses Cancel on the ask; then he writes @Nadia Patel please look too, sends and presses Share and send. Then the ask reads Share with Nadia Patel? — Nadia can’t open this table yet. Mentioning Nadia shares it with View, so they can read the comment and the answer it is on.; after Cancel the comment is added with Nadia Patel as plain text and Comment added. shows; nobody is shared and Nadia is told nothing; after Share and send Nadia has View, the second thread is added, and Comment added. Nadia Patel is notified. shows; read back: Nadia opens Review Tables; Supplier renewals is on her list, and she can read Matt's thread on the card.

#### legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned · A Non-legal person can't be mentioned
**If** a person tries to mention someone who is not on the Legal side, **then the system shall** not list them under @, insert no mention, and say <Name> isn't on the Legal team, so they can't be added.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-comment.add.x.matt-types-a-non-legal-name: Given Priya Shah is Non-legal. When Matt types @Priya Shah in full in a comment box. Then no mention is inserted, and Priya Shah isn't on the Legal team, so they can't be added. shows; read back: Matt sends the comment; it mentions nobody and nobody is notified.
- Example legal-review-comment.add.x.matt-comments-on-the-brightline-cap: Given Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread. When Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter. Then the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed; an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it; Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented; read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark.

#### legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged · A comment sent from the box Flag opened is tagged Flagged
**When** a person flags an answer and sends a comment from the box that Flag gave focus, Say why you flagged it (optional), **the system shall** keep that thread marked as the flag's reason, shown in the thread with the tag Flagged.
- Status: decided.
- Example legal-review-comment.add.x.lena-flags-and-says-why: Given Lena has Review on the Pylon rows of Supplier renewals. When Lena flags Pylon's Cap amount, and types The schedule cap looks like an old draft in the box that took focus, and sends it. Then the thread shows with the tag Flagged; read back: Grace opens review mode; Pylon's flagged Cap amount shows with Lena's comment.

#### legal-review-comment.add.r.an-empty-comment-is-not-sent · An empty comment is not sent
**If** the comment box holds nothing or only spaces, **then the system shall** keep Send off and make no thread; a comment that is sent loses the spaces around it and keeps its line breaks, with no length limit beyond what Intake's comments take, as template comments.
- Status: decided.
- Example legal-review-comment.add.x.matt-sends-only-spaces: Given Matt has a card open with an empty comment box. When he types three spaces. Then Send stays off and no thread is made; read back: the panel's All count for that answer is unchanged.
- Example legal-review-comment.add.x.matt-comments-on-the-brightline-cap: Given Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread. When Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter. Then the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed; an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it; Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented; read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark.

#### legal-review-comment.add.r.a-lost-answer · A comment whose answer is lost is looked for once
**If** a review-table comment is sent and no answer comes back (a timeout, a 502 or 504), **then the system shall** check once more after a few seconds whether the thread was saved, and show it if so; if not, it keeps the words in the box and says the comment did not go, so pressing Send again makes no second thread.
- Status: unknown; open: q.legal-review-comment-lost-answer.
- Example legal-review-comment.add.x.the-answer-is-lost: Given Matt sends a comment; the server saves it, but its answer never reaches his browser. When the call times out. Then the card looks again once, finds the thread and shows it; no second thread is made; read back: Grace opens the panel and sees one thread from Matt.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value and review state stay as they were; only its comment mark, its thread list and its History move.
  - Rule [legal-review-comment.add.r.a-comment-starts-an-open-thread](../part-10-review-tables/legal-review-comment/add.md) · Sending a comment starts an Open thread on the answer (its words are above).
- **legal-review-comment.l.author** (legal-review-comment → n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records)): **keep**. The person's user is not touched; the thread keeps their id as its author.
  - Rule [legal-review-comment.add.r.a-comment-starts-an-open-thread](../part-10-review-tables/legal-review-comment/add.md) · Sending a comment starts an Open thread on the answer (its words are above).
- **legal-review-comment.l.mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **keep**. Each person mentioned is told; a Legal person without access is shared View through legal-review-table.share, only when the owner, an Edit person or a Legal Admin mentions them; a View or Review person is not offered them.
  - Rule [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view](../part-10-review-tables/legal-review-comment/add.md) · Mentioning a Legal person without access asks, then shares with View (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- commented (a link that opens the Comments tab at that comment; never the comment's words) (kind.legal-review-answer-event.commented): the commented (a link that opens the Comments tab at that comment; never the comment's words) kind on Answer history events. Home: [kind.legal-review-answer-event.commented](../part-10-review-tables/kinds-legal-review-answer-event.md).
- View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view): the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.view](../part-10-review-tables/kinds-legal-review-share-role.md).

History types it writes, and the triggers that listen to them:

- commented (a link that opens the Comments tab at that comment; never the comment's words) (kind.legal-review-answer-event.commented). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type commented (a link that opens the Comments tab at that comment; never the comment's words) (kind.legal-review-answer-event.commented); see [kind.legal-review-answer-event.commented](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **call-fails**: [legal-review-comment.add.r.a-lost-answer](../part-10-review-tables/legal-review-comment/add.md) · A comment whose answer is lost is looked for once (unknown; open: q.legal-review-comment-lost-answer).
- **copy**: n/a, a thread is never copied; a duplicated table carries no comments (legal-review-comment.l.answer).
- **deleted-link**: n/a, an answer goes only with its row or column; a comment sent on an answer removed a moment before is refused with the row or column it belonged to (legal-review-answer.keep.with-its-row-and-column).
- **empty-input**: [legal-review-comment.add.r.an-empty-comment-is-not-sent](../part-10-review-tables/legal-review-comment/add.md) · An empty comment is not sent (decided).
- **input-while-busy**: n/a, Send turns off while the call runs; the words stay in the box until it answers.
- **lands-where**: n/a, a thread is filed on the answer whose card or panel it was written in; nobody picks another.
- **lost-answer**: [legal-review-comment.add.r.a-lost-answer](../part-10-review-tables/legal-review-comment/add.md) · A comment whose answer is lost is looked for once (unknown; open: q.legal-review-comment-lost-answer).
- **outside**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **outside-must-not-hold**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (decided).
- **outside-value**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (decided).
- **part-done**: [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view](../part-10-review-tables/legal-review-comment/add.md) · Mentioning a Legal person without access asks, then shares with View (decided).
- **read-cap**: n/a, it reads the one answer and its table's people; the @ list is the table's people and the Legal side, filtered as typed.
- **same-time**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **server-check**: [legal-review-comment.add.r.everyone-on-the-table-comments](../part-10-review-tables/legal-review-comment/add.md) · Only people on the table comment, and not while it is archived (decided).
- **time**: n/a, the thread is made when it is sent; no timer or date changes it.
- **who-may**: [legal-review-comment.add.r.everyone-on-the-table-comments](../part-10-review-tables/legal-review-comment/add.md) · Only people on the table comment, and not while it is archived (decided).
- **who-receives**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).

## 8. Where the screen says something else

- screen.review-cell-card.send shows: Comment added / Comment added. <names> is notified.. What really happens: an Open thread is on the answer for everyone on the table; each person named gets a notice in the app and an email (rule [legal-review-comment.add.r.a-comment-starts-an-open-thread](../part-10-review-tables/legal-review-comment/add.md)).
- screen.review-cell-card.mention shows: <Name> isn't on the Legal team, so they can't be added.. What really happens: no mention is made; that person is told nothing and is not shared the table (rule [legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned](../part-10-review-tables/legal-review-comment/add.md)).
- screen.review-share-mention-dialog.share-and-send shows: Share with <name>? — <First> can’t open this table yet. Mentioning <First> shares it with View, so they can read the comment and the answer it is on.. What really happens: shown only to the owner, an Edit person or a Legal Admin; Share and send gives that person View on the whole table, every answer included, not only this one, and sends the comment (rule [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view](../part-10-review-tables/legal-review-comment/add.md)).
- screen.review-cell-card.comment-box shows: Say why you flagged it (optional). What really happens: a comment sent from this box is tagged Flagged and shown with the flagged answer in review mode (rule [legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged](../part-10-review-tables/legal-review-comment/add.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (decided).

## 10. Open questions on the way

- [q.legal-review-comment-who-may-share-by-mention](../part-10-review-tables/legal-review-comment/add.md) (one-way door, answered): Everyone on a table may comment, but only the owner, Edit and Legal Admins may share (legal-review-table.share.r.who-shares). A View or Review person @mentions a Legal person who can't open the table. Does their mention share the table with View? If no answer: wait.
- [q.legal-review-comment-cancel-the-share-ask](../part-10-review-tables/legal-review-comment/add.md) (two-way door, answered): A person presses Cancel on Share with <name>? after mentioning a Legal person without access. What happens to the comment? If no answer: nothing is sent or shared; the words stay in the box with the mention, to change or send.
- [q.legal-review-comment-empty-and-long](../part-10-review-tables/legal-review-comment/add.md) (two-way door, answered): What may a comment, a reply or an edit hold? An empty one, one of only spaces, and a very long one. If no answer: Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments.
- [q.legal-review-comment-lost-answer](../part-10-review-tables/legal-review-comment/add.md) (two-way door, open): A comment or a reply is sent, and its answer is lost (a timeout, a 502 or 504), though the save may still land. What does the card or the panel do? If no answer: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent, as template comments.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
