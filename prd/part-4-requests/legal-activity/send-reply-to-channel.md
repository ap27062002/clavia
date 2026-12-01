---
id: legal-activity.send-reply-to-channel
kind: action
thing: legal-activity
verb: domain
title: Send legal's reply to the asker out to the joined channel thread or mail
feature: feat.intake-channels.scope.which-replies-go-out
who_may: [actor.lawyer, actor.legal-admin]
started_from: []
started_by: [legal-activity.legal-intake-add-note]
touches: []
writes_fields: [legal-activity.f.via]
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Send legal's reply to the asker out to the joined channel thread or mail

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-send-reply-to-channel.md](../../answers/legal-activity-send-reply-to-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). legal-activity.legal-intake-add-note writes legal's line on a
request. If the request came from a channel and the line is a reply to the asker, this run takes it
out: into the joined Slack or Teams thread, or as a reply in the mail thread. So does an Activity
comment that @-mentions the person who asked (dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread).
Any other note never goes out, even one that tags other people. Since 2026-11-23 a tag of the
requester, with @Requester or by name, sends one message through the request's source with the other
people tagged in it (section 2, from legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source).
Only legal sends one: a deal-team member who is not legal writes no comment in the app, so nothing of theirs goes out (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment),
and since 2026-11-28 a file legal attaches goes with the message, on every source
(dec.2026-11-28.legals-message-carries-its-file, dec.2026-11-28.legals-file-goes-on-every-source).
The warning about who is in the room comes first, on the composer
(legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room).

Since 2026-11-24 a request raised from a mail works the same way: legal's question goes to the
requester's mail thread as one email, a plain email since 2026-12-01 (dec.2026-12-01.emails-are-plain-and-written-freely), and to the requester view
(pm:request-2026-11-24-intake-by-email.md, section 5). Her words also sent a comment's attachments
with it. On 2026-11-24 she kept the email at words only; on 2026-11-28 Nishtha Sharma chose that the
file goes with legal's message on every source, so the email carries it attached
(dec.2026-11-28.legals-file-goes-on-every-source).

**Since 2026-11-28 the Slack and Teams message reads like a person passing it on**: one plain
message that says who in legal it is from and then gives legal's words, with any file legal attached under it
(dec.2026-11-28.plain-chat-messages-read-like-a-person legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under,
legal-activity.send-reply-to-channel.r.its-files-go-with-it). The email is a plain email that signs
off with the lawyer's name and title (legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template).

legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked already says a
reply is delivered and a note that does not @-mention the person who asked never is. This page is
the delivery itself.

## 2. Rules

#### legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out · A reply addressed to the asker goes out to the joined thread
**When** a reply addressed to the asker is written on a request joined to a channel thread, **the system shall** post its words into that thread, or reply in that mail thread, under the name legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under gives.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out
ears: event
uses: [legal-activity.f.ev, legal-activity.f.to, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft]
proofs: []
sources:
  - pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
  - pm:answers.md "legal's replies on the request reach the asker where they asked"
```

#### legal-activity.send-reply-to-channel.r.a-note-never-goes-out · A note that does not @-mention the person who asked stays inside the request
**When** a note that does not @-mention the person who asked is written on a request joined to a channel thread, **the system shall** send nothing out, even when it tags other people.

```rule
id: legal-activity.send-reply-to-channel.r.a-note-never-goes-out
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread
questions: []
examples: [legal-activity.send-reply-to-channel.x.a-note-stays-in, legal-activity.send-reply-to-channel.x.sam-tags-only-lee]
proofs: []
sources:
  - pm:answers.md "a note stays inside the request and never leaves it"
  - pm:answers.md "an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown"
  - pm:request-2026-11-23-tag-requester-across-sources.md "A comment that doesn’t tag the requester stays entirely in the app. Nothing goes to the source, even if it tags other people."
  - pm:request-2026-11-24-intake-by-email.md "is an internal note and never leaves the app."
```

#### legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under · The reply goes out as Clavia, with the lawyer's name carried in the text
**When** a reply goes out, **the system shall** post it as Clavia and never as the person who wrote it, with the name of the person in legal who wrote it carried in the text of the message.

```rule
id: legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under
ears: event
uses: [legal-activity.f.who]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: [q.legal-request-channel-whose-name-a-reply-goes-out-under]
examples: [legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft]
proofs: []
sources:
  - pm:answers.md "a reply into the channel goes out as Clavia and never as the person who wrote it, with the sender's name carried in the text"
  - pm:answers.md "as the app, starting with the lawyer's name, such as"
  - pm:request-2026-11-28-slack-message-formats.md "<first name> from legal says: <text>"
  - pm:answers.md "Teams too, not email"
```

How it looks in Slack and Teams, since 2026-11-28: one plain message, sent as Clavia, with no box and
no button, that starts by saying who in legal it is from, by first name, and then gives legal's
words as written; for example: Sam from legal says: which entity signs for Acme?. Clavia chooses the
lead-in words (dec.2026-11-28.plain-chat-messages-read-like-a-person); a file legal attached shows under it
(pm:request-2026-11-28-slack-message-formats.md "<first name> from legal says: <text>",
dec.2026-11-28.plain-chat-messages-read-like-a-person). The name still starts the message, as her
answer asks. Before, Slack had a heading, Message from and the lawyer's name (her card answer of
2026-11-28, pm:request-2026-11-28-slack-message-formats.md "it is posted under"), and Teams started
with Sam (legal):. The email, since 2026-12-01, signs off with the lawyer's name and title instead
(legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template).

This is feat.intake-channels.scope.a-channel-reply-comes-from-clavia, Apoorva Ankit's answer on LB-953.

#### legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so · A reply that could not go out stays on the request, marked not sent
**When** the channel refuses the reply, does not answer, or is no longer connected, **the system shall** keep the line on the request, mark it as not sent to the channel, and let the person try again.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so
ears: event
uses: [legal-activity.f.via]
cases: [call-fails, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out]
level: edge
examples: [legal-activity.send-reply-to-channel.x.slack-is-down]
proofs: []
sources:
  - pm:answers.md "legal's replies on the request reach the asker where they asked"
```

#### legal-activity.send-reply-to-channel.r.a-reply-is-sent-once · A reply goes out once
**When** the same line is sent again, by a retry or two calls at once, **the system shall** post it into the thread only once.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-is-sent-once
ears: event
uses: [legal-activity.f.via]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out]
level: edge
remembers: the sent mark on the line, until the line is deleted
examples: [legal-activity.send-reply-to-channel.x.slack-is-down]
proofs: []
sources:
  - pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
