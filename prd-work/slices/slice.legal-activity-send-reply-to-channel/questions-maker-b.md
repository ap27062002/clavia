---
slice: slice.legal-activity-send-reply-to-channel
kind: questions
made_by: make-decisions
date: 2026-11-27
---

# Questions for the person: slice.legal-activity-send-reply-to-channel

maker-b: 7 one-way questions. They block 4 cases.md rows and 7 hard parts. Until each is answered, nothing runs on a default: the send keeps what the book says today, and the rows that wait stay as they are.

q.legal-activity-notes-before-lb-318-reach-the-named is not asked here: a person's book decision already answers it (dec.2026-11-19.old-notes-reach-the-people-they-name). Its one row, legal-activity.send-reply-to-channel.k.lines-written-before-the-send, also names maker-a's open q.legal-request-channel-a-reply-from-legal-that-did-not-go-out, so it gets no row_answer.

Two of these were answered by the PM on Atlas LB-953 on 2026-11-21 (Apoorva Ankit, replying to Naman Kumar's 4 questions). That answer is not yet a PM answer row, so the questions stay open here until pm-loop's `save_answer.py` saves it:
- q.legal-activity-send-reply-who-counts-as-inside: "1 > A", which is option 1 here.
- q.legal-request-channel-who-is-in-the-room: "3> A" (Teams: add a Microsoft Teams connection so the warning lists names) and "4> B" (mail: reply-all, everyone on To and Cc in the warning) answer the Teams and mail parts of option 1. They do not say when the list is read or how a member is matched to the deal team.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-activity-send-reply-who-counts-as-inside | legal-activity.legal-intake-add-note.k.who-counts-as-inside | the asker, the deal team and everyone in legal | wait |
| 1 | q.legal-request-channel-who-is-in-the-room | hp.room-lookups-misplace-insiders, hp.what-the-room-is-per-source | read each time the composer opens; mail room is To and Cc | wait |
| 1 | q.legal-activity-send-reply-which-lines-go-out | legal-activity.send-reply-to-channel.k.which-lines-go-out | only legal's Message [Requester] and a comment that @-mentions the asker | wait |
| 1 | q.legal-activity-send-reply-which-joined-thread | legal-activity.send-reply-to-channel.k.a-request-joined-to-two-threads | the request's own first thread, and its room only | wait |
| 1 | q.legal-activity-send-reply-mail-subject-in-open-threads | legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread | an open thread keeps its own subject with Re: | wait |
| 2 | q.legal-activity-channel-an-update-posted-once | hp.update-post-resends-or-skips-the-room | one shared sent mark; a failed update shows Not sent with Try again | wait |
| 2 | q.legal-activity-channel-is-a-tagged-persons-handle-kept | hp.tagged-persons-handle-kept | nothing is kept | wait |

## q.legal-activity-send-reply-who-counts-as-inside

PM answer given on Atlas, not saved yet: Apoorva Ankit on LB-953, 2026-11-21, "1 > A" to Naman Kumar's question "Who counts as "inside", so that no confirm is needed?", where A was "The asker, the deal team and everyone in legal". To save it: `python3 .claude/skills/pm-loop/scripts/save_answer.py --book prd --pm prd-work/pm --id q.legal-activity-send-reply-who-counts-as-inside --pick 1 --who "Apoorva Ankit" --date 2026-11-21`. Then the decision page is written from that row, not by this maker.

```question
id: q.legal-activity-send-reply-who-counts-as-inside
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.legal-intake-add-note.k.who-counts-as-inside]
ask: Before legal's reply goes out to a channel, a confirm is asked when anybody in the room is outside. Who counts as inside, so that no confirm is needed?
options: [the asker, the deal team and everyone in legal | the asker and the deal team only | only the people on the request's deal team list]
recommended: the asker, the deal team and everyone in legal
default_if_no_answer: wait
reference: pm:answers.md "a count and the names every time, and a confirm that has to be pressed when anybody in the room is outside the deal team"
reference_option: the asker and the deal team only
differs_from_reference: the answers.md row names the deal team only, but the PM's newer answer on Atlas LB-953 (2026-11-21, "1 > A") counts everyone in legal as inside, the code does so too, and a lawyer of the company is inside legal privilege
door: one-way
door_tests:
- stored data: no, who is inside is worked out at the read and nothing new is kept by this choice
- people part way: no, a reply already sent stays sent; the choice reaches only the next reply
- deletes data: no, nothing is removed
- sends to real people: yes, under option 1 legal's words go into a channel holding a lawyer who is not on the deal team with no confirm pressed
- money: no, nothing is charged
- law or privacy: yes, it decides which people may read legal's words about a deal without legal confirming it
- permissions: yes, it decides whose presence needs no confirm, which is a who-may rule on the send
blocks: [legal-activity.legal-intake-add-note.k.who-counts-as-inside]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam (lawyer) replies to Priya on RQ-1 from #deal-acme. In the room: Priya (asker), Dev (deal team), and Lia, a lawyer who is not on RQ-1's deal team. Does Lia's presence make Sam press confirm?

### 2. Who is hurt, and how many
Every lawyer who replies on a channel request, and every person in that channel. A confirm asked too often trains legal to press through it; one not asked lets an outsider read unseen. Count: unknown, count on the tenant the channel requests whose room holds a legal user not on the deal team.

### 3. What the reference product does
The PM is the reference. pm:answers.md "a count and the names every time, and a confirm that has to be pressed when anybody in the room is outside the deal team". That row names the deal team only, so its option is "the asker and the deal team only". The newer PM answer on Atlas LB-953 (2026-11-21, "1 > A") widens inside to everyone in legal. That answer is not yet a row in answers.md.

### 4. What our code does today
The room reader already counts legal as inside: be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "'deal team' : (us.any { str(it.legal)". The decided book rule legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room says outside the deal team. So the book and code differ.

### 5. Options
1. The asker, the deal team and everyone in legal (code today, the Atlas answer). 2. The asker and the deal team only (the answers.md row). 3. Only the deal team list, so even the asker counts as outside.

### 6. Cost to people part way through
No reply already sent changes. A lawyer with a reply open in the composer gets the confirm or not by the rule in force when the room is read.

### 7. Data shape and undo
Nothing new is stored. Changing the rule later changes only later replies. But a reply posted without a confirm cannot be taken back from Slack.

### 8. Law and privacy
GDPR Art. 5(1)(f) (confidentiality): legal's words about a deal reach a lawyer of the same company, inside the legal function. Legal privilege is kept inside legal. No marketing law applies: the message is not marketing.

### 9. Pick and why
Option 1. The PM chose it on Atlas, the code does it, and a lawyer of the company is inside privilege. Pre-mortem: a legal admin from another business unit sits in a deal channel and reads a reply nobody confirmed. Guard: the composer still lists every name, so legal sees Lia before pressing Post.

### 10. Proof that it works
Given RQ-1 from the QA test channel #lbqa-room, whose members are the asker vinayreq, a deal-team user and a legal user not on the deal team, and nobody else
When the lawyer writes a reply to the asker in the Message composer
Then the composer lists 2 others and asks for no confirm, and the reply is in the thread after one press

## q.legal-request-channel-who-is-in-the-room

PM answers given on Atlas, not saved yet: Apoorva Ankit on LB-953, 2026-11-21, "3> A" ("Add that connection so the warning lists names", for Teams) and "4> B" ("Reply-all, listing everyone on To and Cc in the warning", for mail). They settle the Teams and mail parts of option 1. The read time and the matching by address are not in her answer, so the person confirms the whole option when saving it.

```question
id: q.legal-request-channel-who-is-in-the-room
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.room-lookups-misplace-insiders, hp.what-the-room-is-per-source]
ask: Before legal's reply goes out, legal is shown who else is in the room. How is that list read, and what is the room for a Slack channel, a Teams post, a direct message and a mail?
options: [the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed | the list is read once, when the request is raised, and kept on the request | the count only is read, and names are not]
recommended: the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed
default_if_no_answer: wait
reference: pm:answers.md "Legal is shown who else is in that channel before the reply goes"
reference_option: the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed
door: one-way
door_tests:
- stored data: yes, option 2 stores the names and addresses of the channel's members on the request, a new stored shape
- people part way: no, a reply already sent is not read again; the list is read for the next reply only
- deletes data: no, nothing is removed
- sends to real people: no, who the mail reply goes to is already decided (dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail, reply-all); this question only lists those people
- money: no, nothing is charged
- law or privacy: yes, the names and login emails of everyone in a channel are read from Slack or Teams and shown to legal, which is personal data of people who never used the app
- permissions: no, who may see the room is q.legal-activity-send-reply-who-may-on-the-server (maker-a)
blocks: [hp.room-lookups-misplace-insiders, hp.what-the-room-is-per-source]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam replies to Priya on three requests: RQ-1 from #deal-acme (Slack), RQ-2 from a Teams post, RQ-3 from a mail with Ken on Cc. What list does the composer show for each before Post? Covers hp.room-lookups-misplace-insiders and hp.what-the-room-is-per-source.

