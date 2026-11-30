---
slice: slice.legal-activity-send-reply-to-channel
kind: questions
made_by: make-decisions
date: 2026-11-27
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.legal-activity-send-reply-to-channel 

16 questions, all one-way doors, for the person, in 4 batches of at most 5. Two were withdrawn or
reused: q.legal-activity-send-reply-which-joined-thread is answered by Nishtha Sharma's
dec.2026-11-21.the-thread-map-holds-a-list-of-threads, and q.legal-activity-notes-before-lb-318-reach-the-named
by dec.2026-11-19.old-notes-reach-the-people-they-name. While nobody answers, the rows they block stay as
cases.md has them, and the send runs as today's code does (any signed-in caller sends, no room is shown,
a failed post can go twice).

Some were answered on Atlas LB-953 on 2026-11-21 by Apoorva Ankit, to Naman Kumar's four questions
("1 > A / 2> A / 3> A / 4> B"). Those answers are not in pm:answers.md yet, so none counts until pm-loop's
save_answer.py saves it; each block that one bears on says so and stays open.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send, 2 history rows | Not sent with Try again, Not known if sent on no answer, the line's id as a marker in each post, Try again reads the thread for it first (no post when unreadable), a claim longer than the slowest post; the sender told when nobody is assigned | wait |
| 1 | q.legal-activity-send-reply-who-may-on-the-server | legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people | the send checks legal on the server, and the room reader drops its assignee branch | wait |
| 1 | q.legal-activity-send-reply-confirm-held-on-server | legal-activity.send-reply-to-channel.k.sent-with-no-composer, legal-activity.legal-intake-add-note.k.room-changes-before-the-post | the send reads the room again itself | wait |
| 1 | q.legal-activity-send-reply-a-note-naming-the-asker-is-shown | legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app | it stays a note, shown to the asker by their mention | wait |
| 1 | q.legal-activity-how-a-requester-tag-is-stored | legal-activity.send-reply-to-channel.k.a-note-naming-the-asker-leaves-the-app | the line keeps to = the requester, and mentions holds only app users | wait |
| 2 | q.legal-activity-send-reply-who-counts-as-inside | legal-activity.legal-intake-add-note.k.who-counts-as-inside | the asker, the deal team and everyone in legal | wait |
| 2 | q.legal-request-channel-who-is-in-the-room | hp.room-lookups-misplace-insiders, hp.what-the-room-is-per-source | read each time the composer opens; mail room is To and Cc | wait |
| 2 | q.legal-activity-send-reply-which-lines-go-out | legal-activity.send-reply-to-channel.k.which-lines-go-out | only legal's Message [Requester] to the asker, and a comment that @-mentions the asker | wait |
| 2 | q.legal-activity-send-reply-same-email-other-account | hp.room-lookups-misplace-insiders | Add Note by user id; a member from another workspace is listed outside | wait |
| 2 | q.legal-activity-send-reply-mail-subject-in-open-threads | legal-activity.send-reply-to-channel.k.mail-subject-in-a-running-thread | an open thread keeps its own subject with Re: | wait |
| 3 | q.legal-activity-send-reply-unread-room | legal-activity.legal-intake-add-note.k.a-room-that-could-not-be-read | show that the room could not be read, and ask for the confirm | wait |
| 3 | q.legal-activity-send-reply-mass-mention | legal-activity.send-reply-to-channel.k.a-mass-mention-in-the-words | post the words as plain text, so a mass mention pings nobody | wait |
| 3 | q.legal-activity-send-reply-room-confirm-kept | legal-activity.legal-intake-add-note~legal-activity.history.thread | keep that legal confirmed and how many were outside, with no names; names QA already stored are erased | wait |
| 3 | q.legal-activity-channel-an-update-posted-once | hp.update-post-resends-or-skips-the-room | one shared sent mark; a failed update shows Not sent with Try again | wait |
| 3 | q.legal-activity-channel-is-a-tagged-persons-handle-kept | hp.tagged-persons-handle-kept | nothing is kept | wait |
| 4 | q.legal-activity-send-reply-erase-what-went-out | hp.posted-message-outlives-the-request, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-request.delete~legal-activity.f.msg | on a request delete, a delete call to Slack or Teams with each stored sentId, and legal is told what stays (every mail) | wait |

## q.legal-request-channel-a-reply-from-legal-that-did-not-go-out