```

legal-activity.send-reply-to-channel.r.a-note-never-goes-out was Apoorva Ankit's ruling for every note. Nishtha Sharma
narrowed it on 2026-11-21: a note that @-mentions the person who asked goes out
(dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread).

#### legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out · An Activity comment that @-mentions the person who asked goes to their thread
**When** legal posts an Activity comment that @-mentions the person who asked, on a request joined to a channel thread, **the system shall** post it into that thread, as a message to them, as well as showing it on their requester view, the same as Message [Requester], after the room is shown.

```rule
id: legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.internal, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
questions: [q.legal-activity-channel-a-note-naming-the-asker-goes-out, q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester]
feature: feat.intake-channels.scope.legal-asks-the-requester-in-the-thread
examples: [legal-activity.send-reply-to-channel.x.sam-mentions-priya]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "an Activity comment that @-mentions the requester;"
  - pm:request-2026-11-21-slack-form-and-updates.md "the requester's Slack thread;"
  - pm:answers.md "an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown"
  - pm:answers.md "non legal deal team member will not be able to send comment from clavia"
```

The room is shown first, as legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room says for a reply.
It is legal's alone again: widened to the deal team on 2026-11-23 and taken back the same day, since
a deal-team member who is not legal writes no comment in the app (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment).

#### legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage · Legal's message to the person who asked goes out at any stage of the request
**When** legal sends the person who asked a message with Message [Requester], at whatever stage the request has reached, **the system shall** post it into the joined channel thread, as well as showing it on their requester view.

```rule
id: legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage
ears: event
uses: [legal-activity.f.ev, legal-activity.f.to, legal-request.f.thread, legal-request.f.status]
cases: [outside, time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.legal-asks-the-requester-in-the-thread
examples: [legal-activity.send-reply-to-channel.x.sam-asks-during-negotiation]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Legal can ask the requester something at any stage of the request."
  - pm:request-2026-11-21-slack-form-and-updates.md "the request's Message [Requester] action."
```

The room is shown first, as legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room says.

#### legal-activity.send-reply-to-channel.r.its-files-go-with-it · A file legal attaches to its message goes with it to the thread or conversation
**When** legal's comment that tags the requester, or a Message [Requester], goes out to the request's joined Slack thread or Teams conversation with files attached to it, **the system shall** post the files with the message, under it, as files of that app.

```rule
id: legal-activity.send-reply-to-channel.r.its-files-go-with-it
ears: event
uses: [legal-activity.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.legals-message-carries-its-file
questions: [q.legal-activity-channel-legals-message-carries-a-file, q.legal-activity-channel-legals-file-on-every-source]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.sam-sends-priya-the-schedule, legal-activity.send-reply-to-channel.x.sams-comment-with-no-file]
proofs: [proof.legals-file-goes-with-the-message-to-the-slack-thread]
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Attachments on the comment go with it."
  - pm:answers.md "legal can attach a file to a comment that tags the requester, and it is posted with the message"
  - pm:answers.md "the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply"
  - proto:slack-v3/message-formats.md "any file legal attached shows under it as a Slack file"
```

Removed on 2026-11-23 and live again since 2026-11-28: Nishtha Sharma took her 2026-11-21 words back
on 2026-11-23, and on 2026-11-28 chose the Slack doc's way, that the file goes with it
(dec.2026-11-28.legals-message-carries-its-file), on every source
(dec.2026-11-28.legals-file-goes-on-every-source). The comment box and the Message [Requester]
composer have an Attach button again (screen.request-page.say-box, screen.request-page.more-message).
A comment with no file goes as words only, as before. What the email does is
legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it. Where the file is
kept is legal-activity.send-reply-to-channel.r.what-happens-to-legals-file.

#### legal-activity.send-reply-to-channel.r.what-happens-to-legals-file · Where a file legal attaches to its message is kept, and whether the requester view shows it
**When** legal attaches a file to a comment that tags the requester, or to a Message [Requester], **the system shall** keep it on that Activity line only, as the line's attachments, and show it with the message on the requester view, and **shall not** add it to the request's documents.

```rule
id: legal-activity.send-reply-to-channel.r.what-happens-to-legals-file
ears: event
uses: [legal-activity.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.legals-file-stays-on-its-activity-line
questions: [q.legal-activity-channel-where-legals-file-is-kept]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.sam-sends-priya-the-schedule]
proofs: [proof.legals-file-stays-on-its-activity-line]
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "The message also appears on the requester view."
  - pm:answers.md "legal can attach a file to a comment that tags the requester, and it is posted with the message"
  - pm:answers.md "on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents"
```

Nishtha Sharma settled where it is kept on 2026-11-28 (dec.2026-11-28.legals-file-stays-on-its-activity-line). Until then a
document reached the requester only as one of the request's own documents
(legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either), and a line's
attachments are stored by the add-note run but reached by no screen
(legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen).

### Added on 2026-11-23: tagging the requester, and other people, in the one message

On 2026-11-23 the PM Nishtha Sharma said how a tag reaches the request's source
(pm:request-2026-11-23-tag-requester-across-sources.md). What her words plainly settle, and changes
no earlier ruling, is below as `decided`. Where they meet an earlier ruling, or leave something
open, the rule was `unknown`, each with its question; she answered each on a card the same day, and
each rule below names its decision. Later the same day she added that a comment
carries no document (legal-activity.send-reply-to-channel.r.a-comment-carries-no-document), which she
took back on 2026-11-28 (legal-activity.send-reply-to-channel.r.its-files-go-with-it). The room is still shown before the
message goes, as legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room
says: her words do not touch it.

#### legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source · Tagging the requester sends one message out through the request's source
**When** legal posts an Activity comment that tags the requester — with @Requester, or by their name when they have an account — or uses Message [Requester], at any stage of the request, **the system shall** send the message out through the source the request came from: into the request's thread for Slack, into the request's conversation for Teams, and as a reply on the mail thread the request came from for Outlook or Gmail; and **shall** show the same message on the requester view.

```rule
id: legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.to, legal-request.f.source, legal-request.f.thread]
cases: [outside, time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-teams-request, legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Tagging the requester sends the message out through the request’s source"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Either way, the message goes to the request’s source:"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Slack: the request’s thread"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Teams: the request’s conversation"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Outlook or Gmail: a reply on the email thread the request came from"
  - pm:request-2026-11-23-tag-requester-across-sources.md "The message also appears on the requester view."
  - pm:request-2026-11-23-tag-requester-across-sources.md "Legal can tag the requester at any stage of the request."
  - pm:request-2026-11-23-tag-requester-across-sources.md "The request’s Message [Requester] action does the same as tagging the requester."
  - pm:request-2026-11-24-intake-by-email.md "Legal can ask the requester something at any stage of the request."
  - pm:request-2026-11-24-intake-by-email.md "the requester's email thread;"
```

This widens no earlier ruling. legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out
already sends a comment that @-mentions the person who asked, and this page always named Teams and
the mail thread as places a reply goes back to. What is new is that the tag is one built-in tag that
works with no account (legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag),
and that other people can ride in the same message
(legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message). Teams' ways in
were settled on 2026-11-25 (feat.intake-channels.scope.the-three-in-teams); where the message goes in
Teams is legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams. Who is on a mail reply is
legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to.

#### legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message · Other people tagged with the requester are tagged in the one message
**When** a comment tags the requester and other people, **the system shall** send one message only, and **shall** include each of the others in it: tagged in the message in the request's Slack thread or Teams conversation, and added in CC on the mail reply; only people who use the app can be tagged.

```rule
id: legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message
ears: event
uses: [legal-activity.f.mentions]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.others-tagged-go-in-the-one-message
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee, legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "they’re all included in the one message that goes to the source:"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Slack: tagged in the message in the request’s thread"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Teams: tagged in the message in the request’s conversation"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Outlook or Gmail: added to the reply, in CC"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Only people who use the app can be tagged."
```

"People who use the app" are the platform users the picker already offers
(legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them). A person
tagged who is not on the deal team still goes through the add-to-the-deal-team step first
(legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them), so
everybody who rides in the message is on the request. The requester is never one of the others.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email · Each tagged person is found on the source by the email they log in to the app with
**When** the message is built, **the system shall** look up each tagged person on the request's source by the email address they log in to the app with, and by nothing else: a Slack or Teams user with that address is tagged, and on a mail reply that address is the one put in CC.

```rule
id: legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email
ears: event
uses: [legal-activity.f.mentions]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.others-tagged-go-in-the-one-message
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Each person is matched on that source by the email they log in to the app with."
```

This is the outbound twin of legal-request.match-channel-sender, which matches a sender coming in by
the address the channel gives. A name that matches and an address that does not is not a match.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name · A tagged person the source has no user for is written as a plain name
**If** no user with a tagged person's login email is found on the source, **then the system shall** write that person's name in the message as plain text with no tag, and **shall** still send the message.

```rule
id: legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name
ears: unwanted
uses: [legal-activity.f.mentions]
cases: [deleted-link, outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.others-tagged-go-in-the-one-message
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "If a tagged person can’t be found on the source, their name is written in the message without a tag."
```

On a mail every login email is an address, so this happens only in Slack and Teams.

#### legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to · Who is on a tagged reply to a mail thread
**When** a tagged message goes out as a reply on the mail thread a request came from, **the system shall** send it reply-all, to everyone on the mail, as Clavia's own reply to a mail ask is, with the other people tagged added in CC.

```rule
id: legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to
ears: event
uses: [legal-request.f.thread, legal-activity.f.mentions]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.a-tagged-mail-reply-goes-to-everyone-on-the-mail
questions: [q.legal-activity-channel-who-a-tagged-mail-reply-goes-to]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Outlook or Gmail: a reply on the email thread the request came from"
  - pm:request-2026-11-23-tag-requester-across-sources.md "Outlook or Gmail: added to the reply, in CC"
  - pm:answers.md "reply-all, as Clavia's own reply to a mail ask is, with the people tagged added in CC"
```

The same as Clavia's own reply to a mail ask (dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail),
so the people already on the mail, some of them maybe outside the company, get it too.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel · A tagged person found on Slack or Teams but not in the channel
**When** a tagged person has a Slack or Teams user with their login email but is not a member of the channel the request's thread is in, **the system shall** tag them anyway, invite nobody, and leave it to Slack or Teams what they see.

```rule
id: legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel
ears: event
uses: [legal-activity.f.mentions, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway
questions: [q.legal-activity-channel-a-tagged-person-outside-the-channel]
level: edge
feature: feat.intake-channels.scope.others-tagged-go-in-the-one-message
examples: [legal-activity.send-reply-to-channel.x.lee-is-not-in-deal-acme]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Slack: tagged in the message in the request’s thread"
  - pm:answers.md "they are tagged anyway, and Slack or Teams decides what they see"
```

#### legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester · Nothing a deal-team member who is not legal writes goes out
**When** a call in the name of a deal-team member who is not on the Legal side carries a comment that tags the requester, **the system shall** send nothing out through the request's source; only legal, legal members of the deal team among them, sends a tag of the requester out.

```rule
id: legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.who, legal-request.f.deal-team]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
questions: [q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.dana-on-the-deal-team-tags-priya]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Anyone on the legal or deal team can tag people in a comment on a request’s Activity."
  - pm:request-2026-11-23-tag-requester-across-sources.md "Legal can tag the requester at any stage of the request."
  - pm:answers.md "non legal deal team member will not be able to send comment from clavia"
```

Nishtha Sharma made this a new permission on 2026-11-23 (q.legal-activity-channel-a-deal-team-members-tag-goes-out) and took it back the
same day: a deal-team member who is not legal cannot write a comment in the app, so they tag nobody
and nothing of theirs goes out (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, which replaces the decision that carried it). This page's `who_may` is legal again, and
legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out ("legal posts") and the room
confirm (legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room) name
legal alone again. The server holds it too: a call from such a member that tags the requester sends
nothing out. Reply on the requester view, under a note that names such a member, stays as it is
(legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names).

#### legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester · A deal-team member who is not legal has nowhere to tag the requester
**When** a deal-team member who is not legal is in the app, **the system shall** offer them no comment box with a tag of the requester, and @Requester on no screen they reach; the requester view's Reply stays as it is.

```rule
id: legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester
ears: event
uses: [legal-activity.f.mentions, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
questions: [q.legal-activity-channel-where-a-deal-team-member-tags-the-requester]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.dana-on-the-deal-team-tags-priya]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Anyone on the legal or deal team can tag people in a comment on a request’s Activity."
  - pm:answers.md "non legal deal team member will not be able to send comment from clavia"
```

Nishtha Sharma answered where such a member writes the tag on 2026-11-23: nowhere, since they
cannot write a comment in the app (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment).

#### legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread · A tag of the requester on a request with no outside thread
**When** the requester is tagged on a request made in the app, which has no outside thread, **the system shall** show the message as an update on that request in the app, on its requester view, and send nothing outside the app; on a request from any other source the message goes back to that source (legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source).

```rule
id: legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [empty-input, outside]
states: []
status: decided
decision: dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request
questions: [q.legal-activity-channel-a-request-with-no-outside-thread]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.send-reply-to-channel.x.a-request-made-in-the-app]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Slack, Teams, Outlook, Gmail or any other source."
  - pm:answers.md "show as update on the app ticket or whatever source it cam from"
```

Her answer names no other source, so Jira, ServiceNow and Salesforce, the three other sources the
record carries, stay out (feat.intake-channels.scope.the-other-three).

#### legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept · What is kept of a tagged person's Slack or Teams user
**When** a tagged person is looked up on the source, **the system shall** keep of that look-up only what engineering and the PM settle; the message itself stands on the source.

```rule
id: legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept
ears: event
uses: [legal-activity.f.mentions]
cases: [outside-must-not-hold]
states: []
status: unknown
decision: none
questions: [q.legal-activity-channel-is-a-tagged-persons-handle-kept]
feature: feat.intake-channels.scope.others-tagged-go-in-the-one-message
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Each person is matched on that source by the email they log in to the app with."
```

A tagged person's login email is sent to the source to look them up, and their Slack or Teams user
id is personal data. The line stores `mentions` as an id and a name only
(dec.2026-10-31.a-mention-is-an-id-and-a-name); nothing on this page keeps more until this is answered.

#### legal-activity.send-reply-to-channel.r.a-comment-carries-no-document · Removed: a comment was words only, so nothing was attached when it went out
**When** a comment that tags the requester, or a Message [Requester], goes out through the request's source, **the system shall** send its words only, with nothing attached, because no document can be added to a comment or to a Message [Requester].

```rule
id: legal-activity.send-reply-to-channel.r.a-comment-carries-no-document
ears: event
uses: [legal-activity.f.attachments, legal-activity.f.what]
cases: [outside-must-not-hold, empty-input]
states: []
status: removed
decision: dec.2026-11-28.legals-message-carries-its-file
questions: [q.legal-activity-channel-a-comment-carries-no-document, q.legal-activity-channel-legals-message-carries-a-file]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: []
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "no one can add document in the comment so there will never be the case where legal sends documents in the comment."
  - pm:answers.md "a comment carries no document; nothing is attached when it goes out, the Attach button goes from the comment box and from Message [Requester]"
```

Removed on 2026-11-28: Nishtha Sharma chose the Slack doc's way, that a file legal attaches goes
with its message (dec.2026-11-28.legals-message-carries-its-file), on every source
(dec.2026-11-28.legals-file-goes-on-every-source). What holds now is
legal-activity.send-reply-to-channel.r.its-files-go-with-it, and the comment box and the Message
[Requester] composer have an Attach button again (screen.request-page.say-box,
screen.request-page.more-message).

#### legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares · Is legal's tagged message held to what Clavia may share in Slack
**When** legal's tagged message goes out through the source, **the system shall** send its words as legal wrote them, after the room is shown, as legal's own deliberate send, and **shall not** hold them to what Clavia says about a request (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).

```rule
id: legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares
ears: event
uses: [legal-activity.f.what]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-23.legals-tagged-message-goes-as-written
questions: [q.legal-activity-channel-is-a-tagged-message-held-to-what-clavia-shares]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-about-the-cap]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Tagging the requester sends the message out through the request’s source"
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "Confidential information for a intake request never leaves the app. This applies in channels and in direct messages with Clavia."
  - pm:answers.md "no: legal's tagged message is legal's own deliberate send, and its words go as written, after the room is shown"