### 2. Who is hurt, and how many
Every person in a room is named to legal. A wrong list hurts the asker's colleagues (an insider shown as outside makes a needless confirm) or the company (an outsider missed). Today a room read makes up to 50 Slack lookups and keeps 50 users (hp.room-lookups-misplace-insiders). Count: unknown, count on the tenant the requests per source.

### 3. What the reference product does
pm:answers.md "Legal is shown who else is in that channel before the reply goes". For mail: pm:answers.md "everyone on the mail, as reply-all", so the mail room is To and Cc. On Atlas LB-953 (2026-11-21) the PM chose a Microsoft Teams connection so the Teams warning lists names ("3> A") and reply-all with everyone on To and Cc in the warning ("4> B"). No PM page says when the list is read, or how a member is matched.

### 4. What our code does today
Slack Room Members reads one page and sorts the first 50: be:entities/WORKFLOW_DEFINITION/6b018d584116f0432c09607c_7.json "ids.take(50)". The room is not read for other sources: be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "Who is in the room is not built for". The Gmail reply goes to the first sender only (today.md t.17).

### 5. Options
1. Read live from Slack or Teams each time the composer opens, matched by login email; DM has nobody else; mail is To and Cc (the reference and the Atlas answers). 2. Read once at raise, kept on the request. 3. Count only, no names.