```question
id: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.legal-intake-add-note~legal-activity.history.thread, legal-activity.legal-intake-add-note~legal-request.history.activity, legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send, hp.claim-and-mark-let-a-line-post-twice, hp.no-answer-and-thrown-failures-and-try-again, hp.send-mark-and-failure-note-not-on-the-send-page, hp.posted-message-outlives-the-request, hp.old-lines-go-out-with-a-later-send]
ask: Legal's reply is written on the request, and the channel refuses it, does not answer, answers late, or throws. What does the line show, who is told (also when the request has no assignee), and how does a sent mark on the line stop a second post, including when a post takes longer than the 60 s claim? The sent mark is a new stored value on the line, and a Clavia note that names the asker and the person told is a new history line. Answered in part on Atlas LB-953 on 2026-11-21 by Apoorva Ankit, "2> A": a failed post shows "Not sent to Slack" with Try again, and the assignee is told. That answer must be saved with pm-loop's save_answer.py before it counts. It does not say who is told when nobody is assigned, nor the no-answer state; engineering still settles the sent mark's stored shape and the claim length. What happens to a message already posted outside when the request is deleted is q.legal-activity-send-reply-erase-what-went-out.
options: [the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice; the assignee is told, or the lawyer who sent it when nobody is assigned | the line stays, marked Not sent with Try again when the channel refused or threw, and Not known if sent when it did not answer; every post carries the line's own id as a hidden marker (Slack message metadata, a Teams message property, a mail Message-ID header), because a sent id comes back only when the post answers; Try again first reads the thread for that marker and posts only when it is not there; when the thread cannot be read, Try again posts nothing, leaves the line Not known if sent and says why; the claim lasts longer than the slowest post, so a second run cannot claim a line still posting; the assignee is told, or the lawyer who sent it when nobody is assigned | as the first option, but when nobody is assigned the Legal Admins are told | as the first option, but when nobody is assigned nobody is told beyond the Not sent mark | the line is taken back and the person is told to post again | the run tries again by itself for an hour, and says nothing]
recommended: the line stays, marked Not sent with Try again when the channel refused or threw, and Not known if sent when it did not answer; every post carries the line's own id as a hidden marker (Slack message metadata, a Teams message property, a mail Message-ID header), because a sent id comes back only when the post answers; Try again first reads the thread for that marker and posts only when it is not there; when the thread cannot be read, Try again posts nothing, leaves the line Not known if sent and says why; the claim lasts longer than the slowest post, so a second run cannot claim a line still posting; the assignee is told, or the lawyer who sent it when nobody is assigned
default_if_no_answer: wait
reference: silent: what happens to legal's reply when the channel refuses it or does not answer, who is told, and how a second post is stopped
read:
- pm:answers.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-25-teams-intake.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-21-channel-deploy.md
- pm:request-2026-11-24-intake-by-email.md
searched: [not sent, try again, failed post, did not answer, twice, sent mark, unassigned]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the sent mark (state with a third value Not known if sent, sent time, sent id, claim token and claim end) is a new stored value on the line's msg, the line's id is written into every post as a marker, and its shape is what every later send reads
- people part way: yes, lines written before the send was on, lines a thrown failure left sending, and a line whose 60 s claim ran out while its post still runs carry no trustworthy mark, and the answer decides whether a later Try again posts them
- deletes data: no, every recommended option keeps the line; the option that takes the line back deletes it and is not recommended
- sends to real people: yes, a Try again or a second run posts into a thread outsiders may read, a post cannot be taken back, and the failure note goes to a person (assignee, sender or Legal Admins)
- money: no, nothing is charged
- law or privacy: yes, the Clavia failure note copies the asker's name and the told person's name into the request's history, which is personal data kept for ever
- permissions: no, the same people may send and try again; who may is the separate q.legal-activity-send-reply-who-may-on-the-server
blocks: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once, legal-activity.legal-intake-add-note~legal-activity.history.thread, legal-activity.legal-intake-add-note~legal-request.history.activity, legal-activity.send-reply-to-channel.k.two-runs-on-one-line, legal-activity.send-reply-to-channel.k.no-answer-then-try-again, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-activity.send-reply-to-channel.k.lines-written-before-the-send]
who: the PM, Apoorva Ankit (what the line shows and who is told, answered in part on Atlas LB-953 on 2026-11-21, to be saved), and engineering (the sent mark's stored shape and the claim length)
batch: 1
status: open
answer: none
```

### 1. Restate the case
Sam (legal) writes a reply to Priya on RQ-2140, raised from #deal-acme. Add Note writes line L1 and
calls the send. Slack refuses, does not answer in time, answers after 90 s, or the connector throws.
What does L1 show, who is told (RQ-2141 has nobody assigned), and what stops a second post when Sam
presses Try again, two runs start on L1 at once, or a run claims L1 at 61 s while the first post
still runs? Rows: the two history rows, k.two-runs-on-one-line, k.no-answer-then-try-again,
k.try-again-after-the-request-is-gone, k.lines-written-before-the-send. Hard parts:
hp.claim-and-mark-let-a-line-post-twice, hp.no-answer-and-thrown-failures-and-try-again,
hp.send-mark-and-failure-note-not-on-the-send-page, hp.posted-message-outlives-the-request,
hp.old-lines-go-out-with-a-later-send.

### 2. Who is hurt, and how many
Each person in the asker's channel gets a second copy when a post goes twice: in a channel of 250,
250 people. Legal gets no word when a post throws (today.md t.12), and nobody at all on an unassigned
request: unknown: count unassigned requests joined to a thread on the tenant. Every line written
before the send was on is an old line with no mark: unknown: count the reply lines with `to`.

### 3. What the reference product does
silent. The PM team is the reference. pm:answers.md says replies reach the asker where they asked
("legal's replies on the request reach the asker where they asked"), but no saved row says what a
failed post shows. A request with nobody on it shows "the lawyer's name or Unassigned"
(q.legal-request-channel-who-has-it-when-nobody-does), so unassigned requests are real, and no row
says who is told about them. I opened the five pages list_open.py named and answers.md; none covers a
failed or doubled post. The one PM word on it is on Atlas LB-953 (Apoorva Ankit, 2026-11-21, "2> A":
"Not sent to Slack" with Try again, and the assignee is told). It is not in pm:answers.md yet, so it
is not quoted as the reference here.

### 4. What our code does today
legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so and
legal-activity.send-reply-to-channel.r.a-reply-is-sent-once are `unknown`. The send claims the line
for 60 s, then Mark the line writes be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "at: now, claimedUntil: 0",
which drops the token and lets a sent line be claimed again (t.11). A post slower than 60 s lets a
second run claim the line while the first still posts. An answer of ok false marks the line failed
and writes a Clavia note naming the assignee:
be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "mentions: assignee ? [[userId: assignee",
so with no assignee the note names nobody. A throw ends the run with the line sending and nobody told
(t.12). No screen shows Not sent or Try again (t.13).