```

### Added on 2026-11-24: legal asks the requester by email

Aashima Chopra, as PM, said on 2026-11-24 how legal asks the requester something on a request raised
from a mail (pm:request-2026-11-24-intake-by-email.md, section 5). Most of it is already here:
a tag of the requester or Message [Requester] goes out at any stage as a reply on the mail thread
and shows on the requester view
(legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source), and a
comment that does not tag the requester stays in the app
(legal-activity.send-reply-to-channel.r.a-note-never-goes-out). Both now also quote her words. What
was new then is the template the email was made from, gone since 2026-12-01. Since 2026-11-28 the email carries the files legal attached (dec.2026-11-28.legals-file-goes-on-every-source).

#### legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template · Legal's message to the requester is one plain email, in legal's words, signed with the lawyer's name and title
**When** legal's message to the requester, a comment that tags them or a Message [Requester], goes out on a request raised from a mail, **the system shall** send it as one plain email in the request's mail thread, with the subject as the requester sent it, legal's words as written, View Request ↗ and the sign-off Kind regards, then the lawyer's name and title, in place of the team name, and **shall** not email it again as an update.

```rule
id: legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template
ears: event
uses: [legal-activity.f.what, legal-activity.f.who, legal-request.f.thread]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: [q.legal-activity-mail-where-a-lawyers-title-comes-from]
feature: feat.intake-channels.scope.mail-legal-asks-the-requester
examples: [legal-activity.send-reply-to-channel.x.sam-messages-kim-by-mail]
proofs: [proof.message-kim-is-one-email-from-the-message-from-legal-template]
sources:
  - pm:request-2026-11-24-intake-by-email.md "The same update is never emailed twice."
  - pm:request-2026-12-01-plain-email-format.md "If a lawyer is writing, use their name and title instead."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

