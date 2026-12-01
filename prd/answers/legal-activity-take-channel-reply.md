---
id: book.answer-legal-activity-take-channel-reply
kind: generated
title: What happens when someone does this: Bring the asker's answer in a joined thread back into the request
status: generated
---

# What happens when: Bring the asker's answer in a joined thread back into the request

Action `legal-activity.take-channel-reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/take-channel-reply.md](../part-4-requests/legal-activity/take-channel-reply.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Add this file? kind on The situations Clavia writes an email for from legal's shared address; the Your reply was passed on kind on The situations Clavia writes an email for from legal's shared address; Channel (outside); the action Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 23 (16 decided, 5 removed, 2 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). A request raised from a channel stays joined to its thread.
When the person who asked writes in that thread, or replies to the mail, their words come into the
request as a reply line, marked with the channel. Legal reads it on the request page like any
other line. Since 2026-11-28 somebody else who writes in the thread is always added too, as a line
from them, and gets a note only they see that the requester has not changed
(dec.2026-11-28.someone-else-in-the-thread-is-always-added); there is no deal-team pop-up any more.
A file in the requester's reply is added to the request's documents only after Clavia asks them
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file), and becomes the next version of a document
only after Clavia asks the person who posted it (dec.2026-11-21.clavia-asks-before-filing-a-next-version).
A file not added stays on the line only, and a no to the version question makes it a document of
its own (dec.2026-11-21.a-thread-file-not-added-stays-on-the-line). Anybody other than the requester
who posts a file is asked both questions (dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it).
On a yes or a no, Clavia says what it did with the file
(legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request).

Since 2026-11-24 the requester's reply in a request's mail thread comes in the same way, marked as
from Outlook or Gmail, and Clavia confirms by email that it was passed on
(pm:request-2026-11-24-intake-by-email.md, section 6). A reply-all from somebody copied lands under
their own name, with no deal-team pop-up
(legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name). A file in a mail
reply is asked about first, as in Slack, in an email of its own, a plain email since 2026-12-01
(dec.2026-11-24.clavia-asks-before-adding-a-mail-file, dec.2026-12-01.emails-are-plain-and-written-freely). A file from somebody copied is asked about the same way
(dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too).

(from [part-4-requests/legal-activity/take-channel-reply.md](../part-4-requests/legal-activity/take-channel-reply.md))

## 2. Rules it follows

#### legal-activity.take-channel-reply.r.the-askers-answer-comes-in · What the asker says back in the joined thread comes into the request
**When** the person who asked writes in a thread joined to a request, **the system shall** write their words on the request's thread as a reply line from them, marked with the channel it came on.
- Status: decided.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"; Clavia says in Priya's thread that her answer went to Sam, and asks whether to add acme-nda.docx to the request's documents; for example: Thanks, I've sent your answer to Sam. and I see you've shared acme-nda.docx. Want me to add it to the request's documents?; on Priya's yes, Clavia says in the thread that the file is added; read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes.

#### legal-activity.take-channel-reply.r.someone-else-is-always-added · Somebody other than the requester who writes in the thread is added to the request, and gets a note only they see
**When** somebody other than the person who asked writes in a thread joined to a request, **the system shall** write their words on the request as a reply line from them, marked with the channel, **shall** leave the request's requester as it is, and **shall** reply to them in the thread, in a message only they see and in Clavia's own words, that their reply was passed on to legal and that the requester is still the main contact, so legal's questions go to the requester; for example: "Thanks, I've passed this on to legal. <the requester's first name>'s still the main contact, so any questions from legal will go to <the requester's first name>."
- Status: decided; answered: q.legal-activity-channel-someone-else-replies-in-the-thread.
- Example legal-activity.take-channel-reply.x.omar-writes-in-the-thread: Given RQ-2140 is joined to Priya's thread in #deal-acme, and Omar is not on its deal team. When Omar writes "I think they will push back" in the thread. Then RQ-2140's Activity tab gets a reply line from Omar, via Slack, "I think they will push back"; Clavia replies in the thread, seen only by Omar, that his reply went to legal and Priya is still the main contact; for example: Thanks, I've passed this on to legal. Priya's still the main contact, so any questions from legal will go to Priya.; read back: RQ-2140's requester is still Priya, its deal team is unchanged, and Priya does not see Clavia's note to Omar in the thread.

#### legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it · Removed: somebody off the deal team who wrote in the thread was offered to it, and their words did not count unless they were added
**When** somebody other than the person who asked writes in a joined thread, **the system shall** bring their words into the request only when they are on the request's deal team, and **shall** show a pop-up to add them to the deal team when they are not; if they are not added, their words **shall** not count.
- Status: removed; answered: q.legal-request-channel-who-else-writes-in-the-thread, q.legal-activity-channel-someone-else-replies-in-the-thread.

#### legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up · Removed: the pop-up to add a writer to the deal team was shown only to legal
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up offering to add them to the request's deal team only to legal, the legal admin, the assignee and the legal members of the deal team, and **shall not** show it to a deal-team member who is not legal.
- Status: removed; answered: q.legal-request-channel-who-sees-the-deal-team-pop-up, q.legal-request-channel-where-the-deal-team-pop-up-shows.

#### legal-activity.take-channel-reply.r.where-the-pop-up-shows · Removed: the pop-up showed on the request page in the app, and only legal could add the writer from it
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up on the request page in the app, where legal changes a deal team, and **shall** let only legal add the writer from it.
- Status: removed; answered: q.legal-request-channel-where-the-deal-team-pop-up-shows.

#### legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added · Removed: whether the line that set the pop-up off came into the request once the writer was added
**When** legal adds a writer to the deal team from the pop-up, **the system shall** bring the line that set the pop-up off into the request as a line from them.
- Status: removed; answered: q.legal-request-channel-a-writers-line-once-they-are-added.

#### legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line · A file not added stays on the line; a no to the version question makes it a document of its own; a file that cannot come in leaves a note
**When** a file on a line in a joined thread is not added to the request's documents, or cannot come in, **the system shall** keep the file on the reply line only, as a file sent on the requester view is kept, when the requester says no or does not answer; **shall** add it as a document of its own when the person who posted it says no to the version question; and **shall** leave the line with its words and a note that the file did not come when the file cannot be fetched or is not a Word file, and say in the thread, in Clavia's own words, that the message was passed to legal, that the named file was not added because only Word files can go in, and that a Word version can be sent there; for example: I've passed your message to legal, but I couldn't add <file name>, as only Word files can go in. If you have a Word version, send it here.
- Status: decided; answered: q.legal-request-channel-a-thread-file-not-added.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"; Clavia says in Priya's thread that her answer went to Sam, and asks whether to add acme-nda.docx to the request's documents; for example: Thanks, I've sent your answer to Sam. and I see you've shared acme-nda.docx. Want me to add it to the request's documents?; on Priya's yes, Clavia says in the thread that the file is added; read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes.
- Example legal-activity.take-channel-reply.x.priya-says-no-to-the-file: Given RQ-2140 came from Priya's thread in #deal-acme. When Priya posts "old copy, for reference" with the 2019 Acme NDA as a Word file, and says no when Clavia asks whether to add it to the request's documents. Then her line comes in with the file on it, no document is made, and Clavia says in the thread that the file is left out of the request; read back: RQ-2140's Activity tab shows Priya's line with the 2019 file on it, and its Documents tab is unchanged.
- Example legal-activity.take-channel-reply.x.not-a-new-version: Given RQ-2140 holds the document Acme NDA at version 1, and came from Priya's thread. When Priya posts the Acme side letter as a Word file, says yes to adding it, and no when Clavia asks whether it is a different version of Acme NDA. Then the file is added as a document of its own, and Acme NDA stays at version 1; read back: RQ-2140's Documents tab shows Acme NDA at version 1 and the side letter as a second document.
- Example legal-activity.take-channel-reply.x.a-pdf-in-the-thread: Given RQ-2140 came from Priya's thread in #deal-acme. When Priya posts "signed scan attached" with a scanned PDF, which is not a Word file. Then her words come in as a line, with a note that the file did not come, and Clavia says in the thread that the message went to legal, that the scanned PDF was not added because only Word files can go in, and that a Word version can be sent; read back: RQ-2140's Activity tab shows "signed scan attached" and the note, and its Documents tab is unchanged.

#### legal-activity.take-channel-reply.r.a-line-comes-in-once · The same message delivered twice comes in once
**When** the channel delivers the asker's message again, **the system shall** write nothing the second time.
- Status: unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds.
- Example legal-activity.take-channel-reply.x.delivered-twice: Given Priya's "here it is" came into RQ-2140. When Slack delivers the same message again. Then nothing more is written; read back: RQ-2140's Activity tab holds one "here it is".

#### legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing · A thread whose request is gone brings nothing in, and gets no reply
**When** the asker writes in a thread whose request was deleted, **the system shall** write nothing and **shall not** reply.
- Status: decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone.
- Example legal-activity.take-channel-reply.x.the-request-was-deleted: Given RQ-2140 was raised from Priya's thread and later deleted. When Priya writes "any news?" in the thread. Then nothing is written, and Clavia does not reply; read back: no request holds Priya's line, and the thread holds no reply after it.

#### legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on · Clavia says in the thread that the answer was passed on
**When** the asker's line in a joined thread has been written on the request, **the system shall** reply in the thread that it was passed on to legal, in one plain line, in Clavia's own words: that their answer was sent to the assignee, named by first name, when it answers a question from legal, and otherwise that it was passed on to the assignee, or to legal when nobody is assigned. For example: Thanks, I've sent your answer to Sam.; Thanks, I've passed this on to Sam.; Thanks, I've passed this on to legal.
- Status: decided.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"; Clavia says in Priya's thread that her answer went to Sam, and asks whether to add acme-nda.docx to the request's documents; for example: Thanks, I've sent your answer to Sam. and I see you've shared acme-nda.docx. Want me to add it to the request's documents?; on Priya's yes, Clavia says in the thread that the file is added; read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes.

#### legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request · A file in the requester's reply: Clavia asks whether to add it to the request's documents
**When** the requester's line in a joined thread holds a file, **the system shall** ask the requester in the thread, in Clavia's own words, whether to add the named file to the request's documents; **shall** add the file to the request as one of its documents, through legal-document.add, on their yes, and **shall** then say it is added; on a no, it **shall** say it is left out of the request. For example: I see you've shared <file name>. Want me to add it to the request's documents?; Done, it's added to the request.; No problem, I'll leave it out of the request.
- Status: decided; answered: q.legal-request-channel-a-file-in-the-thread.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"; Clavia says in Priya's thread that her answer went to Sam, and asks whether to add acme-nda.docx to the request's documents; for example: Thanks, I've sent your answer to Sam. and I see you've shared acme-nda.docx. Want me to add it to the request's documents?; on Priya's yes, Clavia says in the thread that the file is added; read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes.
- Example legal-activity.take-channel-reply.x.priya-says-no-to-the-file: Given RQ-2140 came from Priya's thread in #deal-acme. When Priya posts "old copy, for reference" with the 2019 Acme NDA as a Word file, and says no when Clavia asks whether to add it to the request's documents. Then her line comes in with the file on it, no document is made, and Clavia says in the thread that the file is left out of the request; read back: RQ-2140's Activity tab shows Priya's line with the 2019 file on it, and its Documents tab is unchanged.

#### legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version · A file that may be a new version: Clavia asks the person who posted it, and only on their yes is it the next version
**When** a file in a joined thread may be a new version of one of the request's documents, **the system shall**, before storing it, ask the person who posted the file in the thread whether this is a different version of the same document, and **shall** add it as that document's next version only on their yes.
- Status: decided; answered: q.legal-activity-channel-a-file-becomes-the-next-version.
- Example legal-activity.take-channel-reply.x.priya-sends-version-2: Given RQ-2140 holds the document Acme NDA at version 1, and came from Priya's thread. When Priya posts the Word file of Acme's redline in the thread with "their comments", answers yes when Clavia asks whether to add it to the request's documents, and yes when Clavia asks whether it is a different version of Acme NDA. Then Clavia asks Priya both questions in the thread before anything is stored, and adds the file as version 2 of Acme NDA on her second yes; read back: RQ-2140's Documents tab shows Acme NDA at version 2.

#### legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about · A file from somebody who is not the requester: whom Clavia asks
**When** somebody who is not the person who asked posts a file in a joined thread, **the system shall** put both questions, whether to add it to the request's documents and whether it is a different version of the same document, to the person who posted it.
- Status: decided; answered: q.legal-request-channel-a-file-from-somebody-else-in-the-thread.
- Example legal-activity.take-channel-reply.x.ken-posts-a-file: Given RQ-2140 came from Priya's thread in #deal-acme, and Ken is on its deal team. When Ken posts the Word file of Acme's redline in the thread. Then Clavia asks Ken whether to add it to the request's documents, and whether it is a different version of Acme NDA; read back: RQ-2140's Documents tab is unchanged until Ken answers.

#### legal-activity.take-channel-reply.r.a-mail-reply-is-marked-outlook-or-gmail · The requester's mail reply lands on Activity, marked as from Outlook or Gmail
**When** the person who asked replies in the mail thread of their request, **the system shall** write their words on the request's Activity as a reply line from them, marked as from Outlook or as from Gmail, by the mailbox the request came through.
- Status: decided.
- Example legal-activity.take-channel-reply.x.kim-answers-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc; Sam asked Kim which Kestrel company signs. When Kim replies to everyone "Kestrel Systems Ltd signs". Then RQ-2190's Activity gets a reply line from Kim, marked as from Gmail, "Kestrel Systems Ltd signs"; one plain email goes reply-all to Kim and Joe in the thread, saying it was passed on to Sam, with View Request ↗; read back: Sam sees Kim's line on RQ-2190's Activity tab, marked Gmail, and the mail thread holds one passed-on email.

#### legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on · Clavia confirms by email, in the thread, that the reply was passed on
**When** the requester's mail reply has been written on the request, **the system shall** reply in the request's mail thread, to everyone on the mail, with one plain email Clavia writes, saying it was passed on to legal, with View Request ↗.
- Status: decided.
- Example legal-activity.take-channel-reply.x.kim-answers-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc; Sam asked Kim which Kestrel company signs. When Kim replies to everyone "Kestrel Systems Ltd signs". Then RQ-2190's Activity gets a reply line from Kim, marked as from Gmail, "Kestrel Systems Ltd signs"; one plain email goes reply-all to Kim and Joe in the thread, saying it was passed on to Sam, with View Request ↗; read back: Sam sees Kim's line on RQ-2190's Activity tab, marked Gmail, and the mail thread holds one passed-on email.

#### legal-activity.take-channel-reply.r.a-file-in-a-mail-reply · A file in the requester's mail reply: Clavia asks first, in a plain email
**When** the requester's mail reply holds a file, **the system shall** send one plain email in the request's mail thread, naming the file, asking whether to add the file to the request's documents and whether it is a new version of one already there, and **shall** add it through legal-document.add only on a yes, and as that document's next version only on a yes to the second question.
- Status: decided; answered: q.legal-activity-mail-a-file-in-a-reply.
- Example legal-activity.take-channel-reply.x.kim-mails-back-the-signed-page: Given RQ-2190 was raised from Kim's mail to legal's Outlook mailbox. When Kim replies with the Word file of Kestrel's marked-up NDA attached. Then Kim gets one plain email, asking whether to add the file to the request's documents and whether it is a new version, and the file is added on her yes; read back: RQ-2190's Documents tab shows Kestrel's marked-up NDA once Kim says yes.

#### legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name · A reply-all from somebody copied on the mail lands on Activity under their own name
**When** somebody copied on a request's mail thread, who is not the person who asked, replies to everyone, **the system shall** write their reply on the request's Activity as a line under their own name, marked as from Outlook or Gmail, with no pop-up to add them to the deal team first.
- Status: decided.
- Example legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request: Given RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team. When Joe replies to everyone "the signing date moves to 3 March". Then RQ-2190's Activity gets a line from Joe, under his own name, marked as from Outlook, and no pop-up is shown; Joe alone gets one short plain email saying his reply went to legal and Kim is still the main contact; Kim gets no copy of it, and Joe is not added to the deal team; read back: the reopened RQ-2190 shows Joe's line on its Activity tab, under Joe's name.
- Example legal-activity.take-channel-reply.x.kim-answers-by-mail: Given RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc; Sam asked Kim which Kestrel company signs. When Kim replies to everyone "Kestrel Systems Ltd signs". Then RQ-2190's Activity gets a reply line from Kim, marked as from Gmail, "Kestrel Systems Ltd signs"; one plain email goes reply-all to Kim and Joe in the thread, saying it was passed on to Sam, with View Request ↗; read back: Sam sees Kim's line on RQ-2190's Activity tab, marked Gmail, and the mail thread holds one passed-on email.

#### legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only · A copied person whose reply-all lands on Activity gets a short email, to them only, that it went to legal
**When** the reply-all of somebody copied on a request's mail thread, who is not the person who asked, has landed on Activity, **the system shall** send them one short plain email, to them only and not reply-all, saying in Clavia's own words that their reply was passed on to legal and that the requester is still the main contact, so legal's questions go to the requester; and **shall not** add them to the deal team.
- Status: decided.
- Example legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request: Given RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team. When Joe replies to everyone "the signing date moves to 3 March". Then RQ-2190's Activity gets a line from Joe, under his own name, marked as from Outlook, and no pop-up is shown; Joe alone gets one short plain email saying his reply went to legal and Kim is still the main contact; Kim gets no copy of it, and Joe is not added to the deal team; read back: the reopened RQ-2190 shows Joe's line on its Activity tab, under Joe's name.

#### legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply · A file in a reply-all from somebody copied on the mail is asked about first, the same as the requester's file
**When** somebody copied on a request's mail thread, who is not the person who asked, replies to everyone with a file, **the system shall** ask the person who posted it, in a plain email, whether to add the file and whether it is a new version, and **shall** add it only on a yes, the same way as a file in the requester's own mail reply (legal-activity.take-channel-reply.r.a-file-in-a-mail-reply).
- Status: decided; answered: q.legal-activity-mail-a-file-from-somebody-copied.
- Example legal-activity.take-channel-reply.x.joe-replies-all-with-a-file: Given RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team. When Joe replies to everyone with the Word file of Kestrel's signed page. Then Joe gets one plain email, asking whether to add the file and whether it is a new version, and the file is added to RQ-2190 on his yes, the same way as a file Kim sends; read back: RQ-2190's Documents tab shows Kestrel's signed page once the file is added.

#### legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing · A mail reply to the request-created email fills in what the request was missing
**When** the requester replies to the request-created email that asked for a missing item, **the system shall** add what the reply gives to the request: a counterparty name fills the request's counterparty name, and a file becomes one of the request's documents once Clavia has asked first and the requester says yes, as legal-activity.take-channel-reply.r.a-file-in-a-mail-reply says.
- Status: removed.
- Example legal-activity.take-channel-reply.x.kim-names-the-counterparty: Given RQ-2195 was raised from Kim's mail to legal's Outlook mailbox with no counterparty named and no file, and its request-created email asked for both. When Kim replies to that email "It is Harbourline Logistics" with the Word file of their draft attached. Then RQ-2195's counterparty name becomes Harbourline Logistics, and Kim gets one plain email asking about it; the draft is added as a document on her yes; read back: the reopened RQ-2195 shows Harbourline Logistics as its counterparty, and its Documents tab shows the draft once it is added.

#### legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams · The requester's Teams reply lands on Activity marked as from Teams, and Clavia confirms it in the conversation
**When** the requester answers about a request raised from Teams, by replying to the request's post in a channel or by Teams' Reply on one of Clavia's messages about it in a 1:1 chat (legal-request.route-teams-chat-reply), **the system shall** write the reply on the request's Activity marked as from Teams, and confirm in the conversation that it was passed on. A file in it is asked about first, as in Slack (legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version), and somebody else who writes is added, as in Slack (legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too).
- Status: decided.
- Example legal-activity.take-channel-reply.x.priya-answers-in-teams: Given RQ-2302 came from Priya's post in Sales deals; Sam asked "Which entity signs?" as a reply to that post. When Priya replies to the post "Acme Ltd", with Acme-signatory.docx attached. Then RQ-2302's Activity shows "Acme Ltd" from Priya, marked as from Teams; Clavia replies to the post that it was sent to Sam, and asks Priya whether to add Acme-signatory.docx to the request's documents; read back: RQ-2302's documents do not list Acme-signatory.docx until Priya says yes.

#### legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too · In Teams too, somebody other than the requester who replies is added to the request, with a note to them
**When** somebody other than the requester replies to a request's post in Teams, **the system shall** write their words on the request as a reply line from them, marked as from Teams, **shall** leave the request's requester as it is, and **shall** send them Clavia's note, in its own words, that their reply was passed on to legal and the requester is still the main contact; for example: "Thanks, I've passed this on to legal. <the requester's first name>'s still the main contact, so any questions from legal will go to <the requester's first name>."
- Status: decided; answered: q.legal-activity-teams-someone-else-replies.
- Example legal-activity.take-channel-reply.x.omar-replies-in-teams: Given RQ-2302 was raised from Priya's post in the Teams channel Partnerships. When Omar replies to the post "the start date moved to April". Then RQ-2302's Activity tab gets a reply line from Omar, via Teams, "the start date moved to April"; Omar gets Clavia's note that his reply went to legal and Priya is still the main contact, where q.legal-activity-teams-where-someone-elses-note-goes decides (recommended: his 1:1 chat with Clavia); read back: RQ-2302's requester is still Priya, and the channel holds no note to Omar that the others see.

#### legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes · Where Clavia's note to somebody else goes in a Teams channel
**When** somebody other than the requester replies to a request's post in a Teams channel, **the system shall** send Clavia's note to them in their 1:1 chat with Clavia, naming the request, as the open question decides.
- Status: unknown; open: q.legal-activity-teams-where-someone-elses-note-goes.
- Example legal-activity.take-channel-reply.x.omar-replies-in-teams: Given RQ-2302 was raised from Priya's post in the Teams channel Partnerships. When Omar replies to the post "the start date moved to April". Then RQ-2302's Activity tab gets a reply line from Omar, via Teams, "the start date moved to April"; Omar gets Clavia's note that his reply went to legal and Priya is still the main contact, where q.legal-activity-teams-where-someone-elses-note-goes decides (recommended: his 1:1 chat with Clavia); read back: RQ-2302's requester is still Priya, and the channel holds no note to Omar that the others see.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The new line points at the joined request; the request gains only a newer last activity time.
  - Rule [legal-activity.take-channel-reply.r.the-askers-answer-comes-in](../part-4-requests/legal-activity/take-channel-reply.md) · What the asker says back in the joined thread comes into the request (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **keep**. A file the requester says to add becomes a document, or the next version of one when the person who posted it says so, pointing at the joined request; a no to the version question makes it a document of its own, and a file not added stays on the line only; no other document is touched (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.a-thread-file-not-added-stays-on-the-line).
  - Rule [legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request](../part-4-requests/legal-activity/take-channel-reply.md) · A file in the requester's reply: Clavia asks whether to add it to the request's documents (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Add this file? (kind.intake-mail-template.file-ask): the Add this file? kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.file-ask](../part-4-requests/kinds-intake-mail-template.md).
- Your reply was passed on (kind.intake-mail-template.passed-on): the Your reply was passed on kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.passed-on](../part-4-requests/kinds-intake-mail-template.md).

History types it writes, and the triggers that listen to them:

- Reply (kind.legal-activity-ev.reply). Triggers that listen: none.
- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Reply (kind.legal-activity-ev.reply); see [kind.legal-activity-ev.reply](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md). Open question: A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known?
- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- **empty-input**: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line](../part-4-requests/legal-activity/take-channel-reply.md) · A file not added stays on the line; a no to the version question makes it a document of its own; a file that cannot come in leaves a note (decided; answered: q.legal-request-channel-a-thread-file-not-added).
- **outside**: [legal-activity.take-channel-reply.r.the-askers-answer-comes-in](../part-4-requests/legal-activity/take-channel-reply.md) · What the asker says back in the joined thread comes into the request (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: n/a, the words and the file are the asker's own, read from the channel.
- **part-done**: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line](../part-4-requests/legal-activity/take-channel-reply.md) · A file not added stays on the line; a no to the version question makes it a document of its own; a file that cannot come in leaves a note (decided; answered: q.legal-request-channel-a-thread-file-not-added).
- **read-cap**: n/a, it reads the one request whose thread map names this thread.
- **same-time**: [legal-activity.take-channel-reply.r.a-line-comes-in-once](../part-4-requests/legal-activity/take-channel-reply.md) · The same message delivered twice comes in once (unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds).
- **server-check**: n/a, started only by the channel connection; nobody calls it from a browser.
- **time**: n/a, the thread stays joined for as long as the request exists.
- **who-may**: [legal-activity.take-channel-reply.r.someone-else-is-always-added](../part-4-requests/legal-activity/take-channel-reply.md) · Somebody other than the requester who writes in the thread is added to the request, and gets a note only they see (decided; answered: q.legal-activity-channel-someone-else-replies-in-the-thread).
- **who-receives**: [legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on](../part-4-requests/legal-activity/take-channel-reply.md) · Clavia confirms by email, in the thread, that the reply was passed on (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-activity-channel-a-file-becomes-the-next-version](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): Nishtha Sharma's request says a file in the asker's reply that is a new version of one of the request's documents is added as that document's next version. That is a judgement Clavia makes and nobody confirms - like the join of two asks, which Apoorva Ankit ruled must be undoable by the assignee or a Legal Admin. A wrong match puts somebody's file into the wrong document's history. Which holds? If no answer: wait.
- [q.legal-activity-channel-someone-else-replies-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The Slack doc you named on 2026-11-28 adds a reply from somebody other than the requester to the request, and tells them, in a note only they see, "Thanks. I've added this to RQ-123 for legal. Priya is still the requester, so questions from legal go to them." On 2026-11-21 you ruled that their words count only once legal adds them to the deal team from a pop-up. Which holds? If no answer: wait.
- [q.legal-activity-mail-a-file-from-somebody-copied](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): Somebody copied on a request's mail thread replies to everyone with a file. Their reply lands on the request's Activity under their own name (the 2026-11-24 request). Is their file added to the request too? They may be outside the company. If no answer: wait.
- [q.legal-activity-mail-a-file-in-a-reply](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The 2026-11-24 request says a file in the requester's mail reply is added to the request, and that mail works the same way as Slack. In Slack, Clavia asks first whether to add the file and whether it is a new version (dec.2026-11-21.clavia-asks-before-adding-a-thread-file). Every email Clavia sends is made from a template, and none of the eight templates is for that ask. How is a file in a mail reply added? If no answer: wait.
- [q.legal-activity-teams-someone-else-replies](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): Somebody other than the requester replies to a request's post in Teams. On 2026-11-25 your Teams words, "it goes to the request as coming from them", were not taken, because the Slack ruling of 2026-11-21 won. Now Slack adds them. Does Teams match? If no answer: wait.
- [q.legal-request-channel-a-file-from-somebody-else-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): You answered that Clavia asks the requester whether to add an uploaded file to the request's documents, and asks the person who posted it whether it is a different version of the same document. Now a deal-team member's words count in the thread too, so somebody who is not the requester may post the file. Who is asked each question then? If no answer: wait.
- [q.legal-request-channel-a-file-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched? If no answer: wait.
- [q.legal-request-channel-a-thread-file-not-added](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): You answered that Clavia asks the requester whether to add a file from their reply to the request's documents, and asks whoever posted it whether it is a different version of the same document before storing it. What happens to the file when they say no to either, or do not answer, and when the file cannot be fetched or is not a Word file, which is all a request's documents can be today? If no answer: wait.
- [q.legal-request-channel-a-thread-whose-request-is-gone](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The asker writes in a thread whose request was deleted. What happens? If no answer: wait.
- [q.legal-request-channel-a-writers-line-once-they-are-added](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): You answered that only legal, the legal admin, the assignee and the legal members of the deal team, may add somebody who writes in a joined thread to the deal team, from a pop-up on the request page. Their words do not count unless they are added. Once legal adds them, does the line that set the pop-up off come into the request? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-what-the-thread-link-holds](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id. If no answer: wait.
- [q.legal-request-channel-where-the-deal-team-pop-up-shows](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): You answered that the pop-up to add somebody who writes in a joined thread to the deal team is shown to the legal admin, the assignee and the deal team. Where does each of them see it, and does the line that set it off come into the request once the writer is added? Note that today only legal may change a deal team (legal-activity.legal-intake-change-deal-team), so letting a deal-team member add somebody from the pop-up is a permission change. If no answer: wait.
- [q.legal-request-channel-who-else-writes-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): A joined thread is in a channel, and other people write in it too. Whose lines come into the request? If no answer: wait.
- [q.legal-request-channel-who-sees-the-deal-team-pop-up](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): You answered that when somebody else writes in a joined thread, a pop-up offers to add them to the deal team, and if they are not added their words do not count. A pop-up needs somebody in front of it. Only legal may change a deal team today (legal-activity.legal-intake-change-deal-team). Who is shown the pop-up, and does the line that set it off come into the request once they are added? If no answer: wait.
- [q.legal-activity-teams-where-someone-elses-note-goes](../part-4-requests/legal-activity/take-channel-reply.md) (two-way door, open): Somebody other than the requester replies to a request's post in a Teams channel. Clavia's note to them is to be a message only they can see, and a Teams channel cannot show a reply to one person only. Where does the note go? If no answer: in the person's 1:1 chat with Clavia, naming the request.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