### 5. Options
1. The line stays, marked Not sent with Try again, and a sent mark stops it going twice; the assignee
   is told, or the sender when nobody is assigned (the book's option, with the Atlas "2> A" screen).
2. The same, plus four guards the person must see: a third state Not known if sent when the channel
   did not answer; every post carries the line's own id as a hidden marker (Slack message metadata, a
   Teams message property, a mail Message-ID header), since the send stores sentId only when the post
   answered (be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "if (ok) { st.sentAt = now; st.sentId = str(r.id) }");
   Try again first reads the thread for that marker and posts only when it is not there, and posts
   nothing, with the reason, when the thread cannot be read; and a claim that lasts longer than the
   slowest post. These change
   k.no-answer-then-try-again and k.two-runs-on-one-line, and the rules
   legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so and
   legal-activity.send-reply-to-channel.r.a-reply-is-sent-once.
3. As 1, but on an unassigned request the Legal Admins are told.
4. As 1, but on an unassigned request nobody is told beyond the Not sent mark.
5. The line is taken back and the person is told to post again.
6. The run tries again by itself for an hour, and says nothing.

### 6. Cost to people part way through
Lines already sending when the fix lands: under 1 to 4 they are marked Not sent when their claim ends,
and a Try again sends them once (under 2, only after the thread is read). A line whose 60 s claim ran
out while its post still runs: under 1 a Try again at 61 s claims it and posts a second copy; under 2
the longer claim refuses the second run, and the thread read finds the first post. Under 5 such lines
vanish; under 6 they go out again up to an hour late. Lines written before the send was on: under 1
to 4 they carry no mark and are never sent unless somebody presses Try again; under 6 a sweep could
post them. Unassigned requests: under 1 and 2 the sender is told, under 3 every Legal Admin, under 4
nobody.

### 7. Data shape and undo
Options 1 to 4 store state, sentAt, sentId, error and the claim token in the line's msg, and keep the
token after the post; option 2 adds the state Not known if sent and a longer claim end, and writes the
line's id into each post outside as its marker (nothing new in the app's store beyond the msg keys). Option 5
deletes the line. Option 6 stores a retry count. A post that went out cannot be taken back under any
option; the stored mark can change shape later only by a data move.

### 8. Law and privacy
GDPR Art. 5(1)(c): the Clavia failure note copies the asker's and the told person's names into the
request's thread; telling every Legal Admin (option 3) spreads them further. The message already posted
outside and erasure (Art. 17(2), Art. 19) are their own question,
q.legal-activity-send-reply-erase-what-went-out. n/a for CAN-SPAM: a reply to a person's own ask is
not marketing.

### 9. Pick and why
Option 2. It keeps legal's words, tells someone on every request, and the guards close the three ways
a line goes twice (two runs, a late answer, a slow post). The marker is what makes the thread read
work after no answer, when there is no sentId. Pre-mortem: three months on, Slack's thread read failed
during an outage and Try again refused to post at all. That is chosen, not a fault: option 2 posts
nothing when the thread cannot be read, keeps the line Not known if sent and says why, so legal can
check the thread by eye. Second pre-mortem: a mail server stripped the custom header. Guard: the mail
marker is the Message-ID the send sets itself, which mail servers keep.

### 10. Proof that it works
Given RQ-2140 from a seeded test channel with reply line L1, RQ-2141 from the same channel with nobody assigned and reply line L2 by Sam, and a Slack connector stub that throws on L2, that on L1's first send posts L1 into the thread and then withholds its answer, that on L1's next send posts and answers only after 90 s, and a second stub on RQ-2143 whose thread read fails
When L2 is sent; L1 is sent, gets no answer, and Sam presses Try again; then L1 is sent again and a Try again starts at 61 s while that post still runs; two Try again calls on L1 start at once; and Sam presses Try again on RQ-2143's not-known line L3
Then L2 shows Not sent to Slack with Try again and Sam gets one Clavia note; L1 shows Not known if sent after no answer, Try again finds L1's marker and posts nothing, and the thread holds L1's words exactly once after every Try again and every second run; L3 posts nothing and says the thread could not be read


## q.legal-activity-send-reply-who-may-on-the-server