It goes reply-all, with any others tagged in CC
(legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to), from legal's mailbox, with
the lawyer named in the sign-off, which replaces Sam (legal): in email since 2026-12-01
(legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under holds for Slack and Teams). Where
the lawyer's title comes from is q.legal-activity-mail-where-a-lawyers-title-comes-from.
For a forwarded mail it goes to the original sender, who is the requester, with the forwarder in CC,
as updates do (legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail).
Unlike an update, legal's words go as written, not cut to one line
(legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares).

#### legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it · The files attached to legal's comment or message go with the email
**When** legal's comment that tags the requester, or a Message [Requester], goes out on a request raised from a mail with files attached to it, **the system shall** attach those files to the email in the request's mail thread.

```rule
id: legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it
ears: event
uses: [legal-activity.f.attachments]
cases: [outside, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-28.legals-file-goes-on-every-source
questions: [q.legal-activity-mail-a-comment-carries-its-attachments, q.legal-activity-channel-legals-file-on-every-source]
feature: feat.intake-channels.scope.mail-legal-asks-the-requester
examples: [legal-activity.send-reply-to-channel.x.sam-attaches-the-schedule-for-kim]
proofs: [proof.legals-file-goes-with-the-email-to-kim]
sources:
  - pm:request-2026-11-24-intake-by-email.md "Attachments on the comment go with it."
  - pm:answers.md "the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply"
```

Removed on 2026-11-24, when Aashima Chopra kept mail at words only, and live again since
2026-11-28: Nishtha Sharma chose that the file goes with legal's message on every source
(dec.2026-11-28.legals-file-goes-on-every-source). Whether the requester view shows it is
legal-activity.send-reply-to-channel.r.what-happens-to-legals-file.

### Added on 2026-11-25: where a tag of the requester goes in Teams

#### legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams · In Teams, a tag of the requester goes to the replies to the request's post, or to the requester's 1:1 chat with Clavia
**When** legal tags the requester, or uses Message [Requester], on a request raised from Teams, **the system shall** send the one message to the replies to the request's post, also for a request whose person started there and then filled in the form, or, for a request from a 1:1 chat or made straight from the Teams form, to the requester's 1:1 chat with Clavia; anybody tagged with the requester is tagged in it as legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message says.

```rule
id: legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams
ears: event
uses: [legal-request.f.thread, legal-activity.f.via]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
feature: feat.intake-channels.scope.teams-tagging-the-requester
examples: [legal-activity.send-reply-to-channel.x.sam-tags-priya-in-her-teams-chat]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "the replies to the request's post;"
  - pm:request-2026-11-25-teams-intake.md "or, for a 1:1 chat, the requester's chat with Clavia."
  - pm:request-2026-11-25-teams-intake.md "Someone tagged who isn't in the conversation is tagged anyway."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "Channel thread too"
```

How it looks: one message, sent as Clavia, saying it is from Sam of legal and then giving legal's words, as
legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under says for Slack and Teams since
2026-11-28. The Teams prototype's bold title line naming the lawyer above the words is not
taken: it contradicts that earlier decision, and by her ruling of 2026-11-25 the earlier decision
wins. The prototype also attaches the comment's files; since
2026-11-28 a file legal attaches goes with the message in Teams too, as a Teams file
(dec.2026-11-28.legals-file-goes-on-every-source, legal-activity.send-reply-to-channel.r.its-files-go-with-it). Only legal writes
it (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment), where her Teams request
said anyone on the legal or deal team; that line is not taken either. Each person tagged gets it in
their Activity feed (legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed).

## 3. Examples

```example
id: legal-activity.send-reply-to-channel.x.sam-mentions-priya
rules: [legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam posts an Activity comment "@Priya Shah which entity signs for Acme?" on RQ-2140
then:
  - Clavia posts in Priya's thread one plain message, "Sam from legal says: which entity signs for Acme?"
  - read back: Priya's requester view shows the comment under Messages, and her thread shows the same words
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-asks-during-negotiation
rules: [legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage]
case: outside
states: []
given:
  - RQ-2140, in Negotiation, came from Priya's direct message with Clavia
when: Sam uses Message Priya to send "Are these changes acceptable?"
then:
  - Clavia posts Sam's words in Priya's direct message, with no file
  - read back: Priya's requester view shows the message, and her direct message holds Sam's words and no file
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft
rules: [legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out, legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam
when: Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140
then:
  - the line is written on RQ-2140, and Clavia posts in Priya's thread, as Clavia, "Sam from legal says: can you send Acme's draft?"
  - read back: Priya's thread in #deal-acme shows Sam's words
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.a-note-stays-in
rules: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam posts a note "their cap is too low, push back" on RQ-2140
then:
  - nothing is posted in #deal-acme
  - read back: Priya's thread holds no line from Sam's note
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.slack-is-down
rules: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once]
case: call-fails
states: []
given:
  - Slack refuses every post for ten minutes
when: Sam's reply to Priya is written on RQ-2140
then:
  - the line stays on RQ-2140, marked Not sent to Slack, with Try again
  - Sam presses Try again once Slack is back, and the reply is posted once
  - read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-teams-request
rules: [legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source]
case: outside
states: []
given:
  - RQ-2171, in Drafting, came from Omar's message in the Teams channel Partnerships; Omar has no account in the app
when: Sam posts an Activity comment "@Requester is the start date still 1 March?" on RQ-2171
then:
  - Clavia posts in the request's Teams conversation "Sam from legal says: is the start date still 1 March?"
  - read back: RQ-2171's requester view shows the comment under Messages, and the Teams conversation shows the same words once
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request
rules: [legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source, legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message, legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to]
case: outside
states: []
given:
  - RQ-2175 came from a mail Kim sent to legal's Gmail mailbox, with a supplier on Cc; Lee uses the app and logs in as lee@ourco.com
when: Sam posts "@Kim Park @Lee Wong can you both confirm the notice address?" on RQ-2175
then:
  - one reply-all goes on Kim's mail thread, to Kim and the supplier on the first mail, with lee@ourco.com added in CC
  - read back: the mail thread holds one reply from Clavia with Sam's words, and Kim's requester view shows the comment
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee
rules: [legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message, legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email, legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name, legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept]
case: outside-value
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme; Lee logs in as lee@ourco.com and Slack has a user with that address; Jo logs in as jo@ourco.com and Slack has none
when: Sam posts "@Priya Shah @Lee Wong @Jo Diaz please check clause 7" on RQ-2140
then:
  - one message goes into Priya's thread, tagging Priya and Lee, with Jo written as plain text
  - read back: the thread holds one message, from Sam of legal, with "@Priya Shah @Lee Wong Jo Diaz please check clause 7" as written, where only the first two are tags
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.lee-is-not-in-deal-acme
rules: [legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme; Lee has a Slack user with his login email but is not in #deal-acme
when: Sam posts "@Priya Shah @Lee Wong please check clause 7" on RQ-2140
then:
  - the message goes into Priya's thread with Lee tagged, and Slack decides what Lee is shown
  - read back: the message tags Lee, and #deal-acme has gained no member
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.dana-on-the-deal-team-tags-priya
rules: [legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester, legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester]
case: who-may
states: []
given:
  - Dana is on RQ-2140's deal team and is not on the Legal side; RQ-2140 came from Priya's thread in #deal-acme
when: Dana looks for a box to write "@Priya Shah can you send the order form?" on RQ-2140, and a call is made in her name that posts it
then:
  - no screen Dana reaches offers a comment box or @Requester, and the call sends nothing into Priya's thread
  - read back: Priya's thread holds no message from Dana
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.a-request-made-in-the-app
rules: [legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread]
case: empty-input
states: []
given:
  - RQ-2180 was made with New Request in the app by Ravi, so it has no channel thread
when: Sam posts "@Requester which entity signs?" on RQ-2180
then:
  - the comment shows as an update on RQ-2180 in the app, on Ravi's requester view under Messages
  - read back: no Slack, Teams or mail message is sent
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-priya-about-the-cap
rules: [legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, where three people are not on the deal team
when: Sam posts "@Priya Shah their cap is too low; can we live with 2x fees?" on RQ-2140
then:
  - Sam's words go into the thread as written, after the room is shown, and are not swapped for the message to view it in Clavia
  - read back: the thread holds Sam's words once
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-only-lee
rules: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam posts "@Lee Wong can you check the cap?" on RQ-2140, tagging Lee and not Priya
then:
  - nothing is posted in #deal-acme, and Lee is not tagged in Slack
  - read back: Priya's thread holds no line from Sam's comment
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sams-comment-with-no-file
rules: [legal-activity.send-reply-to-channel.r.its-files-go-with-it]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme; version 2 of the Acme NDA is on the request's Documents tab
when: Sam posts "@Requester version 2 is ready for you" on RQ-2140 and attaches nothing
then:
  - Priya's thread gets Sam from legal says: and his words, with no file; version 2 reaches her as a document listed on her requester view, and no update is posted for it
  - read back: the thread holds no file from Sam's comment
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-sends-priya-the-schedule
rules: [legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.send-reply-to-channel.r.what-happens-to-legals-file]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam
when: Sam writes "@Requester please check the price schedule" in the comment box on RQ-2140, presses Attach, picks Price-schedule.pdf and posts it
then:
  - Priya's thread gets one plain message from Clavia, "Sam from legal says: please check the price schedule", with Price-schedule.pdf under it as a Slack file
  - read back: the thread holds Price-schedule.pdf once, under Sam's words
proof: proof.legals-file-goes-with-the-message-to-the-slack-thread
```

