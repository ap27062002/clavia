---
slice: slice.legal-activity-send-reply-to-channel
kind: questions
made_by: make-decisions
date: 2026-11-27
---

# Questions for the person: slice.legal-activity-send-reply-to-channel (maker-a)

8 questions, all one-way doors that S2 (decide-cases) marked one-way. They block 12 rows of cases.md
and 10 kept hard parts. While nobody answers, those rows stay as cases.md has them, and the send
runs as today's code does (any signed-in caller sends, no room is shown, a failed post can go twice).
One of them, q.legal-request-channel-a-reply-from-legal-that-did-not-go-out, was answered on Atlas
LB-953 on 2026-11-21 by Apoorva Ankit ("2> A"). That answer is not in pm:answers.md yet, so it does
not count until pm-loop's save_answer.py saves it; the block below says so and stays open.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send, 2 history rows | the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice | wait |
| 1 | q.legal-activity-send-reply-who-may-on-the-server | legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people | the send and the room reader both let in legal only | wait |
| 1 | q.legal-activity-send-reply-confirm-held-on-server | legal-activity.send-reply-to-channel.k.sent-with-no-composer, legal-activity.legal-intake-add-note.k.room-changes-before-the-post | the send reads the room again itself | wait |
| 1 | q.legal-activity-send-reply-a-note-naming-the-asker-is-shown | legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app | it stays a note, shown to the asker by their mention | wait |
| 1 | q.legal-activity-how-a-requester-tag-is-stored | legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app | the line keeps to = the requester, and mentions holds only app users | wait |
| 2 | q.legal-activity-send-reply-unread-room | legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read | show that the room could not be read, and ask for the confirm | wait |
| 2 | q.legal-activity-send-reply-mass-mention | legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words | post the words as plain text, so a mass mention pings nobody | wait |
| 2 | q.legal-activity-send-reply-room-confirm-kept | legal-activity.legal-intake-add-note~legal-activity.history.thread | keep that legal confirmed and how many were outside, with no names | wait |

The last two of batch 1 share one row and one hard part. Answer them together: the first says what
kind of line a comment that tags the asker is, the second how the tag is stored on it.

## q.legal-request-channel-a-reply-from-legal-that-did-not-go-out