```question
id: q.legal-activity-send-reply-who-may-on-the-server
slice: slice.legal-activity-send-reply-to-channel
cases: [legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people, hp.any-signed-in-caller-sends-as-legal, hp.room-and-send-gates-admit-different-people]
ask: Who may send a line out is already decided: only legal (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, which replaces the same day's dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out). Today nothing on the server holds it: any signed-in user who calls Add Note with a reply and a to gets it posted into the asker's thread as legal, and the room reader also lets in the request's assignee who is not legal. Where is the legal-only check made, and does the room reader drop its assignee branch?
options: [the send itself checks that the writer of the line is legal (lawyer or legal admin) before it posts, and the room reader lets in legal only, dropping its assignee branch; anybody else's line stays on the request and nothing is posted | Add Note refuses a reply with a to from anybody who is not legal, so no line is written, and the room reader drops its assignee branch | the send checks legal on the server, and the room reader keeps its assignee branch, so an assignee who is not legal may see the room but not send | keep today: no check on the server; only the screen hides the composer from people who are not legal]
recommended: the send itself checks that the writer of the line is legal (lawyer or legal admin) before it posts, and the room reader lets in legal only, dropping its assignee branch; anybody else's line stays on the request and nothing is posted
default_if_no_answer: wait
reference: pm:answers.md "non legal deal team member will not be able to send comment from clavia"
reference_option: the send itself checks that the writer of the line is legal (lawyer or legal admin) before it posts, and the room reader lets in legal only, dropping its assignee branch; anybody else's line stays on the request and nothing is posted
door: one-way
door_tests:
- stored data: no, no field or shape changes; the check reads the caller's roles
- people part way: no, a line already written stays as it is; only new sends are checked
- deletes data: no, nothing is removed; a refused line stays on the request
- sends to real people: yes, the pick decides whether a caller who is not legal can still get words posted into a thread outside people read
- money: no, nothing is charged
- law or privacy: yes, a caller who is not legal can today post words under legal's name into a client's thread
- permissions: yes, the server's check changes from any signed-in user to legal only, and the assignee who is not legal loses the room under the recommended option
blocks: [legal-activity.send-reply-to-channel.k.a-caller-who-is-not-legal, legal-activity.send-reply-to-channel.k.room-reader-and-send-admit-different-people]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ravi, a requester who is not legal, calls Add Note on RQ-2140 with kind reply and to = Priya. Today
the line is written and the send posts "Ravi (Legal): ..." into #deal-acme. Ken, the assignee who
is not legal, may read the room, though the decided rule lets only legal send. The question is not
who may send (decided) but where that is held, and whether Ken keeps the room. Rows:
k.a-caller-who-is-not-legal, k.room-reader-and-send-admit-different-people. Hard parts:
hp.any-signed-in-caller-sends-as-legal, hp.room-and-send-gates-admit-different-people.

### 2. Who is hurt, and how many
Every person in every joined channel can get words under legal's name from any signed-in user, up to
250 in a channel of 250: unknown: count the signed-in users on the tenant who hold no Legal role. An
assignee who is not legal: unknown: count requests whose assignee holds no Legal role.

### 3. What the reference product does
pm:answers.md "non legal deal team member will not be able to send comment from clavia". Two agreed
person decisions of 2026-11-23 by Nishtha Sharma pull apart:
dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out (a deal-team member who is not legal
may tag the requester and it goes out) and the later
dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment (the words above). The later one
states the rule and replaces the earlier; the book's own question block says so
(q.legal-activity-channel-where-a-deal-team-member-tags-the-requester, "Taken back the same day"), and
a write-prd agent is marking the earlier decision replaced. Neither says where the check runs; only a
check on the server holds the rule for a direct call.

### 4. What our code does today
legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked (status today): any signed-in
user may post. The send lets every call from Add Note through:
be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "boolean fromNote = parent ==".
The room reader refuses anyone who is neither legal nor the assignee:
be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "Only legal can see who is in the room."

### 5. Options
1. The send checks the writer is legal before it posts, and the room reader lets in legal only
   (the reference's way).
2. Add Note refuses a reply with a to from anybody not legal, and the room reader drops the assignee.
3. The send checks legal, and the room reader keeps the assignee branch (see, not send).
4. Keep today: the screen alone hides the composer.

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
Option 1: it holds the later, standing ruling on the server, and the line is not lost. Pre-mortem:
three months on, the build read the earlier, still-agreed decision and let a deal-team member send.
Guard: the earlier decision is marked replaced in the book before S5, and the proof below runs a
deal-team member who is not legal. Second pre-mortem: a legal admin whose Legal role came from a team
the check does not read was refused. Guard: the check reads the same Legal role the request page uses
(dec.2026-11-19.side-and-level-roles-given-by-six-teams).

### 10. Proof that it works
Given RQ-2140 from a seeded test channel, Ravi signed in with no Legal role, Lee on the deal team with no Legal role, and Ken as assignee with no Legal role
When Ravi and Lee each call Add Note with kind reply and to = Priya, and Ken opens the room
Then both lines are on RQ-2140, nothing is posted into the thread, and Ken is refused the room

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
batch: 2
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

PM answers given on Atlas, not saved yet: Apoorva Ankit on LB-953, 2026-11-21, "3> A" ("Add that connection so the warning lists names", for Teams) and "4> B" ("Reply-all, listing everyone on To and Cc in the warning", for mail). They are partial answers: they settle the Teams and mail parts of option 1 only. The read time, the match by login email and leaving out the bot and mailbox are in no PM answer, so pm-loop saves 3> A and 4> B as partial answers and the person still picks the rest; this is not a pick of option 1.

```question
id: q.legal-request-channel-who-is-in-the-room
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.room-lookups-misplace-insiders, hp.what-the-room-is-per-source]
ask: Before legal's reply goes out, legal is shown who else is in the room. How is that list read, and what is the room for a Slack channel, a Teams post, a direct message and a mail?
options: [the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed | the list is read once, when the request is raised, and kept on the request | the count only is read, and names are not]
recommended: the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed
default_if_no_answer: wait
reference: silent: when the room list is read, how a member is matched to the deal team, and how a Teams room is read; the saved PM rows say only that legal is shown the room (pm:answers.md "Legal is shown who else is in that channel before the reply goes") and that a mail reply goes reply-all
searched: [room, read, match, login email, Teams connection, To and Cc]
read:
- pm:answers.md
- pm:request-2026-11-21-channel-deploy.md
- pm:request-2026-11-25-form-from-a-channel.md
- pm:request-2026-11-15-legal-raises-its-own.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-02-in-app-source-is-manual.md
- pm:request-2026-11-25-teams-intake.md
- pm:request-2026-11-24-intake-by-email.md
reference_option: none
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
batch: 2
status: open
answer: none
```

### 1. Restate the case
Sam replies to Priya on three requests: RQ-1 from #deal-acme (Slack), RQ-2 from a Teams post, RQ-3 from a mail with Ken on Cc. What list does the composer show for each before Post? Covers hp.room-lookups-misplace-insiders and hp.what-the-room-is-per-source.

### 2. Who is hurt, and how many
Every person in a room is named to legal. A wrong list hurts the asker's colleagues (an insider shown as outside makes a needless confirm) or the company (an outsider missed). Today a room read makes up to 50 Slack lookups and keeps 50 users (hp.room-lookups-misplace-insiders). Count: unknown, count on the tenant the requests per source.

### 3. What the reference product does
Silent on the choice. The saved rows say only that legal is shown the room, pm:answers.md "Legal is shown who else is in that channel before the reply goes", and that a mail reply goes to pm:answers.md "everyone on the mail, as reply-all", so the mail room is To and Cc. Every option shows a room, so the quote picks none. No saved PM page says when the list is read, how a member is matched, or how a Teams room is read. Unsaved, on Atlas LB-953 (2026-11-21): a Microsoft Teams connection so the Teams warning lists names ("3> A"), and reply-all with everyone on To and Cc in the warning ("4> B"). These are notes, not the reference, until save_answer.py saves them.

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
Option 1. It keeps no personal data, matches the reply-all rule already decided, and fits the unsaved Atlas answers 3> A and 4> B; the read time and the email match are my recommendation, not the PM's. Pre-mortem: a big channel (250 members) makes the composer wait, or a deal-team member with two accounts on one email is shown as outside. Guard: proof rows for a room past 50 (hp.slack-room-reads-one-page-and-sorts-50) and for a member with two users.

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
options: [only legal's Message [Requester] whose to is the request's asker, and a comment that @-mentions the asker; a Message [Requester] whose to is anybody else, the asker's own lines, an answer to a line and a line that came in from the channel never go out | every reply with a to, whoever wrote it | every reply, as the add-note rule reads today]
recommended: only legal's Message [Requester] whose to is the request's asker, and a comment that @-mentions the asker; a Message [Requester] whose to is anybody else, the asker's own lines, an answer to a line and a line that came in from the channel never go out
default_if_no_answer: wait
reference: pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
reference_option: only legal's Message [Requester] whose to is the request's asker, and a comment that @-mentions the asker; a Message [Requester] whose to is anybody else, the asker's own lines, an answer to a line and a line that came in from the channel never go out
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
batch: 2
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
Option 1. It is the PM's rule and today's code, plus the comment the PM added on 2026-11-21. The add-note rule's wording should be narrowed to match. Pre-mortem: a Message [Requester] written from Clavia's chat with a to of someone other than the asker goes out. Guard: option 1 itself sends only when the to is the request's asker; cases.md row legal-activity.send-reply-to-channel.k.which-lines-go-out now says so, and hp.which-lines-go-out-and-where carries its proof (a Message [Requester] whose to is not the asker posts nothing).

### 10. Proof that it works
Given RQ-1 raised from the QA test channel #lbqa-room by the test asker vinayreq
When the asker posts Send Answer on the requester view, and the lawyer then posts a Message [Requester]
Then the thread gains one new message, the lawyer's, and the asker's answer is only on the request; and a Message [Requester] sent from Clavia's chat with a to of a QA test user who is not the asker posts nothing into the thread and stays on the request

## q.legal-activity-send-reply-same-email-other-account

```question
id: q.legal-activity-send-reply-same-email-other-account
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.room-lookups-misplace-insiders]
ask: The room reader matches a Slack member to platform users by email, and Slack holds one member per email in a workspace. So a Slack member whose email belongs to two platform users cannot be told apart in the room, and a member from another workspace (Slack Connect) is matched by email too. Who is the requester in the room, and in Add Note, where the requester may answer legal's message?
options: [Add Note takes only the submitter's own user id as the requester; in the room, a member of the request's own workspace whose email belongs to two platform users is the asker when one of them is the submitter; a member from another workspace (Slack Connect) is never matched to a platform user by email and is listed outside, even with the asker's or a deal-team member's email | any platform account with the requester's login email is the requester in Add Note too, and in the room every member is matched by email, members from another workspace too (the room reader today) | a Slack member whose email belongs to two platform users is listed with both names and the confirm is asked, a member from another workspace is listed outside, and Add Note takes only the submitter's own user id]
recommended: Add Note takes only the submitter's own user id as the requester; in the room, a member of the request's own workspace whose email belongs to two platform users is the asker when one of them is the submitter; a member from another workspace (Slack Connect) is never matched to a platform user by email and is listed outside, even with the asker's or a deal-team member's email
default_if_no_answer: wait
reference: silent: whether a second account on the requester's login email is the requester, and whether a member from another workspace is matched by email
searched: [requester, submitter, same email, second account, login email, Slack Connect, another workspace]
read:
- pm:answers.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-23-tag-requester-across-sources.md
- pm:request-2026-11-24-intake-by-email.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-21-channel-deploy.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the choice reads the submitter's user id and email and the member's workspace, which the request and Slack give today; nothing new is stored
- people part way: no, a reply already sent or an answer already posted stays as it is
- deletes data: no, nothing is removed
- sends to real people: yes, under option 2 a reply goes out with no confirm into a room holding a member of another company matched only by an email
- money: no, nothing is charged
- law or privacy: yes, a member of another company would read legal's words as the asker or as the deal team, unseen
- permissions: yes, the requester may answer legal's message in Add Note; option 2 gives that right to every account on the email
blocks: [hp.room-lookups-misplace-insiders]
who: the PM, Apoorva Ankit, with engineering for today's fact
batch: 2
status: open
answer: none
```

Raised by the decision review (rv1.12, reworked for rv2.05), and asked on LB-953 by Vinay Khatri: "does Add Note count another account with the requester's email as the requester?"

### 1. Restate the case
Priya raised RQ-1 from #deal-acme as platform user P1 (priya@acme.com); platform user P2 has the same email. Slack has one member for priya@acme.com in Acme's workspace. #deal-acme is shared by Slack Connect with Beta Corp, and Beta's member Bo has the email of Dev, a deal-team user. Sam replies to Priya. Who in the room is the asker or the deal team, and may P2 answer Sam as the requester in Add Note? Covers hp.room-lookups-misplace-insiders.

### 2. Who is hurt, and how many
The requester, the holder of a second platform account, and the company when a member of another company is sorted inside. Count: unknown, count on the tenant the platform users that share an email and the Slack Connect members of channels requests come from.

### 3. What the reference product does
Silent. pm:answers.md names "the person who asked" as one who may post, and pm:request-2026-11-23-tag-requester-across-sources.md matches people on a source "by the email they log in to the app with", but no saved PM page says whether two accounts on one email are one person, or whether a member of another workspace is matched by email. Pages read are listed in read:.

### 4. What our code does today
The room reader matches each Slack member to platform users by email only: be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "List us = asList(byEmail[email])", and the asker by the submitter's email: be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "str(sub.email).equalsIgnoreCase(email)". The member's workspace is read only for people already sorted outside: be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "otherCompany: ourTeam && str(m.team)". So Bo is sorted deal team today. Add Note lets the requester answer legal's message only as the submitter's own user id: be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "str(asMap(asked.submitter).userId) == meId" (legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message).

### 5. Options
1. Add Note: submitter's user id only (today). Room: an own-workspace member whose email has two platform users is the asker when one is the submitter (today); a member from another workspace is never matched by email and is listed outside (new). 2. Email is enough everywhere: P2 may answer in Add Note, and Bo is deal team (the room today). 3. A shared-email member is listed with both names and the confirm is asked; another workspace's member is outside; Add Note by user id.

### 6. Cost to people part way through
None for lines already written. A deal-team member who works from a partner's workspace is listed outside under options 1 and 3 from the next reply, so legal presses one more confirm. Under option 2 a requester's second account may answer from the next line.

### 7. Data shape and undo
Nothing new is stored under any option: the runs read the submitter and the member's workspace as given today. The rule can be changed later, but a reply posted without a confirm cannot be taken back from Slack.

### 8. Law and privacy
GDPR Art. 5(1)(f) (confidentiality) and Art. 32 (security): another company's member must not get inside the room by an email match they control in their own workspace. No marketing law applies.

### 9. Pick and why
Option 1. Inside one workspace, Slack's one member per email means the mailbox is the asker's, so the room cannot and need not tell P1 from P2. Across workspaces the email is set by another company, so it proves nothing. Add Note keeps its user-id check. Pre-mortem: Dev also works from Beta's workspace and is listed outside, so legal confirms a needless warning. Guard: the confirm lists the name, so the cost is one press, not a leak.

### 10. Proof that it works
Given RQ-1 raised from the QA test channel #lbqa-room, shared by Slack Connect with a second QA test workspace, where a member of that workspace has the email of a QA test user on RQ-1's deal team, and nobody else outside is in the room
When the lawyer opens the Message composer on RQ-1 and writes a reply to the asker
Then the room lists that member as outside and asks for the confirm before Post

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
batch: 2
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
batch: 3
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
batch: 3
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
ask: When legal sees who is in the room and presses confirm because somebody there is outside the deal team, is that confirm kept on the reply line, and with what? QA may be ahead of this repo: maker-b reports that QA's Send Reply To Channel (unify-apps/uacode#66083, merged 2026-11-26) already stores the names of the people outside on a held line. This repo's backend/ export predates that change, so it is not checked here. If it is true, QA lines already hold outsiders' names, and what happens to those names is part of this answer.
options: [the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names; names already stored on QA lines are erased by a data move | the reply line keeps the confirm and the names of the people outside the deal team, and names already stored stay | the reply line keeps the confirm and the count, with no names, and names already stored on QA lines stay as they are | nothing is kept, the confirm only lets the send go; names already stored on QA lines are erased by a data move]
recommended: the reply line keeps that legal confirmed, and how many people outside the deal team were in the room, with no names; names already stored on QA lines are erased by a data move
default_if_no_answer: wait
reference: silent: whether the room confirm is kept on the reply line
read:
- pm:answers.md
- pm:request-2026-11-18-intake-from-channels.md
searched: [confirm, room, kept, outside the deal team, history]
reference_option: none
door: one-way
door_tests:
- stored data: yes, a confirm and a count, or names, are new stored values on the line, and names QA may already store would be rewritten by a data move
- people part way: yes, lines on QA already held with outsiders' names (if maker-b's report holds) are part way, and the answer decides what happens to them
- deletes data: yes, the recommended option erases names already stored on QA lines
- sends to real people: no, the confirm is kept or not after the post; what is sent is the same under every option
- money: no, nothing is charged
- law or privacy: yes, keeping the names of people outside the deal team is personal data kept for ever on the thread
- permissions: no, the same people may confirm and read the line
blocks: [legal-activity.legal-intake-add-note~legal-activity.history.thread]
who: the PM, Apoorva Ankit
batch: 3
status: open
answer: none
```