### 6. Cost to people part way through
Requests already open: option 1 reads their room the next time legal replies, so a member who joined the channel later is shown. Option 2 shows the room as it was at raise, so a person who joined since is missed for every request already open.

### 7. Data shape and undo
Option 1 keeps nothing; it can be dropped later with no loss. Option 2 adds a stored list of names and emails to every request, which must then be erased too. Option 3 keeps nothing but breaks the decided rule, which asks for names.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation) favours reading live and keeping nothing. Art. 14 (data not got from the person): channel members never gave the app their data, so a stored list would need a notice. No marketing law applies.

### 9. Pick and why
Option 1. It is the PM's way, keeps no personal data, and matches the reply-all rule already decided. Pre-mortem: a big channel (250 members) makes the composer wait, or a deal-team member with two accounts on one email is shown as outside. Guard: proof rows for a room past 50 (hp.slack-room-reads-one-page-and-sorts-50) and for a member with two users.

### 10. Proof that it works
Given RQ-3 from a mail in the QA test mailbox sent by the test asker with one test address on Cc and the app's own mailbox on To
When the lawyer opens the Message composer on RQ-3
Then the room lists exactly the test asker's Cc address as the one other person, and the app's mailbox is not listed

## q.legal-activity-send-reply-which-lines-go-out

