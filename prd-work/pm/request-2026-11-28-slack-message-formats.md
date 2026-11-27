---
who: Nishtha Sharma
date: 2026-11-28
kind: request
part: part-4-requests
feature: feat.intake-channels
source: said in chat, updating the Slack side of Intake part 2 (feature-intake-channels.md), with a link to a doc; then answered on cards in the same chat
authority: Nishtha Sharma is a PM for Intake part 2 (said in chat 2026-11-21, "consider me as PM"). Her words decide what is new here. The doc she linked (prototype/slack-v3) is the reference for how Clavia's Slack messages look and what they say; what they do is decided by her card answers below, one by one, and a behaviour the doc shows that she has not decided is a question to her, with the doc's way as the recommended option (K67)
---

# Request: Clavia's Slack messages follow the "which replies go in a box" doc

The PM's words, as given:

I want to update PRD for slack. FIrst is we are following the attached protoype. https://claude.ai/artifact/6cNa9VeBT4FqdS3VDQ8XXz

The link is a doc titled "Clavia in Slack: which replies go in a box" (rev 21), copied into the repo
as `prototype/slack-v3/message-formats.md`.

## Her answers on cards, in chat, 2026-11-28

Each card was put to her in the same chat. Her pick is quoted as the card named it; the line after
it is what the card said that pick means.

1. What "following the prototype" means.
   Decide each one
   Each place where the doc's behaviour differs from the book is decided on its own; the look and wording of the messages come from the doc.

2. Approvals and obligation reminders in Slack.
   Still later (Recommended)
   The doc's Approval requested, Approval decided, Obligation reminder and Obligation updated messages are not taken now.

3. A message from legal with a file.
   File goes with it (doc)
   Legal can attach a file to a comment that tags the requester; it is posted under "Message from <name>" in the thread.
   This takes back her answer of 2026-11-23 that a comment never carries a document.

4. Files on every source.
   Every source (Recommended)
   The file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply.

5. Someone other than the requester replies in the thread.
   Always added (doc)
   The reply is added to the request, and they get a note only they see: "Thanks. I've added this to RQ-123 for legal. Priya is still the requester, so questions from legal go to them."
   This takes back her answer of 2026-11-21 that their words count only once legal adds them to the deal team.

6. The same in Teams.
   Teams matches Slack (Recommended)
   Someone other than the requester who replies in Teams is added the same way, with the same note.

7. The requester edits their Slack message.
   Edit changes nothing (keep mine)
   Her choice of 2026-11-27 stands; the doc's "Updated RQ-123 with your edit" line is not taken.

8. A file in a reply.
   Ask first (keep mine)
   Clavia asks first; on a yes it confirms with the doc's line, "Added Acme-NDA.docx to RQ-123 for Grace."

9. When the daily digest comes.
   Person picks time (keep mine)
   Each person's own time stands; the doc's "every working morning" is not taken.

The card answers that change an earlier decision (3, 4, 5 and 6) are also saved as answer rows in
`answers.md`, against the questions the book asks for them.

## Added the same day: the doc is for format only

The PM's words, as given:

so the doc which I uploded was only for format. dont take each emssage word for word

### The plain reading

From the doc the book takes the format rules only: which messages go in a box and which stay plain
(a box only for buttons, details, a table, a header or an input), a short title of 2 to 4 words on
every box, a body that does not repeat the title or open with a greeting, details one per line as
Field: value, a status change as one plain line with no bold, no emoji or leading icons, grey context
lines at the foot of a box, and the box's style (a light grey border, rounded, no colour bar). The
doc's wording of each message is not taken; the book keeps its own, except where her list below
replaces it. Behaviours the book did not have that came only from the doc's messages are not taken.

## Added the same day: her list of Slack changes, with its wording replacing the book's

Asked "Should I put this list into the book in the same PR, with its wording replacing the book's?",
she answered:

yes

Her list, as given:

Raising a request

1. Raise request responds at once. The confirm card is replaced in place by "Raised with legal by Priya Shah.", and "RQ-123 created" follows within a few seconds. (LB-1089, live)
2. The form has a loading step: "Opening the form · One moment, the form is on its way." (Seen on QA)
3. The requester is shown by their name everywhere, not their Slack handle "nishtha.sharma", including on form-raised requests. (LB-1095, not built)

Request created and status updates
5. The request-created card has no "Updates will follow in this thread…" line. (LB-1096, reported live)
6. Status updates are one plain line with no bold (LB-1096, reported live):

* A lawyer takes it on: "RQ-123 is now with Grace."
* Any working stage: "RQ-123 is now in progress with Grace."
* Signed, Answered, Sent or Notice Sent: "RQ-123 is completed."
* Cancelled: "RQ-123 was cancelled."
* Moved back to New or Intake: "RQ-123 is back in the queue." This is new; B1 doesn't cover moving back.
* A reason given with the move goes on the same line. This is new.

Files and replies
7. Only Word files can go into Documents. Any other file gets "Sent to legal on RQ-123. X did not come in: only Word files can be added." (LB-1094, live)
8. Confirmation wording:

* A reply: "Sent to Grace on RQ-123." ("Sent to legal…" if nobody is assigned; live)
* An answer to legal's question: "Sent your answer to Grace on RQ-123."
* After yes to a file: "Added X to RQ-123."
* After no to a file: "Okay, X stays on your message only."

Activity
9. A requester's Slack reply is labelled with their name ("Nishtha Sharma replied from Slack"), not "You wrote to Nishtha". (LB-1088, not built)
10. Nothing Clavia answers itself goes on Activity. This covers "any update?" and asks for internal information too, not only update asks. (LB-1093 goes further than B4; not built)
Message format (from the message-format doc; live)
11. A box only when the message has buttons, details, a table, a header or an input. Everything else is a plain message.
12. Every box has a short title of 2–4 words. The body doesn't repeat the title or open with a greeting, and details go one per line.
Asking where a request stands
13. Four cases:
- Several requests: a "Your requests" box.
- One request: a "Your request" box.
- Inside the request's own thread: one plain line.
- None: a plain message.

### The plain reading

Her list's wording replaces the book's where they differ. Priya, Grace, RQ-123 and X are sample
values: the book keeps its own example people. Two items are new behaviour, each with a decision
page: a move back to New or Intake posts "is back in the queue", with a reason given on the same
line (item 6), and nothing Clavia answers by itself is written on Activity (item 10).
