---
id: book.answer-legal-activity-legal-intake-add-note
kind: generated
title: What happens when someone does this: Say something on a request: a reply the person who asked will read, or a note that stays inside legal
status: generated
---

# What happens when: Say something on a request: a reply the person who asked will read, or a note that stays inside legal

Action `legal-activity.legal-intake-add-note`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/legal-intake-add-note.md](../part-4-requests/legal-activity/legal-intake-add-note.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`), Clavia (`actor.clavia`).
- **Started from:** "Message <the requester's first name>" on Request page (the first item of screen.request-page.more, the request menu, with the reference's speech-bubble glyph, and drawn only when the request names a requester who is not the signed-in person — writing to yourself is not a thing to offer. **Built by LB-177**: the item opens a composer and writes nothing; the composer's `Post it to the request` is the one write. **It records and does not send.** It puts one reply on the thread addressed to the requester and tagged with the channel the request came in on, and `Legal Intake | Add Note` holds no connector, no mail node and no Slack, so legal-activity.f.to and legal-activity.f.via are stored and read by nothing but this screen. The composer's own words say so — it names the channel and says no email and no message goes to it — and the toast says the line was recorded on the request for that person, who reads it there and in their own requester view; the reference's `Goes to Priya in Outlook` and `Sent to Priya in Outlook` are deliberately not copied. **The composer gets an Attach button** since 2026-11-28, not built yet: a file attached to a Message [Requester] goes out with it, the same as on a comment (dec.2026-11-28.legals-message-carries-its-file). **A message holding a question mark also parks the request on the requester**: on a request already Waiting it writes the side, and on any other open status it moves the status to Waiting, which is the move that sets the side itself; a Done or Cancelled request is left alone and the composer says so before the press); "Add a comment for legal (an internal note); Write to <first name> for anybody else on the page" on Request page (the composer, under the Activity tab, with nothing above it and no line under it (LB-318). Since 2026-11-28 it gets an Attach button again, beside Mention someone, as the prototype has it: a file legal attaches to a comment that tags the requester goes out with it (dec.2026-11-28.legals-message-carries-its-file, legal-activity.send-reply-to-channel.r.its-files-go-with-it); not built yet); "Send the reply, or Post it (aria-label)" on Request page (the composer's send button); "@Requester" on Request page (**not built**: the first entry of the tag list the Activity box opens on its Mention someone button or a typed @, on every request, whether or not the requester has an account; the requester's own name, when they have one, is offered beside the other platform users and does the same); "Upload v<n>: the file, its size and v<n> of <document>; Version name, filled with Our revision or <counterparty's first name>’s markup; Comment, optional; Cancel and Upload" on Request page (a dialog over the page, opened by screen.request-page.version-upload-new or screen.request-page.doc-menu-upload-new. Whose version it is is guessed from the file name and not asked: the counterparty's first name, markup, comments or redline in it reads as theirs, and the guess only fills the name, which can be changed); "Reply, under a message line; it opens the Your reply box with Cancel and Send Reply (Sending… while it runs)" on Requester view (the Messages section, under a line. Drawn for the person the line names, and for the person who asked on legal's message to them, a reply marked for them that answers no line and that they did not write (legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message); never for a stakeholder on that message, nor for legal previewing the view. Send Reply stays off while the box is empty; a refused or failed reply keeps its words and says why); "Send Answer, and Sending… while it runs" on Requester view (under the answer box).
- **Where the code starts it:** `screen.request-page.say-box`, `screen.request-page.say-tag-requester`, `screen.request-page.say-send`, `screen.request-page.more-message`, `screen.requester-portal.send-answer`, `screen.request-page.version-upload-dialog`.
- **Its own rules:** 20 (10 decided, 9 today, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.document → keep; legal-activity.l.request → keep; legal-activity.l.who → copy. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer picks one of two things to say under a request's Activity tab and sends it. The person who
asked can send one thing from their own view of the request, and it is always the first of the two.
One line is added to the request's story and the request's own last-active moment is moved to the
same instant. Nothing goes anywhere outside the app.

The automation is `Legal Intake | Add Note`
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "Legal Intake | Add Note"`), at
saved version 1, which is the version the platform is running
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "workflowVersion"`). Its graph:
read the request being acted on, read the team, work out who is calling and whether they may act on
that request, refuse them without writing if not, build the line in code, ask whether anything came
in to post, create the line, write the one field on the request, answer the caller. A single run
therefore reaches two stored records, and that is why the `part-done` case below has a rule rather
than a reason.

**This is the one automation of the Legal Intake set that replaced a composer a person could already
use.** What it replaced is
[obj-lb-request-activity.lb-intake-post-activity](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md),
retired under chg.2026-10-29.intake-moves-to-legal-objects, and three of that page's rules stay
`today` there rather than moving here, because they are rules of the two boxes and not of the write:
obj-lb-request-activity.lb-intake-post-activity.r.enter-posts-it,
obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button and
obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row. They are not
repeated here.

**One thing the replacement lost, got back, and lost again.** The run knows two kinds of line
where the old one knew three, and that is still true. The gate went the other way twice: the re-point
shipped without one, LB-84 built a member-and-role gate in version 4, and version 5 took it out again
under dec.2026-10-31.intake-people-are-platform-users, as its own comment says
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "no role is checked; roles come later"`).
The run reads no member row and checks no role: it refuses, before it writes anything, only a caller
who is not signed in or a request it could not read
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json "Refuse without writing anything"`).
What the run tests and what the PM asked for are far apart again, and the two rules that say so are
legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked and
legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post below.

**The app reaches six of the automation's eight inputs.** The callable declares all eight
(`fe:data/callables.ts "overridable"`), and the wrapper the two screens call declares the
request, the kind, the words, who a reply is to, the channel it goes out on and — since LB-96 — the
people the note names (`fe:data/intakeActions.ts "const params: LegalAddNoteInput = {"`). It was
five until then. A document reference and a file are still stored by nothing a person can press,
which legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen records.

(from [part-4-requests/legal-activity/legal-intake-add-note.md](../part-4-requests/legal-activity/legal-intake-add-note.md))

## 2. Rules it follows

#### legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active · One send, one line, and the request counts as active
**When** somebody sends from the request composer or from the requester's own view, **the system shall** add exactly one line to that request's story holding the words as they were typed and the server's own clock, and **shall** then set the request's last-active moment to that same instant.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active: Given request RQ-1052 has three lines on its story and was last active yesterday; Ana is a lawyer, signed in, and has RQ-1052 open on its Activity tab. When Ana picks Internal note, types "chasing Northwind for the signatory" and presses the send button. Then one new line sits on RQ-1052 holding exactly those words; the moment on the line is the server's clock and not the browser's; RQ-1052's last-active moment is the same number as the moment on the line, to the millisecond; the three lines that were there are untouched; read back: the reopened RQ-1052 shows the new line at the top of its Activity tab, after the three that were there.

#### legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test · One test decides both the kind of line and who may read it
**When** the line is built, **the system shall** decide from the single test "is the kind asked for exactly a reply" both which of the two kinds it stores and whether the line is held inside legal, so the kind and the reach of a line can never disagree with each other.
- Status: today.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.legal-intake-add-note.x.the-kind-and-who-may-read-it-come-from-one-test: Given Ana has RQ-1052 open. When Ana posts one internal note and then one reply. Then the note's line is stored as a note and is marked as held inside legal; the reply's line is stored as a reply and is marked as not held inside legal; no line anywhere can be a reply held inside legal, or a note the requester may read, because one test decided both; read back: Roger's requester view of RQ-1052, opened next, shows the reply and not the note.

#### legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note · A kind the run does not know is stored as a note and is not refused
**If** the kind asked for is anything other than the exact word reply — a mislabelled kind, a typo, a value of the old list, or no kind at all — **then the system shall** store the line as a note held inside legal and **shall not** refuse it or report that the kind was not understood.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.anything-that-is-not-a-reply-lands-as-a-note: Given request RQ-1052 exists. When a caller asks to post on RQ-1052 with the kind given as comment, which was a kind of the superseded composer. Then a line is written, stored as a note, and held inside legal; nothing tells the caller the kind was not understood, and the answer reads as a success; the words are kept away from the person who asked rather than shown to them, which is the safe way for this to go wrong.

#### legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file · Nothing to say, nothing written
**If** no words and no named file came with the ask, **then the system shall** refuse, write no line, and leave the request's last-active moment where it was.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.refuses-a-post-with-no-words-and-no-file: Given Ana has RQ-1052 open with Internal note picked and only spaces in the box. When a caller sends the post with no words and no file. Then no line is written and RQ-1052's last-active moment does not move; the answer says only that the note was empty; the same call carrying a named file and no words at all would have been written.

#### legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked · Any signed-in user may post on any request; only a caller who is not signed in is turned away
**If** nobody is signed in, or the request named cannot be read, **then the system shall** turn the post away and store no line; **otherwise** it **shall** write the line as the signed-in person, whoever they are and whatever part, if any, they have in the request. No member row is read and no role is checked (dec.2026-10-31.intake-people-are-platform-users, carried everywhere by dec.2026-11-02.no-member-records).
- Status: today.
- Example legal-activity.legal-intake-add-note.x.nothing-asks-who-is-posting: Given RQ-1052 was asked for by Roger, is assigned to Ana the lawyer, and has Dev on its deal team; Mia is in sales, is on the Non-Legal side, and holds RQ-1052's id from a forwarded message; a call arrives with no signed-in user behind it. When Mia, and then the call with nobody signed in, post an internal note on RQ-1052. Then Mia's note is written as hers, although she is on none of RQ-1052's lists; the call with nobody signed in is refused with "You are not signed in, so nothing was recorded." and no line is written; the refusal does not move RQ-1052's last-active moment, because it happens before the line is built; read back: RQ-1052's Activity tab shows Mia's note and nothing from the refused call.

#### legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post · Only the people on a request may put a line on it
**If** the person signed in has no part in the request — not the one who asked for it, not the one it is assigned to, not on its deal team, and not in legal — **then the system shall** refuse the post and write nothing.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.a-post-is-refused-from-anybody-not-on-the-request: Given RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team; Dev is on the Non-Legal side, and he did not submit RQ-1052; Mia is in sales, is on none of those lists, and holds RQ-1052's id. When Dev, and then Mia, post an internal note on RQ-1052. Then Mia should be refused and no line written; today her note is written, because the run checks only that she is signed in; Dev is accepted, because he is on the deal team, which is what happens today as well.

#### legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf · The line is recorded as whoever is signed in, and the agent signs its own name over theirs
**The system shall** record a line as the person the platform says is signed in, copying that person's name and email address onto it, and **shall**, when the call arrives from a chat, record the line as Clavia and keep the signed-in person underneath it — so a post can never be pinned on somebody who did not make it.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.the-author-is-the-signed-in-person-or-clavia-on-their-behalf: Given Ana is signed in and is a lawyer, not an admin; a caller asks for the post to be recorded as Ben. When Ana posts an internal note on RQ-1052 from the composer, and then Clavia posts one in a chat on Ana's behalf. Then Ana's line is recorded as Ana, with Ana's own name and email address on it, and Ben appears nowhere; Clavia's line is recorded as Clavia, with Ana kept underneath it as the person it was done for; no value a caller sends can change either answer.

#### legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone · Who it is to and where it goes are kept only on a reply
**When** a reply is posted and the ask names who it is addressed to or which channel it goes out on, **the system shall** store both on the line, and **shall** drop both without a word when the line is a note.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone: Given RQ-1052 came in on Outlook, in a thread Roger started. When a caller posts a reply naming Roger as the recipient and whatsapp as the channel, and then posts a note naming both again. Then the reply's line keeps Roger and keeps whatsapp, which nothing checks against any list; the note's line keeps neither, and nothing says they were dropped; a reply sent from either box keeps neither, because neither box passes them; read back: reading the two lines from RQ-1052's thread again finds Roger and whatsapp on the reply's line and on the note's line nothing.

#### legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen · Two of the automation's inputs are stored by nothing a person can press
**While** the wrapper the two boxes call passes the request, the kind, the words, who a reply is to, its channel and the people the note names, **the system shall** leave the document version a line is about and the files it carries unwritten by any screen, so two fields the run knows how to fill are filled only by a caller that does not exist.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.a-mention-a-document-and-a-file-reach-no-screen: Given Ana has RQ-1052 open, with a document on it and Ben on its deal team. When Ana types "@Ben can you look at clause 7" and sends it as an internal note. Then the line holds those words, with the at sign and Ben's name inside them as plain text; the field for the people a line names is empty, because the box sends nothing for it; the line is attached to no document and carries no file, for the same reason; read back: the reopened RQ-1052 shows the note on its Activity tab with Ben's name inside the words, and no document or file beside it.

#### legal-activity.legal-intake-add-note.r.nothing-leaves-the-app · A reply is written down, not delivered
**When** a reply is posted, **the system shall** write it on the request and **shall not** put a message into the channel the ask arrived on, send an email, or tell anybody at all — so the person who asked learns of a reply only by opening their own view of the request again.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.nothing-leaves-the-app: Given RQ-1052 came in on Outlook, and Roger asked for it there. When Ana posts a reply on RQ-1052. Then the line is on the story and marked as not held inside legal; no mail leaves the app and Roger's Outlook thread is untouched; Roger learns of it only by opening his own view of RQ-1052 again.

#### legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked · A reply goes back to the thread the person asked in; a note goes nowhere unless it @-mentions the person who asked
**When** a reply is posted on a request, **the system shall** deliver it into the thread the person asked in, and **shall** send nothing outward for a note, unless the note @-mentions the person who asked (legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out).
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.a-reply-is-delivered-where-the-person-asked: Given RQ-1052 came in on Outlook, in a thread Roger started. When Ana posts a reply, and then an internal note. Then the reply arrives in Roger's Outlook thread; nothing is sent for the note; today neither of the two sends anything at all, and no screen even passes the channel it would be sent on; read back: Roger's Outlook thread holds the reply and not the note, and the reopened RQ-1052 shows both on its Activity tab.

#### legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box · Legal's post from the Activity box is always an internal note
**When** a lawyer or a legal admin posts from the Activity tab's box on the request page, **the system shall** store the post as an internal note held inside legal, offer no choice between a reply and a note above the box, and show no line under the box saying who will read it.
- Status: decided; answered: q.legal-activity-the-box-posts-a-note-only.
- Example legal-activity.legal-intake-add-note.x.legal-posts-a-note-from-the-box: Given Ana, a lawyer, has RQ-1052 open on the Activity tab. When Ana types "chasing Northwind for the signatory" and presses the send button. Then there is no Reply / Internal note switch above the box, and no line under it; the line is stored as a note held inside legal, and the toast reads Posted. This stays inside legal.; the person who asked does not see it in their own view; read back: RQ-1052 reopened shows the note at the top of its Activity tab, marked as internal, and the box below it still has no switch.

#### legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names · A note that names the requester or a non-legal stakeholder reaches that person
**When** an internal note names the person who asked or a stakeholder who is not on the Legal side (holds no Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams), **the system shall** show that note to that person, and to nobody else outside legal, in the requester view of the request under Messages, and **shall** let them reply to it there, however long ago the note was written; a reply under the note reaches legal, its writer and anyone the reply itself names, and nobody else the note names; a person outside legal whom the note does not name **shall not** be shown it.
- Status: decided; answered: q.legal-activity-the-box-posts-a-note-only, q.legal-activity-who-sees-a-reply-to-a-named-line, q.legal-activity-notes-before-lb-318-reach-the-named.
- Uses the test [legal-activity.c.requester-may-see](../part-4-requests/legal-activity/00-about.md) (the person who asked may see the line): the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading
- Example legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names: Given Roger asked for RQ-1052; Priya is a stakeholder on it on the Non-Legal side, and so is Tom. When Ana posts "@Roger can you send the signed copy?". Then Ana's toast reads Posted. Roger can see this.; Roger sees the note in his requester view under Messages, with a Reply under it; his reply is drawn under the note and stays inside legal and him; Priya and Tom, who are not named, never see it; Send Reply does nothing while Roger's reply box is empty; a refused reply keeps his words and shows why; read back: Roger's requester view of RQ-1052, opened next, shows the note under Messages; Tom's shows no new message.

#### legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message · The person who asked may answer legal's message to them, line by line
**When** legal sends the person who asked a message (a reply marked for them that answers no other line), **the system shall** let that person answer it under the line in their requester view, keeping the line's visibility and moving nothing else on the request; **if** anyone else asks to answer that line — a stakeholder, or the person who wrote it — **then the system shall** refuse it, unless the line names them.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.roger-answers-legals-message: Given Roger asked for RQ-2013; Mei is a stakeholder on it on the Non-Legal side; Ana in legal sends Roger the message "hi" with Message the requester; it names nobody. When Roger opens his requester view. Then "hi" is under Messages with a Reply under it; his answer is drawn under it and the request's status does not move; Mei sees "hi" too, but with no Reply under it; Ana, previewing the requester view, sees no Reply under her own message.

#### legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them · Naming a colleague offers the two teams, keeps the name, and tells the person
**When** somebody writes a line and names a colleague in it, **the system shall** offer the legal team and the deal team to choose from, keep the name that was chosen, and tell the person who was named.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.naming-a-colleague-offers-the-team-and-tells-them: Given Ana has RQ-1052 open with Internal note picked, and Ben is on its deal team. When Ana types an at sign, picks Ben from the list the box offers, finishes "can you look at clause 7" and sends it. Then Ben's name is kept on the line as a person it names, not only inside the words; Ben is told that Ana named him on RQ-1052; two of the three happen since LB-96: the box offers the people to pick from, and the name Ana picked is kept on the line; nobody is told, because nothing in the app or in any Legal Intake run sends anything yet; read back: Ben, opening RQ-1052 next, finds the line naming him on its Activity tab.

#### legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them · A reply tags anyone on the deal team; outside it, Non-Legal is refused and Legal is offered to add the person first
**When** a reply mentions somebody on the deal team, **the system shall** deliver the mention, and the person mentioned shall see the message according to what their team and role show them (dec.2026-11-01.teams-and-roles-decide-visibility); **when** a Non-Legal writer tags somebody outside the deal team, **the system shall** refuse the tag; and **when** a Legal writer tags somebody outside the deal team, **the system shall** alert them with the offer to add that person to the deal team, let them add, and land the tag only once the person is on it.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team: Given RQ-1052's deal team holds Roger and Mei; Priya in sales is on no part of it; Grace is a lawyer working the request, and Mei is a Senior Non-Legal on the deal team. When Mei writes a reply tagging Priya, and Grace writes one tagging Priya too. Then Mei's tag is refused, because a Non-Legal writer may not tag outside the deal team; Grace gets an alert offering to add Priya to the deal team; if she adds her, the tag lands, and Priya sees the reply as her team and role allow; if Grace declines the add, no tag lands on the line; on the request page this is what happens since LB-430; Mei's refusal has no screen yet, because the requester view's reply box offers nobody to tag.

#### legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back · A line somebody wrote is never undone by a failed stamp
**If** the line is written and the stamp of the request's last-active moment then fails, **then the system shall** keep the line and try the stamp again, and **shall not** take a line somebody wrote out of the story because a timestamp did not land.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.a-failed-stamp-never-takes-the-line-back: Given Ana posts an internal note on RQ-1052 and the line is written. When the stamp of RQ-1052's last-active moment fails. Then Ana's note is on the story and stays there; the stamp is tried again until it lands; today nothing tries again: the run stops, the line stands, and RQ-1052's last-active moment is left behind the newest line on it.

#### legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room · Before a reply goes out to a channel, legal is shown who else is in it
**When** somebody in legal is about to post a reply to the asker on a request joined to a channel thread, **the system shall** show, above Post it to the request, how many other people are in that channel and their names, and **shall** ask for a confirm press when anybody in the room is outside the request's deal team.
- Status: decided; answered: q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester.
- Example legal-activity.legal-intake-add-note.x.a-room-with-an-outsider: Given RQ-2140 came from #deal-acme, which has 14 other people; Ken, a consultant, is one of them and is not on RQ-2140's deal team. When Sam opens Message Priya and writes a reply. Then the composer shows "14 others in #deal-acme will see this" and the 14 names; Post it to the request asks Sam to confirm, because Ken is outside the deal team; read back: after Sam confirms, the reply is on RQ-2140 and in Priya's thread.
- Example legal-activity.legal-intake-add-note.x.a-room-of-the-deal-team: Given RQ-2140 came from #deal-acme, whose 3 other people are all on RQ-2140's deal team. When Sam writes a reply to Priya. Then the composer shows "3 others in #deal-acme will see this" and the 3 names, and asks for no confirm; read back: the reply is on RQ-2140 and in Priya's thread after one press.

#### legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag · Every request offers @Requester, which works with no account, and the requester's name does the same
**When** somebody opens the tag picker in a request's Activity box, **the system shall** offer @Requester on every request, whether or not the requester has an account in the app; and **when** the requester has one, tagging them by name **shall** do exactly what @Requester does (legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source).
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.sam-tags-requester-omar-with-no-account: Given RQ-2171 came from Teams; its requester Omar is kept as a name and an address, with no account. When Sam types @ in RQ-2171's Activity box. Then @Requester is offered at the top of the list, and picking it puts @Requester in the words; read back: after Post, the line on RQ-2171 shows @Requester, and Omar's requester view shows the line under Messages.
- Example legal-activity.legal-intake-add-note.x.sam-tags-priya-by-name: Given RQ-2140's requester Priya has an account. When Sam tags "@Priya Shah" in a comment on RQ-2140, instead of @Requester. Then the comment goes out to Priya's thread and her requester view exactly as @Requester would; read back: Priya's thread shows one message, the same as for @Requester.

#### legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored · How a tag of a requester with no account is stored on the line
**When** a line tags a requester who has no account, **the system shall** store the tag the way engineering settles, so that the requester view and the send out both know the line is to the requester.
- Status: unknown; open: q.legal-activity-how-a-requester-tag-is-stored.
- Example legal-activity.legal-intake-add-note.x.sam-tags-requester-omar-with-no-account: Given RQ-2171 came from Teams; its requester Omar is kept as a name and an address, with no account. When Sam types @ in RQ-2171's Activity box. Then @Requester is offered at the top of the list, and picking it puts @Requester in the words; read back: after Post, the line on RQ-2171 shows @Requester, and Omar's requester view shows the line under Messages.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.document** (legal-activity → unknown): **keep**. The document is not touched and nothing of it is copied; only its key and a version number are kept, and then only when a caller sends them, which no screen does.
  - Rule [legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen](../part-4-requests/legal-activity/legal-intake-add-note.md) · Two of the automation's inputs are stored by nothing a person can press (its words are above).
- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps every line already on it and gains one more; one field of it is written, its last-active moment, and nothing else about it is touched.
  - Rule [legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active](../part-4-requests/legal-activity/legal-intake-add-note.md) · One send, one line, and the request counts as active (its words are above).
- **legal-activity.l.who** (legal-activity → unknown): **copy**. Whatever record stands behind the signed-in person is not touched; the new line stores their key and takes its own copy of their name and their email address, which then stands alone for ever.
  - Rule [legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf](../part-4-requests/legal-activity/legal-intake-add-note.md) · The line is recorded as whoever is signed in, and the agent signs its own name over theirs (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Reply (kind.legal-activity-ev.reply). Triggers that listen: none.
- Note (kind.legal-activity-ev.note). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.thread](../part-4-requests/legal-activity/00-about.md): the activity line itself: this thing **is** the request's history, of a kind from kind.legal-activity-ev. Copies: legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions. Name readable after the target is deleted: yes: a line keeps the copy of the person it was written for — their own name and email address — and keeps a name inside the routing sentence, so all of them read back after the member row behind them is gone. People are copied into the line, not pointed at, so no change to a member row reaches them. Kept for: for ever: nothing sweeps a line away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked, and nothing masks or erases anything in one, under dec.2026-10-29.nothing-is-masked-access-is-the-protection. See legal-activity.r.a-thread-row-is-kept-whole-and-for-ever.
- [legal-request.history.activity](../part-4-requests/legal-request/00-about.md): one `legal_activity` row per write, of a kind from [kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md), carrying who acted and the change in words. Copies: legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title. Name readable after the target is deleted: yes, for ever: the submitted row carries the submitter map it copied, and an assign line carries the owner's name inside its words, so the thread reads the same after any platform user has gone. dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps both there with nothing to mask them and nothing to take them out. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Reply (kind.legal-activity-ev.reply); see [kind.legal-activity-ev.reply](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Note (kind.legal-activity-ev.note); see [kind.legal-activity-ev.note](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back](../part-4-requests/legal-activity/legal-intake-add-note.md) · A line somebody wrote is never undone by a failed stamp (decided).
- **changed-while-open**: n/a, settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open; a post adds a line of its own and overwrites nothing another writer could have changed.
- **copy**: n/a, a line is never copied, and neither is the request it sits on; every write to this store builds a fresh line from fresh values.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs.
- **outside**: [legal-activity.legal-intake-add-note.r.nothing-leaves-the-app](../part-4-requests/legal-activity/legal-intake-add-note.md) · A reply is written down, not delivered (today).
- **part-done**: [legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back](../part-4-requests/legal-activity/legal-intake-add-note.md) · A line somebody wrote is never undone by a failed stamp (decided).
- **same-time**: [legal-activity.r.ordered-by-time-then-row-id](../part-4-requests/legal-activity/00-about.md) · The order is the clock, then the row id, and one millisecond may read the wrong way round (decided).
- **time**: [legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active](../part-4-requests/legal-activity/legal-intake-add-note.md). Given request RQ-1052 has three lines on its story and was last active yesterday; Ana is a lawyer, signed in, and has RQ-1052 open on its Activity tab. When Ana picks Internal note, types "chasing Northwind for the signatory" and presses the send button. Then one new line sits on RQ-1052 holding exactly those words; the moment on the line is the server's clock and not the browser's; RQ-1052's last-active moment is the same number as the moment on the line, to the millisecond; the three lines that were there are untouched; read back: the reopened RQ-1052 shows the new line at the top of its Activity tab, after the three that were there.
- **who-may**: [legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post](../part-4-requests/legal-activity/legal-intake-add-note.md) · Only the people on a request may put a line on it (decided).

## 8. Where the screen says something else

- screen.request-page.say-send shows: Send the reply, or Post it. What really happens: nothing is sent: the words are written on the request, and the person who asked reads them only if they open their own view again (rule [legal-activity.legal-intake-add-note.r.nothing-leaves-the-app](../part-4-requests/legal-activity/legal-intake-add-note.md)).
- screen.requester-portal.send-answer shows: Send Answer, and Sending… while it runs. What really happens: it writes a reply on the request; nothing is sent to legal, to the channel the ask came in on, or to anybody (rule [legal-activity.legal-intake-add-note.r.nothing-leaves-the-app](../part-4-requests/legal-activity/legal-intake-add-note.md)).

## 9. Rules on other pages that decide part of this

- [legal-activity.r.a-thread-row-is-kept-whole-and-for-ever](../part-4-requests/legal-activity/00-about.md) · A thread line is kept whole and for ever: nothing is masked, swept or erased (decided).
- [legal-activity.r.ordered-by-time-then-row-id](../part-4-requests/legal-activity/00-about.md) · The order is the clock, then the row id, and one millisecond may read the wrong way round (decided).

## 10. Open questions on the way

- [q.legal-activity-channel-a-deal-team-members-tag-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): Your 2026-11-23 words say anyone on the legal or deal team can tag people in an Activity comment, and that tagging the requester sends the message out through the request's source. Every earlier ruling that sends a line out names legal - the 2026-11-21 answer that "legal posts" a comment that @-mentions the person who asked, the room confirm shown to "somebody in legal", and who may send a reply out. A deal-team member who is not legal sending a message into the requester's Slack thread, Teams conversation or mail is a new permission. Does their tag of the requester go out? If no answer: wait.
- [q.legal-activity-channel-where-a-deal-team-member-tags-the-requester](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, answered): You said on 2026-11-23 that a deal-team member who is not legal may tag the requester in a comment, and it goes out the same as legal's. A Non-Legal member reaches no request page today: their one box is Reply on the requester view, which has no tag picker and no @Requester. Where do they write that comment? If no answer: wait.
- [q.legal-activity-how-a-requester-tag-is-stored](../part-4-requests/legal-activity/legal-intake-add-note.md) (one-way door, open): @Requester works when the requester has no account, but a stored mention is a user id and a name. How is a tag of the requester kept on the line? This is the stored shape of the line. If no answer: wait.
- [q.legal-activity-notes-before-lb-318-reach-the-named](../part-4-requests/legal-activity/legal-intake-add-note.md) (one-way door, answered): Before LB-318 (5 Nov) legal wrote internal notes under the line: Only people in legal see this. The requester is never shown a note. Since LB-318, a note that names a person outside legal is shown to that person under Messages, and that includes notes written before 5 Nov under the old line. Should those older notes be shown to the people they name? If no answer: yes: every note that names a person outside legal is shown to them, whenever it was written (today).
- [q.legal-activity-the-box-posts-a-note-only](../part-4-requests/legal-activity/legal-intake-add-note.md) (one-way door, answered): The Activity box on the request page had a Reply to <first name> / Internal note switch above it and the line Only people in legal see this. The requester is never shown a note. under it (LB-318 asks for both to go). Without the switch, should every post from legal be an internal note, and how does a requester or a non-legal stakeholder then hear from legal? If no answer: every post is an internal note; a note that names the requester or a non-legal stakeholder is shown to that person under Messages in the requester view and they may reply, anyone not named never sees it.
- [q.legal-activity-who-sees-a-reply-to-a-named-line](../part-4-requests/legal-activity/legal-intake-add-note.md) (one-way door, answered): When legal's internal note names two people outside legal (say the person who asked and a deal-team member) and one of them replies under it in their requester view, who sees that reply? Your words cover the people a reply itself tags: during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role. Still open: the people the note names whom the reply does not tag. Today the requester view's Reply box has no tag picker, so a reply tags nobody and outside legal only its writer sees it; Add Note itself stores whatever tags a caller sends. If no answer: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now).
- [q.legal-request-channel-who-is-in-the-room](../part-4-requests/legal-activity/legal-intake-add-note.md) (two-way door, open): Before a reply goes out, legal is shown who else is in the channel. How is that list read, and what is the room for a direct message or a mail? If no answer: the channel's member list is read from Slack or Teams when the composer opens, and matched to the deal team by address; a direct message has no one else; a mail's room is its To and Cc lines.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaced the whole follower list rather than adding to it (the Follow button, since taken out by LB-90, sent the list it had read with one id toggled), so one person's follow silently unfollowed everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