```question
id: q.legal-activity-send-reply-which-lines-go-out
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.which-lines-go-out, hp.which-lines-go-out-and-where]
ask: The add-note rule says every posted reply goes into the thread; the feature scope says only legal's reply to the asker. Which lines go out?
options: [only legal's Message [Requester] and a comment that @-mentions the asker; the asker's own lines, an answer to a line and a line that came in from the channel never go out | every reply with a to, whoever wrote it | every reply, as the add-note rule reads today]
recommended: only legal's Message [Requester] and a comment that @-mentions the asker; the asker's own lines, an answer to a line and a line that came in from the channel never go out
default_if_no_answer: wait
reference: pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
reference_option: only legal's Message [Requester] and a comment that @-mentions the asker; the asker's own lines, an answer to a line and a line that came in from the channel never go out
door: one-way
door_tests:
- stored data: no, the choice reads to, replyTo and via, which the line already holds
- people part way: no, the send posts only the line just written, never an older one (legal-activity.send-reply-to-channel.k.lines-written-before-the-send)
- deletes data: no, nothing is removed
- sends to real people: yes, options 2 and 3 post the asker's own words and answers back into a channel everybody reads, and option 1 sends a comment that @-mentions the asker which today never goes
- money: no, nothing is charged
- law or privacy: yes, the asker's own words posted back into a shared channel reach people they did not write to
- permissions: no, who may write each line is unchanged
blocks: [legal-activity.send-reply-to-channel.k.which-lines-go-out]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
On RQ-1 from #deal-acme, four lines are written: Sam's Message [Requester] to Priya, Sam's comment that @-mentions Priya, Priya's Send Answer on the requester view, and Priya's reply that came in from the thread. Which ones does the send post into the thread? Covers k.which-lines-go-out and hp.which-lines-go-out-and-where.

### 2. Who is hurt, and how many
Every asker on a channel request, and everyone in their channel. An echo of the asker's own answer is posted where all members read it. Count: unknown, count on the tenant the requester-view answers on channel requests.

### 3. What the reference product does
pm:answers.md "only a reply somebody addresses to the asker travels out to the channel". And pm:answers.md "an Activity comment that @-mentions the person who asked goes to their thread". So option 1. The add-note rule legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked ("When a reply is posted") reads wider; the PM rows state the rule.

### 4. What our code does today
The send skips a line with no to: be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "!str(lp.to)". Send Answer posts no to (today.md t.19). A comment is always a note and no note goes out (today.md t.09). So today only Message [Requester] goes.

### 5. Options
1. Only legal's Message [Requester] and a comment that @-mentions the asker (the reference). 2. Every reply with a to, whoever wrote it. 3. Every reply, as the add-note rule reads.

### 6. Cost to people part way through
None for lines already written: the send posts only the line Add Note has just written. An asker whose answer is waiting on legal gets nothing new posted under any option until a new line is written.

### 7. Data shape and undo
Nothing new is stored. But a message posted into Slack or a mail sent cannot be taken back, so a wider option, once live, has sent what it sent.

### 8. Law and privacy
GDPR Art. 5(1)(b) (purpose limitation): the asker wrote their answer to legal, not to the channel; echoing it out is a new use. No marketing law applies.

### 9. Pick and why
Option 1. It is the PM's rule and today's code, plus the comment the PM added on 2026-11-21. The add-note rule's wording should be narrowed to match. Pre-mortem: a Message [Requester] written from Clavia's chat with a to of someone other than the asker goes out. Guard: the send checks the to is the request's asker (a proof row).

### 10. Proof that it works
Given RQ-1 raised from the QA test channel #lbqa-room by the test asker vinayreq
When the asker posts Send Answer on the requester view, and the lawyer then posts a Message [Requester]
Then the thread gains one new message, the lawyer's, and the asker's answer is only on the request

## q.legal-activity-send-reply-which-joined-thread

```question
id: q.legal-activity-send-reply-which-joined-thread
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-request-joined-to-two-threads, hp.request-joined-to-two-threads]
ask: A request can be joined to a second ask's thread, even from another source (a Slack ask joined by a mail), and Lift out moves that thread to a new request. When legal replies to the asker on a request joined to two threads, which thread does the reply go to, and whose room is shown before it goes?
options: [the request's own first thread, the one it was raised from, and that thread's room only; a thread lifted out to a new request is never used | the thread the asker wrote in last, and that thread's room only | every joined thread, with each room shown and one confirm for all]
recommended: the request's own first thread, the one it was raised from, and that thread's room only; a thread lifted out to a new request is never used
default_if_no_answer: wait
reference: pm:answers.md "legal's replies on the request reach the asker where they asked"
reference_option: the request's own first thread, the one it was raised from, and that thread's room only; a thread lifted out to a new request is never used
door: one-way
door_tests:
- stored data: no, option 1 reads the request's own thread field, which is kept today
- people part way: no, a request joined today keeps both threads; only where the next reply goes is chosen
- deletes data: no, nothing is removed
- sends to real people: yes, options 2 and 3 post legal's words into a second thread, which may be another channel or a mail with other people on it
- money: no, nothing is charged
- law or privacy: yes, a join is Clavia's unconfirmed judgement, so posting into the second thread may put legal's words before people of a different ask
- permissions: no, who may reply is unchanged
blocks: [legal-activity.send-reply-to-channel.k.a-request-joined-to-two-threads]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Priya raises RQ-1 in #deal-acme. Two days later she mails legal about the same NDA, and Clavia joins the mail to RQ-1. Sam replies to Priya. Does it go to the Slack thread, the mail, or both, and which room is shown? Covers k.a-request-joined-to-two-threads and hp.request-joined-to-two-threads.

### 2. Who is hurt, and how many
The asker, who may watch one place only, and everyone in the other thread. A room shown for one thread and a post into the other sends legal's words to people never shown. Count: unknown, count on the tenant the requests with a joined line.

### 3. What the reference product does
pm:answers.md "legal's replies on the request reach the asker where they asked". The join answers keep the second thread joined (legal-request.join-channel-ask.r.the-asker-is-told-of-the-join) and a lift-out moves it (legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request). No PM row picks between two threads. The request's first thread is where the asker first asked, so option 1 is read as the reference's.

### 4. What our code does today
The send reads one thread, the request's own: be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "Map th = asMap(pr.thread), msg = asMap(lp.msg)". The join page legal-request.join-channel-ask says ours: no-code-yet, though a Join Channel Ask v2 export exists (today.md, skipped as not this slice's job).

