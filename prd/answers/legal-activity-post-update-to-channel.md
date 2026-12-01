---
id: book.answer-legal-activity-post-update-to-channel
kind: generated
title: What happens when someone does this: Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread
status: generated
---

# What happens when: Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread

Action `legal-activity.post-update-to-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/post-update-to-channel.md](../part-4-requests/legal-activity/post-update-to-channel.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Update to the requester kind on The situations Clavia writes an email for from legal's shared address; Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 15 (11 decided, 1 removed, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). As section 5 of the 2026-11-21 request puts it, every update
that appears on a request's requester view is posted in the request's joined Slack thread, and
nothing else is. Each update is one plain line, with no bold, since 2026-11-28 (item 6 of Nishtha
Sharma's list); before, it was one line plus at most one plain sentence. A
document or a new version legal shares posts no update at all, since 2026-11-23
(dec.2026-11-23.a-shared-document-posts-no-update).

Nishtha Sharma settled it on 2026-11-21 (dec.2026-11-21.every-requester-view-update-goes-to-the-thread):
every update the requester view shows is posted, one line and at most one sentence, with no
confirm. That changes Apoorva Ankit's ruling that only a reply addressed to the asker travels out
(feat.intake-channels.scope.which-replies-go-out) for the updates the system posts. A message from
legal still goes out through legal-activity.send-reply-to-channel after the room is shown, and is
not posted again here. On 2026-11-23 she took documents out of the updates: the requester view
lists a document legal shares and the requester cannot open it, so no file leaves the app, in a
direct message or a channel, and no update is posted for a document being shared or changed
(dec.2026-11-23.a-shared-document-posts-no-update, which replaces her 2026-11-21 answer that the
file went into a direct message and a line and a link into a channel).

Since 2026-11-24 the same updates are emailed for a request raised from a mail to legal's Outlook
or Gmail mailbox (pm:request-2026-11-24-intake-by-email.md, section 4, asked by Aashima Chopra as
PM). Each email is a reply in the request's mail thread, to everyone on the mail, a plain email
Clavia writes since 2026-12-01 (dec.2026-12-01.emails-are-plain-and-written-freely). Her words also email a shared document with its
file, to everyone on the mail. That changes Nishtha Sharma's 2026-11-23 ruling, so that one rule
waits on a one-way question, and until it is answered no update and no file goes for a shared
document; Slack and Teams keep that ruling either way
(legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file).

(from [part-4-requests/legal-activity/post-update-to-channel.md](../part-4-requests/legal-activity/post-update-to-channel.md))

## 2. Rules it follows

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted · Every update the requester view shows is posted in the joined thread
**When** a line is written on a request joined to a Slack thread, and the requester view shows that line to the person who asked, **the system shall** post it in that thread, with no confirm: the request being picked up, moving forward, a message or question from legal, the request being completed or cancelled, and anything else the requester view shows now or later, except a document or version legal shares, which posts nothing (legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either).
- Status: decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-in-a-direct-message-now.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam assigns RQ-2140 to himself and moves it to Drafting. Then Priya's thread shows one plain line saying Sam has picked it up, then one saying Sam is working on it, each with no bold and no request number; for example: Sam has picked this up., then Sam is working on it now.; read back: Priya's requester view shows the same two steps.

#### legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted · Nothing the requester view does not show is posted
**When** a line is written on a request joined to a Slack thread and the requester view does not show it to the person who asked, **the system shall** post nothing, so internal notes and internal steps stay in the app.
- Status: decided.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.a-routing-line-stays-in: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam writes an internal note "their cap is too low" on RQ-2140, and the routing step writes its kept line. Then nothing is posted in Priya's thread; read back: Priya's thread and her requester view hold neither line.

#### legal-activity.post-update-to-channel.r.one-line-and-one-sentence · Each update is one plain line, with no bold
**When** a step of the request is to reach the requester's Slack thread or Teams conversation, **the system shall** post one plain line for it, bold-free, one sentence long and naming no request number in that thread, whose words Clavia picks: a lawyer taking it on reads as that lawyer, by first name, having picked it up; any working stage as them working on it; Signed, Answered, Sent or Notice Sent as the request being done; and a cancel as it being cancelled. For example: Grace has picked this up.; Grace is working on it now.; Good news, this is done.; This has been cancelled.
- Status: decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out.
- Example legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam assigns RQ-2140 to himself and moves it to Drafting. Then Priya's thread shows one plain line saying Sam has picked it up, then one saying Sam is working on it, each with no bold and no request number; for example: Sam has picked this up., then Sam is working on it now.; read back: Priya's requester view shows the same two steps.

#### legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason · A move back to New or Intake posts its line, and a reason given with any move goes on the same line
**When** a request joined to a Slack thread, a Teams conversation or a mail thread is moved back to New or Intake, **the system shall** post one short line in the thread, or by mail a short plain email, saying it has gone back to the legal queue, with the reason on the same line when one is given; and **when** a reason is given with any other move, **shall** put the reason on the same line, in an email too. For example: This has gone back to the legal queue, as it needs a senior lawyer.
- Status: decided.
- Example legal-activity.post-update-to-channel.x.rq-2140-goes-back-to-the-queue: Given RQ-2140 came from Priya's thread in #deal-acme and is In progress with Sam. When Sam moves RQ-2140 back to New, giving the reason "needs a senior lawyer". Then Priya's thread gets one plain line saying the request has gone back to the legal queue, with the reason, needs a senior lawyer, on the same line; for example: This has gone back to the legal queue, as it needs a senior lawyer.; read back: the thread holds that line once, with no bold.
- Example legal-activity.post-update-to-channel.x.kims-request-goes-back-to-the-queue: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc, and is In progress with Sam. When Sam moves RQ-2190 back to New, giving the reason "needs a senior lawyer". Then one plain email goes reply-all to Kim and Joe, with the subject as Kim sent it, saying RQ-2190 has gone back to the legal queue, with the reason on the same line, and View Request ↗; read back: the thread holds that one email.

#### legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file · Removed: a document or version legal shared was posted with its file in a direct message, and as a line and a link in a channel
**When** legal shares a document or a new version on a request joined to a Slack thread, **the system shall** post the update with the file attached only when the thread is the asker's direct message with Clavia, and **shall** post a line and a link to the requester view, with no file, when the thread is in a channel.
- Status: removed; answered: q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-posted-into-a-channel, q.legal-activity-channel-a-shared-file-in-a-direct-message-now.

#### legal-activity.post-update-to-channel.r.legals-own-message-goes-once · A message legal sends the asker goes out once, not again as an update
**When** a message from legal to the person who asked is posted in the thread by legal-activity.send-reply-to-channel, **the system shall** not post it again as an update.
- Status: unknown; open: q.legal-activity-channel-an-update-posted-once.
- Example legal-activity.post-update-to-channel.x.sams-question-goes-once: Given RQ-2140 came from Priya's thread. When Sam sends Priya "Can you send Acme's draft?" with Message Priya. Then Priya's thread shows Sam's question once; read back: the thread holds one copy of the question, not two.

#### legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted · An update the channel refuses stays on the request and is tried again
**When** the channel refuses an update, does not answer, or is no longer connected, **the system shall** keep the line on the request as it is, try the post again, and post it once.
- Status: unknown; open: q.legal-activity-channel-an-update-posted-once.
- Example legal-activity.post-update-to-channel.x.slack-is-down-for-an-update: Given Slack refuses every post for ten minutes. When Sam marks RQ-2140 completed. Then the status line stays on RQ-2140, and the update is posted once Slack takes posts again; read back: Priya's thread shows one short line saying the request is done, once.

#### legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either · A document legal shares posts no update and no file, in a direct message or a channel
**When** legal shares a document or a new version on a request joined to a thread, whether the asker's direct message with Clavia or a channel, **the system shall** post no update and no file, so no file leaves the app; the requester view lists the document, and the requester cannot open it.
- Status: decided; answered: q.legal-activity-channel-a-shared-file-in-a-direct-message-now.
- Example legal-activity.post-update-to-channel.x.version-3-in-priyas-dm-after-the-sharing-rule: Given RQ-2160 was raised from the Slack form opened from the create shortcut, so its thread is Priya's direct message with Clavia. When Sam shares version 3 of the Acme NDA on RQ-2160. Then nothing is posted in Priya's direct message, and no file goes; read back: the direct message holds no line and no file for version 3; Priya's requester view lists version 3, with no way to open it.
- Example legal-activity.post-update-to-channel.x.sam-shares-version-2: Given RQ-2140 came from Priya's thread in #deal-acme, where Ken, a consultant, also sits. When Sam adds version 2 of the Acme NDA. Then nothing is posted in Priya's thread; her requester view lists version 2, and she cannot open it there; read back: #deal-acme holds no line, no link and no Word file for version 2.

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed · Every update the requester view shows is emailed in the request's mail thread
**When** a line is written on a request raised from a mail to legal's Outlook or Gmail mailbox, and the requester view shows that line to the person who asked, **the system shall** email it as a reply in that request's mail thread, a plain email Clavia writes for it (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), with no confirm: the request being picked up, moving forward, being completed or cancelled, and anything else the requester view shows now or later; a message from legal goes by legal-activity.send-reply-to-channel, and a shared document by legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file.
- Status: decided.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.sam-picks-up-kims-request: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with her colleague Joe on Cc. When Sam assigns RQ-2190 to himself. Then one plain email goes as a reply-all in Kim's mail thread, to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel; the email says briefly, in Clavia's words, that Sam has picked up RQ-2190, with **Assigned to:** not assigned yet → Sam, View Request ↗ and the sign-off; read back: the mail thread holds that one email, and Kim's requester view shows the same step.

#### legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-emailed · Nothing the requester view does not show is emailed
**When** a line is written on a request raised from a mail and the requester view does not show it to the person who asked, **the system shall** send no email, so internal notes and internal steps stay in the app.
- Status: decided.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.sams-note-on-kims-request-stays-in: Given RQ-2190 was raised from Kim's mail to legal's Gmail mailbox. When Sam writes an internal note "Kestrel's cap is too low" on RQ-2190, and the routing step writes its kept line. Then no email is sent; read back: Kim's mail thread holds no new email, and her requester view shows neither line.

#### legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence · An update email says briefly what happened, keeps the subject as sent, and ends with View Request ↗
**When** an update is emailed in a request's mail thread, **the system shall** write a short plain email saying what happened, naming the request's number in its body, showing a change as before → after where something changed, keeping the subject as the requester sent it, and ending with View Request ↗ and the sign-off.
- Status: decided.
- Example legal-activity.post-update-to-channel.x.sam-picks-up-kims-request: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with her colleague Joe on Cc. When Sam assigns RQ-2190 to himself. Then one plain email goes as a reply-all in Kim's mail thread, to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel; the email says briefly, in Clavia's words, that Sam has picked up RQ-2190, with **Assigned to:** not assigned yet → Sam, View Request ↗ and the sign-off; read back: the mail thread holds that one email, and Kim's requester view shows the same step.

#### legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail · An update email goes to everyone on the mail, as reply-all
**When** an update is emailed in a request's mail thread, **the system shall** send it reply-all, to everyone on the mail the request came from, as Clavia's other replies on a mail are.
- Status: decided.
- Example legal-activity.post-update-to-channel.x.sam-picks-up-kims-request: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with her colleague Joe on Cc. When Sam assigns RQ-2190 to himself. Then one plain email goes as a reply-all in Kim's mail thread, to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel; the email says briefly, in Clavia's words, that Sam has picked up RQ-2190, with **Assigned to:** not assigned yet → Sam, View Request ↗ and the sign-off; read back: the mail thread holds that one email, and Kim's requester view shows the same step.

#### legal-activity.post-update-to-channel.r.an-update-is-emailed-once · The same update is never emailed twice
**When** the same update would be emailed again, by a retry, two runs at once, or a message from legal that legal-activity.send-reply-to-channel already emailed, **the system shall** send no second email.
- Status: decided.
- Example legal-activity.post-update-to-channel.x.a-retried-update-email-goes-once: Given RQ-2190 was raised from Kim's mail; the mailbox did not answer the first send of the update "RQ-2190 is completed.". When the send is tried again, and the app is restarted while the second try runs. Then Kim gets "RQ-2190 is completed." once; read back: after the restart the mail thread holds one email for that update, and no third one goes.

#### legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file · A document or version legal shares is emailed with its file attached
**When** legal shares a document or a new version on a request raised from a mail to legal's Outlook or Gmail mailbox, **the system shall** email the update in the request's mail thread, a plain email naming the file, with the file attached, reply-all, so everyone on the mail gets the file, people outside the company included; this rule is for mail only, and Slack and Teams keep dec.2026-11-23.a-shared-document-posts-no-update.
- Status: unknown; open: q.legal-activity-mail-a-shared-document-is-emailed-with-its-file.
- Example legal-activity.post-update-to-channel.x.sam-shares-version-2-on-kims-request: Given RQ-2190 was raised from Kim's mail to legal's Outlook mailbox, with Joe on Cc. When Sam shares version 2 of the Kestrel NDA on RQ-2190. Then with the recommended answer, one update email goes reply-all in the thread to Kim and Joe with the Word file of version 2 attached; until q.legal-activity-mail-a-shared-document-is-emailed-with-its-file is answered, nothing is emailed, as dec.2026-11-23.a-shared-document-posts-no-update says; read back: the mail thread holds one email with the file, or, until the answer, none.

#### legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams · In Teams, every requester-view update is sent as a reply to the request's post, or in the 1:1 chat naming the request
**When** an update appears on the requester view of a request raised from Teams, **the system shall** send it to the requester in Teams, as a reply to the request's post in a channel, or in the 1:1 chat itself, naming the request; as one plain line with no bold, as legal-activity.post-update-to-channel.r.one-line-and-one-sentence says since 2026-11-30, with a move back to the queue and its reason as legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason says; with nothing that is not on the requester view; and, as in Slack, with no update and no file for a document legal shares (legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either).
- Status: decided.
- Example legal-activity.post-update-to-channel.x.sam-picks-up-two-teams-requests: Given RQ-2302 came from Priya's post in the Teams channel Sales deals; RQ-2301 came from her Teams form. When Sam assigns both to himself, writes an internal note on RQ-2302, and shares a draft on RQ-2301. Then a reply to Priya's post in Sales deals says, in one plain line, that Sam has picked it up; Priya's 1:1 chat with Clavia gets one plain line naming RQ-2301 and saying Sam has picked it up; neither Sam's note nor the draft is sent, and no file leaves the app; read back: RQ-2301's requester view lists the draft; Priya's chat holds no file.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Update to the requester (kind.intake-mail-template.update): the Update to the requester kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.update](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · An update the channel refuses stays on the request and is tried again (unknown; open: q.legal-activity-channel-an-update-posted-once).
- **empty-input**: [legal-activity.post-update-to-channel.r.one-line-and-one-sentence](../part-4-requests/legal-activity/post-update-to-channel.md) · Each update is one plain line, with no bold (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out).
- **outside**: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · Every update the requester view shows is posted in the joined thread (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-in-a-direct-message-now).
- **outside-must-not-hold**: [legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · Nothing the requester view does not show is posted (decided).
- **outside-value**: [legal-activity.post-update-to-channel.r.one-line-and-one-sentence](../part-4-requests/legal-activity/post-update-to-channel.md) · Each update is one plain line, with no bold (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out).
- **read-cap**: n/a, it reads the one line written and its request's thread map.
- **same-time**: [legal-activity.post-update-to-channel.r.legals-own-message-goes-once](../part-4-requests/legal-activity/post-update-to-channel.md) · A message legal sends the asker goes out once, not again as an update (unknown; open: q.legal-activity-channel-an-update-posted-once).
- **server-check**: n/a, started only inside the channel connection; nobody calls it from a browser.
- **time**: n/a, an update is posted when its line is written.
- **who-may**: n/a, no person starts it; the channel connection posts what the requester view already shows.
- **who-receives**: [legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail](../part-4-requests/legal-activity/post-update-to-channel.md) · An update email goes to everyone on the mail, as reply-all (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-activity-channel-a-shared-file-in-a-direct-message-now](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, answered): On 2026-11-21 you chose that a shared document's file is attached when the thread is the asker's direct message with Clavia, and in a channel is a line and a link. On 2026-11-23 you said confidential information for an intake request never leaves the app, in direct messages with Clavia too. A shared document is on the requester view, but its file may be a draft or a signed contract. Does a shared document count as confidential, and does its file still go into a direct message? If no answer: wait.
- [q.legal-activity-channel-a-shared-file-posted-into-a-channel](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, answered): A document or version legal shares is posted with its file attached. When the joined thread is in a deal channel, everybody in that channel can then open the file, including people outside the deal team, and nobody in legal is shown the room first. Is the file posted? If no answer: wait.
- [q.legal-activity-channel-an-update-posted-once](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, open): An update must reach the thread once: not twice for a message the reply send already posted, not with no room shown, and not lost when Slack is down. How? If no answer: wait.
- [q.legal-activity-channel-every-requester-view-update-goes-out](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, answered): Apoorva Ankit ruled on 2026-11-19 that only a reply somebody addresses to the asker travels out to the channel, and that legal is shown who is in the room and confirms before it goes. Nishtha Sharma's request says every update the requester view shows is posted in the thread - picked up, moving forward, messages from legal, shared documents with their files, completed or cancelled - each as one line and at most one sentence. A status line posted by the system has nobody in front of it to see the room. Which holds? If no answer: wait.
- [q.legal-activity-mail-a-shared-document-is-emailed-with-its-file](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, open): Aashima Chopra's 2026-11-24 request says documents and new versions legal shares are emailed in the request's mail thread with the file attached. Clavia's mail replies go to everyone on the mail, so everyone copied gets the contract, people outside the company included. Nishtha Sharma ruled on 2026-11-23 that a document legal shares posts no update and no file (dec.2026-11-23.a-shared-document-posts-no-update), which stays as it is for Slack and Teams. Which holds for mail? If no answer: wait.
- [q.legal-activity-channel-is-the-update-link-an-action](../part-4-requests/legal-activity/post-update-to-channel.md) (two-way door, open): Nothing to act on since dec.2026-11-23.a-shared-document-posts-no-update: no update, line or link is posted for a shared document, so this can be dropped. In a channel, a document legal shares is posted as a line and a link (your answer of 2026-11-21). You also said that from the request-created message on, it is the only message in the thread with an action, its link to the requester view. Is the shared document's link a plain link in the words of the line, so the request-created message keeps the only button, or a button of its own? If no answer: a plain link in the words of the line, and the request-created message keeps the only button.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