### 1. Restate the case
Sam sees 14 others in #deal-acme, Ken outside the deal team, and presses confirm. Is that kept on
line L1, and with what? And if QA already stored "Ken" on held lines, what happens to it? Row:
legal-activity.legal-intake-add-note~legal-activity.history.thread.

### 2. Who is hurt, and how many
Each person outside the deal team in a room legal confirmed, if names are kept: up to 249 per
channel of 250. Legal, later asked who saw a reply, if nothing is kept. QA lines that may already
hold names: unknown: count lines on QA whose msg holds outsiders, after a re-export.

### 3. What the reference product does
silent. pm:answers.md has "a count and the names every time, and a confirm that has to be pressed
when anybody in the room is outside the deal team", which is about what is shown, not what is kept.
A thread line is kept whole and for ever (legal-activity.r.a-thread-row-is-kept-whole-and-for-ever).

### 4. What our code does today
In this repo's export, legal-activity.history.thread copies who, what, to, rule and mentions, and
nothing about a room; the export has no room confirm at all. QA is ahead of this export: by
unify-apps/uacode#66083 (merged 2026-11-26, today.md o.03) QA holds a message until roomConfirmed is
passed, and maker-b reports that it stores the outsiders' names on the held line. That is not
checked here, because backend/ predates the change; o.03 asks for a re-export before S5.

