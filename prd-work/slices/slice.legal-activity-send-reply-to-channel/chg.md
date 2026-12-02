---
id: chg.2026-11-27.legal-activity-send-reply-to-channel
kind: change
title: Legal is shown who is in the room before a reply goes out, and the send follows the book
slice: slice.legal-activity-send-reply-to-channel
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Legal is shown who is in the room before a reply goes out, and the send follows the book

## 1. Why
LB-953, from the two confirmed gap rows of this slice. The book is right: before legal's reply to the asker goes out to a
channel, legal is shown who else is there and confirms when anybody is outside the deal team; and the reply is then
sent into the joined thread. In this checkout the Message composer shows no room and says nothing is sent, while the
saved Add Note already calls a send that posts to Slack and Gmail. The target rows are kept and the code must follow
them. Three rows that describe today's code are out of date and are corrected. Rows whose answer waits on an open
question say "decided in decide-cases" and name the open point.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | changed | part-4-requests/legal-activity/legal-intake-add-note.md | target text kept; the code must follow it: the composer reads the room (a saved reader exists for Slack, h.05) and the send waits for the confirm; how a mail or Teams room is read is decided in decide-cases (o.02); why: rule-differs:legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room, t.01, t.05, d.01, d.02 |
| legal-activity.send-reply-to-channel | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the code must follow it; its "Not built yet (ours: no-code-yet)" becomes what is built: a send for Slack and Gmail started by Add Note; the server must hold who may send to legal; its front matter gains writes_fields legal-activity.f.msg (the sent mark) and writes_history legal-activity.history.thread (the Clavia note on a failed send), see the page block; why: missing-action:legal-activity.send-reply-to-channel, t.06, t.14, t.12, t.16, d.04, d.08, d.10 |
| legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the code must follow it: Teams and Outlook are not built; why: missing-action:legal-activity.send-reply-to-channel, t.07, d.05 |
| legal-activity.send-reply-to-channel.r.a-reply-is-sent-once | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the rule is unknown and the code settles today's way (a 60 s claim, and an earlier read of the sent state); its answer is decided in decide-cases (o.01); why: t.11, d.07 |
| legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the rule is unknown and the code settles today's way (marked failed and a note on an answered failure, nothing on a thrown one, nothing on screen); its answer is decided in decide-cases (o.01); why: t.12, t.13, d.08 |
| legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the code must follow it; it is feat.intake-channels.scope.legal-asks-the-requester-in-the-thread and rides on the same send; why: t.09, d.06 |
| legal-activity.send-reply-to-channel.r.a-comment-carries-no-document | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the code must follow it: the send stops adding the file names and link to the words; why: t.15, d.09 |
| legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template | changed | part-4-requests/legal-activity/send-reply-to-channel.md | target text kept; the code must follow it: the Gmail route uses no template and replies to the first sender only; why: t.17, d.11 |
| legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | changed | part-4-requests/legal-activity/legal-intake-add-note.md | today's text corrected: Add Note v30 calls the send for a reply with to on a request from a channel; why: t.04, d.03 |
| legal-activity.legal-intake-add-note.t.send-the-reply | changed | part-4-requests/legal-activity/legal-intake-add-note.md | what really happens: a note stays in; a reply to the asker on a request joined to a channel thread goes out through the send after the room is shown, and the "Nothing is sent" line and the Recorded toast stay only where there is no thread; rule becomes the room rule; why: t.04, t.05, d.01, d.03 |
| legal-activity.legal-intake-add-note.t.send-answer | changed | part-4-requests/legal-activity/legal-intake-add-note.md | what really happens says why nothing goes out: the answer carries no to, so the send is not called; rule kept; why: t.19, d.03 |
| legal-activity.legal-intake-add-note.k.outside | changed | part-4-requests/legal-activity/legal-intake-add-note.md | points at legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked, since a reply to the asker goes out; why: t.04, d.03 |
| legal-activity.f.msg | changed | part-4-requests/legal-activity/00-about.md | the meaning names the send mark the send writes into msg; why: t.16, h.01, d.10 |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | changed | part-4-requests/legal-activity/legal-intake-add-note.md | decided: dec.2026-11-19.old-notes-reach-the-people-they-name: yes: every note that names a person outside legal is shown to them, whenever it was written (today) |
| legal-activity.legal-intake-add-note.t.never-shown-a-note | changed | part-4-requests/legal-activity/legal-intake-add-note.md | decided: dec.2026-11-19.old-notes-reach-the-people-they-name: yes: every note that names a person outside legal is shown to them, whenever it was written (today) |
| legal-activity.legal-intake-add-note.t.posted-toast | changed | part-4-requests/legal-activity/legal-intake-add-note.md | decided: dec.2026-11-19.old-notes-reach-the-people-they-name: yes: every note that names a person outside legal is shown to them, whenever it was written (today) |
| legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too | changed | part-4-requests/legal-request/save-channel-thread.md | decided: dec.2026-11-21.the-thread-map-holds-a-list-of-threads: the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in |

## 3. New and changed rows in full

```change
id: chg.2026-11-27.legal-activity-send-reply-to-channel
why: the composer shows no room before legal's reply goes out, and the send it starts follows the book only in part
decisions: [dec.2026-11-19.old-notes-reach-the-people-they-name, dec.2026-11-21.the-thread-map-holds-a-list-of-threads]
added: []
changed: [legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room, legal-activity.send-reply-to-channel, legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once, legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document, legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template, legal-activity.legal-intake-add-note.r.nothing-leaves-the-app, legal-activity.f.msg, legal-activity.legal-intake-add-note.t.send-the-reply, legal-activity.legal-intake-add-note.t.send-answer, legal-activity.legal-intake-add-note.k.outside, legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, legal-activity.legal-intake-add-note.t.never-shown-a-note, legal-activity.legal-intake-add-note.t.posted-toast, legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too]
removed: []
```