### 5. Options
1. The request's own first thread and its room; a lifted-out thread is never used. 2. The thread the asker wrote in last, and its room. 3. Every joined thread, each room shown, one confirm.

### 6. Cost to people part way through
Requests already joined: option 1 changes nothing they see today (the send already posts into the first thread). Option 2 moves the next reply into the mail for an asker who last wrote there. Option 3 posts every reply twice for them.

### 7. Data shape and undo
Option 1 needs nothing new. Option 2 needs to read which thread last had the asker's line, from the joined line's via. Option 3 needs each joined thread's map read and a room per thread. Any post made cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f) (confidentiality): the join is a guess nobody confirms, so a post into the second thread risks legal's words reaching people of another ask. No marketing law applies.

### 9. Pick and why
Option 1. It is where the asker first asked, needs no new data, and the room shown is the room posted into. Pre-mortem: Priya moved to mail and never sees Sam's reply in Slack. Guard: the reply also shows on her requester view, and the mail thread was told "Added to RQ-n" with the link.

### 10. Proof that it works
Given RQ-1 raised from the QA test channel #lbqa-room, with a second ask from the QA test mailbox joined to it
When the lawyer sends a Message [Requester] on RQ-1
Then the composer shows #lbqa-room's room only, the message is in the #lbqa-room thread, and no mail goes to the test mailbox

## q.legal-activity-send-reply-mail-subject-in-open-threads

