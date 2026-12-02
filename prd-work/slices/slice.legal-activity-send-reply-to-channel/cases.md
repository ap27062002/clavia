---
id: cases.legal-activity-send-reply-to-channel
kind: cases
slice: slice.legal-activity-send-reply-to-channel
change: chg.2026-11-27.legal-activity-send-reply-to-channel
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.legal-activity-send-reply-to-channel

## 1. What changes
the composer shows no room before legal's reply goes out, and the send it starts follows the book only in part

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-add-note | legal-activity | domain | chg names legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | yes |
| legal-activity.send-reply-to-channel | legal-activity | domain | chg names legal-activity.send-reply-to-channel | yes |
| legal-request.delete | legal-request | delete | a delete takes the thread and the line's sent mark (msg.sentId), while the message the send posted outside stays; added in S3 for q.legal-activity-send-reply-erase-what-went-out | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | after the change the request still keeps every line and gains the new one; the send only reads the request and, on a failed post, adds one more Clavia note line on it, so nothing on the request is changed or removed | none | two-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "Map note = [requestId: str(rq.id)" |
| legal-activity.legal-intake-add-note~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | the change does not touch this link: the new line still takes its own copy of the writer, the confirm press comes from that same writer, and the failure note the send writes is Clavia with no person copied into who; see legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | none | two-way | see legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-activity.legal-intake-add-note~legal-activity.l.document | ripple | legal-activity.l.document | keep | keep | the send never reads ref.docId, and after the change it also stops adding the file names and link to the words, so the document is not touched and nothing of it goes out; see legal-activity.send-reply-to-channel.r.a-comment-carries-no-document | none | two-way | see legal-activity.send-reply-to-channel.r.a-comment-carries-no-document |
| legal-request.delete~legal-activity.f.msg | ripple | legal-activity.f.msg | see legal-request.delete~legal-activity.l.request (cascade) | unknown | the delete cascades the line and its msg, which holds the sentId of the message the send posted into Slack, Teams or the mail; the posted message is a link hidden in stored data that the cascade does not reach; whether the delete reads the sentId first and calls Slack or Teams to remove the post, tells legal what stays outside, or does nothing waits on q.legal-activity-send-reply-erase-what-went-out | q.legal-activity-send-reply-erase-what-went-out | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "if (ok) { st.sentAt = now; st.sentId = str(r.id) }" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | the reply line still copies who, what, to, rule and mentions as the book says; the change adds a send whose failed post writes a Clavia note that copies the asker's name into what and the assignee's id and name into mentions, which waits on o.01; and whether the room confirm (with the names of people outside the deal team) is kept on the line is not in the book | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out; q.legal-activity-send-reply-room-confirm-kept | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "mentions: assignee ? [[userId: assignee" |
| legal-activity.legal-intake-add-note~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | copy | the request's thread still gains one line per write, copying the fields the book names; the change adds the send's failure note, which copies the submitter's name and the assignee's name into that thread, and whether that note stands is the open o.01 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "'Your reply to ' + (str(asMap(pr.submitter).name)" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal | other | legal-activity.send-reply-to-channel.k.server-check | see legal-activity.send-reply-to-channel.k.who-may | block | the send's who_may is lawyer and legal admin, so the send itself refuses a caller who is not on the Legal side, posts nothing into the thread and leaves the written line on the request; today any signed-in Add Note caller gets through (t.14), so who may send changes on the server | q.legal-activity-send-reply-who-may-on-the-server | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "boolean fromNote = parent ==" |
| legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people | other | legal-activity.send-reply-to-channel.k.who-may | see legal-activity.send-reply-to-channel.k.who-may | block | the send and the room reader use one test of legal only (lawyer or legal admin, the send's who_may), so the room reader's branch that also lets in the request's assignee who is not legal is dropped, and nobody can post without being let see the room; whether the chat-share Admin role and tenant admins count as legal is out of slice: slice.legal-request-side-and-level-access, and this row changes who may send | q.legal-activity-send-reply-who-may-on-the-server | one-way | be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "Only legal can see who is in the room." |
| legal-activity.send-reply-to-channel.k.sent-with-no-composer | other | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | see legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | block | a reply with a to that reaches Add Note from Clavia's chat, the Upload v<n> Comment or a direct call, with no room shown, posts nothing into the thread and stays on the request; a caller's roomConfirmed flag (o.03) is not taken as proof the room was shown | q.legal-activity-send-reply-confirm-held-on-server | one-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "Send it into the thread" |
| legal-activity.legal-intake-add-note.k.room-changes-before-the-post | other | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | see legal-activity.send-reply-to-channel.k.time | block | the send reads the room again just before it posts; when somebody outside the deal team is there who was not in the room legal confirmed, it posts nothing and the composer shows the new room for a new confirm | q.legal-activity-send-reply-confirm-held-on-server | one-way | see legal-activity.legal-intake-add-note.x.a-room-with-an-outsider |
| legal-activity.legal-intake-add-note.k.a-room-past-the-first-50 | other | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | see legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | block | the decided rule asks for the count and every name, so the reader reads every page of members and sorts all of them, and a member it did not sort counts as outside, so the confirm is asked before the post; today three limits cut the room: Slack Room Members reads one page (limit 200, no cursor), sorts ids.take(50), and Channel Room keeps us.take(50) (hp.slack-room-reads-one-page-and-sorts-50) | none | two-way | be:entities/WORKFLOW_DEFINITION/6b018d584116f0432c09607c_7.json "ids.take(50)" |
| legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read | other | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | see legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | unknown | when Slack will not list the members the reader answers show no warning, so the reply would go out in the one case where nobody knows who is there; whether the composer then asks for the confirm or refuses the post is not in the book (q.legal-request-channel-who-is-in-the-room covers how a room is read, not this) | q.legal-activity-send-reply-unread-room | one-way | be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "who is there could not be read; show no warning" |
| legal-activity.send-reply-to-channel.k.two-runs-on-one-line | other | legal-activity.send-reply-to-channel.r.a-reply-is-sent-once | see legal-activity.send-reply-to-channel.r.a-reply-is-sent-once | block | a second run of a line that one run has claimed or posted posts nothing, held by a sent mark the run checks under its own claim token before it posts; the mark is the stored shape o.01 waits on, and today the token is never read back and the mark clears the claim | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "at: now, claimedUntil: 0" |
| legal-activity.send-reply-to-channel.k.no-answer-then-try-again | other | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so | see legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so | unknown | a post the channel took but answered late is marked failed, and Try again would post it twice, while a thrown failure leaves the line sending with nobody told; how a not-sent line is marked and tried again is the open o.01 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "The channel did not answer." |
| legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words | other | legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under | see legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under | block | legal's words go to Slack as legal wrote them (legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares) but with @channel, @here and <!channel> escaped so they ping nobody, the same as the Gmail path already escapes; the send's own <@U...> tags of other people still work with link_names off (legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message); today link_names is on, which pings every member of a channel legal confirmed | q.legal-activity-send-reply-mass-mention | one-way | be:entities/WORKFLOW_DEFINITION/6b016d7a4116f0432c093cc1_2.json "link_names" |
| legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app | other | legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out | see legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out | unknown | the decided rule sends an Activity comment that @-mentions the asker into their thread, but the comment is an internal note with no to, which both Add Note and the send shut out; whether the line stays an internal note shown to the asker by the mention, and how a tag of a requester with no account is stored, are both open | q.legal-activity-send-reply-a-note-naming-the-asker-is-shown; q.legal-activity-how-a-requester-tag-is-stored | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "A note stays inside the request." |
| legal-activity.send-reply-to-channel.k.which-lines-go-out | other | legal-activity.send-reply-to-channel.r.a-note-never-goes-out | see legal-activity.send-reply-to-channel.r.a-note-never-goes-out | block | only legal's Message [Requester] line and a comment that @-mentions the asker go out; the asker's own Send Answer line, an answer to a line (replyTo) and a line that came in from the channel post nothing; the add-note rule says every reply goes out while the feature scope says only legal's reply to the asker, so the book and code disagree here; and a Message [Requester] goes out only when its to is the request's asker, else it posts nothing and stays on the request | q.legal-activity-send-reply-which-lines-go-out | one-way | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "!str(lp.to)" |
| legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread | other | legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template | see legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template | unknown | the template puts the request number in the subject while today the reply keeps the thread's subject with Re:, so mail threads already open when the template lands could split in the asker's mail app; which subject an open thread gets is not in the book | q.legal-activity-send-reply-mail-subject-in-open-threads | one-way | be:entities/WORKFLOW_DEFINITION/6b01fc674116f0432c0983f3_2.json "'Re: ' + subject" |
| legal-activity.send-reply-to-channel.k.a-request-joined-to-two-threads | other | legal-request.join-channel-ask.r.the-asker-is-told-of-the-join | see legal-request.join-channel-ask.r.the-asker-is-told-of-the-join | keep | the send posts into one thread but a request can hold two joined threads, even of two sources, and a lift-out moves one away; which thread gets the reply is settled by the person's decision dec.2026-11-21.the-thread-map-holds-a-list-of-threads (the one the asker last wrote in), and the room shown is that thread's room, since the room rule reads the channel the reply goes to | q.legal-request-channel-where-a-second-thread-is-kept | one-way | see legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request |
| legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone | other | legal-activity.l.request | see legal-activity.send-reply-to-channel.k.deleted-link | block | a Try again on a request that was deleted, or on a thread whose connection is gone, posts nothing and the line, if it is still there, stays marked not sent with the reason; what a request delete does to the message already posted outside waits on q.legal-activity-send-reply-erase-what-went-out; how the not-sent mark and the retry work is the open o.01 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out; q.legal-activity-send-reply-erase-what-went-out | one-way | see legal-activity.keep.with-request |
| legal-activity.legal-intake-add-note.k.screen-words-after-the-send | other | legal-activity.legal-intake-add-note.t.send-the-reply | see legal-activity.legal-intake-add-note.t.send-the-reply | clear | on a request joined to a channel thread the composer's Nothing is sent line and the Recorded toast are taken out, and the screen follows the new legal-activity.legal-intake-add-note.t.send-the-reply words in chg.md: a reply to the asker is written on the request and then goes out to their thread after the composer has said so and shown who is in the room, while the Nothing is sent line and the Recorded toast stay only on a request with no thread; legal-activity.legal-intake-add-note.k.outside now points at legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked; the screen reads the send's answer so a sent reply and a not-sent one read differently, and what a not-sent reply shows waits on o.01 (q.legal-request-channel-a-reply-from-legal-that-did-not-go-out); t.send-answer keeps its words | none | two-way | fe:clavia/intake/RequestPage.tsx "Nothing is sent: no email, and no message in" |
| legal-activity.send-reply-to-channel.k.lines-written-before-the-send | other | legal-activity.send-reply-to-channel.r.a-reply-is-sent-once | see legal-activity.send-reply-to-channel.r.a-reply-is-sent-once | block | the send posts only the line Add Note has just written, or a line the person tries again by hand, and never a line written before the send was on or one with no sent mark; how an old line left sending is marked is the open o.01, and q.legal-activity-notes-before-lb-318-reach-the-named settles only what the requester view shows, not the thread. Decided: dec.2026-11-19.old-notes-reach-the-people-they-name. | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out; q.legal-activity-notes-before-lb-318-reach-the-named | one-way | see legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names |
| legal-activity.legal-intake-add-note.k.who-counts-as-inside | other | legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | see legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | keep | the room reader counts the asker, the deal team and any person in legal as inside, while the decided room rule asks for the confirm when anybody is outside the request's deal team, so a lawyer not on the deal team would ask for no confirm; the PM answered on Atlas LB-953 on 2026-11-21 ("1 > A": the asker, the deal team and everyone in legal), which no book question carries yet, and S3 will save it in answers.md | q.legal-activity-send-reply-who-counts-as-inside | one-way | be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "'deal team' : (us.any { str(it.legal)" |

## 8. Questions
```question
id: q.legal-activity-send-reply-room-confirm-kept
blocks: [legal-activity.legal-intake-add-note~legal-activity.history.thread]
ask: When legal sees who is in the room and presses confirm because somebody there is outside the deal team, is that confirm kept on the reply line, and with what?
options: [the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names; the reply line keeps the confirm and the names of the people outside the deal team; nothing is kept, the confirm only lets the send go]
recommended: the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-which-joined-thread
blocks: [legal-activity.send-reply-to-channel.k.a-request-joined-to-two-threads]
ask: A request can be joined to a second ask's thread, even from another source (a Slack ask joined by a mail), and Lift out moves that thread to a new request. When legal replies to the asker on a request joined to two threads, which thread does the reply go to, and whose room is shown before it goes?
options: [the thread of the asker the reply is addressed to, the first thread when both are theirs, and the room of that thread only; every joined thread, with each room shown and one confirm for all; only the first thread the request was raised from, and its room]
recommended: the thread of the asker the reply is addressed to, the first thread when both are theirs, and the room of that thread only
default_if_no_answer: wait
door: one-way
who: product owner
status: answered
answer: withdrawn by S3 - settled by the person's book decision dec.2026-11-21.the-thread-map-holds-a-list-of-threads (Nishtha Sharma, 2026-11-21), pm:answers.md "legal's reply goes to the one the asker last wrote in"; the row now names q.legal-request-channel-where-a-second-thread-is-kept
```

```question
id: q.legal-activity-send-reply-who-may-on-the-server
blocks: [legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people]
ask: Today any signed-in user who calls Add Note with a reply and a to gets it posted into the asker's thread as legal, and the room reader lets in legal and also the request's assignee who is not legal. Who may send legal's reply out, and where is that checked?
options: [the send and the room reader both let in legal only (lawyer or legal admin), dropping the room reader's assignee branch; anybody else's line stays on the request and nothing is posted | Add Note refuses a reply with a to from anybody who is not legal, so no line is written | legal and the request's assignee who is not legal may both see the room and send | keep today: any signed-in caller of Add Note sends]
recommended: the send and the room reader both let in legal only (lawyer or legal admin), dropping the room reader's assignee branch; anybody else's line stays on the request and nothing is posted
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-confirm-held-on-server
blocks: [legal-activity.send-reply-to-channel.k.sent-with-no-composer, legal-activity.legal-intake-add-note.k.room-changes-before-the-post]
ask: The room confirm happens in the composer, but Clavia's chat, the Upload Comment and a direct call reach Add Note with no composer, and the room can change between the read and the post. How does the server know the room was shown and confirmed?
options: [the send reads the room again itself and posts only when the room holds nobody outside the deal team, or the same outsiders legal confirmed; a line from any other way in is written but not sent | trust a roomConfirmed flag the caller sends (QA today) | only the Message composer may start a send; every other way in never sends, and the room is not read again]
recommended: the send reads the room again itself and posts only when the room holds nobody outside the deal team, or the same outsiders legal confirmed; a line from any other way in is written but not sent
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-unread-room
blocks: [legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read]
ask: Slack sometimes will not list a channel's members (the bot is not in a private channel, a scope is missing, no answer). What does the composer do before legal's reply goes out?
options: [show that who is in the room could not be read, and ask for the confirm press | refuse to send until the room can be read, and the line stays on the request | send with no warning (the reader today)]
recommended: show that who is in the room could not be read, and ask for the confirm press
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-mass-mention
blocks: [legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words]
ask: Legal's words go to Slack with mass mentions turned on, so @channel or @here in a reply pings everyone in the channel. Should it? Escaping them still keeps the decided rule that the words go out as legal wrote them (legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares).
options: [post the words as plain text, so @channel, @here and <!channel> ping nobody | keep them as typed, so a mass mention pings the channel | refuse a reply that holds a mass mention, and say why]
recommended: post the words as plain text, so @channel, @here and <!channel> ping nobody
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-a-note-naming-the-asker-is-shown
blocks: [legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app]
ask: An Activity comment that @-mentions the asker goes to their thread, but today it is an internal note. When it goes out, what is the line on the request?
options: [it stays a note, held inside legal except that the asker sees it by their mention (as LB-318 does), and the send takes a note whose mentions hold the asker | it is written as a message to the requester (internal false), the same as Message [Requester] | only Message [Requester] goes out, and a comment that tags the asker stays inside the app]
recommended: it stays a note, held inside legal except that the asker sees it by their mention (as LB-318 does), and the send takes a note whose mentions hold the asker
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-which-lines-go-out
blocks: [legal-activity.send-reply-to-channel.k.which-lines-go-out]
ask: The add-note rule says every posted reply goes into the thread; the feature scope says only legal's reply to the asker. Which lines go out?
options: [only legal's Message [Requester] and a comment that @-mentions the asker; the asker's own lines, an answer to a line and a line that came in from the channel never go out | every reply with a to, whoever wrote it | every reply, as the add-note rule reads today]
recommended: only legal's Message [Requester] and a comment that @-mentions the asker; the asker's own lines, an answer to a line and a line that came in from the channel never go out
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-mail-subject-in-open-threads
blocks: [legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread]
ask: The message-from-legal template puts the request number in the subject, but a reply today keeps the mail thread's subject with Re:. A changed subject can split an open thread in the asker's mail app. Which subject does a reply in a thread already open get?
options: [a thread already open keeps its own subject with Re:, and the request number goes in the body; a new thread uses the template's subject | every reply uses the template's subject with the request number, open threads too | every reply keeps the thread's subject with Re:, and the template's subject is never used]
recommended: a thread already open keeps its own subject with Re:, and the request number goes in the body; a new thread uses the template's subject
default_if_no_answer: wait
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.legal-activity-send-reply-who-counts-as-inside
blocks: [legal-activity.legal-intake-add-note.k.who-counts-as-inside]
ask: Who counts as inside, so that no confirm is needed?
options: [the asker, the deal team and everyone in legal | the asker and the deal team only | only the people on the request's deal team list]
recommended: the asker, the deal team and everyone in legal
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