### 5. Options
1. Keep that legal confirmed and how many were outside, with no names; erase names QA already stored.
2. Keep the confirm and the names; names already stored stay.
3. Keep the confirm and the count; names already stored on QA stay.
4. Keep nothing; erase names QA already stored.

### 6. Cost to people part way through
Lines written on QA since 2026-11-26 may already hold outsiders' names (unverified here). Under 1
and 4 those names are erased by a data move; under 2 and 3 they stay for ever on the thread. Lines
written before #66083 hold no confirm under every option. No members, runs or queues.

### 7. Data shape and undo
Options 1 to 3 add a stored value to the line, kept for ever. Erasing names already stored (1, 4) is
a data move that cannot be undone. Names kept (2, 3) cannot be un-kept later without the same move;
a count can be dropped.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation) and Art. 17: names of people outside the deal team, kept for
ever on a thread, are personal data of people who never used the app. A count is not.

### 9. Pick and why
Option 1: it records that legal chose to send, without keeping outsiders' names, and does not leave
names QA may already hold. Pre-mortem: three months on, QA lines still held outsiders' names that
nobody erased after the PM chose a count. Guard: the re-export (o.03) counts those lines before S5,
and the data move is a task with that count.

### 10. Proof that it works
Given RQ-2140 from a seeded test channel with one test member outside the deal team, and a seeded line L0 whose msg holds that member's name
When Sam confirms the room and posts a reply, and the data move runs
Then line L1 shows that Sam confirmed with 1 person outside the deal team and holds no name, and L0 holds the count and no name