```question
id: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.legal-intake-add-note~legal-activity.history.thread, legal-activity.legal-intake-add-note~legal-request.history.activity, legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send, hp.claim-and-mark-let-a-line-post-twice, hp.no-answer-and-thrown-failures-and-try-again, hp.send-mark-and-failure-note-not-on-the-send-page, hp.posted-message-outlives-the-request, hp.old-lines-go-out-with-a-later-send]
ask: Legal's reply is written on the request, and the channel refuses it, does not answer, or throws. What happens to the line, who is told, and how does a sent mark on the line stop a second post? The sent mark is a new stored value on the line, and a Clavia note that names the asker and the assignee is a new history line. Answered on Atlas LB-953 on 2026-11-21 by Apoorva Ankit, "2> A": a failed post shows "Not sent to Slack" with Try again, and the assignee is told. That answer must be saved with pm-loop's save_answer.py before it counts; engineering still settles the sent mark's stored shape.
options: [the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice; the line is taken back and the person is told to post again; the run tries again by itself for an hour, and says nothing]
recommended: the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice
default_if_no_answer: wait
reference: silent: what happens to legal's reply when the channel refuses it or does not answer, and how a second post is stopped
read:
- pm:answers.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-25-teams-intake.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-21-channel-deploy.md
- pm:request-2026-11-24-intake-by-email.md
searched: [not sent, try again, failed post, did not answer, twice, sent mark]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the sent mark (state, sent time, sent id, claim token) is a new stored value on the line's msg, and its shape is what every later send reads
- people part way: yes, lines written before the send was on and lines a thrown failure left sending carry no mark, and the answer decides whether a later Try again posts them
- deletes data: no, every option keeps the line except the second, which is turned down; nothing is erased
- sends to real people: yes, a Try again or a second run posts into a thread outsiders may read, and a post cannot be taken back
- money: no, nothing is charged
- law or privacy: yes, the Clavia failure note copies the asker's name and the assignee's name into the request's history, which is personal data kept for ever
- permissions: no, the same people may send and try again; who may is the separate q.legal-activity-send-reply-who-may-on-the-server
blocks: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once, legal-activity.legal-intake-add-note~legal-activity.history.thread, legal-activity.legal-intake-add-note~legal-request.history.activity, legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send]
who: the PM, Apoorva Ankit (what the line shows and who is told, answered on Atlas LB-953 on 2026-11-21, to be saved), and engineering (the sent mark's stored shape)
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam (legal) writes a reply to Priya on RQ-2140, raised from #deal-acme. Add Note writes line L1 and
calls the send. Slack refuses, does not answer in time, or the connector throws. What does L1 show,
who is told, and what stops a second post when Sam presses Try again, or two runs start on L1 at once?
Rows: the two history rows, k.two-runs-on-one-line, k.no-answer-then-try-again,
k.try-again-after-the-request-is-gone, k.lines-written-before-the-send. Hard parts:
hp.claim-and-mark-let-a-line-post-twice, hp.no-answer-and-thrown-failures-and-try-again,
hp.send-mark-and-failure-note-not-on-the-send-page, hp.posted-message-outlives-the-request,
hp.old-lines-go-out-with-a-later-send.

### 2. Who is hurt, and how many
Each person in the asker's channel gets a second copy when a post goes twice: in a channel of 250,
250 people. Legal gets no word when a post throws (today.md t.12). Every line written before the
send was on is an old line with no mark: unknown: count the reply lines with `to` on the tenant.

### 3. What the reference product does
silent. The PM team is the reference. pm:answers.md says replies reach the asker where they asked
("legal's replies on the request reach the asker where they asked"), but no saved row says what a
failed post shows. I opened the five pages list_open.py named and answers.md; none covers a failed
or doubled post. The one PM word on it is on Atlas LB-953 (Apoorva Ankit, 2026-11-21, "2> A":
"Not sent to Slack" with Try again, and the assignee is told). It is not in pm:answers.md yet, so it
is not quoted as the reference here.

### 4. What our code does today
legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so and
legal-activity.send-reply-to-channel.r.a-reply-is-sent-once are `unknown`. The send claims the line
for 60 s, then Mark the line writes be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "at: now, claimedUntil: 0",
which drops the token and lets a sent line be claimed again (t.11). An answer of ok false marks the
line failed and writes a Clavia note naming the assignee; a throw ends the run with the line sending
and nobody told (t.12). No screen shows Not sent or Try again (t.13).

### 5. Options
1. The line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice
   (the book's recommended option, and what the Atlas answer "2> A" chose for the screen).
2. The line is taken back and the person is told to post again.
3. The run tries again by itself for an hour, and says nothing.

### 6. Cost to people part way through
Lines already sending when the fix lands: under 1 they are marked Not sent when their claim ends,
and a Try again sends them once; under 2 they vanish from the request; under 3 they go out again
up to an hour late. Lines written before the send was on: under 1 they carry no mark and are never
sent unless somebody presses Try again on them; under 3 a retry sweep could post them.

### 7. Data shape and undo
Option 1 stores state, sentAt, sentId, error and the claim token in the line's msg, and keeps the
token after the post. Option 2 deletes the line. Option 3 stores a retry count. A post that went out
cannot be taken back under any option; the stored mark can change shape later only by a data move.

### 8. Law and privacy
GDPR Art. 17: the Clavia failure note copies the asker's and the assignee's names into the request's
thread; a request delete erases the line and the note, but the message already posted in Slack or
the mail stays outside the app, and nothing in the app can erase it. n/a for CAN-SPAM: a reply to a
person's own ask is not marketing.

### 9. Pick and why
Option 1. It keeps legal's words, tells someone, and the mark is the one guard against a second post.
Pre-mortem: three months on, a slow Slack answer (no reply in time, but the post landed) was marked
Not sent, Sam pressed Try again, and the channel got it twice. Guard: on no answer the mark says
"not known if sent", and Try again first reads the thread for the sentId before it posts.

### 10. Proof that it works
Given RQ-2140 from #deal-acme on a seeded test workspace, with reply line L1 and a Slack connector stubbed to throw
When Sam's reply is sent, and then Sam presses Try again with the connector working, and two Try again calls start at once
Then L1 shows Not sent to Slack with Try again after the throw, the assignee gets one Clavia note, and the thread holds L1's words exactly once

## q.legal-activity-send-reply-who-may-on-the-server

```question
id: q.legal-activity-send-reply-who-may-on-the-server
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people, hp.any-signed-in-caller-sends-as-legal, hp.room-and-send-gates-admit-different-people]
ask: Today any signed-in user who calls Add Note with a reply and a to gets it posted into the asker's thread as legal, and the room reader lets in legal and also the request's assignee who is not legal. Who may send legal's reply out, and where is that checked?
options: [the send and the room reader both let in legal only (lawyer or legal admin), dropping the room reader's assignee branch; anybody else's line stays on the request and nothing is posted | Add Note refuses a reply with a to from anybody who is not legal, so no line is written | legal and the request's assignee who is not legal may both see the room and send | keep today: any signed-in caller of Add Note sends]
recommended: the send and the room reader both let in legal only (lawyer or legal admin), dropping the room reader's assignee branch; anybody else's line stays on the request and nothing is posted
default_if_no_answer: wait
reference: pm:answers.md "non legal deal team member will not be able to send comment from clavia"
reference_option: the send and the room reader both let in legal only (lawyer or legal admin), dropping the room reader's assignee branch; anybody else's line stays on the request and nothing is posted
door: one-way
door_tests:
- stored data: no, no field or shape changes; the check reads the caller's roles
- people part way: no, a line already written stays as it is; only new sends are checked
- deletes data: no, nothing is removed; a refused line stays on the request
- sends to real people: yes, the pick decides whose words are posted into a thread outside people read
- money: no, nothing is charged
- law or privacy: yes, a caller who is not legal could today post words under legal's name into a client's thread
- permissions: yes, who may send changes on the server from any signed-in user to legal only, and the assignee who is not legal loses the room
blocks: [legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ravi, a requester who is not legal, calls Add Note on RQ-2140 with kind reply and to = Priya. Today
the line is written and the send posts "Ravi (Legal): ..." into #deal-acme. Ken, the assignee who
is not legal, may read the room but the send, called by Add Note, never checks him either. Rows:
k.a-caller-who-is-not-legal, k.room-reader-and-send-admit-different-people. Hard parts:
hp.any-signed-in-caller-sends-as-legal, hp.room-and-send-gates-admit-different-people.

### 2. Who is hurt, and how many
Every person in every joined channel can get words under legal's name from any signed-in user, up to 250 in a channel of 250:
unknown: count the signed-in users on the tenant who hold no Legal role. An assignee who is not
legal: unknown: count requests whose assignee holds no Legal role.

### 3. What the reference product does
pm:answers.md "non legal deal team member will not be able to send comment from clavia". The PM
ruled that only legal sends a comment out, and the send's who_may is lawyer and legal admin. The
answer does not say where the check runs; checking on the server is the only way the rule holds
for a direct call.

### 4. What our code does today
legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked (status today): any signed-in
user may post. The send lets every call from Add Note through:
be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "boolean fromNote = parent ==".
The room reader refuses anyone who is neither legal nor the assignee:
be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "Only legal can see who is in the room."

### 5. Options
1. The send and the room reader both let in legal only; anybody else's line stays on the request
   and nothing is posted (the reference's way).
2. Add Note refuses a reply with a to from anybody who is not legal, so no line is written.
3. Legal and the assignee who is not legal may both see the room and send.
4. Keep today.

### 6. Cost to people part way through
n/a for lines already posted: they stay out. A requester whose Send Answer has no to is not touched
under any option (t.19). Under 2 a caller who is not legal loses the line they typed; under 1 it
stays on the request.

### 7. Data shape and undo
No stored shape changes under any option; the check can be loosened or tightened by a new version.
What was posted under today's gate cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): words under legal's name reaching a client's
channel from a person who is not legal is a disclosure risk. n/a for CAN-SPAM: not marketing.
Whether the chat-share Admin role and tenant admins count as legal is out of slice
(slice.legal-request-side-and-level-access).

### 9. Pick and why
Option 1: it is the PM's rule, and the line is not lost. Pre-mortem: three months on, a legal admin
whose Legal role came from a team the check does not read was refused. Guard: the check reads the
same Legal role the request page uses (dec.2026-11-19.side-and-level-roles-given-by-six-teams).

### 10. Proof that it works
Given RQ-2140 from #deal-acme on a seeded test workspace, Ravi signed in with no Legal role, and Ken as assignee with no Legal role
When Ravi calls Add Note with kind reply and to = Priya, and Ken opens the room
Then Ravi's line is on RQ-2140, nothing is posted into the thread, and Ken is refused the room

## q.legal-activity-send-reply-confirm-held-on-server

```question
id: q.legal-activity-send-reply-confirm-held-on-server
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.sent-with-no-composer, legal-activity.legal-intake-add-note.k.room-changes-before-the-post, hp.the-confirm-is-held-only-by-the-composer, hp.the-room-goes-stale-before-the-post]
ask: The room confirm happens in the composer, but Clavia's chat, the Upload Comment and a direct call reach Add Note with no composer, and the room can change between the read and the post. How does the server know the room was shown and confirmed?
options: [the send reads the room again itself and posts only when the room holds nobody outside the deal team, or the same outsiders legal confirmed; a line from any other way in is written but not sent | trust a roomConfirmed flag the caller sends (QA today) | only the Message composer may start a send; every other way in never sends, and the room is not read again]
recommended: the send reads the room again itself and posts only when the room holds nobody outside the deal team, or the same outsiders legal confirmed; a line from any other way in is written but not sent
default_if_no_answer: wait
reference: pm:answers.md "Legal is shown who else is in that channel before the reply goes"
reference_option: the send reads the room again itself and posts only when the room holds nobody outside the deal team, or the same outsiders legal confirmed; a line from any other way in is written but not sent
door: one-way
door_tests:
- stored data: yes, the confirmed list of outsiders must reach the send, so it is stored on the line or passed and kept for the post
- people part way: no, nothing here has members part way; a line already sent stays sent
- deletes data: no, nothing is removed; a line not sent stays on the request
- sends to real people: yes, the pick decides whether a reply from Clavia's chat or a direct call reaches the channel at all
- money: no, nothing is charged
- law or privacy: yes, a reply that skips the room reaches people legal never saw, which is the disclosure the room rule exists to stop
- permissions: yes, it decides which ways in may start a send, a new limit on Clavia's chat and the Upload Comment
blocks: [legal-activity.send-reply-to-channel.k.sent-with-no-composer, legal-activity.legal-intake-add-note.k.room-changes-before-the-post]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam asks Clavia's chat to "tell Priya the draft is ready" on RQ-2140. The chat calls Add Note with
kind reply and to = Priya; no composer opened, so no room was shown. Or Sam opens the composer, sees
14 people, confirms, and Ken joins #deal-acme before the post. Rows: k.sent-with-no-composer,
k.room-changes-before-the-post. Hard parts: hp.the-confirm-is-held-only-by-the-composer,
hp.the-room-goes-stale-before-the-post.

### 2. Who is hurt, and how many
Every person in the channel who was not in the room legal saw: in a channel of 250, up to 249.
Every reply from Clavia's chat or the Upload Comment: unknown: count reply lines with `to` written
by Clavia on the tenant.

### 3. What the reference product does
pm:answers.md "Legal is shown who else is in that channel before the reply goes". The rule is that
every reply that goes was shown first. It does not say where the confirm is held; only option 1
makes it true for every way in and for a room that changes.

### 4. What our code does today
legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room is decided and
not built. Add Note posts the moment the line is written:
be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "Send it into the thread".
QA holds the message until the caller passes roomConfirmed: true (today.md o.03), a value any caller can send.

### 5. Options
1. The send reads the room again and posts only when nobody new is outside; other ways in write the
   line but do not send (the reference's way).
2. Trust a roomConfirmed flag the caller sends (QA today).
3. Only the Message composer may start a send, and the room is not read again.

### 6. Cost to people part way through
A reply from Clavia's chat that today goes out would, under 1 and 3, stay on the request: Sam must
send it again from the composer. Under 1, a confirm made on an old room asks again when the room
changed. n/a for members part way: no runs or queues.

### 7. Data shape and undo
Option 1 keeps the confirmed outsiders' ids with the send (on the line or in the call), a new value.
Option 2 stores nothing. Option 3 stores nothing but needs the send to know its caller. A post that
went out cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f) and Art. 25 (data protection by design): the room check is the one guard before
legal's words reach people outside the deal team; a client-side flag does not hold it. n/a for
CAN-SPAM: not marketing.

### 9. Pick and why
Option 1: the only one that holds the PM's rule for every way in and for a room that changes.
Pre-mortem: three months on, a Slack read that took 8 s made every send slow, and legal pressed
twice. Guard: the second read is the same paged reader, and the sent mark stops a double post.

### 10. Proof that it works
Given RQ-2140 from #deal-acme on a seeded test workspace, with Sam (legal) and the deal team only in the room
When Sam confirms the room, a test user Ken not on the deal team joins before the post, and Clavia's chat also sends a reply with to = Priya
Then nothing is posted into the thread, the composer shows the new room with Ken for a new confirm, and the chat's line stays on RQ-2140 marked not sent

## q.legal-activity-send-reply-a-note-naming-the-asker-is-shown

```question
id: q.legal-activity-send-reply-a-note-naming-the-asker-is-shown
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app, hp.a-note-naming-the-asker-has-no-trigger]
ask: An Activity comment that @-mentions the asker goes to their thread, but today it is an internal note. When it goes out, what is the line on the request?
options: [it stays a note, held inside legal except that the asker sees it by their mention (as LB-318 does), and the send takes a note whose mentions hold the asker | it is written as a message to the requester (internal false), the same as Message [Requester] | only Message [Requester] goes out, and a comment that tags the asker stays inside the app]
recommended: it stays a note, held inside legal except that the asker sees it by their mention (as LB-318 does), and the send takes a note whose mentions hold the asker
default_if_no_answer: wait
reference: pm:request-2026-11-23-tag-requester-across-sources.md "The request’s Message [Requester] action does the same as tagging the requester."
reference_option: it is written as a message to the requester (internal false), the same as Message [Requester]
differs_from_reference: the PM's words make the two do the same where the message goes, not what kind of line is stored. A line with internal false is shown on the requester view to every reader outside legal, while a note is shown only to the people it names (pm:answers.md "Anyone not mentioned never sees it"). Keeping it a note reaches the asker and the thread the same way and shows it to nobody it does not name.
door: one-way
door_tests:
- stored data: yes, the line's internal flag, and the send's gate on notes, change how the line is stored and read
- people part way: no, notes already written are covered by dec.2026-11-19.old-notes-reach-the-people-they-name for the view, and by the old-lines row for the thread
- deletes data: no, nothing is removed
- sends to real people: yes, a note leaves the app to the asker's thread for the first time
- money: no, nothing is charged
- law or privacy: yes, the pick decides who outside legal may read the line on the requester view
- permissions: yes, the line's readers change under the second option
blocks: [legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app]
who: the PM, Nishtha Sharma
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam posts in RQ-2140's Activity box "@Priya can you send the signed NDA?". The box always writes an
internal note. Both Add Note and the send shut a note out, so nothing reaches Priya's thread, though
the decided rule says it goes. Row: k.a-note-naming-the-asker-leaves-the-app. Hard part:
hp.a-note-naming-the-asker-has-no-trigger.

### 2. Who is hurt, and how many
Every asker legal @-mentions in a comment gets nothing in their thread today. Under option 2 every
deal-team reader outside legal who is not named would see the line: unknown: count deal-team
members with no Legal role on joined requests.

### 3. What the reference product does
pm:request-2026-11-23-tag-requester-across-sources.md "The request’s Message [Requester] action does
the same as tagging the requester." and pm:answers.md "the same as Message [Requester], after the
room is shown". Both say the two go out the same way. Neither says what kind of line is stored.
pm:request-2026-11-24-intake-by-email.md "is an internal note and never leaves the app." is said of
a comment with no mention, so it reads that only an unmentioned comment is a note.

### 4. What our code does today
legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box: the box always posts a note.
The send skips notes: be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "A note stays inside the request."
A note reaches the person it names on the requester view (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names).

### 5. Options
1. It stays a note; the asker sees it by their mention, and the send takes a note whose mentions hold
   the asker.
2. It is written as a message to the requester (internal false), the reference's literal way.
3. Only Message [Requester] goes out; a tag stays inside (goes against the decided rule).

### 6. Cost to people part way through
Notes already written that name the asker: under 1 and 2 none is posted into a thread (old lines
row), and the view already shows them (dec.2026-11-19.old-notes-reach-the-people-they-name).

### 7. Data shape and undo
Option 1 keeps internal true and widens the send's gate. Option 2 stores internal false on a line
from the box, so its readers change; going back needs a data move on those lines. Option 3 stores
nothing new.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation) and Art. 5(1)(f): option 2 shows a line legal wrote to people
outside legal it does not name. n/a for CAN-SPAM: not marketing.

### 9. Pick and why
Option 1: it reaches the asker and the thread as the PM asked, and shows the line to nobody it does
not name. Pre-mortem: three months on, a tag of an asker with no account went nowhere because
mentions held no user id. Guard: answer q.legal-activity-how-a-requester-tag-is-stored with this one.

### 10. Proof that it works
Given RQ-2140 from #deal-acme on a seeded test workspace, Priya the asker, and Lee on the deal team with no Legal role
When Sam posts an Activity comment that @-mentions Priya and confirms the room
Then the words are posted once into the thread, Priya sees the line on her requester view, and Lee does not

## q.legal-activity-how-a-requester-tag-is-stored

```question
id: q.legal-activity-how-a-requester-tag-is-stored
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app, hp.a-note-naming-the-asker-has-no-trigger]
ask: @Requester works when the requester has no account, but a stored mention is a user id and a name. How is a tag of the requester kept on the line, so that the requester view and the send both know the line is to the requester? This is the stored shape of the line.
options: [the line keeps to = the requester, as Message [Requester] does today, and mentions holds only app users | mentions gains an entry with no user id and a mark that it is the requester | a new field on the line, requester_tagged, true or false]
recommended: the line keeps to = the requester, as Message [Requester] does today, and mentions holds only app users
default_if_no_answer: wait
reference: silent: how a tag of a requester with no account is stored on the line
read:
- pm:answers.md
- pm:request-2026-11-23-tag-requester-across-sources.md
searched: [requester tag, @Requester, stored, mentions, no account]
reference_option: none
door: one-way
door_tests:
- stored data: yes, it sets the stored shape of the line: to on a note, a new kind of mention entry, or a new field
- people part way: no, lines already written are not rewritten under any option
- deletes data: no, nothing is removed
- sends to real people: yes, the send reads this shape to decide whether the line goes to the asker's thread
- money: no, nothing is charged
- law or privacy: yes, the requester's name and address are kept on the line, which is personal data
- permissions: yes, the requester view's reader decides who may read the line from this shape
blocks: [legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored, legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app]
who: engineering
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam tags @Requester on RQ-2150, whose asker Omar has no account. A mention is a user id and a name
(dec.2026-10-31.a-mention-is-an-id-and-a-name), and Omar has no user id. What is stored so that the
view and the send both know the line is to Omar? Row: k.a-note-naming-the-asker-leaves-the-app.
Hard part: hp.a-note-naming-the-asker-has-no-trigger.

### 2. Who is hurt, and how many
Every requester with no account: unknown: count requests whose submitter has no platform user.
Every reader of mentions (List Activity, the Messages list) is touched by option 2.

### 3. What the reference product does
silent. pm:request-2026-11-23-tag-requester-across-sources.md says "@Requester works even when the
requester has no account in the app." but not how it is kept. pm:answers.md gives the mention shape
to the developers (q.legal-activity-mentions-shape, "the developers' call"). I opened both pages.

### 4. What our code does today
legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored is `unknown`. Add Note keeps
`to` only on a reply with no replyTo:
be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "if (!replyTo && reply && str(p.to)) a.to = str(p.to)".
The view finds a line that names a reader by `properties_mentions_userId`.

### 5. Options
1. The line keeps to = the requester, and mentions holds only app users.
2. Mentions gains an entry with no user id and a mark that it is the requester.
3. A new field, requester_tagged.

### 6. Cost to people part way through
n/a for old lines: none is rewritten. Under 1, a note with `to` changes the add-note rule that keeps
`to` on a reply alone (legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone).

### 7. Data shape and undo
Option 1 reuses an existing field on a note. Option 2 changes the mention shape every reader reads,
and the typed column search. Option 3 adds a field. Each is a stored shape; going back needs a data move.

### 8. Law and privacy
GDPR Art. 17: the requester's name and address on the line are erased with the request. n/a for
CAN-SPAM: not marketing.

### 9. Pick and why
Option 1: it reuses the shape Message [Requester] already writes and leaves mentions alone.
Pre-mortem: three months on, the view showed a note with to = Omar to the whole requester view
because it read `to` as "not internal". Guard: the view keeps internal as the test and reads `to`
only to find the asker.

### 10. Proof that it works
Given RQ-2150 from a seeded test mail thread, with Omar the asker and no account for him
When Sam posts an Activity comment that tags @Requester
Then the line is stored with to = Omar and no mention without a user id, and one email goes to the seeded thread

## q.legal-activity-send-reply-unread-room

```question
id: q.legal-activity-send-reply-unread-room
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read, hp.unread-room-sends-with-no-warning]
ask: Slack sometimes will not list a channel's members (the bot is not in a private channel, a scope is missing, no answer). What does the composer do before legal's reply goes out?
options: [show that who is in the room could not be read, and ask for the confirm press | refuse to send until the room can be read, and the line stays on the request | send with no warning (the reader today)]
recommended: show that who is in the room could not be read, and ask for the confirm press
default_if_no_answer: wait
reference: silent: what the composer does when the channel's members cannot be read
read:
- pm:answers.md
- pm:request-2026-11-21-channel-deploy.md
- pm:request-2026-11-18-intake-from-channels.md
searched: [could not be read, members, room, warning, unread]
reference_option: none
door: one-way
door_tests:
- stored data: no, nothing new is stored; the composer shows a state
- people part way: no, no members, runs or queues are touched
- deletes data: no, nothing is removed
- sends to real people: yes, the pick decides whether a reply goes into a channel nobody could list
- money: no, nothing is charged
- law or privacy: yes, a reply into an unread room may reach people outside the deal team unseen
- permissions: yes, the second option is a new limit that stops legal sending until the room is read
blocks: [legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read]
who: the PM, Apoorva Ankit
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam writes a reply on RQ-2160 from a private channel the bot was removed from. Slack will not list
the members. Today the reader answers known false and "show no warning", so the reply goes with no
room shown. Row: k.a-room-that-could-not-be-read. Hard part: hp.unread-room-sends-with-no-warning.

