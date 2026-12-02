---
id: book.answer-legal-activity-send-reply-to-channel
kind: generated
title: What happens when someone does this: Send legal's reply to the asker out to the joined channel thread or mail
status: generated
---

# What happens when: Send legal's reply to the asker out to the joined channel thread or mail

Action `legal-activity.send-reply-to-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/send-reply-to-channel.md](../part-4-requests/legal-activity/send-reply-to-channel.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the Message from legal kind on The situations Clavia writes an email for from legal's shared address; the action Say something on a request: a reply the person who asked will read, or a note that stays inside legal.
- **Its own rules:** 24 (20 decided, 1 removed, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-4-requests/legal-activity/send-reply-to-channel.md](../part-4-requests/legal-activity/send-reply-to-channel.md))

## 2. Rules it follows

#### legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out · A reply addressed to the asker goes out to the joined thread
**When** a reply addressed to the asker is written on a request joined to a channel thread, **the system shall** post its words into that thread, or reply in that mail thread, under the name legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under gives.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140. Then the line is written on RQ-2140, and Clavia posts in Priya's thread, as Clavia, "Sam from legal says: can you send Acme's draft?"; read back: Priya's thread in #deal-acme shows Sam's words.

#### legal-activity.send-reply-to-channel.r.a-note-never-goes-out · A note that does not @-mention the person who asked stays inside the request
**When** a note that does not @-mention the person who asked is written on a request joined to a channel thread, **the system shall** send nothing out, even when it tags other people.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.a-note-stays-in: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam posts a note "their cap is too low, push back" on RQ-2140. Then nothing is posted in #deal-acme; read back: Priya's thread holds no line from Sam's note.
- Example legal-activity.send-reply-to-channel.x.sam-tags-only-lee: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam posts "@Lee Wong can you check the cap?" on RQ-2140, tagging Lee and not Priya. Then nothing is posted in #deal-acme, and Lee is not tagged in Slack; read back: Priya's thread holds no line from Sam's comment.

#### legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under · The reply goes out as Clavia, with the lawyer's name carried in the text
**When** a reply goes out, **the system shall** post it as Clavia and never as the person who wrote it, with the name of the person in legal who wrote it carried in the text of the message.
- Status: decided; answered: q.legal-request-channel-whose-name-a-reply-goes-out-under.
- Example legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140. Then the line is written on RQ-2140, and Clavia posts in Priya's thread, as Clavia, "Sam from legal says: can you send Acme's draft?"; read back: Priya's thread in #deal-acme shows Sam's words.

#### legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so · A reply that could not go out stays on the request, marked not sent
**When** the channel refuses the reply, does not answer, or is no longer connected, **the system shall** keep the line on the request, mark it as not sent to the channel, and let the person try again.
- Status: unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out.
- Example legal-activity.send-reply-to-channel.x.slack-is-down: Given Slack refuses every post for ten minutes. When Sam's reply to Priya is written on RQ-2140. Then the line stays on RQ-2140, marked Not sent to Slack, with Try again; Sam presses Try again once Slack is back, and the reply is posted once; read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent.

#### legal-activity.send-reply-to-channel.r.a-reply-is-sent-once · A reply goes out once
**When** the same line is sent again, by a retry or two calls at once, **the system shall** post it into the thread only once.
- Status: unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out.
- Example legal-activity.send-reply-to-channel.x.slack-is-down: Given Slack refuses every post for ten minutes. When Sam's reply to Priya is written on RQ-2140. Then the line stays on RQ-2140, marked Not sent to Slack, with Try again; Sam presses Try again once Slack is back, and the reply is posted once; read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent.

#### legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out · An Activity comment that @-mentions the person who asked goes to their thread
**When** legal posts an Activity comment that @-mentions the person who asked, on a request joined to a channel thread, **the system shall** post it into that thread, as a message to them, as well as showing it on their requester view, the same as Message [Requester], after the room is shown.
- Status: decided; answered: q.legal-activity-channel-a-note-naming-the-asker-goes-out, q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester.
- Example legal-activity.send-reply-to-channel.x.sam-mentions-priya: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam posts an Activity comment "@Priya Shah which entity signs for Acme?" on RQ-2140. Then Clavia posts in Priya's thread one plain message, "Sam from legal says: which entity signs for Acme?"; read back: Priya's requester view shows the comment under Messages, and her thread shows the same words.

#### legal-activity.send-reply-to-channel.r.legal-may-ask-at-any-stage · Legal's message to the person who asked goes out at any stage of the request
**When** legal sends the person who asked a message with Message [Requester], at whatever stage the request has reached, **the system shall** post it into the joined channel thread, as well as showing it on their requester view.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-asks-during-negotiation: Given RQ-2140, in Negotiation, came from Priya's direct message with Clavia. When Sam uses Message Priya to send "Are these changes acceptable?". Then Clavia posts Sam's words in Priya's direct message, with no file; read back: Priya's requester view shows the message, and her direct message holds Sam's words and no file.

#### legal-activity.send-reply-to-channel.r.its-files-go-with-it · A file legal attaches to its message goes with it to the thread or conversation
**When** legal's comment that tags the requester, or a Message [Requester], goes out to the request's joined Slack thread or Teams conversation with files attached to it, **the system shall** post the files with the message, under it, as files of that app.
- Status: decided; answered: q.legal-activity-channel-legals-message-carries-a-file, q.legal-activity-channel-legals-file-on-every-source.
- Example legal-activity.send-reply-to-channel.x.sam-sends-priya-the-schedule: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam writes "@Requester please check the price schedule" in the comment box on RQ-2140, presses Attach, picks Price-schedule.pdf and posts it. Then Priya's thread gets one plain message from Clavia, "Sam from legal says: please check the price schedule", with Price-schedule.pdf under it as a Slack file; read back: the thread holds Price-schedule.pdf once, under Sam's words.
- Example legal-activity.send-reply-to-channel.x.sams-comment-with-no-file: Given RQ-2140 came from Priya's thread in #deal-acme; version 2 of the Acme NDA is on the request's Documents tab. When Sam posts "@Requester version 2 is ready for you" on RQ-2140 and attaches nothing. Then Priya's thread gets Sam from legal says: and his words, with no file; version 2 reaches her as a document listed on her requester view, and no update is posted for it; read back: the thread holds no file from Sam's comment.

#### legal-activity.send-reply-to-channel.r.what-happens-to-legals-file · Where a file legal attaches to its message is kept, and whether the requester view shows it
**When** legal attaches a file to a comment that tags the requester, or to a Message [Requester], **the system shall** keep it on that Activity line only, as the line's attachments, and show it with the message on the requester view, and **shall not** add it to the request's documents.
- Status: decided; answered: q.legal-activity-channel-where-legals-file-is-kept.
- Example legal-activity.send-reply-to-channel.x.sam-sends-priya-the-schedule: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam writes "@Requester please check the price schedule" in the comment box on RQ-2140, presses Attach, picks Price-schedule.pdf and posts it. Then Priya's thread gets one plain message from Clavia, "Sam from legal says: please check the price schedule", with Price-schedule.pdf under it as a Slack file; read back: the thread holds Price-schedule.pdf once, under Sam's words.

#### legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source · Tagging the requester sends one message out through the request's source
**When** legal posts an Activity comment that tags the requester — with @Requester, or by their name when they have an account — or uses Message [Requester], at any stage of the request, **the system shall** send the message out through the source the request came from: into the request's thread for Slack, into the request's conversation for Teams, and as a reply on the mail thread the request came from for Outlook or Gmail; and **shall** show the same message on the requester view.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-teams-request: Given RQ-2171, in Drafting, came from Omar's message in the Teams channel Partnerships; Omar has no account in the app. When Sam posts an Activity comment "@Requester is the start date still 1 March?" on RQ-2171. Then Clavia posts in the request's Teams conversation "Sam from legal says: is the start date still 1 March?"; read back: RQ-2171's requester view shows the comment under Messages, and the Teams conversation shows the same words once.
- Example legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request: Given RQ-2175 came from a mail Kim sent to legal's Gmail mailbox, with a supplier on Cc; Lee uses the app and logs in as lee@ourco.com. When Sam posts "@Kim Park @Lee Wong can you both confirm the notice address?" on RQ-2175. Then one reply-all goes on Kim's mail thread, to Kim and the supplier on the first mail, with lee@ourco.com added in CC; read back: the mail thread holds one reply from Clavia with Sam's words, and Kim's requester view shows the comment.

#### legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message · Other people tagged with the requester are tagged in the one message
**When** a comment tags the requester and other people, **the system shall** send one message only, and **shall** include each of the others in it: tagged in the message in the request's Slack thread or Teams conversation, and added in CC on the mail reply; only people who use the app can be tagged.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee: Given RQ-2140 came from Priya's thread in #deal-acme; Lee logs in as lee@ourco.com and Slack has a user with that address; Jo logs in as jo@ourco.com and Slack has none. When Sam posts "@Priya Shah @Lee Wong @Jo Diaz please check clause 7" on RQ-2140. Then one message goes into Priya's thread, tagging Priya and Lee, with Jo written as plain text; read back: the thread holds one message, from Sam of legal, with "@Priya Shah @Lee Wong Jo Diaz please check clause 7" as written, where only the first two are tags.
- Example legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request: Given RQ-2175 came from a mail Kim sent to legal's Gmail mailbox, with a supplier on Cc; Lee uses the app and logs in as lee@ourco.com. When Sam posts "@Kim Park @Lee Wong can you both confirm the notice address?" on RQ-2175. Then one reply-all goes on Kim's mail thread, to Kim and the supplier on the first mail, with lee@ourco.com added in CC; read back: the mail thread holds one reply from Clavia with Sam's words, and Kim's requester view shows the comment.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-is-matched-by-login-email · Each tagged person is found on the source by the email they log in to the app with
**When** the message is built, **the system shall** look up each tagged person on the request's source by the email address they log in to the app with, and by nothing else: a Slack or Teams user with that address is tagged, and on a mail reply that address is the one put in CC.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee: Given RQ-2140 came from Priya's thread in #deal-acme; Lee logs in as lee@ourco.com and Slack has a user with that address; Jo logs in as jo@ourco.com and Slack has none. When Sam posts "@Priya Shah @Lee Wong @Jo Diaz please check clause 7" on RQ-2140. Then one message goes into Priya's thread, tagging Priya and Lee, with Jo written as plain text; read back: the thread holds one message, from Sam of legal, with "@Priya Shah @Lee Wong Jo Diaz please check clause 7" as written, where only the first two are tags.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name · A tagged person the source has no user for is written as a plain name
**If** no user with a tagged person's login email is found on the source, **then the system shall** write that person's name in the message as plain text with no tag, and **shall** still send the message.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee: Given RQ-2140 came from Priya's thread in #deal-acme; Lee logs in as lee@ourco.com and Slack has a user with that address; Jo logs in as jo@ourco.com and Slack has none. When Sam posts "@Priya Shah @Lee Wong @Jo Diaz please check clause 7" on RQ-2140. Then one message goes into Priya's thread, tagging Priya and Lee, with Jo written as plain text; read back: the thread holds one message, from Sam of legal, with "@Priya Shah @Lee Wong Jo Diaz please check clause 7" as written, where only the first two are tags.

#### legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to · Who is on a tagged reply to a mail thread
**When** a tagged message goes out as a reply on the mail thread a request came from, **the system shall** send it reply-all, to everyone on the mail, as Clavia's own reply to a mail ask is, with the other people tagged added in CC.
- Status: decided; answered: q.legal-activity-channel-who-a-tagged-mail-reply-goes-to.
- Example legal-activity.send-reply-to-channel.x.sam-tags-the-requester-on-a-mail-request: Given RQ-2175 came from a mail Kim sent to legal's Gmail mailbox, with a supplier on Cc; Lee uses the app and logs in as lee@ourco.com. When Sam posts "@Kim Park @Lee Wong can you both confirm the notice address?" on RQ-2175. Then one reply-all goes on Kim's mail thread, to Kim and the supplier on the first mail, with lee@ourco.com added in CC; read back: the mail thread holds one reply from Clavia with Sam's words, and Kim's requester view shows the comment.

#### legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel · A tagged person found on Slack or Teams but not in the channel
**When** a tagged person has a Slack or Teams user with their login email but is not a member of the channel the request's thread is in, **the system shall** tag them anyway, invite nobody, and leave it to Slack or Teams what they see.
- Status: decided; answered: q.legal-activity-channel-a-tagged-person-outside-the-channel.
- Example legal-activity.send-reply-to-channel.x.lee-is-not-in-deal-acme: Given RQ-2140 came from Priya's thread in #deal-acme; Lee has a Slack user with his login email but is not in #deal-acme. When Sam posts "@Priya Shah @Lee Wong please check clause 7" on RQ-2140. Then the message goes into Priya's thread with Lee tagged, and Slack decides what Lee is shown; read back: the message tags Lee, and #deal-acme has gained no member.

#### legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester · Nothing a deal-team member who is not legal writes goes out
**When** a call in the name of a deal-team member who is not on the Legal side carries a comment that tags the requester, **the system shall** send nothing out through the request's source; only legal, legal members of the deal team among them, sends a tag of the requester out.
- Status: decided; answered: q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester.
- Example legal-activity.send-reply-to-channel.x.dana-on-the-deal-team-tags-priya: Given Dana is on RQ-2140's deal team and is not on the Legal side; RQ-2140 came from Priya's thread in #deal-acme. When Dana looks for a box to write "@Priya Shah can you send the order form?" on RQ-2140, and a call is made in her name that posts it. Then no screen Dana reaches offers a comment box or @Requester, and the call sends nothing into Priya's thread; read back: Priya's thread holds no message from Dana.

#### legal-activity.send-reply-to-channel.r.where-a-deal-team-member-tags-the-requester · A deal-team member who is not legal has nowhere to tag the requester
**When** a deal-team member who is not legal is in the app, **the system shall** offer them no comment box with a tag of the requester, and @Requester on no screen they reach; the requester view's Reply stays as it is.
- Status: decided; answered: q.legal-activity-channel-where-a-deal-team-member-tags-the-requester.
- Example legal-activity.send-reply-to-channel.x.dana-on-the-deal-team-tags-priya: Given Dana is on RQ-2140's deal team and is not on the Legal side; RQ-2140 came from Priya's thread in #deal-acme. When Dana looks for a box to write "@Priya Shah can you send the order form?" on RQ-2140, and a call is made in her name that posts it. Then no screen Dana reaches offers a comment box or @Requester, and the call sends nothing into Priya's thread; read back: Priya's thread holds no message from Dana.

#### legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread · A tag of the requester on a request with no outside thread
**When** the requester is tagged on a request made in the app, which has no outside thread, **the system shall** show the message as an update on that request in the app, on its requester view, and send nothing outside the app; on a request from any other source the message goes back to that source (legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source).
- Status: decided; answered: q.legal-activity-channel-a-request-with-no-outside-thread.
- Example legal-activity.send-reply-to-channel.x.a-request-made-in-the-app: Given RQ-2180 was made with New Request in the app by Ravi, so it has no channel thread. When Sam posts "@Requester which entity signs?" on RQ-2180. Then the comment shows as an update on RQ-2180 in the app, on Ravi's requester view under Messages; read back: no Slack, Teams or mail message is sent.

#### legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept · What is kept of a tagged person's Slack or Teams user
**When** a tagged person is looked up on the source, **the system shall** keep of that look-up only what engineering and the PM settle; the message itself stands on the source.
- Status: unknown; open: q.legal-activity-channel-is-a-tagged-persons-handle-kept.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-and-lee: Given RQ-2140 came from Priya's thread in #deal-acme; Lee logs in as lee@ourco.com and Slack has a user with that address; Jo logs in as jo@ourco.com and Slack has none. When Sam posts "@Priya Shah @Lee Wong @Jo Diaz please check clause 7" on RQ-2140. Then one message goes into Priya's thread, tagging Priya and Lee, with Jo written as plain text; read back: the thread holds one message, from Sam of legal, with "@Priya Shah @Lee Wong Jo Diaz please check clause 7" as written, where only the first two are tags.

#### legal-activity.send-reply-to-channel.r.a-comment-carries-no-document · Removed: a comment was words only, so nothing was attached when it went out
**When** a comment that tags the requester, or a Message [Requester], goes out through the request's source, **the system shall** send its words only, with nothing attached, because no document can be added to a comment or to a Message [Requester].
- Status: removed; answered: q.legal-activity-channel-a-comment-carries-no-document, q.legal-activity-channel-legals-message-carries-a-file.

#### legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares · Is legal's tagged message held to what Clavia may share in Slack
**When** legal's tagged message goes out through the source, **the system shall** send its words as legal wrote them, after the room is shown, as legal's own deliberate send, and **shall not** hold them to what Clavia says about a request (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).
- Status: decided; answered: q.legal-activity-channel-is-a-tagged-message-held-to-what-clavia-shares.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-about-the-cap: Given RQ-2140 came from Priya's thread in #deal-acme, where three people are not on the deal team. When Sam posts "@Priya Shah their cap is too low; can we live with 2x fees?" on RQ-2140. Then Sam's words go into the thread as written, after the room is shown, and are not swapped for the message to view it in Clavia; read back: the thread holds Sam's words once.

#### legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template · Legal's message to the requester is one plain email, in legal's words, signed with the lawyer's name and title
**When** legal's message to the requester, a comment that tags them or a Message [Requester], goes out on a request raised from a mail, **the system shall** send it as one plain email in the request's mail thread, with the subject as the requester sent it, legal's words as written, View Request ↗ and the sign-off Kind regards, then the lawyer's name and title, in place of the team name, and **shall** not email it again as an update.
- Status: decided; open: q.legal-activity-mail-where-a-lawyers-title-comes-from.
- Example legal-activity.send-reply-to-channel.x.sam-messages-kim-by-mail: Given RQ-2190, in Drafting, was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc. When Sam uses Message Kim to send "Which Kestrel company signs?". Then one plain email goes as a reply-all to Kim and Joe in the thread, with the subject as Kim sent it, Re: NDA for Kestrel, holding Sam's words "Which Kestrel company signs?" as written, View Request ↗, and Kind regards, Sam Lee and his title; no update email is sent for the same message; read back: the mail thread holds the one email, and Kim's requester view shows Sam's message under Messages.

#### legal-activity.send-reply-to-channel.r.a-comment-s-attachments-are-emailed-with-it · The files attached to legal's comment or message go with the email
**When** legal's comment that tags the requester, or a Message [Requester], goes out on a request raised from a mail with files attached to it, **the system shall** attach those files to the email in the request's mail thread.
- Status: decided; answered: q.legal-activity-mail-a-comment-carries-its-attachments, q.legal-activity-channel-legals-file-on-every-source.
- Example legal-activity.send-reply-to-channel.x.sam-attaches-the-schedule-for-kim: Given RQ-2190 was raised from Kim's mail to legal's Outlook mailbox. When Sam posts "@Requester please check the price schedule" with Price-schedule.pdf attached. Then the email to Kim carries Sam's words with Price-schedule.pdf attached (dec.2026-11-28.legals-file-goes-on-every-source); read back: the mail thread holds Sam's email with Price-schedule.pdf attached, once.

#### legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams · In Teams, a tag of the requester goes to the replies to the request's post, or to the requester's 1:1 chat with Clavia
**When** legal tags the requester, or uses Message [Requester], on a request raised from Teams, **the system shall** send the one message to the replies to the request's post, also for a request whose person started there and then filled in the form, or, for a request from a 1:1 chat or made straight from the Teams form, to the requester's 1:1 chat with Clavia; anybody tagged with the requester is tagged in it as legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message says.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-tags-priya-in-her-teams-chat: Given RQ-2301 came from Priya's Teams form; Lee Wong is in Teams with lee@ourco.com. When Sam posts an Activity comment on RQ-2301, "@Requester @Lee Wong can we use the 2024 template?". Then Priya's 1:1 chat with Clavia gets one message from Clavia, "Sam from legal says: @Priya Shah @Lee Wong can we use the 2024 template?", with Priya and Lee tagged in it; read back: Priya's requester view shows the message under Messages, and no channel holds it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Message from legal (kind.intake-mail-template.message-from-legal): the Message from legal kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.message-from-legal](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **empty-input**: [legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file](../part-4-requests/legal-activity/legal-intake-add-note.md) · Nothing to say, nothing written (today).
- **no-outside-thread**: [legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread](../part-4-requests/legal-activity/send-reply-to-channel.md) · A tag of the requester on a request with no outside thread (decided; answered: q.legal-activity-channel-a-request-with-no-outside-thread).
- **not-legal**: [legal-activity.send-reply-to-channel.r.a-deal-team-members-tag-of-the-requester](../part-4-requests/legal-activity/send-reply-to-channel.md) · Nothing a deal-team member who is not legal writes goes out (decided; answered: q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester).
- **outside**: [legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply addressed to the asker goes out to the joined thread (decided).
- **outside-must-not-hold**: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) · A note that does not @-mention the person who asked stays inside the request (decided).
- **outside-value**: [legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under](../part-4-requests/legal-activity/send-reply-to-channel.md) · The reply goes out as Clavia, with the lawyer's name carried in the text (decided; answered: q.legal-request-channel-whose-name-a-reply-goes-out-under).
- **part-done**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **read-cap**: n/a, it reads one request's thread map.
- **same-time**: [legal-activity.send-reply-to-channel.r.a-reply-is-sent-once](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply goes out once (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **server-check**: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).
- **tagged-not-found**: [legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name](../part-4-requests/legal-activity/send-reply-to-channel.md) · A tagged person the source has no user for is written as a plain name (decided).
- **time**: n/a, a reply goes out when it is written.
- **who-may**: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).
- **who-receives**: [legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to](../part-4-requests/legal-activity/send-reply-to-channel.md) · Who is on a tagged reply to a mail thread (decided; answered: q.legal-activity-channel-who-a-tagged-mail-reply-goes-to).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file](../part-4-requests/legal-activity/legal-intake-add-note.md) · Nothing to say, nothing written (today).
- [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).

## 10. Open questions on the way

- [q.legal-activity-channel-a-comment-carries-no-document](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): On 2026-11-21 you said "Attachments on the comment go with it.", and the book sends a comment's files out with it. On 2026-11-23 you said no one can add a document in a comment, so legal never sends documents in a comment. The prototype's comment box has an Attach button, and Message [Requester] does the same as a tag. Which stands, and does the Attach button go? If no answer: wait.
- [q.legal-activity-channel-a-deal-team-members-tag-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Your 2026-11-23 words say anyone on the legal or deal team can tag people in an Activity comment, and that tagging the requester sends the message out through the request's source. Every earlier ruling that sends a line out names legal - the 2026-11-21 answer that "legal posts" a comment that @-mentions the person who asked, the room confirm shown to "somebody in legal", and who may send a reply out. A deal-team member who is not legal sending a message into the requester's Slack thread, Teams conversation or mail is a new permission. Does their tag of the requester go out? If no answer: wait.
- [q.legal-activity-channel-a-note-naming-the-asker-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Legal's posts from the Activity box are always internal notes (Apoorva Ankit, 2026-11-04), and on 2026-11-19 she ruled that a note stays inside the request and never leaves it - only a reply somebody addresses to the asker travels out to the channel. Nishtha Sharma's request says an Activity comment that @-mentions the requester is one of two ways legal asks them something, and goes to their Slack thread as well as their requester view. Does a note that @-mentions the person who asked go out to their thread? If no answer: wait.
- [q.legal-activity-channel-a-request-with-no-outside-thread](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Your words say the tag goes out through Slack, Teams, Outlook, Gmail "or any other source". A request made with New Request in the app has no outside thread, and Jira, ServiceNow and Salesforce are out of scope for Intake part 2. What does a tag of the requester do on those? If no answer: wait.
- [q.legal-activity-channel-a-tagged-person-outside-the-channel](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): A person tagged with the requester has a Slack or Teams user with their login email, but is not in the channel the request's thread is in. A Slack tag of a non-member reaches nobody until they are invited. What happens? If no answer: wait.
- [q.legal-activity-channel-is-a-tagged-message-held-to-what-clavia-shares](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Your first 2026-11-23 request sends legal's tagged comment out through the request's source; a comment carries words only. Your second says confidential information for an intake request never leaves the app, in channels and in direct messages, and Clavia says in Slack only what the request's requester view shows. Is legal's own tagged message bound by the second? If no answer: wait.
- [q.legal-activity-channel-is-a-tagged-persons-handle-kept](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, open): To tag a person on Slack or Teams, their login email is looked up there and their user id comes back. Is that user id kept anywhere, and for how long? It is personal data and a new stored value. If no answer: wait.
- [q.legal-activity-channel-legals-file-on-every-source](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Once legal's message to the requester carries a file in Slack, does the file go with it on the other sources too: the Teams conversation, and the reply on the Outlook or Gmail thread? On 2026-11-24 Aashima Chopra kept mail at words only. If no answer: wait.
- [q.legal-activity-channel-legals-message-carries-a-file](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): The Slack doc you named on 2026-11-28 shows legal's message to the requester as "Message from Grace Coleman" and the text, with any file legal attached under it as a Slack file. On 2026-11-23 you ruled that a comment carries no document and the Attach button goes. Which holds? If no answer: wait.
- [q.legal-activity-channel-where-a-deal-team-member-tags-the-requester](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): You said on 2026-11-23 that a deal-team member who is not legal may tag the requester in a comment, and it goes out the same as legal's. A Non-Legal member reaches no request page today: their one box is Reply on the requester view, which has no tag picker and no @Requester. Where do they write that comment? If no answer: wait.
- [q.legal-activity-channel-where-legals-file-is-kept](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Since 2026-11-28 legal can attach a file to a comment that tags the requester, or to a Message [Requester], and it goes out with the message. Where does the app keep that file, and does the requester view show it? Today a document reaches the requester only as one of the request's own documents. If no answer: wait.
- [q.legal-activity-channel-who-a-tagged-mail-reply-goes-to](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): A request came from a mail, and legal tags the requester and others. Your words say it is "a reply on the email thread" with the others "in CC". Does the reply also go to the other people on the first mail, some of whom may be outside the company? Clavia's own reply to a mail ask goes to everyone on it, as reply-all (2026-11-21). If no answer: wait.
- [q.legal-activity-mail-a-comment-carries-its-attachments](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Aashima Chopra's 2026-11-24 request says attachments on legal's comment, or on a Message [Requester], go with it to the requester's mail thread. Nishtha Sharma ruled on 2026-11-23 that a comment carries no document, and the Attach button goes from the comment box and from Message [Requester]. Which holds, and does the Attach button come back? If no answer: wait.
- [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, open): Legal's reply is written on the request, and the channel refuses it, does not answer, answers late, or throws. What does the line show, who is told (also when the request has no assignee), and how does a sent mark on the line stop a second post, including when a post takes longer than the 60 s claim? The sent mark is a new stored value on the line, and a Clavia note that names the asker and the person told is a new history line. Answered in part on Atlas LB-953 on 2026-11-21 by Apoorva Ankit, "2> A": a failed post shows "Not sent to Slack" with Try again, and the assignee is told. That answer must be saved with pm-loop's save_answer.py before it counts. It does not say who is told when nobody is assigned, nor the no-answer state; engineering still settles the sent mark's stored shape and the claim length. What happens to a message already posted outside when the request is deleted is a question of its own, not this one. If no answer: wait.
- [q.legal-request-channel-whose-name-a-reply-goes-out-under](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): A reply from legal goes out into Slack, Teams or a mail. Under whose name? The app posts as itself; a lawyer's own name needs that lawyer's own connection. If no answer: wait.
- [q.legal-activity-mail-where-a-lawyers-title-comes-from](../part-4-requests/legal-activity/send-reply-to-channel.md) (two-way door, open): Since 2026-12-01 an email a lawyer writes signs off with their name and title. The book stores no job title for a person. Where does the title come from? If no answer: the job title on the person's platform user, left out when it has none.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