## q.legal-activity-channel-an-update-posted-once

```question
id: q.legal-activity-channel-an-update-posted-once
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.update-post-resends-or-skips-the-room]
ask: An update must reach the thread once: not twice for a message the reply send already posted, not with no room shown, and not lost when Slack is down. How?
options: [one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told | a sent mark on the line, set by whichever run posts it first, and a retry until the post lands | no mark, and a lost post is lost | a queue of its own per request]
recommended: one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told
default_if_no_answer: wait
reference: silent: whether a failed update is retried on its own or waits for Try again; the saved PM row "The same update is never emailed twice." (pm:request-2026-11-24-intake-by-email.md) fits options 1 and 2 alike
searched: [update, once, twice, retry, Try again, sent mark]
read:
- pm:answers.md
- pm:request-2026-11-24-intake-by-email.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-25-teams-intake.md
reference_option: none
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
batch: 3
status: open
answer: none
```

### 1. Restate the case
Sam's Message [Requester] on RQ-1 shows on Priya's requester view, so it is also a requester-view update. The reply send posts it after the room confirm. Later the update run is built and sees the same line. Does it post it again, post a failed one with no room, or skip it? Covers hp.update-post-resends-or-skips-the-room.

### 2. Who is hurt, and how many
Every asker on a channel or mail request, and everyone in their room: a double post, or legal's words posted with no room shown. Count: every legal message on a channel request once the update run is live; unknown, count on the tenant.

### 3. What the reference product does
Silent on retry. pm:request-2026-11-24-intake-by-email.md "The same update is never emailed twice." holds for options 1 and 2 alike, since both keep a sent mark; it does not say whether a failed update is retried on its own. Unsaved, on Atlas LB-953 (2026-11-21), the PM chose for a failed reply "The line shows "Not sent to Slack" with Try again, and the assignee is told" ("2> A") over automatic retries. That is a note until save_answer.py saves it, and it was asked about legal's reply, not about updates.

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
Option 1. It keeps never twice, never posts legal's message without the room, and matches the unsaved Atlas 2> A for legal's reply, so a failed reply and a failed update look the same. Pre-mortem: the update run reads the mark before the reply send has set it and posts first. Guard: both runs claim the line before they post, and the update run skips any legal message to the asker, which is the reply send's alone.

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
batch: 3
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

## q.legal-activity-send-reply-erase-what-went-out

