---
id: book.answer-legal-activity-post-update-to-channel
kind: generated
title: What happens when someone does this: Post each update the requester view shows into the request's joined Slack thread
status: generated
---

# What happens when: Post each update the requester view shows into the request's joined Slack thread

Action `legal-activity.post-update-to-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/post-update-to-channel.md](../part-4-requests/legal-activity/post-update-to-channel.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 6 (4 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). As section 5 of the 2026-11-21 request puts it, every update
that appears on a request's requester view is posted in the request's joined Slack thread, and
nothing else is. Each update is one line saying what happened, plus at most one plain sentence. A
document or a new version legal shares goes with its file in a direct message, and as a link in a
channel.

Nishtha Sharma settled it on 2026-11-21 (dec.2026-11-21.every-requester-view-update-goes-to-the-thread):
every update the requester view shows is posted, one line and at most one sentence, with no
confirm. That changes Apoorva Ankit's ruling that only a reply addressed to the asker travels out
(feat.intake-channels.scope.which-replies-go-out) for the updates the system posts. A message from
legal still goes out through legal-activity.send-reply-to-channel after the room is shown, and is
not posted again here. A shared document's file is attached only when the thread is the asker's
direct message with Clavia; in a channel the update is a line and a link
(dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message), so nobody in a deal channel
opens the file from Slack.

(from [part-4-requests/legal-activity/post-update-to-channel.md](../part-4-requests/legal-activity/post-update-to-channel.md))

## 2. Rules it follows

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted · Every update the requester view shows is posted in the joined thread
**When** a line is written on a request joined to a Slack thread, and the requester view shows that line to the person who asked, **the system shall** post it in that thread, with no confirm: the request being picked up, moving forward, a message or question from legal, a document or version legal shares, the request being completed or cancelled, and anything else the requester view shows now or later.
- Status: decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam assigns RQ-2140 to himself and moves it to Drafting. Then Priya's thread shows "Sam has picked this up" and then "Drafting", with one plain sentence under it; read back: Priya's requester view shows the same two steps.

#### legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted · Nothing the requester view does not show is posted
**When** a line is written on a request joined to a Slack thread and the requester view does not show it to the person who asked, **the system shall** post nothing, so internal notes and internal steps stay in the app.
- Status: decided.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.post-update-to-channel.x.a-routing-line-stays-in: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam writes an internal note "their cap is too low" on RQ-2140, and the routing step writes its kept line. Then nothing is posted in Priya's thread; read back: Priya's thread and her requester view hold neither line.

#### legal-activity.post-update-to-channel.r.one-line-and-one-sentence · Each update is one line, plus at most one plain sentence
**When** an update is posted in the thread, **the system shall** write it as one line saying what happened, plus at most one plain sentence.
- Status: decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out.
- Example legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam assigns RQ-2140 to himself and moves it to Drafting. Then Priya's thread shows "Sam has picked this up" and then "Drafting", with one plain sentence under it; read back: Priya's requester view shows the same two steps.

#### legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file · A document or version legal shares is posted with its file in a direct message, and as a line and a link in a channel
**When** legal shares a document or a new version on a request joined to a Slack thread, **the system shall** post the update with the file attached only when the thread is the asker's direct message with Clavia, and **shall** post a line and a link to the requester view, with no file, when the thread is in a channel.
- Status: decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-posted-into-a-channel.
- Example legal-activity.post-update-to-channel.x.sam-shares-version-2: Given RQ-2140 came from Priya's thread in #deal-acme, where Ken, a consultant, also sits. When Sam adds version 2 of the Acme NDA, which Priya's requester view shows. Then Priya's thread shows "Sam shared version 2 of the Acme NDA." with a link to RQ-2140's requester view, and no file; read back: Ken, in #deal-acme, finds no Word file in the thread to open.
- Example legal-activity.post-update-to-channel.x.sam-shares-version-2-in-a-dm: Given RQ-2160 came from Priya's Slack form, so its thread is her direct message with Clavia. When Sam adds version 2 of the auditor NDA, which Priya's requester view shows. Then Priya's direct message shows "Sam shared version 2 of the auditor NDA." with the Word file of version 2 attached; read back: Priya opens the version 2 Word file from her direct message.

#### legal-activity.post-update-to-channel.r.legals-own-message-goes-once · A message legal sends the asker goes out once, not again as an update
**When** a message from legal to the person who asked is posted in the thread by legal-activity.send-reply-to-channel, **the system shall** not post it again as an update.
- Status: unknown; open: q.legal-activity-channel-an-update-posted-once.
- Example legal-activity.post-update-to-channel.x.sams-question-goes-once: Given RQ-2140 came from Priya's thread. When Sam sends Priya "Can you send Acme's draft?" with Message Priya. Then Priya's thread shows Sam's question once; read back: the thread holds one copy of the question, not two.

#### legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted · An update the channel refuses stays on the request and is tried again
**When** the channel refuses an update, does not answer, or is no longer connected, **the system shall** keep the line on the request as it is, try the post again, and post it once.
- Status: unknown; open: q.legal-activity-channel-an-update-posted-once.
- Example legal-activity.post-update-to-channel.x.slack-is-down-for-an-update: Given Slack refuses every post for ten minutes. When Sam marks RQ-2140 completed. Then the status line stays on RQ-2140, and the update is posted once Slack takes posts again; read back: Priya's thread shows "RQ-2140 is completed." once.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · An update the channel refuses stays on the request and is tried again (unknown; open: q.legal-activity-channel-an-update-posted-once).
- **empty-input**: [legal-activity.post-update-to-channel.r.one-line-and-one-sentence](../part-4-requests/legal-activity/post-update-to-channel.md) · Each update is one line, plus at most one plain sentence (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out).
- **outside**: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · Every update the requester view shows is posted in the joined thread (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out).
- **outside-must-not-hold**: [legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted](../part-4-requests/legal-activity/post-update-to-channel.md) · Nothing the requester view does not show is posted (decided).
- **outside-value**: [legal-activity.post-update-to-channel.r.one-line-and-one-sentence](../part-4-requests/legal-activity/post-update-to-channel.md) · Each update is one line, plus at most one plain sentence (decided; answered: q.legal-activity-channel-every-requester-view-update-goes-out).
- **read-cap**: n/a, it reads the one line written and its request's thread map.
- **same-time**: [legal-activity.post-update-to-channel.r.legals-own-message-goes-once](../part-4-requests/legal-activity/post-update-to-channel.md) · A message legal sends the asker goes out once, not again as an update (unknown; open: q.legal-activity-channel-an-update-posted-once).
- **server-check**: n/a, started only inside the channel connection; nobody calls it from a browser.
- **time**: n/a, an update is posted when its line is written.
- **who-may**: n/a, no person starts it; the channel connection posts what the requester view already shows.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-activity-channel-a-shared-file-posted-into-a-channel](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, answered): A document or version legal shares is posted with its file attached. When the joined thread is in a deal channel, everybody in that channel can then open the file, including people outside the deal team, and nobody in legal is shown the room first. Is the file posted? If no answer: wait.
- [q.legal-activity-channel-every-requester-view-update-goes-out](../part-4-requests/legal-activity/post-update-to-channel.md) (one-way door, answered): Apoorva Ankit ruled on 2026-11-19 that only a reply somebody addresses to the asker travels out to the channel, and that legal is shown who is in the room and confirms before it goes. Nishtha Sharma's request says every update the requester view shows is posted in the thread - picked up, moving forward, messages from legal, shared documents with their files, completed or cancelled - each as one line and at most one sentence. A status line posted by the system has nobody in front of it to see the room. Which holds? If no answer: wait.
- [q.legal-activity-channel-an-update-posted-once](../part-4-requests/legal-activity/post-update-to-channel.md) (two-way door, open): An update must reach the thread once - not twice for a message legal-activity.send-reply-to-channel already sent, and not lost when Slack is down. How? If no answer: a sent mark on the line, set by whichever run posts it first, and a retry until the post lands.
- [q.legal-activity-channel-is-the-update-link-an-action](../part-4-requests/legal-activity/post-update-to-channel.md) (two-way door, open): In a channel, a document legal shares is posted as a line and a link (your answer of 2026-11-21). You also said that from the request-created message on, it is the only message in the thread with an action, its link to the requester view. Is the shared document's link a plain link in the words of the line, so the request-created message keeps the only button, or a button of its own? If no answer: a plain link in the words of the line, and the request-created message keeps the only button.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