### 2. Who is hurt, and how many
Everyone in a channel whose members cannot be read, up to 250 in a channel of 250: unknown: count
joined private channels the bot is not in on the tenant.

### 3. What the reference product does
silent. pm:answers.md has the room rule ("a count and the names every time, and a confirm that has
to be pressed when anybody in the room is outside the deal team") but not an unread room. The
deploy page lists the scopes (users:read, channels:read, groups:read) without saying what happens
when one is missing. On Atlas LB-953 on 2026-11-21 Apoorva Ankit answered "3> A" (add a Microsoft
Teams connection so the warning lists names), which shows she wants names shown, but it is about
Teams, not an unread Slack room, and is not saved yet.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "who is there could not be read; show no warning".
legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room is decided and not built.

### 5. Options
1. Show that the room could not be read, and ask for the confirm press.
2. Refuse to send until the room can be read; the line stays.
3. Send with no warning (today's reader).

### 6. Cost to people part way through
n/a: no members, runs or queues. A reply in an unread room today goes out at once; under 1 it waits
for one press, under 2 it waits until a Legal Admin fixes the connection.

### 7. Data shape and undo
Nothing is stored under any option; the composer can change by a new version. A post that went out
cannot be taken back.

### 8. Law and privacy
GDPR Art. 5(1)(f): option 3 sends legal's words where nobody knows who reads them. n/a for CAN-SPAM:
not marketing.

### 9. Pick and why
Option 1: it keeps legal able to answer and makes the unknown room a choice legal makes. Pre-mortem:
three months on, legal pressed the confirm by habit on every unread room. Guard: the words say why
the room could not be read and that it may hold people outside the deal team.

### 10. Proof that it works
Given RQ-2160 from a seeded private test channel the bot is not in
When Sam opens the Message composer and writes a reply
Then the composer says who is in the room could not be read, Post it stays off until the confirm is pressed, and after the press the reply is posted once

## q.legal-activity-send-reply-mass-mention

```question
id: q.legal-activity-send-reply-mass-mention
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words, hp.mass-mention-reaches-the-whole-channel]
ask: Legal's words go to Slack with mass mentions turned on, so @channel or @here in a reply pings everyone in the channel. Should it? Escaping them still keeps the decided rule that the words go out as legal wrote them (legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares).
options: [post the words as plain text, so @channel, @here and <!channel> ping nobody | keep them as typed, so a mass mention pings the channel | refuse a reply that holds a mass mention, and say why]
recommended: post the words as plain text, so @channel, @here and <!channel> ping nobody
default_if_no_answer: wait
reference: silent: whether a mass mention in legal's words pings the whole channel
read:
- pm:answers.md
- pm:request-2026-11-23-tag-requester-across-sources.md
searched: [@channel, @here, mass mention, link_names, ping]
reference_option: none
door: one-way
door_tests:
- stored data: no, the line keeps legal's words; only the post's text is escaped
- people part way: no, no members, runs or queues are touched
- deletes data: no, nothing is removed
- sends to real people: yes, a mass mention sends a notification to every member of the channel
- money: no, nothing is charged
- law or privacy: no, the words and the room are the same under every option; only the ping differs
- permissions: yes, the third option is a new limit that refuses some replies
blocks: [legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words]
who: the PM, Nishtha Sharma
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam writes "@here the redline is ready" on RQ-2140 and confirms the room. The post goes with
link_names on, so all 15 people in #deal-acme get a ping. Row: k.a-mass-mention-in-the-words. Hard
part: hp.mass-mention-reaches-the-whole-channel.

### 2. Who is hurt, and how many
Every member of the channel: in a channel of 250, 250 pings, outsiders too.

### 3. What the reference product does
silent. pm:answers.md "its words go as written, after the room is shown" is about what Clavia may
share, not pings. The 2026-11-23 request names tagging people, not mass mentions. I opened both.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6b016d7a4116f0432c093cc1_2.json "link_names". The Gmail path
escapes the words; Slack does not. legal-activity.send-reply-to-channel.r.others-tagged-are-in-the-one-message
needs the send's own <@U...> tags to work.

### 5. Options
1. Post the words as plain text, so a mass mention pings nobody.
2. Keep them as typed, so it pings the channel.
3. Refuse a reply that holds one, and say why.

### 6. Cost to people part way through
n/a: no members, runs or queues.

### 7. Data shape and undo
Nothing is stored under any option. A ping that went cannot be taken back.

### 8. Law and privacy
n/a: the words and the people who read them are the same under every option; a ping is not a new
disclosure, and CAN-SPAM does not apply to a reply to an ask.

### 9. Pick and why
Option 1: the words still read as written, and a mass ping is not something legal means in a client
channel. Pre-mortem: three months on, a tagged colleague got no ping because escaping broke the
<@U...> tags. Guard: escape only @channel, @here, @everyone and <!...> forms.

### 10. Proof that it works
Given RQ-2140 from a seeded test channel with 3 test members
When Sam posts a reply holding @channel, @here and <!channel> and tags Lee
Then the thread shows the words as plain text, no member gets a channel-wide ping, and Lee's tag works

## q.legal-activity-send-reply-room-confirm-kept

```question
id: q.legal-activity-send-reply-room-confirm-kept
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.legal-intake-add-note~legal-activity.history.thread]
ask: When legal sees who is in the room and presses confirm because somebody there is outside the deal team, is that confirm kept on the reply line, and with what?
options: [the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names; the reply line keeps the confirm and the names of the people outside the deal team; nothing is kept, the confirm only lets the send go]
recommended: the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names
default_if_no_answer: wait
reference: silent: whether the room confirm is kept on the reply line
read:
- pm:answers.md
- pm:request-2026-11-18-intake-from-channels.md
searched: [confirm, room, kept, outside the deal team, history]
reference_option: none
door: one-way
door_tests:
- stored data: yes, a confirm and a count, or names, are new stored values on the line
- people part way: no, lines already written are not rewritten
- deletes data: no, nothing is removed
- sends to real people: no, the confirm is kept or not after the post; what is sent is the same under every option
- money: no, nothing is charged
- law or privacy: yes, the second option keeps the names of people outside the deal team, which is personal data kept for ever on the thread
- permissions: no, the same people may confirm and read the line
blocks: [legal-activity.legal-intake-add-note~legal-activity.history.thread]
who: the PM, Apoorva Ankit
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam sees 14 others in #deal-acme, Ken outside the deal team, and presses confirm. Is that kept on
line L1, and with what? Row: legal-activity.legal-intake-add-note~legal-activity.history.thread.

### 2. Who is hurt, and how many
Each person outside the deal team in a room legal confirmed, if names are kept: up to 249 per
channel of 250. Legal, later asked who saw a reply, if nothing is kept.

### 3. What the reference product does
silent. pm:answers.md has "a count and the names every time, and a confirm that has to be pressed
when anybody in the room is outside the deal team", which is about what is shown, not what is kept.
A thread line is kept whole and for ever (legal-activity.r.a-thread-row-is-kept-whole-and-for-ever).

### 4. What our code does today
legal-activity.history.thread copies who, what, to, rule and mentions; nothing about a room. QA's
roomConfirmed flag is passed, not stored (today.md o.03).

### 5. Options
1. Keep that legal confirmed and how many were outside, with no names.
2. Keep the confirm and the names.
3. Keep nothing.

### 6. Cost to people part way through
n/a: lines already written keep no confirm under every option; no members, runs or queues.

### 7. Data shape and undo
Options 1 and 2 add a stored value to the line, kept for ever. Names kept cannot be un-kept without
a data move; a count can.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation) and Art. 17: names of people outside the deal team, kept for
ever on a thread, are personal data of people who never used the app. A count is not.

### 9. Pick and why
Option 1: it records that legal chose to send, without keeping outsiders' names. Pre-mortem: three
months on, a client asked who saw a reply and the count did not say who. Guard: the Slack channel
itself keeps its own member list for that.

### 10. Proof that it works
Given RQ-2140 from a seeded test channel with one test member outside the deal team
When Sam confirms the room and posts a reply
Then line L1 shows that Sam confirmed with 1 person outside the deal team, and holds no name of that person