```question
id: q.legal-activity-send-reply-erase-what-went-out
slice: slice.legal-activity-send-reply-to-channel
cases: [hp.posted-message-outlives-the-request, legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-request.delete~legal-activity.f.msg]
ask: Legal's reply went out into the asker's Slack thread, Teams conversation or mail, and may name the asker. Later a Legal Admin deletes the request. The line and its sent mark go with the request, but the posted message stays outside the app. Does the delete try to remove it there? This is about a request delete only. An erasure request from a person stays as Apoorva Ankit ruled on 2026-10-29 (no erasure path, none to be built for now) unless she reopens it, which would be a separate question.
options: [the delete reads each line's stored sentId before the thread goes, makes a delete call to Slack or Teams for each post, and tells legal which messages stay because they could not be removed (every mail, and any post the call could not reach) | the delete removes nothing outside, but the delete dialog tells legal which messages stay outside the app and where | nothing: the delete erases what is in the app, and the posted messages stay with no word to anybody]
recommended: the delete reads each line's stored sentId before the thread goes, makes a delete call to Slack or Teams for each post, and tells legal which messages stay because they could not be removed (every mail, and any post the call could not reach)
default_if_no_answer: wait
reference: silent: what a request delete does to a message already posted outside the app
read:
- pm:answers.md
- pm:request-2026-11-18-intake-from-channels.md
- pm:request-2026-11-24-intake-by-email.md
- pm:request-2026-11-25-teams-intake.md
- pm:request-2026-11-21-channel-deploy.md
- pm:request-2026-11-25-form-from-a-channel.md
- pm:request-2026-11-15-legal-raises-its-own.md
- pm:request-2026-11-23-what-clavia-shares-in-slack.md
- pm:request-2026-11-02-row-menu-delete.md
searched: [delete, posted message, outside the app, sentId, Slack, erasure]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the delete must read each line's sentId before the cascade takes the thread, a new read in the delete's order of steps
- people part way: yes, messages posted before the send stored a sentId, and posts that got no answer, carry none and cannot be found
- deletes data: yes, the recommended option deletes messages in another system
- sends to real people: yes, a delete call is a write to another system that members of the channel see, and the tell goes to legal
- money: no, nothing is charged
- law or privacy: yes, legal's words may name the asker and stay readable outside the app after the request is gone (GDPR Art. 5(1)(e) storage limitation)
- permissions: yes, the Slack and Teams connections need a right to delete the bot's own messages
blocks: [legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone, legal-request.delete~legal-activity.f.msg, legal-activity.keep.with-request]
who: the PM, Apoorva Ankit, with engineering for the delete call
batch: 4
status: open
answer: none
```

### 1. Restate the case
Sam replied to Priya on RQ-2140; "Sam (Legal): Priya, the NDA ..." sits in #deal-acme. A Legal Admin
deletes RQ-2140. The line, its sent mark and the thread go with the request
(legal-request.delete~legal-activity.l.request, cascade). The Slack post stays. Hard part:
hp.posted-message-outlives-the-request. Rows: k.try-again-after-the-request-is-gone,
legal-request.delete~legal-activity.f.msg.

### 2. Who is hurt, and how many
The asker and anyone the words name, whose words stay in a channel of up to 250 people. Every reply
sent from a deleted request: unknown: count sent lines on requests later deleted.

### 3. What the reference product does
silent on a delete. The one PM row on removing a name is pm:answers.md, q.obj-lb-request-member-name-erasure,
Apoorva Ankit, 2026-10-29, in full: "nothing takes a name out: it stays. There is no erasure path and
none is to be built for now, which makes explicit that a request to be forgotten cannot be met today".
So a person's erasure request is out of this question and stays as she ruled, unless she reopens it.
A request delete is a hard delete (legal-request.delete), and no row names a message outside the app.
The intake pages for Slack, mail and Teams describe sending, not removing; the deploy page's Slack
switch "Delete chain of thought messages" is about Clavia's own working messages, not legal's reply.
The row-menu delete page is about deleting a request from the list, and names no channel, thread or
mail. I opened all nine pages in read; none covers it.

### 4. What our code does today
legal-activity.keep.with-request: a line lives as long as its request. The send stores sentId on the
line only when the post answered:
be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "if (ok) { st.sentAt = now; st.sentId = str(r.id) }".
Nothing reads it on a delete; legal-request.delete removes the request and its thread only.

### 5. Options
1. The delete reads each sentId first, makes a delete call to Slack or Teams, and tells legal what
   stays (mail cannot be recalled).
2. Remove nothing outside, but the delete dialog tells legal what stays and where.
3. Nothing.

### 6. Cost to people part way through
Messages posted before the send stored a sentId, and posts that got no answer, cannot be found under
option 1; they stay, and option 1's tell lists them as not removed. Under 2 they are listed; under 3
nobody knows.

### 7. Data shape and undo
Option 1 needs no new field, but the delete must read the sentIds before the cascade; a message
deleted in Slack or Teams cannot be brought back. Options 2 and 3 store nothing new. A mail that was
sent cannot be recalled under any option.

### 8. Law and privacy
GDPR Art. 5(1)(e) (storage limitation): legal's words stay outside after the request is gone.
GDPR Art. 17 erasure on a person's request is out of scope by the 2026-10-29 PM answer. n/a for
CAN-SPAM: not marketing.

### 9. Pick and why
Option 1: the delete is legal's choice to remove the request, and the app removes what it posted where
it can, and says what it could not. Pre-mortem: three months on, the Slack token lacked the right to
delete and every delete call failed silently. Guard: a failed call lists the message as not removed,
and the connect step asks for the right. Second pre-mortem: someone built option 1 on an erasure too.
Guard: the ask names the delete only.

### 10. Proof that it works
Given RQ-2140 from a seeded test channel with one sent reply L1 holding a sentId, and RQ-2142 from a seeded test mail thread with one sent reply
When a Legal Admin deletes RQ-2140 and RQ-2142
Then the Slack post of L1 is gone from the test channel, and the delete tells the Legal Admin that the mail reply on RQ-2142 stays in the mail thread