```page
id: legal-activity.send-reply-to-channel
thing: legal-activity
verb: domain
touches: []
writes_fields: [legal-activity.f.via, legal-activity.f.msg]
writes_history: [legal-activity.history.thread]
edits_kinds: []
```

### part-4-requests/legal-activity/legal-intake-add-note.md, 2. Rules

#### legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room · Before a reply goes out to a channel, legal is shown who else is in it
**When** somebody in legal is about to post a reply to the asker on a request joined to a channel thread, **the system shall** show, above Post it to the request, how many other people are in that channel and their names, and **shall** ask for a confirm press when anybody in the room is outside the request's deal team.

#### legal-activity.legal-intake-add-note.r.nothing-leaves-the-app · Add Note sends nothing itself, and a line leaves the app only through the send, on a request joined to a channel thread
**When** a line is posted, **the system shall** write it on the request, and Add Note itself **shall not** post into any channel or send an email; it **shall** hand the line to `Legal Intake | Send Reply To Channel` (legal-activity.send-reply-to-channel) only when somebody on the Legal side posted a line the person who asked sees (a reply, or a comment that tags them) and the request is joined to a channel thread, so on a request with no channel thread, and for a note that tags nobody who asked or a line from somebody outside legal, nothing leaves the app.

### part-4-requests/legal-activity/send-reply-to-channel.md, 2. Rules

#### legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out · A reply addressed to the asker goes out to the joined thread
**When** a reply addressed to the asker is written on a request joined to a channel thread, **the system shall** post its words into that thread, or reply in that mail thread, under the name legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under gives.

#### legal-activity.send-reply-to-channel.r.a-reply-is-sent-once · A reply goes out once
**When** the same line is sent again, by a retry or two calls at once, **the system shall** post it into the thread only once. How it is held is decided in decide-cases (o.01); today a 60 s claim stops a second run during the claim, and a sent line is held only by an earlier read of its state, so two runs in the window before the mark can both post (t.11).

#### legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so · A reply that could not go out stays on the request, marked not sent
**When** the channel refuses the reply, does not answer, or is no longer connected, **the system shall** keep the line on the request, mark it as not sent to the channel, and let the person try again. How it is marked and how it is tried again is decided in decide-cases (o.01); today an answered failure marks the line failed and tells the assignee, a thrown one leaves the line sending with nobody told, and no screen shows it (t.12, t.13).

#### legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out · An Activity comment that @-mentions the person who asked goes to their thread
**When** legal posts an Activity comment that @-mentions the person who asked, on a request joined to a channel thread, **the system shall** post it into that thread, as a message to them, as well as showing it on their requester view, the same as Message [Requester], after the room is shown.

#### legal-activity.send-reply-to-channel.r.a-comment-carries-no-document · A comment is words only, so nothing is attached when it goes out
**When** a comment that tags the requester, or a Message [Requester], goes out through the request's source, **the system shall** send its words only, with nothing attached, because no document can be added to a comment or to a Message [Requester].

#### legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template · Legal's message to the requester is one email made from the message-from-legal template
**When** legal's message to the requester, a comment that tags them or a Message [Requester], goes out on a request raised from a mail, **the system shall** send it as one email in the request's mail thread, made from the message-from-legal template (kind.intake-mail-template.message-from-legal), with the lawyer's name and legal's words filled in and the request number kept in the subject, and **shall** not email it again as an update.

### part-4-requests/legal-activity/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.f.msg | message | `msg` | json | no | yes | n/a: keys are subject and body, neither an id | a subject line and a message body, as an object of `subject` and `body`. It is marked personal because `body` is free text a person wrote. No saved automation writes `subject` or `body`: the words of a reply or a note go into legal-activity.f.what instead, so those two keys are a declared, read, unwritten shape; see legal-activity.conflict.msg-is-read-but-nothing-writes-it. `Legal Intake \| Send Reply To Channel` (legal-activity.send-reply-to-channel) does write the send mark of a reply into it: on its claim `channel`, `state` sending, `claimedUntil` and `token`, and after the post it replaces `msg` with `channel`, `state`, `at` and `claimedUntil` 0, plus `sentAt` and `sentId` when sent or `error` when failed, which drops `token`. The store declares those keys; the screen reads none of them. The screen also reads `channel`, `joinedFrom`, `liftedTo` and `liftedNumber` from it, to mark a second ask Clavia joined to the request and say where it went once lifted out (legal-request.join-channel-ask, legal-request.lift-out-joined-ask); the automations that write those keys are not in this repo's exports yet | be:entities/ENTITY_TYPE/legal_activity_16.json "msg" · fe:data/intakeRecords.ts "message_subject: row.msg?.subject," · fe:data/intakeRecords.ts "msg?: { subject?: string; body?: string; channel?: string; joinedFrom?: string" · fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom" · be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "Map st = [channel:" |

### part-4-requests/legal-activity/legal-intake-add-note.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-add-note.k.outside | outside | legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked |

### part-4-requests/legal-activity/legal-intake-add-note.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.t.send-the-reply | screen.request-page.say-send | Send the reply, or Post it | a note is written on the request and goes nowhere outside the app; a reply to the asker on a request joined to a channel thread (Message [Requester]) is written on the request and then goes out to their thread through legal-activity.send-reply-to-channel, after the composer has said it goes to their thread and shown who is in the room; the "Nothing is sent" line and the Recorded toast stay only on a request with no thread | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | no |
| legal-activity.legal-intake-add-note.t.send-answer | screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | it writes a reply on the request; the answer carries no `to`, so the send is not called, and nothing is sent to legal, to the channel the ask came in on, or to anybody | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | no |