```example
id: legal-activity.send-reply-to-channel.x.sam-messages-kim-by-mail
rules: [legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template]
case: outside
states: []
given:
  - RQ-2190, in Drafting, was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc
when: Sam uses Message Kim to send "Which Kestrel company signs?"
then:
  - one plain email goes as a reply-all to Kim and Joe in the thread, with the subject as Kim sent it, Re: NDA for Kestrel, holding Sam's words "Which Kestrel company signs?" as written, View Request ↗, and Kind regards, Sam Lee and his title
  - no update email is sent for the same message
  - read back: the mail thread holds the one email, and Kim's requester view shows Sam's message under Messages
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.sam-attaches-the-schedule-for-kim
rules: [legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail to legal's Outlook mailbox
when: Sam posts "@Requester please check the price schedule" with Price-schedule.pdf attached
then:
  - the email to Kim carries Sam's words with Price-schedule.pdf attached (dec.2026-11-28.legals-file-goes-on-every-source)
  - read back: the mail thread holds Sam's email with Price-schedule.pdf attached, once
proof: proof.legals-file-goes-with-the-email-to-kim
```

```example
id: legal-activity.send-reply-to-channel.x.sam-tags-priya-in-her-teams-chat
rules: [legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams]
case: outside
states: []
given:
  - RQ-2301 came from Priya's Teams form; Lee Wong is in Teams with lee@ourco.com
when: Sam posts an Activity comment on RQ-2301, "@Requester @Lee Wong can we use the 2024 template?"
then:
  - Priya's 1:1 chat with Clavia gets one message from Clavia, "Sam from legal says: @Priya Shah @Lee Wong can we use the 2024 template?", with Priya and Lee tagged in it
  - read back: Priya's requester view shows the message under Messages, and no channel holds it
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: sending a line out moves nothing on the request.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.send-reply-to-channel.k.same-time | same-time | legal-activity.send-reply-to-channel.r.a-reply-is-sent-once |
| legal-activity.send-reply-to-channel.k.copy | copy | n/a: a line is never copied |
| legal-activity.send-reply-to-channel.k.outside | outside | legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out |
| legal-activity.send-reply-to-channel.k.who-may | who-may | legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked |
| legal-activity.send-reply-to-channel.k.server-check | server-check | legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked |
| legal-activity.send-reply-to-channel.k.time | time | n/a: a reply goes out when it is written |
| legal-activity.send-reply-to-channel.k.empty-input | empty-input | legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file |
| legal-activity.send-reply-to-channel.k.deleted-link | deleted-link | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |
| legal-activity.send-reply-to-channel.k.read-cap | read-cap | n/a: it reads one request's thread map |
| legal-activity.send-reply-to-channel.k.outside-value | outside-value | legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under |
| legal-activity.send-reply-to-channel.k.outside-must-not-hold | outside-must-not-hold | legal-activity.send-reply-to-channel.r.a-note-never-goes-out |
| legal-activity.send-reply-to-channel.k.part-done | part-done | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |
| legal-activity.send-reply-to-channel.k.call-fails | call-fails | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |
| legal-activity.send-reply-to-channel.k.tagged-not-found | tagged-not-found | legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name |
| legal-activity.send-reply-to-channel.k.no-outside-thread | no-outside-thread | legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread |
| legal-activity.send-reply-to-channel.k.not-legal | not-legal | legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester |
| legal-activity.send-reply-to-channel.k.who-receives | who-receives | legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to |

## 7. Screen text that must match
None: the composer's words are on legal-activity.legal-intake-add-note.

## 8. Open questions

```question
id: q.legal-request-channel-whose-name-a-reply-goes-out-under
blocks: [legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under]
ask: A reply from legal goes out into Slack, Teams or a mail. Under whose name? The app posts as itself; a lawyer's own name needs that lawyer's own connection.
options: [as the app, starting with the lawyer's name, such as "Sam (legal): ..."; as the app, with no name; as the lawyer, through their own connection]
recommended: as the app, starting with the lawyer's name, such as "Sam (legal): ..."
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option - pm:answers.md "a reply into the channel goes out as Clavia and never as the person who wrote it, with the sender's name carried in the text". She gave it on Atlas LB-953, saved under q.intake-channels-what-a-channel-reply-looks-like, which asked the same thing on the feature page. Nishtha Sharma answered this question itself on 2026-11-21 the same way - pm:answers.md "as the app, starting with the lawyer's name, such as"
```

```question
id: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out
blocks: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once]
ask: Legal's reply is written on the request, and the channel refuses it, does not answer, answers late, or throws. What does the line show, who is told (also when the request has no assignee), and how does a sent mark on the line stop a second post, including when a post takes longer than the 60 s claim? The sent mark is a new stored value on the line, and a Clavia note that names the asker and the person told is a new history line. Answered in part on Atlas LB-953 on 2026-11-21 by Apoorva Ankit, "2> A": a failed post shows "Not sent to Slack" with Try again, and the assignee is told. That answer must be saved with pm-loop's save_answer.py before it counts. It does not say who is told when nobody is assigned, nor the no-answer state; engineering still settles the sent mark's stored shape and the claim length. What happens to a message already posted outside when the request is deleted is a question of its own, not this one.
options: [the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice; the assignee is told, or the lawyer who sent it when nobody is assigned | the line stays, marked Not sent with Try again when the channel refused or threw, and Not known if sent when it did not answer; every post carries the line's own id as a hidden marker (Slack message metadata, a Teams message property, a mail Message-ID header), because a sent id comes back only when the post answers; Try again first reads the thread for that marker and posts only when it is not there; when the thread cannot be read, Try again posts nothing, leaves the line Not known if sent and says why; the claim lasts longer than the slowest post, so a second run cannot claim a line still posting; the assignee is told, or the lawyer who sent it when nobody is assigned | as the first option, but when nobody is assigned the Legal Admins are told | as the first option, but when nobody is assigned nobody is told beyond the Not sent mark | the line is taken back and the person is told to post again | the run tries again by itself for an hour, and says nothing]
recommended: the line stays, marked Not sent with Try again when the channel refused or threw, and Not known if sent when it did not answer; every post carries the line's own id as a hidden marker (Slack message metadata, a Teams message property, a mail Message-ID header), because a sent id comes back only when the post answers; Try again first reads the thread for that marker and posts only when it is not there; when the thread cannot be read, Try again posts nothing, leaves the line Not known if sent and says why; the claim lasts longer than the slowest post, so a second run cannot claim a line still posting; the assignee is told, or the lawyer who sent it when nobody is assigned
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit (what the line shows and who is told, answered in part on Atlas LB-953 on 2026-11-21, to be saved), and engineering (the sent mark's stored shape and the claim length)
status: open
answer: none
```

```question
id: q.legal-activity-channel-a-note-naming-the-asker-goes-out
blocks: [legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out]
ask: Legal's posts from the Activity box are always internal notes (Apoorva Ankit, 2026-11-04), and on 2026-11-19 she ruled that a note stays inside the request and never leaves it - only a reply somebody addresses to the asker travels out to the channel. Nishtha Sharma's request says an Activity comment that @-mentions the requester is one of two ways legal asks them something, and goes to their Slack thread as well as their requester view. Does a note that @-mentions the person who asked go out to their thread?
options: [yes: an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown (Nishtha Sharma's words of 2026-11-21) | no: a note never leaves the request; it reaches the person who asked on their requester view only, and Message [Requester] is the one way out to the thread (Apoorva Ankit's ruling of 2026-11-19) | it goes out only when legal ticks Also send to their thread on the comment]
recommended: yes: an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown". Carried by dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread
```

```question
id: q.legal-activity-channel-a-deal-team-members-tag-goes-out
blocks: [legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester]
ask: Your 2026-11-23 words say anyone on the legal or deal team can tag people in an Activity comment, and that tagging the requester sends the message out through the request's source. Every earlier ruling that sends a line out names legal - the 2026-11-21 answer that "legal posts" a comment that @-mentions the person who asked, the room confirm shown to "somebody in legal", and who may send a reply out. A deal-team member who is not legal sending a message into the requester's Slack thread, Teams conversation or mail is a new permission. Does their tag of the requester go out?
options: [yes: a deal-team member who is not legal may tag the requester in a comment, and it goes out through the request's source the same as legal's, after the room is shown to them (your 2026-11-23 words) | no: anybody on the deal team may tag people in the app, but only legal's tag of the requester goes out; a deal-team member's stays on the request and the requester view | yes, but only after somebody in legal confirms it]
recommended: yes: a deal-team member who is not legal may tag the requester in a comment, and it goes out through the request's source the same as legal's, after the room is shown to them (your 2026-11-23 words)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "yes: a deal-team member who is not legal may tag the requester in a comment, and it goes out through the request's source the same as legal's, after the room is shown to them". Taken back the same day by her answer to q.legal-activity-channel-where-a-deal-team-member-tags-the-requester, carried by dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, which replaces the decision that carried this one, and only legal sends a tag of the requester out
```

```question
id: q.legal-activity-channel-who-a-tagged-mail-reply-goes-to
blocks: [legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to]
ask: A request came from a mail, and legal tags the requester and others. Your words say it is "a reply on the email thread" with the others "in CC". Does the reply also go to the other people on the first mail, some of whom may be outside the company? Clavia's own reply to a mail ask goes to everyone on it, as reply-all (2026-11-21).
options: [reply-all, as Clavia's own reply to a mail ask is, with the people tagged added in CC | the requester only on To, with the people tagged in CC, and nobody else from the first mail | the requester on To, the first mail's Cc kept, and the people tagged added in CC]
recommended: reply-all, as Clavia's own reply to a mail ask is, with the people tagged added in CC
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "reply-all, as Clavia's own reply to a mail ask is, with the people tagged added in CC". Carried by dec.2026-11-23.a-tagged-mail-reply-goes-to-everyone-on-the-mail
```

```question
id: q.legal-activity-channel-a-tagged-person-outside-the-channel
blocks: [legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel]
ask: A person tagged with the requester has a Slack or Teams user with their login email, but is not in the channel the request's thread is in. A Slack tag of a non-member reaches nobody until they are invited. What happens?
options: [they are written as a plain name, the same as somebody not found, and nobody is invited | they are tagged anyway, and Slack or Teams decides what they see | Clavia invites them to the channel and tags them]
recommended: they are written as a plain name, the same as somebody not found, and nobody is invited
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-23 - pm:answers.md "they are tagged anyway, and Slack or Teams decides what they see". Carried by dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway
```

```question
id: q.legal-activity-channel-a-request-with-no-outside-thread
blocks: [legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread]
ask: Your words say the tag goes out through Slack, Teams, Outlook, Gmail "or any other source". A request made with New Request in the app has no outside thread, and Jira, ServiceNow and Salesforce are out of scope for Intake part 2. What does a tag of the requester do on those?
options: [it shows on the requester view only, and nothing goes outside the app; the other three sources stay out | for a request made in the app, it is also emailed to the requester's login address | the other three sources are brought in, each with its own way out]
recommended: it shows on the requester view only, and nothing goes outside the app; the other three sources stay out
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: her own words, Nishtha Sharma on 2026-11-23 - pm:answers.md "show as update on the app ticket or whatever source it cam from": on a request made in the app the tag shows as an update on the request in the app, and on any other it goes back to its source; Jira, ServiceNow and Salesforce stay out, as her words name none of them. Carried by dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request
```

```question
id: q.legal-activity-channel-is-a-tagged-persons-handle-kept
blocks: [legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept]
ask: To tag a person on Slack or Teams, their login email is looked up there and their user id comes back. Is that user id kept anywhere, and for how long? It is personal data and a new stored value.
options: [nothing is kept: the look-up is made at each send, and only the sent message stands on the source | the user id is kept on the line's mentions beside the app user id | the user id is kept on the person's platform user, once, for every later send]
recommended: nothing is kept: the look-up is made at each send, and only the sent message stands on the source
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-channel-is-a-tagged-message-held-to-what-clavia-shares
blocks: [legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares]
ask: Your first 2026-11-23 request sends legal's tagged comment out through the request's source; a comment carries words only. Your second says confidential information for an intake request never leaves the app, in channels and in direct messages, and Clavia says in Slack only what the request's requester view shows. Is legal's own tagged message bound by the second?
options: [no: legal's tagged message is legal's own deliberate send, and its words go as written, after the room is shown (your first request's words) | yes: it is held to the same rule, and any part the requester view does not show is replaced by the message to view it in Clavia | it goes as written in a direct message, and in a channel only after legal confirms a second time]
recommended: no: legal's tagged message is legal's own deliberate send, and its words go as written, after the room is shown (your first request's words)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "no: legal's tagged message is legal's own deliberate send, and its words go as written, after the room is shown". Carried by dec.2026-11-23.legals-tagged-message-goes-as-written
```

```question
id: q.legal-activity-channel-a-comment-carries-no-document
blocks: [legal-activity.send-reply-to-channel.r.a-comment-carries-no-document]
ask: On 2026-11-21 you said "Attachments on the comment go with it.", and the book sends a comment's files out with it. On 2026-11-23 you said no one can add a document in a comment, so legal never sends documents in a comment. The prototype's comment box has an Attach button, and Message [Requester] does the same as a tag. Which stands, and does the Attach button go?
options: [a comment carries no document; nothing is attached when it goes out, the Attach button goes from the comment box and from Message [Requester], and documents reach the requester only as the request's shared documents (your 2026-11-23 words) | a comment's attachments go with it, as you said on 2026-11-21 | a comment carries no document, but Message [Requester] keeps its file]
recommended: a comment carries no document; nothing is attached when it goes out, the Attach button goes from the comment box and from Message [Requester], and documents reach the requester only as the request's shared documents (your 2026-11-23 words)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "a comment carries no document; nothing is attached when it goes out, the Attach button goes from the comment box and from Message [Requester], and documents reach the requester only as the request's shared documents". Taken back by her on 2026-11-28 (q.legal-activity-channel-legals-message-carries-a-file), carried by dec.2026-11-28.legals-message-carries-its-file
```

```question
id: q.legal-activity-channel-where-a-deal-team-member-tags-the-requester
blocks: [legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester]
ask: You said on 2026-11-23 that a deal-team member who is not legal may tag the requester in a comment, and it goes out the same as legal's. A Non-Legal member reaches no request page today: their one box is Reply on the requester view, which has no tag picker and no @Requester. Where do they write that comment?
options: [in Reply on the requester view, which gains the tag picker with @Requester and the deal team | in the request page's Activity box, which is opened to a deal-team member who is not legal | nowhere yet: the permission stands, and the box comes in a later phase]
recommended: in Reply on the requester view, which gains the tag picker with @Requester and the deal team
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: none of the three, Nishtha Sharma in her own words on 2026-11-23 - pm:answers.md "non legal deal team member will not be able to send comment from clavia". A deal-team member who is not legal writes no comment in the app, so they tag nobody and nothing of theirs goes out. Carried by dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, which replaces the decision that carried q.legal-activity-channel-a-deal-team-members-tag-goes-out
```

```question
id: q.legal-activity-mail-a-comment-carries-its-attachments
blocks: [legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it]
ask: Aashima Chopra's 2026-11-24 request says attachments on legal's comment, or on a Message [Requester], go with it to the requester's mail thread. Nishtha Sharma ruled on 2026-11-23 that a comment carries no document, and the Attach button goes from the comment box and from Message [Requester]. Which holds, and does the Attach button come back?
options: [the attachments go with it: the Attach button comes back on the comment box and on Message [Requester], and the files are attached to the email and shown on the requester view (Aashima Chopra's words of 2026-11-24) | a comment carries no document, for mail too (Nishtha Sharma's ruling of 2026-11-23) | only Message [Requester] carries files; a comment stays words only]
recommended: the attachments go with it: the Attach button comes back on the comment box and on Message [Requester], and the files are attached to the email and shown on the requester view (Aashima Chopra's words of 2026-11-24)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 - pm:answers.md "keep as it as in current PRD, dont change anything": a comment carries no document, for mail too. Taken back by Nishtha Sharma on 2026-11-28 (q.legal-activity-channel-legals-file-on-every-source), carried by dec.2026-11-28.legals-file-goes-on-every-source
```

```question
id: q.legal-activity-channel-legals-message-carries-a-file
blocks: [legal-activity.send-reply-to-channel.r.its-files-go-with-it, legal-activity.send-reply-to-channel.r.a-comment-carries-no-document]
ask: The Slack doc you named on 2026-11-28 shows legal's message to the requester as "Message from Grace Coleman" and the text, with any file legal attached under it as a Slack file. On 2026-11-23 you ruled that a comment carries no document and the Attach button goes. Which holds?
options: [File goes with it, as the doc shows: legal can attach a file to a comment that tags the requester, and it is posted with the message, under "Message from <name>", in the thread | A comment carries no document, as you ruled on 2026-11-23]
recommended: File goes with it, as the doc shows: legal can attach a file to a comment that tags the requester, and it is posted with the message, under "Message from <name>", in the thread
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-28 - pm:answers.md "legal can attach a file to a comment that tags the requester, and it is posted with the message". Carried by dec.2026-11-28.legals-message-carries-its-file
```

```question
id: q.legal-activity-channel-legals-file-on-every-source
blocks: [legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it]
ask: Once legal's message to the requester carries a file in Slack, does the file go with it on the other sources too: the Teams conversation, and the reply on the Outlook or Gmail thread? On 2026-11-24 Aashima Chopra kept mail at words only.
options: [Every source: the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply | Slack only: Teams and mail stay words only]
recommended: Every source: the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-28 - pm:answers.md "the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply". Carried by dec.2026-11-28.legals-file-goes-on-every-source
```

```question
id: q.legal-activity-channel-where-legals-file-is-kept
blocks: [legal-activity.send-reply-to-channel.r.what-happens-to-legals-file]
ask: Since 2026-11-28 legal can attach a file to a comment that tags the requester, or to a Message [Requester], and it goes out with the message. Where does the app keep that file, and does the requester view show it? Today a document reaches the requester only as one of the request's own documents.
options: [on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents | on the line, and also added to the request's documents as a document of its own | on the line only, and the requester view shows the message without the file]
recommended: on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "on that Activity line only, as its attachments, shown with the message on the requester view, and not added to the request's documents". Carried by dec.2026-11-28.legals-file-stays-on-its-activity-line
```

```question
id: q.legal-activity-mail-where-a-lawyers-title-comes-from
blocks: [legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template]
ask: Since 2026-12-01 an email a lawyer writes signs off with their name and title. The book stores no job title for a person. Where does the title come from?
options: [the job title on the person's platform user, left out when it has none | a title field a legal admin keeps per lawyer in Settings | no title: the name alone]
recommended: the job title on the person's platform user, left out when it has none
default_if_no_answer: the job title on the person's platform user, left out when it has none
door: two-way
level: edge
who: engineering
status: open
answer: none
```
