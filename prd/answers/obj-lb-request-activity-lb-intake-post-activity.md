---
id: book.answer-obj-lb-request-activity-lb-intake-post-activity
kind: generated
title: What happens when someone does this: Post a reply, a comment or an internal note on a request
status: generated
---

# What happens when: Post a reply, a comment or an internal note on a request

Action `obj-lb-request-activity.lb-intake-post-activity`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`), Clavia (`actor.clavia`).
- **Started from:** the Comment kind on Request activity kinds; the Internal note kind on Request activity kinds; the Reply kind on Request activity kinds; Clavia (agent).
- **Where the code starts it:** `screen.request-page.say-send`, `screen.request-page.say-box`, `screen.requester-portal.send-answer`.
- **Its own rules:** 21 (5 decided, 16 removed).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request-activity.l.request → keep; obj-lb-request-activity.l.who → copy. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**`status: removed` on this page is about the composer, not about the file.**
`LB | intake.post_activity` is on disk at saved version 1, which is the live workflow version
(`be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "workflowVersion"`), and it
still accepts the three kinds, still refuses an unknown channel, still refuses somebody who may not
act. None of that was taken out. What happened is that the composer stopped calling it: a post now
goes to `Legal Intake | Add Note`
(`fe:data/intakeActions.ts "LB-72: Intake writes go to the agent team"`), which knows two kinds
rather than three, and the retired set stays on disk until a later ticket removes it
(`fe:data/automationTypes.ts "the Legal Intake set and LB-74 deletes them"`).

So this page is the record of how posting worked, kept for the rulings on it, not a claim that the
automation vanished. Three things on it are deliberately **not** `removed`, and each is worth knowing
apart from the rest:

- the composer's own keyboard behaviour and the requester view's send button are screen rules, and
  both screens still work that way, so those rules stay `today`;
- the requester view no longer reads every row of a request and hides the internal ones in the
  browser. That was this page's rule
  obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row, and it is gone
  from the book rather than retired, because LB-85 closed the hole: the view resolves who is
  asking and refuses anyone but legal, the submitter and the deal team, and both of its reads are
  narrowed at the server, so an internal note is never sent rather than sent and hidden. The id is
  in this page's `old_ids` for the rows that still point at it;
- the rules marked `decided` are PM rulings about what posting owes people, and they outlive the
  automation; each is owed a new id under `legal-activity.legal-intake-add-note`.

What posts a message now is that action, under chg.2026-10-29.intake-moves-to-legal-objects.

A lawyer picks one of three things to say on a request — a reply the person who asked will
read, a comment for legal, or an internal note — types it and sends it; the person who asked
can do the same from their own view of the request, where the only thing they can post is a
reply. Either way one activity row is added to the request's timeline and the request is
stamped as updated. Nothing is sent anywhere outside the app.

The automation behind it is `LB | intake.post_activity`, at saved version 1
(`be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json:161`). One run writes two
stored things: the new row, and obj-lb-request.f.updated-at on the request it sits on. That is
why this page answers the `part-done` case as well as the other five.

**What "today" means on this page, and what the deployment note adds.** Version 1 is the version that is live: the export says so at `be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json:25`, where `workflowVersion` is 1, matching the saved version at `:6`. (The `deployedVersion` at `:17` is a count of deployments, not a version of the workflow — on the creation automation it reads lower than the live workflow version, which is what gives it away.) So a `today` rule on this page means what the running definition does, not what some older copy of it did.

The deployment note beside it is still worth reading, because it says what the last change to this automation was for: ticket LB-50 — the author is resolved from the signed-in user rather than taken from the caller's input, the run refuses without writing when that person may not act on the request, and `who_member_key` becomes an admin-only override (`be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json:22`). All three are in the node graph this page is written from — the resolve call at `:492`, the refusal branch at `:581`, and the override path quoted on obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member — so the note and the definition agree, and the two rules that carry them are the newest behaviour of the automation and not a leftover.

(from [part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md))

## 2. Rules it follows

#### obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row · One post, one row on the timeline
**When** a person sends something from a request composer or from the requester view, **the system shall** add exactly one activity row to that request with the chosen kind, the words as typed, the next order number and the server's own clock, and shall then stamp the request as updated.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.writes-one-row: Given request RQ-1052 has three activity rows, the highest order number being 3; Ana is a lawyer, signed in, and RQ-1052 is hers. When Ana picks Comment, types "chasing Northwind for the signatory" and presses the send button. Then one new activity row sits on RQ-1052 with order number 4; its message holds the words Ana typed, and its line reads that she commented; the moment on it is the server's clock, not the browser's; RQ-1052 now counts as updated at that same moment.

#### obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds · Only a reply, a comment or a note could be posted — superseded
**If** the kind asked for is not reply, comment or note, **then the system shall** refuse and write nothing, and shall say that the other kinds are written by the automations that cause them. That is what `LB | intake.post_activity` does, and it is **no longer what any composer calls**, under chg.2026-10-29.intake-moves-to-legal-objects, where the PM decided on 2026-10-29 to document both layers and mark one superseded. The automation is still on disk at the version cited; LB-72 stopped calling it and LB-74 deletes it (`fe:data/automationTypes.ts "The five retired intake automations"`).
- Status: removed.
- Uses the test [obj-lb-request-activity.c.postable-kind](../part-4-requests/obj-lb-request-activity/00-about.md) (may be posted from a composer): the kind is reply, comment or note. The other six kinds are refused, because the automation that causes them writes them itself
- Example obj-lb-request-activity.lb-intake-post-activity.x.only-three-kinds: Given request RQ-1052 exists. When a caller asks to post a row of kind status on RQ-1052. Then nothing is written; the answer says that kind cannot be posted from the composer, and that status rows are written by the automation that moves a status.

#### obj-lb-request-activity.lb-intake-post-activity.r.needs-a-request-and-words · A post needs a request, a kind and some words
**If** the request number, the kind or the body is missing or is only spaces, **then the system shall** refuse and write nothing, naming the one that is missing.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.needs-a-request-and-words: Given Ana has RQ-1052 open, with Comment picked. When Ana presses Enter with only spaces in the box. Then nothing is written; the timeline is unchanged, and RQ-1052's updated moment does not move.

#### obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel · An unknown channel is refused
**If** a channel is given for the post and it is not one of teams, slack, outlook, gmail, jira, servicenow or salesforce, **then the system shall** refuse and write nothing, listing the seven it accepts.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.via-must-be-a-known-channel: Given request RQ-1052 exists. When a caller posts a reply on RQ-1052 with the channel given as whatsapp. Then nothing is written; the answer says whatsapp is not allowed and lists the seven channels it takes.

#### obj-lb-request-activity.lb-intake-post-activity.r.unknown-request-writes-nothing · No such request, nothing written
**If** no request carries the number given, **then the system shall** refuse, say so with that number, and leave the store untouched.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.unknown-request-writes-nothing: Given no request carries the number RQ-9999. When Ana posts a comment on RQ-9999. Then nothing is written; the answer names RQ-9999 and says nothing was written.

#### obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member · The row is recorded as the person signed in
**The system shall** record every post as the member it resolves from the signed-in user, copying that member's own full name onto the row, and shall treat the member handed in by the caller as an override only an admin may use.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.author-is-the-signed-in-member: Given Ana is signed in and is a lawyer, not an admin; Ana's browser asks for the post to be recorded as Ben. When Ana posts a comment on RQ-1052. Then the row is recorded as Ana, with Ana's own full name on it; the answer tells the screen it was recorded as Ana, and the screen says so under the confirmation; Ben appears nowhere on the row.

#### obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act · Somebody who may not touch the request could not post on it — superseded
**If** the person signed in may not act on the request (obj-lb-request.c.may-touch), **then the system shall** refuse without writing anything, and shall report back which member it decided they were. That is what `LB | intake.post_activity` does, and it is **no longer what any composer calls**, under chg.2026-10-29.intake-moves-to-legal-objects.
- Status: removed.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` was given the same test in its own words under LB-84, and lost it again in its version 5 (dec.2026-10-31.intake-people-are-platform-users). Since dec.2026-11-02.no-member-records the retired resolver no longer applies this test either: it reads no member row, and refuses only a caller who is not signed in. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request-activity.lb-intake-post-activity.x.refuses-who-may-not-act: Given Roger is a requester and submitted RQ-1040, not RQ-1052; Roger guesses the address of RQ-1052 and opens its requester view. When Roger sends an answer on RQ-1052. Then nothing is written on RQ-1052; Roger is told his answer could not be sent.

#### obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post · Only the people on a request may post to it
**If** the person signed in is not one of the people on the request — the person who asked, the person it is assigned to, the deal team, or legal — **then the system shall** refuse the post and write nothing. **The code tests three of those four and not the deal team**, so this rule is still what the app must do rather than a reading of what it does.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.only-people-on-the-request-may-post: Given RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team; Mia is signed in; she is in sales, is not on the deal team, and RQ-1052 is nothing to do with her; Mia has the id of RQ-1052, which she read in a message somebody forwarded her. When Mia posts an internal note on RQ-1052. Then the post is refused and nothing is written on RQ-1052; Roger, Ana and Dev could each have posted on it, and so could anybody in legal; today Mia is refused as well, because her member row is in sales and the run allows only an admin, a lawyer, or the requester who submitted the request; Dev is the one the code and this rule still disagree about: he is on the deal team and did not submit RQ-1052, so the code refuses him and this rule allows him.

#### obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind · One flag decides who may read it
**When** the row is written, **the system shall** mark it for the requester only when the kind is reply, and shall leave a comment and a note unmarked, so that one stored flag is the whole of the line between what legal says to itself and what the person who asked can read.
- Status: removed; open: q.obj-lb-request-activity-portal-is-the-only-boundary.
- Uses the test [obj-lb-request-activity.c.requester-may-see](../part-4-requests/obj-lb-request-activity/00-about.md) (the requester may see the row): the row's `portal` is true, which on the layer the screens read is the stored `internal` mark being exactly false. It is still the one value that decides, and since LB-85 it is asked twice: once by the requester view's own read, which narrows on it at the server, and once by the filter in the browser behind that clause. A row whose mark is missing fails both, as it did the browser filter alone
- Example obj-lb-request-activity.lb-intake-post-activity.x.portal-comes-from-the-kind: Given Ana has RQ-1052 open. When Ana posts one internal note and then one reply. Then the note's row is not marked for the requester, and the confirmation says it stays inside legal; the reply's row is marked for the requester, and the confirmation says the requester can see it; what the confirmation says comes from the row that was written, not from the mode the composer was in.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking · The requester view asks who is looking, and tells a stranger nothing
**If** the person who opens a request's requester view is neither somebody who works requests for legal (until roles exist, every signed-in user of the app) nor the person who submitted that request nor on its deal team, **then the system shall** refuse them the page and say nothing about the request — not its title, not who asked for it, not whether that number exists at all — and **shall** refuse a session it cannot put a name to in the same way.
- Status: removed.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` was given the same test in its own words under LB-84, and lost it again in its version 5 (dec.2026-10-31.intake-people-are-platform-users). Since dec.2026-11-02.no-member-records the retired resolver no longer applies this test either: it reads no member row, and refuses only a caller who is not signed in. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request-activity.lb-intake-post-activity.x.requester-view-asks-who-is-looking: Given RQ-1052 was submitted by Roger, whose platform user carries one id and his address; Ana is a lawyer; Mia is in sales and is neither on RQ-1052 nor the person who asked; both are signed in. When Roger, Ana and Mia each open the requester view of RQ-1052, and so does a browser nobody is signed in to. Then Roger is let in, and is let in again on a day his session carries his other platform user id, because his address matches the one on the request; Ana is let in, because legal may always see what the requester is being shown; Mia is let in too today, because until roles exist every signed-in user counts as legal; once roles come she is refused, and is told only that the request is not hers to view; the signed-out browser is refused, and is told nothing of RQ-1052's title, of Roger, or of whether RQ-1052 exists.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows · The requester view asks the server for the marked rows only
**While** the requester view of a request is open, **the system shall** ask the store for that request's rows whose internal mark is exactly false — the rows marked for the requester — and for no others, so the requester view's own read never brings a comment or an internal note to the page, and **shall** keep the browser's own filter behind that clause as a second line of defence and not as the boundary.
- Status: removed; open: q.obj-lb-request-activity-portal-is-the-only-boundary.
- Uses the test [obj-lb-request-activity.c.requester-may-see](../part-4-requests/obj-lb-request-activity/00-about.md) (the requester may see the row): the row's `portal` is true, which on the layer the screens read is the stored `internal` mark being exactly false. It is still the one value that decides, and since LB-85 it is asked twice: once by the requester view's own read, which narrows on it at the server, and once by the filter in the browser behind that clause. A row whose mark is missing fails both, as it did the browser filter alone
- Example obj-lb-request-activity.lb-intake-post-activity.x.requester-view-reads-only-marked-rows: Given RQ-1052 has one reply and one internal note on it; Roger submitted RQ-1052 and opens its requester view. When the page loads. Then the Messages area shows the reply and not the note; the read that filled the page came back with the reply alone, so the note's words were never in Roger's browser; a third row whose internal mark was never written is held back as well, with the note; the browser still drops anything unmarked that reached it, and on this load there is nothing for it to drop.

#### obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only · The server decides what the requester may see, not the browser
**When** the requester view reads a request's thread, **the system shall** ask the server for the rows marked for the requester and no others, so a row that is not marked never leaves the server.
- Status: decided.
- Uses the test [obj-lb-request-activity.c.requester-may-see](../part-4-requests/obj-lb-request-activity/00-about.md) (the requester may see the row): the row's `portal` is true, which on the layer the screens read is the stored `internal` mark being exactly false. It is still the one value that decides, and since LB-85 it is asked twice: once by the requester view's own read, which narrows on it at the server, and once by the filter in the browser behind that clause. A row whose mark is missing fails both, as it did the browser filter alone
- Example obj-lb-request-activity.lb-intake-post-activity.x.the-read-asks-for-marked-rows-only: Given RQ-1052 has one reply and one internal note on it; Roger submitted RQ-1052 and opens its requester view. When the page loads. Then the read comes back with the reply alone; the note's words are never sent to Roger's browser, so there is nothing for a filter to drop; before LB-85 the read came back with both rows and the browser dropped one, which was obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row.

#### obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one · The order number was read and then added to, so two posts could collide — superseded
**When** the row is numbered, **the system shall** read the highest order number on that request and add one, which means two posts landing together can be given the same number and the order of those two rows then rests on the clock alone. The code's own comment named ticket LB-52 as the open fix; nothing that ran named it, so the ticket was the comment's word, not the code's. What made the collision harmless here and not elsewhere was the key: this automation puts the clock in it, so two rows that share an order number still get two keys — which was not true of every writer of the table (obj-lb-request-activity.r.key-is-built-three-ways).
- Status: removed; open: q.obj-lb-request-activity-seq-collides.
- Example obj-lb-request-activity.lb-intake-post-activity.x.seq-is-max-plus-one: Given RQ-1052's highest order number is 7; Ana and Ben both have RQ-1052 open. When Ana and Ben each press send in the same instant. Then both rows are written, and both carry order number 8; the timeline puts them in clock order, and the numbers no longer say which came first.

#### obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number · The store issues the number, so two posts can never share one
**When** a row is written, **the system shall** take its order number from a counter the store keeps, so two posts landing together are given different numbers and the order of a thread can be proved.
- Status: decided.
- Example obj-lb-request-activity.lb-intake-post-activity.x.the-store-issues-the-order-number: Given RQ-1052's thread has seven rows; Ana and Ben both have RQ-1052 open. When Ana and Ben each press send in the same instant. Then the two rows are given two different numbers, 8 and 9; the order of the thread can be read off the numbers alone; today both would be given 8 and the clock would have to break the tie.

#### obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward · A reply is written, not sent
**When** a reply is posted, **the system shall** write it on the request and send nothing to the channel the ask arrived on, so the person who asked learns of it only by opening their own view of the request.
- Status: removed; open: q.obj-lb-request-activity-reply-goes-back-to-the-thread.
- Example obj-lb-request-activity.lb-intake-post-activity.x.sends-nothing-outward: Given RQ-1052 came in on Outlook, and Roger asked for it there. When Ana posts a reply on RQ-1052. Then the row is on the timeline and marked for the requester; no mail leaves the app, and the Outlook thread Roger asked in is untouched; Roger sees it only if he opens the link he was given.

#### obj-lb-request-activity.lb-intake-post-activity.r.a-reply-goes-back-to-the-thread · A reply is sent back to where the person asked; a comment and a note never are
**When** a reply is posted on a request, **the system shall** send it back to the thread the person asked in, and **shall** send nothing outward for a comment or an internal note.
- Status: decided.
- Example obj-lb-request-activity.lb-intake-post-activity.x.a-reply-goes-back-to-the-thread: Given RQ-1052 came in on Outlook, in a thread Roger started. When Ana posts a reply, then a comment, then an internal note. Then the reply lands in Roger's Outlook thread; nothing is sent for the comment or the note; today none of the three sends anything, and Roger learns of the reply only by opening his own view.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-posts-a-reply · From the requester view, the only thing postable is a reply
**When** the person who asked sends an answer from their own view of the request, **the system shall** post it as a reply, which is the one kind that view ever asks for, so a requester can never leave a comment or an internal note.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.requester-posts-a-reply: Given RQ-1052 is waiting on Roger, who submitted it. When Roger types his answer and presses Send Answer. Then a row of kind reply is written, marked for the requester; there is nothing on that page that could have written a comment or an internal note.

#### obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row · A failed stamp never takes a post back
**If** the run writes the activity row and then fails to stamp the request as updated, **then the system shall** keep the row and retry the stamp, and **shall** never remove a row somebody wrote because a timestamp failed.
- Status: decided.
- Example obj-lb-request-activity.lb-intake-post-activity.x.a-half-written-run-keeps-the-row: Given Ana posts a comment on RQ-1052 and the activity row is written. When the stamp of the request's updated moment fails. Then Ana's comment is on the thread and stays there; the stamp is retried until it lands; the thread is never left short of a post somebody wrote.

#### obj-lb-request-activity.lb-intake-post-activity.r.enter-posts-it · In the request composer, Enter posts and Shift with Enter adds a line
**While** the request composer's box has what someone is typing, **when** Enter is pressed without Shift, **the system shall** post it there and then, and with Shift held **shall** add a line instead.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.enter-posts-it: Given Ana has RQ-1052 open with Internal note picked and one line typed. When Ana presses Shift and Enter, types a second line, then presses Enter alone. Then the first press adds a line and writes nothing; the second press writes one row holding both lines.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button · In the requester view, only the button sends
**While** the requester view's answer box has what someone is typing, **when** Enter is pressed, **the system shall** add a line and send nothing; only Send Answer sends, and it stays dead until something has been typed.
- Status: removed.
- Example obj-lb-request-activity.lb-intake-post-activity.x.requester-box-needs-the-button: Given Roger has the requester view of RQ-1052 open and the box is empty. When Roger presses Enter, then types an answer, then presses Enter again, then presses Send Answer. Then neither press of Enter sends anything; each adds a line; Send Answer is dead while the box is empty and alive once there are words in it; only the press of Send Answer writes a row.

#### obj-lb-request-activity.lb-intake-post-activity.r.mentions · Naming a colleague offers the team, stores the name, and tells them
**When** someone writes a post and names a colleague, **the system shall** offer the legal team and the deal team to pick from, store the name in the words as written, and tell the person named.
- Status: decided.
- Example obj-lb-request-activity.lb-intake-post-activity.x.mentions: Given Ana has RQ-1052 open with Internal note picked, and Ben is on the deal team. When Ana types an at sign, picks Ben from the list the box offers, finishes "can you look at clause 7" and sends it. Then the note is stored with Ben's name in the words, as written; Ben is told that Ana named him on RQ-1052; none of this happens today: the box offers no list, so Ana types the name herself and Ben is told nothing.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request-activity.l.request** (obj-lb-request-activity → obj-lb-request): **keep**. The request keeps every row already on its timeline and gains one more; the run then moves the request's own updated moment forward, and changes nothing else about it.
  - Rule [obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · One post, one row on the timeline (its words are above).
- **obj-lb-request-activity.l.who** (obj-lb-request-activity → n/a: the member table `OBJ_lb_member`, which is a Settings record with no page this run; see the Not written table on part-0-front/features.md): **copy**. The member record is not touched; the new row stores that member's id and takes a copy of their full name as plain text, which then stands on its own if the member record ever goes.
  - Rule [obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · The row is recorded as the person signed in (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Comment (kind.obj-lb-request-activity-kind.comment): the Comment kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.comment](../part-4-requests/kinds-request-activity-kind.md).
- Internal note (kind.obj-lb-request-activity-kind.note): the Internal note kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.note](../part-4-requests/kinds-request-activity-kind.md).
- Reply (kind.obj-lb-request-activity-kind.reply): the Reply kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.reply](../part-4-requests/kinds-request-activity-kind.md).

History types it writes, and the triggers that listen to them:

- Reply (kind.obj-lb-request-activity-kind.reply). Triggers that listen: none.
- Comment (kind.obj-lb-request-activity-kind.comment). Triggers that listen: none.
- Internal note (kind.obj-lb-request-activity-kind.note). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- obj-lb-request-activity.l.request: Assignment (kind.obj-lb-request-activity-kind.assign), Clavia (kind.obj-lb-request-activity-kind.clavia), Comment (kind.obj-lb-request-activity-kind.comment), Email (kind.obj-lb-request-activity-kind.email), Event (kind.obj-lb-request-activity-kind.event), Internal note (kind.obj-lb-request-activity-kind.note), Reply (kind.obj-lb-request-activity-kind.reply), Status (kind.obj-lb-request-activity-kind.status).
- obj-lb-request-activity.l.who: Comment (kind.obj-lb-request-activity-kind.comment), Event (kind.obj-lb-request-activity-kind.event), Internal note (kind.obj-lb-request-activity-kind.note), Reply (kind.obj-lb-request-activity-kind.reply), Status (kind.obj-lb-request-activity-kind.status).

## 6. History rows it writes

- [obj-lb-request-activity.history.timeline](../part-4-requests/obj-lb-request-activity/00-about.md): the activity row itself: this thing **is** the request's history, of a kind from kind.obj-lb-request-activity-kind. Copies: obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.rule-text. Name readable after the target is deleted: yes: the row keeps the full name it copied, the first name a reply was addressed to, and the owner's full name inside the rule sentence, so all three read back after the member row is gone. dec.2026-10-29.kept-for-ever-and-only-free-text-masked is why they are there, and why they stay: no name is ever erased and nothing in a row is ever masked, so all five fields read back for as long as the row does (obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever). dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a period, is superseded, and the masking half of dec.2026-10-29.kept-for-ever-and-only-free-text-masked is dropped. Kept for: for ever: nothing sweeps a row away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Reply (kind.obj-lb-request-activity-kind.reply); see [kind.obj-lb-request-activity-kind.reply](../part-4-requests/kinds-request-activity-kind.md).
- A person's history row of type Comment (kind.obj-lb-request-activity-kind.comment); see [kind.obj-lb-request-activity-kind.comment](../part-4-requests/kinds-request-activity-kind.md).
- A person's history row of type Internal note (kind.obj-lb-request-activity-kind.note); see [kind.obj-lb-request-activity-kind.note](../part-4-requests/kinds-request-activity-kind.md).

## 7. Other cases

- **call-fails**: [obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · A failed stamp never takes a post back (decided).
- **copy**: n/a, an activity row is never copied, and the request it sits on is never copied either.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-activity-input-while-a-call-runs.
- **outside**: [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · A reply is written, not sent (removed; open: q.obj-lb-request-activity-reply-goes-back-to-the-thread).
- **part-done**: [obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · A failed stamp never takes a post back (decided).
- **same-time**: [obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · The order number was read and then added to, so two posts could collide — superseded (removed; open: q.obj-lb-request-activity-seq-collides).
- **time**: [obj-lb-request-activity.lb-intake-post-activity.x.writes-one-row](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md). Given request RQ-1052 has three activity rows, the highest order number being 3; Ana is a lawyer, signed in, and RQ-1052 is hers. When Ana picks Comment, types "chasing Northwind for the signatory" and presses the send button. Then one new activity row sits on RQ-1052 with order number 4; its message holds the words Ana typed, and its line reads that she commented; the moment on it is the server's clock, not the browser's; RQ-1052 now counts as updated at that same moment.
- **who-may**: [obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) · Only the people on a request may post to it (removed).

## 8. Where the screen says something else

- screen.request-page.say-send shows: Send (aria-label), under the Reply to <first name> switch. What really happens: nothing is sent: the words are written on the request, and the person who asked reads them only if they open their own view (rule [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).
- screen.request-page.say-send shows: Posted. The requester can see this. / Posted. This stays inside legal.. What really happens: neither sentence is ever read. Both are the fallback the screen holds for a run that comes back with no message, and the automation always sends one, so what a lawyer sees is Replied on RQ-1052. The requester can see it. or Commented on RQ-1052. It stays inside Clavia. The two differ in more than wording: the written one names the request, and it says Clavia where the screen says legal (rule [obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).
- screen.request-page.tab-activity shows: each entry carries the channel it came in on, drawn as "via <channel>". What really happens: the automation takes a channel and stores it, but neither composer passes one, so the line never appears on a row posted from a screen (rule [obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).
- screen.request-page.tab-activity shows: replied to <first name>. What really happens: the automation takes that name and stores it, and neither composer passes one, so every reply posted from a screen reads "replied to the requester" (rule [obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).
- screen.requester-portal.send-answer shows: Send Answer / Sending…. What really happens: it writes a reply on the request; nothing is sent to legal or to any channel (rule [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).
- screen.requester-portal.answer-box shows: Or reply to the <channel>; it lands here too.. What really happens: nothing in this run reads a channel, so a reply sent in the original thread lands nowhere (rule [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever](../part-4-requests/obj-lb-request-activity/00-about.md) · A thread row is kept whole and for ever: nothing is masked, swept or erased (decided).

## 10. Open questions on the way

- [q.obj-lb-request-activity-half-written](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): The run writes the activity row first and then stamps the request as updated. If it stops between the two, the timeline has the post and the request's updated moment is behind it. What should a half-finished run leave? If no answer: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters.
- [q.obj-lb-request-activity-input-while-a-call-runs](../part-4-requests/obj-lb-request-activity/00-about.md) (two-way door, answered): Posting leaves the browser and takes time, and the two composers answer a second send differently. The request page's composer turns its send button off while the post runs but leaves the box typeable and Enter wired to send (`fe:clavia/intake/RequestPage.tsx "disabled={!note.trim() || posting"`, `fe:clavia/intake/RequestPage.tsx "if (e.key === 'Enter' && !e.shiftKey)"`), and the handler behind both tests only that there are words, so Enter pressed during a post in flight starts a second one with the same words — the box is cleared on success and not before. The kind buttons stay live through it too, and the mark that decides who may read the row follows the kind. The requester view's Send Answer turns off the same way and does test the flag again in its handler (before LB-127 the handler read `if (!body || isPending) return`), so the same press is dropped there rather than sent. What should a composer do with a second send while the first is still running? If no answer: the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed.
- [q.obj-lb-request-activity-mentions](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): The walkthrough's comment box lets you name a colleague with an at sign while writing an internal note. The live box is a plain text area with nothing of the kind. What should naming a colleague do? If no answer: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does.
- [q.obj-lb-request-activity-portal-is-the-only-boundary](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): "Internal notes are never sent" rests on one boolean on one row. LB-85 has since moved the requester view's read behind that boolean, so an unmarked row no longer leaves the server — the first of the options below is what the code does now, taken by the developers rather than chosen as the product's rule. What is still to settle is which of the four the product means, because the flag is written by several automations and only one of them reads a kind, and because the view is still served by the same general read as every other screen rather than by a call of its own. Should the mark plus that one clause be the whole boundary? If no answer: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server.
- [q.obj-lb-request-activity-reply-goes-back-to-the-thread](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): The walkthrough says the person who asked hears back where they asked, and that internal notes never do. Posting a reply today writes a row and sends nothing. Should posting a reply send it to the channel the ask arrived on? If no answer: yes: a reply is sent back to the original thread, and a comment and a note never are.
- [q.obj-lb-request-activity-seq-collides](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): Two posts landing together are given the same order number, because the number is the highest one read plus one. A comment in the screen code names ticket LB-52 as the open fix; nothing that runs names it, and the book could not confirm from the code that the ticket exists, so read the ticket as the comment's word and not as a commitment. What should the order number promise? Two things to weigh first. A unique index only works if no writer puts the clock in the key, and two of the seven writers do, so this question, q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time decide one mechanism between them and should be answered together. And making the number unique would leave the second and third tiebreaks of obj-lb-request-activity.r.ordered-by-seq, the clock and the row id, as dead letter. If no answer: a unique index on request and order number, so the second write is refused and tried again with the next number.
- [q.obj-lb-request-activity-who-may-post](../part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md) (two-way door, answered): The automation that posts on a request never reads the request, so it cannot ask who is acting on it. Its only question before writing is whether there are any words. The automation it replaced did resolve the actor and refuse, so the re-point widened who may write to a thread — anybody signed in can post on any request whose id they have, and the thread is where legal talks to itself. Who may post on a request? Answering this is no longer one safeguard among several: on 2026-10-29 the PM dropped masking altogether and made who may reach a request the only protection there is (`pm:answers.md "Who may reach a request is the protection"`), so a thread kept whole and for ever has nothing between it and anybody who can guess a request number except the answer to this question and its read half, f.requester-view-leaks-every-request. Both are unbuilt. If no answer: only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused.

See also: [the obj-lb-request-activity page](../part-4-requests/obj-lb-request-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