```question
id: q.legal-activity-send-reply-mail-subject-in-open-threads
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread, hp.template-subject-changes-running-mail-threads]
ask: The message-from-legal template puts the request number in the subject, but a reply today keeps the mail thread's subject with Re:. A changed subject can split an open thread in the asker's mail app. Which subject does a reply in a thread already open get?
options: [a thread already open keeps its own subject with Re:, and the request number goes in the body; a new thread uses the template's subject | every reply uses the template's subject with the request number, open threads too | every reply keeps the thread's subject with Re:, and the template's subject is never used | every reply keeps the thread's subject with Re:, and the request number is added once at the end when the subject does not hold it]
recommended: a thread already open keeps its own subject with Re:, and the request number goes in the body; a new thread uses the template's subject
default_if_no_answer: wait
reference: pm:request-2026-11-24-intake-by-email.md "The request number goes in the subject line, so every later email in the thread is added to the same request."
reference_option: every reply uses the template's subject with the request number, open threads too
differs_from_reference: the reference puts the number in the subject so later mails join the request, and the PM ruled the thread id wins over the subject, so that purpose is met without changing an open thread's subject, which can split the asker's conversation
door: one-way
door_tests:
- stored data: no, the subject is built at the send and nothing new is kept
- people part way: yes, askers with a mail thread already open when the template lands get a reply whose subject may differ from their thread's
- deletes data: no, nothing is removed
- sends to real people: yes, the email goes to the asker and everyone on the mail, and a subject that splits the thread cannot be taken back
- money: no, nothing is charged
- law or privacy: no, the subject holds the request number and the thread's own words, no new personal data; CAN-SPAM treats it as a transactional message
- permissions: no, who may send is unchanged
blocks: [legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Kim mailed legal "NDA with Acme" on 20 Nov, before the template. RQ-5 is raised. Sam sends a Message [Requester] on RQ-5 after the template lands. Is the subject "Re: NDA with Acme" or the template's "... [RQ-5]"? Covers k.mail-subject-in-a-running-thread and hp.template-subject-changes-running-mail-threads.

### 2. Who is hurt, and how many
Each asker, and everyone on To and Cc, of a mail request with a thread open when the template lands. A split puts legal's message in a new conversation, away from the ask. Count: unknown, count on the tenant the open Gmail and Outlook requests on the day of release.

### 3. What the reference product does
pm:request-2026-11-24-intake-by-email.md "The request number goes in the subject line, so every later email in the thread is added to the same request." The same page: "The subject line has the request number once a request exists." Its purpose is matching mails to the request. The PM also ruled that the thread id wins over the subject (pm:chat-answers-2026-11-24-intake-by-email.md, answer 6, "thread id"). So the reference's option is the template subject on every reply.

### 4. What our code does today
The Gmail reply keeps the first mail's subject: be:entities/WORKFLOW_DEFINITION/6b01fc674116f0432c0983f3_2.json "'Re: ' + subject". No template is used (today.md t.17). The decided rule legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template says the request number is kept in the subject.

### 5. Options
1. Open threads keep their own subject with Re:, the number in the body; new threads use the template's subject. 2. Template subject on every reply (the reference). 3. Always Re: the thread's subject, never the template's. 4. Re: the thread's subject, with the request number added once when missing.

### 6. Cost to people part way through
Askers with an open thread: option 1 and 3 keep their conversation whole. Options 2 and 4 change the subject, and Outlook and Gmail may file the reply as a new conversation. New threads: the request-created mail already carries the number, so options 1, 2 and 4 all keep it.

### 7. Data shape and undo
Nothing new is stored. A sent email cannot be taken back, so a reply that split a thread stays split. The subject rule can be changed later for later mails only.

### 8. Law and privacy
CAN-SPAM: a reply to a person's own request is a transactional or relationship message, and its subject must not mislead; every option names the real topic. No GDPR change: no new personal data. Gmail and Yahoo bulk sender rules do not apply at this volume, and the mail is not marketing.

### 9. Pick and why
Option 1. The reference's purpose, joining mails to the request, is met by the thread id, which the PM said wins. Keeping an open thread's subject keeps the asker's conversation whole. This differs from the reference's letter for open threads only. Pre-mortem: an asker searches their mailbox by request number and misses legal's message in an old thread. Guard: the number is in the body.

### 10. Proof that it works
Given a mail request raised from the QA test mailbox with subject "LBQA NDA" before the template, and its thread still open
When the lawyer sends a Message [Requester] on it
Then the test mailbox gets one mail "Re: LBQA NDA" in the same conversation, and its body holds the request number

## q.legal-activity-channel-an-update-posted-once

```question
id: q.legal-activity-channel-an-update-posted-once
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.update-post-resends-or-skips-the-room]
ask: An update must reach the thread once: not twice for a message the reply send already posted, not with no room shown, and not lost when Slack is down. How?
options: [one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told | a sent mark on the line, set by whichever run posts it first, and a retry until the post lands | no mark, and a lost post is lost | a queue of its own per request]
recommended: one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told
default_if_no_answer: wait
reference: pm:request-2026-11-24-intake-by-email.md "The same update is never emailed twice."
reference_option: one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told
door: one-way
door_tests:
- stored data: yes, the sent mark is a stored shape inside the line's msg, shared with maker-a's q.legal-request-channel-a-reply-from-legal-that-did-not-go-out
- people part way: yes, lines already on requests hold no mark or a sending mark, and the update run must treat them one way or the other when it is built
- deletes data: no, nothing is removed
- sends to real people: yes, option 2 retries posts into channels and mail on its own, and a wrong mark sends a line again
- money: no, nothing is charged
- law or privacy: no, the update holds only what the requester view shows (legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted)
- permissions: no, who may send is unchanged
blocks: [hp.update-post-resends-or-skips-the-room]
who: engineering
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam's Message [Requester] on RQ-1 shows on Priya's requester view, so it is also a requester-view update. The reply send posts it after the room confirm. Later the update run is built and sees the same line. Does it post it again, post a failed one with no room, or skip it? Covers hp.update-post-resends-or-skips-the-room.

