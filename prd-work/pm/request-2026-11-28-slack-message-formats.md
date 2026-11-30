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
values: the book keeps its own example people. Item 6 is new behaviour, with a decision page: a move
back to New or Intake posts "is back in the queue", with a reason given on the same line. Items 1,
2, 3, 9 and 10 were taken out again the same day (below).

## Taken out the same day

The PM's words, as given:

* The requester shows by name, never by Slack handle, and " replied from Slack" on Activity.
* Nothing Clavia answers by itself goes on Activity.
* Raise request replaces the card at once. The form shows a loading step. remove this from prd

### The plain reading

Items 1, 2, 3, 9 and 10 of her list above are taken out of the book: Raise request replacing the
card at once, the form's loading step, the requester shown by name rather than Slack handle, the
"replied from Slack" label on Activity, and nothing Clavia answers by itself going on Activity. The
book goes back to what it said before this change for each.

## Added the same day: four messages lose their box, and the confirm is a typed yes or no

The PM's words, as given:

I want to remove boxes for following messages,
-> Ask for missing details.
-> "Thanks, nearly there"
-> Confirm before raising a request and a question both
-> "What do you need?"

For rest keep the boxes

Now if their is a button for form in these boxes for form just give the hyperlink in the text for the from. For other things like confirmation just ask for yes or no which a user can type. Title and everything from the above boxes be gone and just a simple relevant message will be shown.

The conversation of the agent should be like a human talking in the back with hyperlink.

### The plain reading

In Slack, four of Clavia's messages are plain messages, with no box, no title, no fields and no
buttons: the ask for missing details, its follow-up when some details are still missing, the confirm
before raising (for a request and for a question Clavia cannot answer), and the reply that offers the
two ways to ask. Each is one short message, written as a person would reply. Where one of them
offered the form with a button, the form is a link inside the sentence. The confirm still says what
it will raise, in plain words, and asks the person to type yes or no; only the person who asked can
confirm, a yes raises the request, and a no raises nothing. Every other boxed message keeps its box.
Her words give no fixed wording for the four messages.

Then she added, as given:

just keep in mind that this mind that form hyperlink thing is for the boxes lsited. Also add the pinned 'need legal' for that

### The plain reading of the addition

The form as a link in the sentence is only for the messages she listed above, and for the pinned
"Need legal?" message in legal's own channel. Every other message with a form button, or any other
button, keeps it and keeps its box. The pinned "Need legal?" message is new to the book: a plain
message, with no box, no title and no button, with the form as a link in its sentence. Her words do
not say who pins it or when, whether Teams' legal channel has it too, or what happens if somebody
unpins it.

## Added the same day: every plain message reads like a person

The PM's words, as given:

any other message where you see that the response does not feel human like except for the cards which will have boxes let me know will change that behaviour too

She was shown the 13 plain messages below, each with a more human rewrite (names, file names and
reasons are example values):

1. "Any update?" in the thread. Old: "RQ-2302 · With Sam · In progress" / "RQ-2160 · Unassigned · New". New: "Sam has it, and it's in progress." / "It's with legal, but nobody has picked it up yet."
2. Status updates. Old: "RQ-123 is now with Grace." · "…is now in progress with Grace." · "…is completed." · "…was cancelled." · "…is back in the queue. <reason>". New: "Grace has picked this up." · "Grace is working on it now." · "Good news, this is done." · "This has been cancelled." · "This has gone back to the legal queue, as <reason>." (without a reason: "This has gone back to the legal queue.")
3. Reply passed on. Old: "Sent to Grace on RQ-123." (and "Sent to legal…" when unassigned). New: "Thanks, I've passed this on to Grace." / "Thanks, I've passed this on to legal."
4. Answer to legal's question. Old: "Sent your answer to Grace on RQ-123." New: "Thanks, I've sent your answer to Grace."
5. File question. Old: "I see you have uploaded something, do you want me to add this in documents in the request". New: "I see you've shared <file name>. Want me to add it to the request's documents?"
6. After yes / no to a file. Old: "Added X to RQ-123." / "Okay, X stays on your message only." New: "Done, it's added to the request." / "No problem, I'll leave it out of the request."
7. A file that isn't Word. Old: "Sent to legal on RQ-123. X did not come in: only Word files can be added." New: "I've passed your message to legal, but I couldn't add <file name>, as only Word files can go in. If you have a Word version, send it here."
8. Confidential ask. Old: "This includes information that not everyone has permission to see. Open it in Clavia." New: "I can't share that here, as not everyone in this chat can see it. You can view it in Clavia." with "view it in Clavia" as the link
9. Legal's message. Old: heading "Message from <name>" then the text. New: "<first name> from legal says: <text>", with any file under it
10. Someone else replies (only they see it). Old: "Thanks. I've added this to RQ-123 for legal. Priya is still the requester, so questions from legal go to them." New: "Thanks, I've passed this on to legal. <requester's first name>'s still the main contact, so any questions from legal will go to <requester's first name>."
11. Raising failed. Old: "I could not raise this. Say yes to try again." New: "Sorry, something went wrong and I couldn't raise this. Reply yes and I'll try again."
12. Edited message. Old: "RQ-2310 is already with legal, so editing this message doesn't change it. If something has changed, reply here and I'll add it." New: "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on."
13. Declined. Old: "Okay, I haven't raised it. Ask again here any time." New: "No problem, I won't raise it. Just say so here if you change your mind."

On cards she answered:

All 13 (Recommended)

Teams too, not email (Recommended)

### The plain reading

Every one of the 13 takes the new wording, in a natural, human tone, and inside the request's own
thread the request number is left out; in a direct message or chat that has several requests it is
kept. Teams gets the same wording; email keeps its templated wording. Boxed cards keep their wording.

## Added the same day: the words are examples, and Clavia chooses its own

The PM's words, as given:

also the messages I am saying are just exmaples not to be taken ltierally. Its on agent discretion to decide what is the best reposnse for that situation

### The plain reading

No Slack or Teams chat message has fixed words. Each rule says what the message must get across, and
any link it must carry; Clavia chooses the words to fit the situation, short and natural, as a person
would. Every wording in this request, in her list, in the 13 rewrites and in the prototypes is an
example only. Boxed cards keep their structure. Email keeps its templates.

## Added the same day: the link sits on the word "form"

Asked what the pinned "Need legal?" message shows, the PM said, word for word:

for link I want hyperlink on the text form

### The plain reading

Where Clavia offers the request form as a link in its sentence (the pinned "Need legal?" message,
and the four plain messages of this request: the ask for missing details, its follow-up, the
confirm and the two ways to ask), the link sits on the word "form" alone, not on a longer phrase
such as "Fill in the form". The rest of the sentence is Clavia's own words.

## Added the same day: the View in Clavia button is called View

The PM's words, as given:

also I want to change view in clavia button to just 'view'

### The plain reading

Every button that opens the request in Clavia, on a boxed card in Slack or Teams (the
request-created card, and the status cards where a request stands), is labelled View, not View in
Clavia. The confidential ask's link in a plain sentence ("view it in Clavia") is a link, not a
button, and is not changed. The assignment message's Open in Clavia button is not named in her
words and is not changed.