### 2. Who is hurt, and how many
Every asker on a channel or mail request, and everyone in their room: a double post, or legal's words posted with no room shown. Count: every legal message on a channel request once the update run is live; unknown, count on the tenant.

### 3. What the reference product does
pm:request-2026-11-24-intake-by-email.md "The same update is never emailed twice." On Atlas LB-953 (2026-11-21) the PM chose, for a failed post, "The line shows "Not sent to Slack" with Try again, and the assignee is told" ("2> A") over automatic retries. So option 1 is the reference's: never twice, and no retry on its own.

### 4. What our code does today
The reply send already writes a sent mark into the line's msg: be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "Map st = [channel:". The update run is not built: legal-activity.post-update-to-channel is ours: no-code-yet, and its rule legal-activity.post-update-to-channel.r.legals-own-message-goes-once waits on this question.

### 5. Options
1. One shared mark, set under a claim; the update run skips any line with the mark or a not-sent mark; a failed update shows Not sent with Try again. 2. A mark set by whichever posts first, with a retry until it lands (the book's recommended). 3. No mark. 4. A queue per request.

### 6. Cost to people part way through
Lines already on requests: under option 1 a line with no mark, written before the send, is not posted by the update run (legal-activity.send-reply-to-channel.k.lines-written-before-the-send). Under option 2 a line left sending is retried and may post twice. Under option 3 a post lost while Slack is down never arrives.

### 7. Data shape and undo
Options 1 and 2 keep the mark in msg, the shape maker-a's open question settles. Option 4 adds a new stored queue. A post made twice cannot be taken back.

### 8. Law and privacy
n/a: an update holds only what the requester view shows, so GDPR adds no new personal data here. CAN-SPAM: these are transactional messages about the person's own request, not marketing.

### 9. Pick and why
Option 1. It keeps never twice, follows the PM's no-auto-retry answer, and never posts legal's message without the room. Pre-mortem: the update run reads the mark before the reply send has set it and posts first. Guard: both runs claim the line before they post, and the update run skips any legal message to the asker, which is the reply send's alone.

### 10. Proof that it works
Given RQ-1 from the QA test channel #lbqa-room, and a lawyer's Message [Requester] posted there after the room confirm
When the update run handles the requester-view update for that line
Then the #lbqa-room thread holds the message once, and the line's sent mark is unchanged

## q.legal-activity-channel-is-a-tagged-persons-handle-kept

```question
id: q.legal-activity-channel-is-a-tagged-persons-handle-kept
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.tagged-persons-handle-kept]
ask: To tag a person on Slack or Teams, their login email is looked up there and their user id comes back. Is that user id kept anywhere, and for how long? It is personal data and a new stored value.
options: [nothing is kept: the look-up is made at each send, and only the sent message stands on the source | the user id is kept on the line's mentions beside the app user id | the user id is kept on the person's platform user, once, for every later send]
recommended: nothing is kept: the look-up is made at each send, and only the sent message stands on the source
default_if_no_answer: wait
reference: pm:request-2026-11-23-tag-requester-across-sources.md "Each person is matched on that source by the email they log in to the app with."
reference_option: nothing is kept: the look-up is made at each send, and only the sent message stands on the source
door: one-way
door_tests:
- stored data: yes, options 2 and 3 store a new value, the Slack or Teams user id, on the line or on the platform user
- people part way: no, no tag goes out today, since this slice's send reads no mentions
- deletes data: no, nothing is removed; but a kept id must then be erased with the person
- sends to real people: yes, each look-up sends the person's login email to Slack or Teams, an outside system
- money: no, nothing is charged
- law or privacy: yes, the user id and the login email are personal data
- permissions: no, who may tag is unchanged
blocks: [hp.tagged-persons-handle-kept]
who: engineering
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam's comment tags Priya (the requester) and Lee. To tag Lee in the Slack thread, Lee's login email is looked up on Slack, which returns U123. Is U123 kept? Covers hp.tagged-persons-handle-kept.

### 2. Who is hurt, and how many
Every person tagged in a comment that goes out. A kept id is one more personal value to erase and to keep right when the person changes Slack account. Count: unknown, count on the tenant the comments that tag others on channel requests.

### 3. What the reference product does
pm:request-2026-11-23-tag-requester-across-sources.md "Each person is matched on that source by the email they log in to the app with." It says how a person is matched, at the send. It does not say the result is kept. So option 1 is read as the reference's: match each time.

### 4. What our code does today
This slice's send reads no mentions (today.md: the tagging rules are "n/a: the send reads no mentions"). The line keeps a mention as an id and a name only (dec.2026-10-31.a-mention-is-an-id-and-a-name). The rule legal-activity.send-reply-to-channel.r.nothing-of-a-tagged-person-is-kept is unknown and waits on this.

### 5. Options
1. Nothing kept; look up at each send (the reference). 2. Keep the Slack or Teams id on the line's mentions. 3. Keep it on the platform user, once.

### 6. Cost to people part way through
None today: no tag goes out yet. Under option 2 or 3, a person who changes Slack account keeps an old id until it is refreshed, and a tag reaches the wrong account or none.

### 7. Data shape and undo
Option 1 stores nothing and can be changed later. Options 2 and 3 add a stored field; dropping it later means a data move. This belongs to slice.legal-activity-send-reply-tags-others-by-login-email, which builds tagging.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation): keep only what is needed; a look-up at each send needs nothing kept. Art. 17 (erasure): a kept id must be erased with the person. Sending the login email to Slack or Teams is a transfer to a processor the company already uses for that person.

### 9. Pick and why
Option 1. It is the reference's way and keeps no new personal data. Pre-mortem: Slack rate-limits the look-ups on a comment that tags 10 people, and some tags fall back to a plain name. Guard: legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name already covers a person not found.

### 10. Proof that it works
Given a comment on a request from the QA test channel #lbqa-room that tags the test asker and one QA test user who has a Slack account
When the comment goes out
Then the test user is tagged in the thread, and no stored row of the line or of the test user holds their Slack user id
