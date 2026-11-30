---
id: legal-activity.legal-intake-add-note
kind: action
thing: legal-activity
verb: domain
title: Say something on a request: a reply the person who asked will read, or a note that stays inside legal
feature: feat.intake-work.scope.say
who_may: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
started_from: [screen.request-page.say-box, screen.request-page.say-tag-requester, screen.request-page.say-send, screen.request-page.more-message, screen.requester-portal.send-answer, screen.request-page.version-upload-dialog]
started_by: []
touches: [legal-activity.l.request, legal-activity.l.who, legal-activity.l.document]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.internal, legal-activity.f.via, legal-activity.f.to, legal-activity.f.ref, legal-activity.f.mentions, legal-activity.f.attachments, legal-activity.f.at, legal-request.f.last-activity-at]
writes_history: [kind.legal-activity-ev.reply, kind.legal-activity-ev.note]
edits_kinds: []
status: draft
old_ids: [legal-activity.legal-intake-add-note.r.nothing-asks-who-is-posting, legal-activity.legal-intake-add-note.r.a-post-is-refused-from-anybody-not-on-the-request, legal-activity.legal-intake-add-note.r.a-note-or-a-reply, legal-activity.legal-intake-add-note.x.a-reply-to-roger, legal-activity.legal-intake-add-note.x.only-people-on-the-request]
---

# Say something on a request: a reply the person who asked will read, or a note that stays inside legal

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-add-note.md](../../answers/legal-activity-legal-intake-add-note.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer picks one of two things to say under a request's Activity tab and sends it. The person who
asked can send one thing from their own view of the request, and it is always the first of the two.
One line is added to the request's story and the request's own last-active moment is moved to the
same instant. Add Note itself sends nothing outside the app; it hands legal's line to the person who
asked, on a request joined to a channel thread, to legal-activity.send-reply-to-channel
(legal-activity.legal-intake-add-note.r.nothing-leaves-the-app).

The automation is `Legal Intake | Add Note`
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Legal Intake | Add Note"`), at
saved version 1, which is the version the platform is running
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "workflowVersion"`). Its graph:
read the request being acted on, read the team, work out who is calling and whether they may act on
that request, refuse them without writing if not, build the line in code, ask whether anything came
in to post, create the line, write the one field on the request, answer the caller. A single run
therefore reaches two stored records, and that is why the `part-done` case below has a rule rather
than a reason.

**This is the one automation of the Legal Intake set that replaced a composer a person could already
use.** What it replaced is
[obj-lb-request-activity.lb-intake-post-activity](../obj-lb-request-activity/lb-intake-post-activity.md),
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
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "no role is checked; roles come later"`).
The run reads no member row and checks no role: it refuses, before it writes anything, only a caller
who is not signed in or a request it could not read
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Refuse without writing anything"`).
What the run tests and what the PM asked for are far apart again, and the two rules that say so are
legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked and
legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post below.

**The app reaches six of the automation's eight inputs.** The callable declares all eight
(`fe:data/callables.ts "overridable"`), and the wrapper the two screens call declares the
request, the kind, the words, who a reply is to, the channel it goes out on and — since LB-96 — the
people the note names (`fe:data/intakeActions.ts "const params: LegalAddNoteInput = {"`). It was
five until then. A document reference and a file are still stored by nothing a person can press,
which legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen records.

## 2. Rules

#### legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active · One send, one line, and the request counts as active
**When** somebody sends from the request composer or from the requester's own view, **the system shall** add exactly one line to that request's story holding the words as they were typed and the server's own clock, and **shall** then set the request's last-active moment to that same instant.

```rule
id: legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active
ears: event
uses: [legal-activity.f.request-id, legal-activity.f.what, legal-activity.f.at, legal-request.f.last-activity-at]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Map a = [requestId: str(p.id)"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "legal_activity"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "properties.lastActivityAt"
```

The moment is read once, at the top of the run (`:243 "def nowMs = { System.currentTimeMillis() }"`),
and the same number is put on the line and on the request, so the two can never disagree by a
millisecond. The field it stamps is not the one the superseded automation stamped: this run writes
`lastActivityAt`, which legal-request.f.last-activity-at describes.

#### legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test · One test decides both the kind of line and who may read it
**When** the line is built, **the system shall** decide from the single test "is the kind asked for exactly a reply" both which of the two kinds it stores and whether the line is held inside legal, so the kind and the reach of a line can never disagree with each other.

```rule
id: legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.c.requester-may-see]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.the-kind-and-who-may-read-it-come-from-one-test]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "ev: open ? 'reply' : 'note'"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open"
  - fe:data/intakeActions.ts "kind?: 'reply' | 'note'"
```

Those are the only two of the eleven values of kind.legal-activity-ev that a person can put on a
request. The composer offers exactly the same two
(`fe:clavia/intake/RequestPage.tsx "const SAID_KINDS = ['reply', 'note']"`). Since LB-318 there is
no kind picker beside the box: legal's post is a note and anyone else's is a reply
(legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box).

#### legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note · A kind the run does not know is stored as a note and is not refused
**If** the kind asked for is anything other than the exact word reply — a mislabelled kind, a typo, a value of the old list, or no kind at all — **then the system shall** store the line as a note held inside legal and **shall not** refuse it or report that the kind was not understood.

```rule
id: legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note
ears: unwanted
uses: [legal-activity.f.ev, legal-activity.f.internal]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.anything-that-is-not-a-reply-lands-as-a-note]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "boolean reply = str(p.kind) == 'reply'"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "ev: open ? 'reply' : 'note'"
  - fe:data/automationTypes.ts "no error is"
```

**Which way this fails is worth knowing, because it is the safe way.** Since the kind and the
internal mark come from one test, a value the run did not expect becomes a note and is therefore
held back from the person who asked rather than shown to them. A caller loses a clear error; nobody
gains a reading they should not have. The opposite default would have been an exposure, and that is
why it is written down here rather than left to be worked out again.

#### legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file · Nothing to say, nothing written
**If** no words and no named file came with the ask, **then the system shall** refuse, write no line, and leave the request's last-active moment where it was.

```rule
id: legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file
ears: unwanted
uses: [legal-activity.f.what, legal-activity.f.attachments]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.refuses-a-post-with-no-words-and-no-file]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "an empty note"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "{{ n_plan.outputs.result.ok }}"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "n_plan.outputs.result.error"
```

This is the whole of what the run asks before it writes. A post carrying a named file and no words
at all is accepted, and the line it writes holds the file's name with nothing in its words — which
no screen can reach today, for the reason in
legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen.

#### legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked · Any signed-in user may post on any request; only a caller who is not signed in is turned away
**If** nobody is signed in, or the request named cannot be read, **then the system shall** turn the post away and store no line; **otherwise** it **shall** write the line as the signed-in person, whoever they are and whatever part, if any, they have in the request. No member row is read and no role is checked (dec.2026-10-31.intake-people-are-platform-users, carried everywhere by dec.2026-11-02.no-member-records).

```rule
id: legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked
ears: unwanted
uses: [legal-activity.f.request-id, legal-activity.f.who, legal-request.f.submitter]
cases: [who-may]
states: []
status: today
decision: dec.2026-10-31.intake-people-are-platform-users
questions: []
examples: [legal-activity.legal-intake-add-note.x.nothing-asks-who-is-posting]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "The caller is the signed-in platform user (dec.2026-10-31): no member record is read."
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "You are not signed in, so nothing was recorded."
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "That request could not be read, so nothing was done."
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Refuse without writing anything"
```

**Who the caller is, and what happens when nobody is signed in.** The run takes the signed-in
platform user's id, name and email from the session and reads no member row
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "resolved_by: (signedIn ? 'session' : '').toString()"`). A caller with neither an id nor an
email is refused with words meant for a person to read, and so is a call whose request could not be
read. The refusal happens before the line is built, so nothing is written and the request's
last-active moment does not move.

**Nothing compares the caller with the request.** The member-and-role gate LB-84 built, which let a
requester post only on a request they submitted, is gone from version 5, so a requester may post on
anybody's request whose id they hold. Legal, the person who asked, the assignee and the deal team may
all post, and so may everybody else who is signed in; the rule below is what the PM asked for
instead.

#### legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post · Only the people on a request may put a line on it
**If** the person signed in has no part in the request — not the one who asked for it, not the one it is assigned to, not on its deal team, and not in legal — **then the system shall** refuse the post and write nothing.

```rule
id: legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post
ears: unwanted
uses: [legal-activity.f.who, legal-activity.l.request, legal-request.f.assignee, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-29.only-people-on-the-request-may-post
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-post-is-refused-from-anybody-not-on-the-request]
proofs: []
sources:
  - pm:answers.md "only the people on a request may post to it"
  - pm:answers.md "the person who asked, the person it is assigned to, the deal team, and legal"
```

**This rule is a successor and not a copy.** The same answer was written against the superseded
composer as obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post,
which stays on that page and keeps the ruling's history; a decided rule may not be moved to another
action's page with its id, so the answer is written again here under the action that now does the
writing. Nothing of what the person decided is changed by the move.

**The run lets in all four lists, and everybody else too.** The PM named four kinds of person who
may post: the one who asked, the one it is assigned to, the deal team, and legal.
`pm:answers.md "No code tests this today, so the rule is what the app must do and the missing test is a gap for the developers"`
is true again. LB-84's gate met three of the four and refused the deal team; version 5 removed it
under dec.2026-10-31.intake-people-are-platform-users, so today the deal team may post, and so may
anybody signed in who is on none of the four lists, which is the half this rule refuses.
`f.add-note-is-not-gated` in `prd-work/findings.md` is the gap again, whole; the deal-team remainder
`f.the-deal-team-cannot-post-on-a-request-it-is-on` no longer holds.

**Since masking was dropped this is one of two protections and the only one on the write side.** The
PM took masking out altogether and made reach the whole of the protection instead
(`pm:answers.md "Who may reach a request is the protection"`), and a story line is kept whole and
for ever (legal-activity.r.a-thread-row-is-kept-whole-and-for-ever). So a thread that holds every
word anybody ever typed has this rule and the read half beside it between it and anybody who can
guess a request id, and neither is built. The read half is
obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only, which is about
the requester view's read and not about this write, and it stays where it is for that reason.

#### legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf · The line is recorded as whoever is signed in, and the agent signs its own name over theirs
**The system shall** record a line as the person the platform says is signed in, copying that person's name and email address onto it, and **shall**, when the call arrives from a chat, record the line as Clavia and keep the signed-in person underneath it — so a post can never be pinned on somebody who did not make it.

```rule
id: legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf
ears: ubiquitous
uses: [legal-activity.f.who, legal-activity.l.who]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.the-author-is-the-signed-in-person-or-clavia-on-their-behalf]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Map me = [userId: meId, name: meName, email: meEmail]"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "[name: 'Clavia', agent: true, onBehalfOf: me]"
  - fe:data/intakeActions.ts "WHO ACTS is the signed-in user"
```

What decides between the two is whether a chat id came with the call
(`:247 "{{ n_start.outputs.caseId }}"`), and the app's own wrapper never sends one. So every line a
screen writes is recorded as the person at the keyboard, and the Clavia form of it is reachable only
from the agent. This is the half of the superseded behaviour that survived the re-point: the actor
is still resolved by the platform rather than taken from the caller, and only the refusal went.

#### legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone · Who it is to and where it goes are kept only on a reply
**When** a reply is posted and the ask names who it is addressed to or which channel it goes out on, **the system shall** store both on the line, and **shall** drop both without a word when the line is a note.

```rule
id: legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone
ears: event
uses: [legal-activity.f.to, legal-activity.f.via]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "if (!replyTo && reply && str(p.to) && legalT) a.to = str(p.to)"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "if (!replyTo && reply && str(p.via)) a.via = str(p.via)"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "reply: the channel it goes out on (outlook, teams, slack, ...)"
```

Neither value is checked against anything. The channel the superseded composer held to a list of
seven is now whatever word the caller sent, which legal-activity.f.via records. And neither value is
ever sent by a screen: both boxes pass the request, the kind and the words only, so every line a
person writes today leaves both empty.

#### legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen · Two of the automation's inputs are stored by nothing a person can press
**While** the wrapper the two boxes call passes the request, the kind, the words, who a reply is to, its channel and the people the note names, **the system shall** leave the document version a line is about and the files it carries unwritten by any screen, so two fields the run knows how to fill are filled only by a caller that does not exist.

```rule
id: legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen
ears: state
uses: [legal-activity.f.ref, legal-activity.f.attachments]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-mention-a-document-and-a-file-reach-no-screen]
proofs: []
sources:
  - fe:data/callables.ts "overridable"
  - fe:data/intakeActions.ts "const params: LegalAddNoteInput = {"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "asList(p.mentions).collect { asMap(it) }.findAll { str(it.userId) || str(it.name) }"
```

**The mention is no longer one of them.** It was until LB-96, which widened the wrapper and put an at
sign in the note composer, so the people a line names are now filled by something a person can press
and are read back on the posted line — see
legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them. The title
and the rule above counted three before that and count two now. The document reference and the files
are still reachable by nothing: `ref` and `attachments` are declared on the callable and on the
automation and are passed by no screen.

The run keeps a mention only when it carries an id or a name, keeps a document reference only when a
document id came with it, and keeps a file only when it has a name — so each is dropped quietly
rather than refused when half-filled. What a mention holds is settled by
dec.2026-10-31.a-mention-is-an-id-and-a-name, and the store does not declare that shape yet
(legal-activity.conflict.mentions-is-a-list-of-people); what a document id names is
q.legal-activity-ref-docid-target.

#### legal-activity.legal-intake-add-note.r.nothing-leaves-the-app · Add Note sends nothing itself, and a line leaves the app only through the send, on a request joined to a channel thread
**When** a line is posted, **the system shall** write it on the request, and Add Note itself **shall not** post into any channel or send an email; it **shall** hand the line to `Legal Intake | Send Reply To Channel` (legal-activity.send-reply-to-channel) only when somebody on the Legal side posted a line the person who asked sees (a reply, or a comment that tags them) and the request is joined to a channel thread, so on a request with no channel thread, and for a note that tags nobody who asked or a line from somebody outside legal, nothing leaves the app.

```rule
id: legal-activity.legal-intake-add-note.r.nothing-leaves-the-app
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via, legal-request.f.thread]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.nothing-leaves-the-app]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "posts an internal note with mentions, or a reply to the person who asked"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "legal_activity"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "properties.lastActivityAt"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "boolean goesOut = legalT && open"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "A message to the asker, on a request from a channel?"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Send it into the thread"
```

**Narrowed on 2026-11-30 (chg.2026-11-30.intake-work-rules-no-test-can-see).** Until then this rule said a reply is
written down and never delivered, and that Add Note calls no other automation. The saved run (version 49) now ends,
for a line legal wrote that the person who asked sees, on a request whose thread has an app, in a call to the send.
Where a reply does go out is the decided rules' to say: legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked,
legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out and
legal-activity.send-reply-to-channel.r.a-request-with-no-outside-thread. This rule keeps only what Add Note does itself.

#### legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked · A reply goes back to the thread the person asked in; a note goes nowhere unless it @-mentions the person who asked
**When** a reply is posted on a request, **the system shall** deliver it into the thread the person asked in, and **shall** send nothing outward for a note, unless the note @-mentions the person who asked (legal-activity.send-reply-to-channel.r.a-note-naming-the-asker-goes-out).

```rule
id: legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked
ears: event
uses: [legal-activity.f.via, legal-activity.f.to]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-reply-is-delivered-where-the-person-asked]
proofs: []
sources:
  - pm:answers.md "a reply is sent back to the original thread the person asked in"
  - pm:answers.md "a comment and an internal note never are"
  - pm:answers.md "an Activity comment that @-mentions the person who asked goes to their thread and their requester view, the same as Message [Requester], after the room is shown"
```

This is a successor to obj-lb-request-activity.lb-intake-post-activity.r.a-reply-goes-back-to-the-thread,
which stays on the retired page with the same `pm:` row behind it. The answer speaks of three kinds
and this layer has two, so the half of it about a comment has nothing to land on here: there is no
comment kind in kind.legal-activity-ev and the composer offers none. Two things this rule needs that
the store and the app do not have yet: the channel a line should go out on, which no screen passes
(legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone),
and a connector to send through, which belongs to part-9-settings.

#### legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box · Legal's post from the Activity box is always an internal note
**When** a lawyer or a legal admin posts from the Activity tab's box on the request page, **the system shall** store the post as an internal note held inside legal, offer no choice between a reply and a note above the box, and show no line under the box saying who will read it.

```rule
id: legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-the-box-posts-a-note-only]
examples: [legal-activity.legal-intake-add-note.x.legal-posts-a-note-from-the-box]
proofs: []
sources:
  - pm:answers.md "yes, remove the switch and the line, and every post from this box is an internal note"
  - fe:clavia/intake/RequestPage.tsx "const sayAs: 'reply' | 'note' = legal ? 'note' : 'reply'"
```

Anyone else who can post on this page (somebody not on the Legal side, that is without the Legal access role,
dec.2026-11-19.side-and-level-roles-given-by-six-teams) still writes a reply, the one
kind their own view can show them. The run is unchanged: it still stores what the page asks for,
and the page now asks a legal author for a note every time.

#### legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names · A note that names the requester or a non-legal stakeholder reaches that person
**When** an internal note names the person who asked or a stakeholder who is not on the Legal side (holds no Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams), **the system shall** show that note to that person, and to nobody else outside legal, in the requester view of the request under Messages, and **shall** let them reply to it there, however long ago the note was written; a reply under the note reaches legal, its writer and anyone the reply itself names, and nobody else the note names; a person outside legal whom the note does not name **shall not** be shown it.

```rule
id: legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.internal, legal-activity.c.requester-may-see]
cases: [not-allowed]
states: []
status: decided
decision: dec.2026-11-19.a-reply-reaches-only-the-people-it-names
questions: [q.legal-activity-the-box-posts-a-note-only, q.legal-activity-who-sees-a-reply-to-a-named-line, q.legal-activity-notes-before-lb-318-reach-the-named]
examples: [legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names]
proofs: []
sources:
  - pm:answers.md "A note that @mentions the requester or a non-legal stakeholder is shown to that person in the requester view under Messages"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
  - pm:answers.md "Anyone not mentioned never sees it"
  - pm:answers.md "yes: every note that names a person outside legal is shown to them, whenever it was written"
  - pm:answers.md "legal, the writer, and anyone the reply itself names, and nobody else the note names"
  - fe:data/intakeRecords.ts "export function reachesViewer("
  - fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })"
```

**Built (LB-318, on the backend of LB-326).** The read is `Legal Intake | List Activity (gated)`,
deployed at version 5: to the person who asked or a member of the deal team it sends every line that names them,
internal notes included, and the lines they wrote (since version 35, an internal line they wrote only when it is their reply under a line), and no other internal line; legal still gets
every line. The requester view keeps, under Messages, only the lines that reach the person reading
(`fe:data/intakeRecords.ts "export function reachesViewer("`): a reply marked for the requester, a
note or reply whose mentions hold their user id, and their own answer to one of those. That test
runs twice, in the read's own filter and in the Messages list, so a line that does not name them is
not drawn even if a read ever sent it. Legal previewing the requester view sees what the person who
asked would see, the way it does for the doc comments drawn in the same Messages list (LB-523).

**Version 6 is deployed** (LB-325, 2026-11-05). For a
reader outside legal it finds a line that names them by the typed column `properties_mentions_userId`
(`be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "properties_mentions_userId"`),
where version 5 looked for their id inside the mention's JSON text. And it finds a Clavia note written
on their behalf by the real column
(`be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "properties_who_onBehalfOf_userId"`);
version 5 named a path that is not a column, so that clause most likely never matched
(f.2026-11-05-list-activity-on-behalf-names-no-column in `prd-work/findings.md`). Checked on RQ-2007 on
2026-11-05: the requester's read now carries the note that names them and the Clavia note written for
them, and not an internal note that names nobody. The Messages list still draws only the first
(f.2026-11-05-requester-page-drops-a-clavia-note-written-for-them).

**Version 35 narrows "the lines they wrote"** (LB-1324, deployed on QA 2026-12-01). A line a reader
outside legal wrote, or Clavia wrote for them, now comes back only when it is not marked internal or
it is their reply under a line. So their own reply to a note that names them still reaches them, as
this rule says, while an internal line they did not reply with stays on the server: the routing
line first of all (legal-activity.r.the-routing-line-is-kept-and-not-shown), and also an internal
Clavia note written for them that names nobody, which the Messages list never drew. This follows the
PM's answer that an unmarked row never leaves the server
(`pm:answers.md "the read for the requester view asks the server for marked rows only"`). Checked
on QA with test runs as a person outside legal: the person who asked and a deal-team member each got
the submitted line, legal's marked reply, the note naming them, their reply under it and their own
unmarked lines, and no routing line, no internal note naming nobody and no Clavia note naming nobody.

A line that names the person reading has a Reply under it. It calls `Legal Intake | Add Note` v7 with
the request, the words and `replyTo`, the id of the line being answered
(`fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })"`). The run
refuses it unless that line names the caller and is on the same request; the reply keeps the line's
visibility, so a reply to an internal note stays internal: the Reply sends no tags, so outside legal only
the person who wrote it is shown it, with anyone the reply itself names, and nobody else the note names (dec.2026-11-19.a-reply-reaches-only-the-people-it-names);
the run itself stores whatever tags a caller sends. The reply moves nothing else on the request but its last activity time (legal-activity.r.a-tagged-reply-moves-nothing). The answer is
drawn under the line it answers. Send Reply stays dead while the box is empty, and an empty reply is
never sent; a refused or failed reply keeps its words and shows the run's own reason, or Your reply
could not be posted. when it gives none. Only the person a line names gets the Reply, and the person who
asked on legal's message to them (legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message):
legal previewing the view does not, unless the line names that lawyer, exactly as the run takes it.

The read without the gate (the direct store read, used only when the gated reads are switched off)
still asks for `internal: false` alone, so there a named note does not reach the requester view.

#### legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message · The person who asked may answer legal's message to them, line by line
**When** legal sends the person who asked a message (a reply marked for them that answers no other line), **the system shall** let that person answer it under the line in their requester view, keeping the line's visibility and moving nothing else on the request; **if** anyone else asks to answer that line — a stakeholder, or the person who wrote it — **then the system shall** refuse it, unless the line names them.

```rule
id: legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.f.who, legal-activity.f.mentions]
cases: [who-may, not-allowed]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-add-note.x.roger-answers-legals-message]
proofs: []
sources:
  - pm:request-2026-11-07-lb-523-requester-view.md "when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "LB-523: legal's message to the person who asked (Message the requester) names nobody; that person may answer it"
  - fe:data/intakeRecords.ts "export function mayAnswerLine("
  - fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)"
```

**Until LB-523 legal's message could not be answered line by line.** Message the requester writes a
`reply` with `internal: false` and names nobody, so the Reply under a line, which needs the line to name
the reader, never showed, and the Your answer box shows only while the request waits on the requester
(RQ-2013's "hi" and "@hk2 how are you" could not be answered). `Legal Intake | Add Note` v7 (PR #420)
also takes a `replyTo` when the line is a `reply` marked for the requester, answers no line of its own,
the caller is the request's submitter, and the caller did not write it (Clavia writing on their behalf
counts as them). The answer keeps the line's visibility, so it is marked for the requester too, and it
moves no status (legal-activity.r.a-tagged-reply-moves-nothing).

**On the screen.** The requester view draws the Reply under a line for exactly those people
(`mayAnswerLine`): the person the line names, as before, and the person who asked on legal's message to
them. A stakeholder, the line's author and legal previewing the view get no Reply, because the run
would refuse them. The box, its Send Reply and what a refusal shows are the ones the named reader's
Reply already has.

#### legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them · Naming a colleague offers the two teams, keeps the name, and tells the person
**When** somebody writes a line and names a colleague in it, **the system shall** offer the legal team and the deal team to choose from, keep the name that was chosen, and tell the person who was named.

```rule
id: legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.what]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-add-note.x.naming-a-colleague-offers-the-team-and-tells-them]
proofs: []
sources:
  - pm:answers.md "the box offers the legal team and the deal team to pick from"
  - pm:answers.md "the name is stored, and the person named is told"
  - fe:clavia/intake/mentions.ts "export function mentionRows"
  - fe:clavia/intake/RequestPage.tsx "kind: sayAs, text, mentions"
  - proto:src/modules-work.js "Mention someone"
```

A successor to obj-lb-request-activity.lb-intake-post-activity.r.mentions, which keeps the same
`pm:` row on the retired page. **Two of its three halves are built since LB-96, and the third is
not.**

- **The box offers people to pick from.** The note composer has the reference's own at sign button
  in the composer row, and opens the same list on a typed `@`. Who it offers is not "the legal team
  and the deal team" as the `pm:` row has it, but the app's platform users minus yourself, because
  dec.2026-10-31.intake-people-are-platform-users settled that intake's people are platform users
  and that pickers use the platform's own user search. It is the same list, and the same people
  card, that Assign and Add a stakeholder offer.
- **The name is stored in the words, and shown.** The picked name goes into the sentence as text,
  which is the reference's way and what the `pm:` row asks for, and the id and name go to the
  automation beside it. A posted line draws a stored name apart from the words it sits in. A person
  picked and then edited out of the sentence is not stored, so the words and the field agree.
- **Nothing tells the person named.** No notification exists in the app or in any `Legal Intake`
  automation. **Telling somebody is an effect outside the app**, and it would be the only one this
  action has; it is owed, and belongs with LB-42.

What is still short of the record rather than of the reference: only the personal mark. Since
2026-11-05 (LB-325) the record declares the shape this action writes, a list of a person's `userId`
and `name`, and the old rows that held a mention as text were converted
(dec.2026-11-05.mentions-is-stored-as-a-list-of-people, dec.2026-11-05.old-mention-rows-are-converted).
The store does not yet mark the field personal (legal-activity.conflict.mentions-is-a-list-of-people).
The shape itself is settled by dec.2026-10-31.a-mention-is-an-id-and-a-name.

#### legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them · A reply tags anyone on the deal team; outside it, Non-Legal is refused and Legal is offered to add the person first
**When** a reply mentions somebody on the deal team, **the system shall** deliver the mention, and the person mentioned shall see the message according to what their team and role show them (dec.2026-11-01.teams-and-roles-decide-visibility); **when** a Non-Legal writer tags somebody outside the deal team, **the system shall** refuse the tag; and **when** a Legal writer tags somebody outside the deal team, **the system shall** alert them with the offer to add that person to the deal team, let them add, and land the tag only once the person is on it.

```rule
id: legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them
ears: event
uses: [legal-activity.f.mentions]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team]
proofs: []
sources:
  - pm:request-2026-11-01-teams-roles-visibility.md "during their replies they can also mention anyone from the deal team and thus the receiver acc to"
  - pm:request-2026-11-01-teams-roles-visibility.md "if someone is tagged outside the deal team the non legal cannot do"
  - pm:request-2026-11-01-teams-roles-visibility.md "that but when someone from legal tag someone outside the deal team they get a alert to add them the"
  - pm:request-2026-11-01-teams-roles-visibility.md "deal tem then they can add"
  - pm:answers.md "legal, and the person the request is assigned to, and nobody else"
  - pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team"
  - fe:clavia/intake/mentions.ts "export function mentionGate"
  - fe:clavia/intake/RequestPage.tsx "const addThenPost"
```

**The boundary is the deal team, and the alert is a deal-team change the book already allows.** A
Legal writer adding the tagged person through the alert is exactly the add that `pm:answers.md:113`
permits — the deal team is changed by legal and the assignee, nobody else — so a Non-Legal writer,
who may not change the deal team, is refused the tag rather than offered the add. The PM's words
gate on the deal team alone, so taken plainly even a legal colleague who is not on it is reached
through the alert-and-add path; what the picker *offers* is unchanged
(legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them, the
legal team and the deal team to pick from). **The request page's composer holds the line since
LB-430.** The picker still offers every platform user minus yourself
(dec.2026-10-31.intake-people-are-platform-users); the check is made when the line is posted, on
the people still named in it. Somebody named who is not the person who asked, not the assignee and
not on the deal team — the people the Deal Team tab lists — stops the post: a Legal writer gets
"Add to the deal team?", naming each of them, and on "Add and post" each is added through the same
`Change Deal Team` add the tab's Add a stakeholder makes, and the line is posted only once all of
them are on it. Cancel posts nothing and leaves the words in the box. An add that fails stops the
post, keeps the words, and says who could not be added and the automation's reason; anyone added
before it stays added. A Non-Legal writer is refused with the names, but no Non-Legal screen can
tag anybody yet — the requester view's reply box has no picker — so that branch has no screen to
reach it. Still short: the automation itself stores whatever mentions it is sent, so the boundary
is the composer's alone, and the add sends no side, so a lawyer added this way is stored with the
automation's default `business`.

#### legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back · A line somebody wrote is never undone by a failed stamp
**If** the line is written and the stamp of the request's last-active moment then fails, **then the system shall** keep the line and try the stamp again, and **shall not** take a line somebody wrote out of the story because a timestamp did not land.

```rule
id: legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back
ears: unwanted
uses: [legal-activity.f.at, legal-request.f.last-activity-at]
cases: [part-done]
states: []
status: unknown
decision: none
questions: [q.legal-activity-add-note-how-a-test-sees-a-failed-stamp]
level: edge
examples: [legal-activity.legal-intake-add-note.x.a-failed-stamp-never-takes-the-line-back]
proofs: []
sources:
  - pm:answers.md "the row stands and the stamp is retried"
  - pm:answers.md "nothing a person wrote is taken back out because a timestamp failed"
```

A successor to obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row,
and the order of the two writes is the same on this layer as on the old one: the line is created
first (`:307` above) and the request is stamped second (`:339`). No node retries, and every node of
the run stops on failure
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "fallbackMode"`), so what the
run leaves behind is the line with a request whose last-active moment is behind it. Keeping the line
is what runs; trying the stamp again is what the PM asked for and nothing does.

#### legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room · Before a reply goes out to a channel, legal is shown who else is in it
**When** somebody in legal is about to post a reply to the asker on a request joined to a channel thread, **the system shall** show, above Post it to the request, how many other people are in that channel and their names, and **shall** ask for a confirm press when anybody in the room is outside the request's deal team.

```rule
id: legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room
ears: event
uses: [legal-request.f.thread, legal-request.f.deal-team]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment
questions: [q.legal-activity-channel-a-deal-team-members-tag-goes-out, q.legal-activity-channel-where-a-deal-team-member-tags-the-requester]
feature: feat.intake-channels.scope.which-replies-go-out
examples: [legal-activity.legal-intake-add-note.x.a-room-with-an-outsider, legal-activity.legal-intake-add-note.x.a-room-of-the-deal-team]
proofs: []
sources:
  - pm:answers.md "Legal is shown who else is in that channel before the reply goes"
  - pm:answers.md "a count and the names every time, and a confirm that has to be pressed when anybody in the room is outside the deal team"
  - pm:answers.md "non legal deal team member will not be able to send comment from clavia"
```

It is legal's alone. On 2026-11-23 Nishtha Sharma let a deal-team member who is not legal send a tag
of the requester out (q.legal-activity-channel-a-deal-team-members-tag-goes-out) and took it back the same day: they cannot write a comment in the app
(dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment).

Not built yet. The composer is the one screen.request-page.more-message opens. How the channel's
people are read, and what a mail's "room" is, is q.legal-request-channel-who-is-in-the-room.

#### legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag · Every request offers @Requester, which works with no account, and the requester's name does the same
**When** somebody opens the tag picker in a request's Activity box, **the system shall** offer @Requester on every request, whether or not the requester has an account in the app; and **when** the requester has one, tagging them by name **shall** do exactly what @Requester does (legal-activity.send-reply-to-channel.r.a-tag-of-the-requester-goes-out-through-the-source).

```rule
id: legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.to, legal-request.f.submitter]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.legal-intake-add-note.x.sam-tags-requester-omar-with-no-account, legal-activity.legal-intake-add-note.x.sam-tags-priya-by-name]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "Every request has an @Requester tag."
  - pm:request-2026-11-23-tag-requester-across-sources.md "@Requester works even when the requester has no account in the app."
  - pm:request-2026-11-23-tag-requester-across-sources.md "When the requester does have an account, tagging them by name works exactly the same as @Requester."
```

Not built yet. The picker offers platform users only today
(legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them), so a
requester kept as a name and an address (feat.intake-channels.scope.who-the-asker-is) cannot be
picked. @Requester is screen.request-page.say-tag-requester. A tag of the requester never sets off
the add-to-the-deal-team step: that rule already leaves the person who asked out
(legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them).
How the tag is stored is legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored.

#### legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored · How a tag of a requester with no account is stored on the line
**When** a line tags a requester who has no account, **the system shall** store the tag the way engineering settles, so that the requester view and the send out both know the line is to the requester.

```rule
id: legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored
ears: event
uses: [legal-activity.f.mentions, legal-activity.f.to]
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-activity-how-a-requester-tag-is-stored]
feature: feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source
examples: [legal-activity.legal-intake-add-note.x.sam-tags-requester-omar-with-no-account]
proofs: []
sources:
  - pm:request-2026-11-23-tag-requester-across-sources.md "@Requester works even when the requester has no account in the app."
```

A mention is stored as a user id and a name (dec.2026-10-31.a-mention-is-an-id-and-a-name), and a
requester with no account has no user id.

## 3. Examples

```example
id: legal-activity.legal-intake-add-note.x.a-room-with-an-outsider
rules: [legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room]
case: outside
states: []
given:
  - RQ-2140 came from #deal-acme, which has 14 other people; Ken, a consultant, is one of them and is not on RQ-2140's deal team
when: Sam opens Message Priya and writes a reply
then:
  - the composer shows "14 others in #deal-acme will see this" and the 14 names
  - Post it to the request asks Sam to confirm, because Ken is outside the deal team
  - read back: after Sam confirms, the reply is on RQ-2140 and in Priya's thread
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-room-of-the-deal-team
rules: [legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room]
case: outside
states: []
given:
  - RQ-2140 came from #deal-acme, whose 3 other people are all on RQ-2140's deal team
when: Sam writes a reply to Priya
then:
  - the composer shows "3 others in #deal-acme will see this" and the 3 names, and asks for no confirm
  - read back: the reply is on RQ-2140 and in Priya's thread after one press
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.legal-posts-a-note-from-the-box
rules: [legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box]
case: n/a: the rule's own event, a post from legal
states: []
given:
  - Ana, a lawyer, has RQ-1052 open on the Activity tab
when: Ana types "chasing Northwind for the signatory" and presses the send button
then:
  - there is no Reply / Internal note switch above the box, and no line under it
  - the line is stored as a note held inside legal, and the toast reads Posted. This stays inside legal.
  - the person who asked does not see it in their own view
  - read back: RQ-1052 reopened shows the note at the top of its Activity tab, marked as internal, and the box below it still has no switch
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names
rules: [legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names]
case: not-allowed
states: []
given:
  - Roger asked for RQ-1052; Priya is a stakeholder on it on the Non-Legal side, and so is Tom
when: Ana posts "@Roger can you send the signed copy?"
then:
  - Ana's toast reads Posted. Roger can see this.
  - Roger sees the note in his requester view under Messages, with a Reply under it; his reply is drawn under the note and stays inside legal and him
  - Priya and Tom, who are not named, never see it
  - Send Reply does nothing while Roger's reply box is empty; a refused reply keeps his words and shows why
  - read back: Roger's requester view of RQ-1052, opened next, shows the note under Messages; Tom's shows no new message
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.roger-answers-legals-message
rules: [legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message]
case: who-may
states: []
given:
  - Roger asked for RQ-2013; Mei is a stakeholder on it on the Non-Legal side
  - Ana in legal sends Roger the message "hi" with Message the requester; it names nobody
when: Roger opens his requester view
then:
  - "hi" is under Messages with a Reply under it; his answer is drawn under it and the request's status does not move
  - Mei sees "hi" too, but with no Reply under it
  - Ana, previewing the requester view, sees no Reply under her own message
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active
rules: [legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active]
case: time
states: []
given:
  - request RQ-1052 has three lines on its story and was last active yesterday
  - Ana is a lawyer, signed in, and has RQ-1052 open on its Activity tab
when: Ana picks Internal note, types "chasing Northwind for the signatory" and presses the send button
then:
  - one new line sits on RQ-1052 holding exactly those words
  - the moment on the line is the server's clock and not the browser's
  - RQ-1052's last-active moment is the same number as the moment on the line, to the millisecond
  - the three lines that were there are untouched
  - read back: the reopened RQ-1052 shows the new line at the top of its Activity tab, after the three that were there
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.the-kind-and-who-may-read-it-come-from-one-test
rules: [legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test]
case: "n/a: the shape of one write, not one of the six cases"
states: []
given:
  - Ana has RQ-1052 open
when: Ana posts one internal note and then one reply
then:
  - the note's line is stored as a note and is marked as held inside legal
  - the reply's line is stored as a reply and is marked as not held inside legal
  - no line anywhere can be a reply held inside legal, or a note the requester may read, because one test decided both
  - read back: Roger's requester view of RQ-1052, opened next, shows the reply and not the note
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.anything-that-is-not-a-reply-lands-as-a-note
rules: [legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note]
case: "n/a: an input the run accepts, not one of the six cases"
states: []
given:
  - request RQ-1052 exists
when: a caller asks to post on RQ-1052 with the kind given as comment, which was a kind of the superseded composer
then:
  - a line is written, stored as a note, and held inside legal
  - nothing tells the caller the kind was not understood, and the answer reads as a success
  - the words are kept away from the person who asked rather than shown to them, which is the safe way for this to go wrong
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.refuses-a-post-with-no-words-and-no-file
rules: [legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - Ana has RQ-1052 open with Internal note picked and only spaces in the box
when: a caller sends the post with no words and no file
then:
  - no line is written and RQ-1052's last-active moment does not move
  - the answer says only that the note was empty
  - the same call carrying a named file and no words at all would have been written
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.nothing-asks-who-is-posting
rules: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked]
case: who-may
states: []
given:
  - RQ-1052 was asked for by Roger, is assigned to Ana the lawyer, and has Dev on its deal team
  - Mia is in sales, is on the Non-Legal side, and holds RQ-1052's id from a forwarded message
  - a call arrives with no signed-in user behind it
when: Mia, and then the call with nobody signed in, post an internal note on RQ-1052
then:
  - Mia's note is written as hers, although she is on none of RQ-1052's lists
  - the call with nobody signed in is refused with "You are not signed in, so nothing was recorded." and no line is written
  - the refusal does not move RQ-1052's last-active moment, because it happens before the line is built
  - read back: RQ-1052's Activity tab shows Mia's note and nothing from the refused call
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-post-is-refused-from-anybody-not-on-the-request
rules: [legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post]
case: who-may
states: []
given:
  - RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team
  - Dev is on the Non-Legal side, and he did not submit RQ-1052
  - Mia is in sales, is on none of those lists, and holds RQ-1052's id
when: Dev, and then Mia, post an internal note on RQ-1052
then:
  - Mia should be refused and no line written; today her note is written, because the run checks only that she is signed in
  - Dev is accepted, because he is on the deal team, which is what happens today as well
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.the-author-is-the-signed-in-person-or-clavia-on-their-behalf
rules: [legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf]
case: who-may
states: []
given:
  - Ana is signed in and is a lawyer, not an admin
  - a caller asks for the post to be recorded as Ben
when: Ana posts an internal note on RQ-1052 from the composer, and then Clavia posts one in a chat on Ana's behalf
then:
  - Ana's line is recorded as Ana, with Ana's own name and email address on it, and Ben appears nowhere
  - Clavia's line is recorded as Clavia, with Ana kept underneath it as the person it was done for
  - no value a caller sends can change either answer
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone
rules: [legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone]
case: "n/a: the shape of one write, not one of the six cases"
states: []
given:
  - RQ-1052 came in on Outlook, in a thread Roger started
when: a caller posts a reply naming Roger as the recipient and whatsapp as the channel, and then posts a note naming both again
then:
  - the reply's line keeps Roger and keeps whatsapp, which nothing checks against any list
  - the note's line keeps neither, and nothing says they were dropped
  - a reply sent from either box keeps neither, because neither box passes them
  - read back: reading the two lines from RQ-1052's thread again finds Roger and whatsapp on the reply's line and on the note's line nothing
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-mention-a-document-and-a-file-reach-no-screen
rules: [legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen]
case: "n/a: what the app can reach, not one of the six cases"
states: []
given:
  - Ana has RQ-1052 open, with a document on it and Ben on its deal team
when: Ana types "@Ben can you look at clause 7" and sends it as an internal note
then:
  - the line holds those words, with the at sign and Ben's name inside them as plain text
  - the field for the people a line names is empty, because the box sends nothing for it
  - the line is attached to no document and carries no file, for the same reason
  - read back: the reopened RQ-1052 shows the note on its Activity tab with Ben's name inside the words, and no document or file beside it
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.nothing-leaves-the-app
rules: [legal-activity.legal-intake-add-note.r.nothing-leaves-the-app]
case: outside
states: []
given:
  - RQ-1060 was raised in the app by Roger, so it is joined to no channel thread
when: Ana, in legal, posts a reply to Roger on RQ-1060, and then a note that tags nobody
then:
  - both lines are on the story; the reply is marked as not held inside legal
  - Add Note calls no send for either line, so no channel message and no mail leaves the app
  - read back: Roger's own view of RQ-1060 shows the reply, and nothing about either line reaches any channel or inbox
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-reply-is-delivered-where-the-person-asked
rules: [legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked]
case: outside
states: []
given:
  - RQ-1052 came in on Outlook, in a thread Roger started
when: Ana posts a reply, and then an internal note
then:
  - the reply arrives in Roger's Outlook thread
  - nothing is sent for the note
  - today neither of the two sends anything at all, and no screen even passes the channel it would be sent on
  - read back: Roger's Outlook thread holds the reply and not the note, and the reopened RQ-1052 shows both on its Activity tab
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.naming-a-colleague-offers-the-team-and-tells-them
rules: [legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them]
case: outside
states: []
given:
  - Ana has RQ-1052 open with Internal note picked, and Ben is on its deal team
when: Ana types an at sign, picks Ben from the list the box offers, finishes "can you look at clause 7" and sends it
then:
  - Ben's name is kept on the line as a person it names, not only inside the words
  - Ben is told that Ana named him on RQ-1052
  - two of the three happen since LB-96: the box offers the people to pick from, and the name Ana picked is kept on the line; nobody is told, because nothing in the app or in any Legal Intake run sends anything yet
  - read back: Ben, opening RQ-1052 next, finds the line naming him on its Activity tab
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team
rules: [legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them]
case: who-may
states: []
given:
  - RQ-1052's deal team holds Roger and Mei; Priya in sales is on no part of it
  - Grace is a lawyer working the request, and Mei is a Senior Non-Legal on the deal team
when: Mei writes a reply tagging Priya, and Grace writes one tagging Priya too
then:
  - Mei's tag is refused, because a Non-Legal writer may not tag outside the deal team
  - Grace gets an alert offering to add Priya to the deal team; if she adds her, the tag lands, and Priya sees the reply as her team and role allow
  - if Grace declines the add, no tag lands on the line
  - on the request page this is what happens since LB-430; Mei's refusal has no screen yet, because the requester view's reply box offers nobody to tag
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.a-failed-stamp-never-takes-the-line-back
rules: [legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back]
case: part-done
states: []
given:
  - Ana posts an internal note on RQ-1052 and the line is written
when: the stamp of RQ-1052's last-active moment fails
then:
  - Ana's note is on the story and stays there
  - the stamp is tried again until it lands
  - today nothing tries again: the run stops, the line stands, and RQ-1052's last-active moment is left behind the newest line on it
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.sam-tags-requester-omar-with-no-account
rules: [legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag, legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored]
case: empty-input
states: []
given:
  - RQ-2171 came from Teams; its requester Omar is kept as a name and an address, with no account
when: Sam types @ in RQ-2171's Activity box
then:
  - @Requester is offered at the top of the list, and picking it puts @Requester in the words
  - read back: after Post, the line on RQ-2171 shows @Requester, and Omar's requester view shows the line under Messages
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.sam-tags-priya-by-name
rules: [legal-activity.legal-intake-add-note.r.every-request-has-a-requester-tag]
case: empty-input
states: []
given:
  - RQ-2140's requester Priya has an account
when: Sam tags "@Priya Shah" in a comment on RQ-2140, instead of @Requester
then:
  - the comment goes out to Priya's thread and her requester view exactly as @Requester would
  - read back: Priya's thread shows one message, the same as for @Requester
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.l.request | legal-activity.l.request | keep | the request keeps every line already on it and gains one more; one field of it is written, its last-active moment, and nothing else about it is touched | legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active | today | see legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active |
| legal-activity.legal-intake-add-note~legal-activity.l.who | legal-activity.l.who | copy | whatever record stands behind the signed-in person is not touched; the new line stores their key and takes its own copy of their name and their email address, which then stands alone for ever | legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | today | see legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-activity.legal-intake-add-note~legal-activity.l.document | legal-activity.l.document | keep | the document is not touched and nothing of it is copied; only its key and a version number are kept, and then only when a caller sends them, which no screen does | legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen | today | see legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen |

## 5. People part way through
None: no reach row on legal-activity names a part-way state, and a line holds nobody inside
anything. A request can be waiting on the person who asked, which is a part-way state of the request
and is answered on the request's own pages.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-add-note.k.same-time | same-time | legal-activity.r.ordered-by-time-then-row-id |
| legal-activity.legal-intake-add-note.k.copy | copy | n/a: a line is never copied, and neither is the request it sits on; every write to this store builds a fresh line from fresh values |
| legal-activity.legal-intake-add-note.k.outside | outside | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app |
| legal-activity.legal-intake-add-note.k.who-may | who-may | legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post |
| legal-activity.legal-intake-add-note.k.time | time | legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active |
| legal-activity.legal-intake-add-note.k.part-done | part-done | legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back |
| legal-activity.legal-intake-add-note.k.call-fails | call-fails | legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back |
| legal-activity.legal-intake-add-note.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open; a post adds a line of its own and overwrites nothing another writer could have changed |
| legal-activity.legal-intake-add-note.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.t.send-the-reply | screen.request-page.say-send | Send the reply, or Post it | nothing is sent: the words are written on the request, and the person who asked reads them only if they open their own view again | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | no |
| legal-activity.legal-intake-add-note.t.posted-toast | screen.request-page.say-send | Posted. The requester can see this. / Posted. <names> can see this. / Posted. This stays inside legal. | exactly that, and it is read off the line that was written: the screen asks the answer whether the new line is held inside legal (fe:clavia/intake/RequestPage.tsx "result.activity?.internal === false"). A note that names the person who asked or a stakeholder on the deal team reaches them under Messages (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, with legal read as dec.2026-11-19.side-and-level-roles-given-by-six-teams says), so since LB-318 the toast names them, as Posted. Roger Lee can see this. or Posted. Roger Lee and Priya Shah can see this.; a note that names nobody on the request stays inside legal (fe:clavia/intake/noteReach.ts "can see this.") | legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test | yes |
| legal-activity.legal-intake-add-note.t.the-requester-sees-this | screen.request-page.say-reply | nothing: the line The requester sees this in their own view of the request. is gone from under the box (LB-318) | legal's post is a note, so no line under the box promises the requester anything | legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box | yes |
| legal-activity.legal-intake-add-note.t.never-shown-a-note | screen.request-page.say-note | nothing: the line Only people in legal see this. The requester is never shown a note. is gone from under the box (LB-318); the toast Posted. This stays inside legal. is what says it now | true today. Once a note that names the requester reaches them (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, as dec.2026-11-19.side-and-level-roles-given-by-six-teams reads the sides) the old line would have been false, which is part of why it went | legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box | yes |
| legal-activity.legal-intake-add-note.t.send-answer | screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | it writes a reply on the request; nothing is sent to legal, to the channel the ask came in on, or to anybody | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | no |
| legal-activity.legal-intake-add-note.t.sent-to-the-assignee | screen.requester-portal.send-answer | Your answer is saved on the request. (fe:clavia/intake/RequesterPortal.tsx "toast.success('Your answer is saved on the request.')") | exactly that: the line is written on the request and nobody is told. Until LB-320 the toast said Sent to <first name>, naming whoever had the request, when that person was told nothing; it now names no one, so the row's id names the old words | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | yes |
| legal-activity.legal-intake-add-note.t.or-reply-to-the-channel | screen.requester-portal.answer-box | nothing about the channel: the box shows Your answer and Send Answer only (fe:clavia/intake/requesterAnswerText.test.ts "expect(source).not.toContain('lands here too')") | true: nothing reads a channel on this layer and nothing watches one, and the box no longer says otherwise. Until LB-320 it said Or reply to the <channel>; it lands here too, so the row's id names the old words | legal-activity.legal-intake-add-note.r.nothing-leaves-the-app | yes |

## 8. Open questions
Two of this action's own, q.legal-activity-who-sees-a-reply-to-a-named-line and q.legal-activity-notes-before-lb-318-reach-the-named, are open (below). Four questions about what it writes are asked on the thing page, where
the fields live: q.legal-activity-mentions-shape, q.legal-activity-ref-docid-target,
q.legal-activity-msg-writer and q.legal-activity-mention-outside-the-deal-team (answered 2026-11-01,
carried by this page's own mention-boundary rule). Who may post was answered on 2026-10-29
(dec.2026-10-29.only-people-on-the-request-may-post), whether a reply is delivered was answered the
same day (`pm:answers.md:67`), and so were what a mention does (`pm:answers.md:69`) and what a
half-finished run leaves (`pm:answers.md:45`). What is left is not a question for anybody: it is
`f.the-deal-team-cannot-post-on-a-request-it-is-on`, which is work for the developers. The gate that
`f.add-note-is-not-gated` asked for has been built, so that finding is closed and this page no longer
names it.

```question
id: q.legal-activity-the-box-posts-a-note-only
blocks: [legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box, legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names]
ask: The Activity box on the request page had a Reply to <first name> / Internal note switch above it and the line Only people in legal see this. The requester is never shown a note. under it (LB-318 asks for both to go). Without the switch, should every post from legal be an internal note, and how does a requester or a non-legal stakeholder then hear from legal?
options: [every post is an internal note; a note that names the requester or a non-legal stakeholder is shown to that person under Messages in the requester view and they may reply, anyone not named never sees it (recommended); every post is an internal note and legal reaches the requester some other way, by email or document comments]
recommended: every post is an internal note; a note that names the requester or a non-legal stakeholder is shown to that person under Messages in the requester view and they may reply, anyone not named never sees it
default_if_no_answer: every post is an internal note; a note that names the requester or a non-legal stakeholder is shown to that person under Messages in the requester view and they may reply, anyone not named never sees it
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "yes, remove the switch and the line, and every post from this box is an internal note"
```

**Two of this action's own are open (asked by slice.legal-activity-messages-column, LB-326).** The first is
who sees a named person's reply to an internal note. The run keeps the reply as internal as the line it
answers (`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "boolean open = replyTo ? toLine.internal == false : reply"`)
and stores whatever tags the caller sends; the requester view's Reply sends none, so outside legal only its
writer is shown it (`fe:data/intakeRecords.ts "return wrote && !!a.reply_to"`). The PM's words cover the people a
reply tags (`pm:answers.md "during their replies they can mention anyone from the deal team"`), not the
others the note names. The second is whether notes written before LB-318, under the line that said the
requester is never shown a note, are shown to the people they name: today they are.

```question
id: q.legal-activity-who-sees-a-reply-to-a-named-line
blocks: [legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names]
ask: When legal's internal note names two people outside legal (say the person who asked and a deal-team member) and one of them replies under it in their requester view, who sees that reply? Your words cover the people a reply itself tags: during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role. Still open: the people the note names whom the reply does not tag. Today the requester view's Reply box has no tag picker, so a reply tags nobody and outside legal only its writer sees it; Add Note itself stores whatever tags a caller sends.
options: [legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now) (recommended); legal and the writer only: a reply never tags, and Add Note drops the tags a Non-Legal caller sends on a reply; also everyone outside legal whom the note names, for replies written from now on only; also everyone outside legal whom the note names, replies already written included]
recommended: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
default_if_no_answer: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "legal, the writer, and anyone the reply itself names, and nobody else the note names". She answered it on Atlas LB-659 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.a-reply-reaches-only-the-people-it-names.
```

```question
id: q.legal-activity-notes-before-lb-318-reach-the-named
blocks: [legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names]
ask: Before LB-318 (5 Nov) legal wrote internal notes under the line: Only people in legal see this. The requester is never shown a note. Since LB-318, a note that names a person outside legal is shown to that person under Messages, and that includes notes written before 5 Nov under the old line. Should those older notes be shown to the people they name?
options: [yes: every note that names a person outside legal is shown to them, whenever it was written (today) (recommended); no: only notes written after LB-318 are shown to the people they name, and older notes stay inside legal; only after legal confirms: older notes stay inside legal until a lawyer marks one as shown]
recommended: yes: every note that names a person outside legal is shown to them, whenever it was written (today)
default_if_no_answer: yes: every note that names a person outside legal is shown to them, whenever it was written (today)
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "yes: every note that names a person outside legal is shown to them, whenever it was written". She answered it on Atlas LB-658 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.old-notes-reach-the-people-they-name.
```

```question
id: q.legal-request-channel-who-is-in-the-room
blocks: [legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room]
ask: Before legal's reply goes out, legal is shown who else is in the room. How is that list read, and what is the room for a Slack channel, a Teams post, a direct message and a mail?
options: [the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed | the list is read once, when the request is raised, and kept on the request | the count only is read, and names are not]
recommended: the channel's member list is read from Slack, or from Teams through a Microsoft Teams connection, each time the composer opens, and each member is matched to the asker, the deal team and legal by login email; a direct message has nobody else; a mail's room is everyone on the reply's To and Cc, since the reply goes reply-all; the app's own bot and mailbox are never listed
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-activity-how-a-requester-tag-is-stored
blocks: [legal-activity.legal-intake-add-note.r.how-a-requester-tag-is-stored]
ask: @Requester works when the requester has no account, but a stored mention is a user id and a name. How is a tag of the requester kept on the line? This is the stored shape of the line.
options: [the line keeps to = the requester, as Message [Requester] does today, and mentions holds only app users | mentions gains an entry with no user id and a mark that it is the requester | a new field on the line, requester_tagged, true or false]
recommended: the line keeps to = the requester, as Message [Requester] does today, and mentions holds only app users
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-add-note-how-a-test-sees-a-failed-stamp
blocks: [legal-activity.legal-intake-add-note.r.a-failed-stamp-never-takes-the-line-back]
ask: The rule says that when the line is written and the stamp of the request's last-active moment then fails, the line stays and the stamp is tried again. A test on the tenant cannot make that stamp fail: it may not change code, the clock or shared data, and a missing request is refused before the line is built. So no test can see the retry. What must the book say so a test can see it?
options: [a row reads the saved Add Note automation as stored: the line is created before the stamp, and the stamp step is retried rather than stopping the run (today it stops, so the row fails until it is built) | engineering adds a test-only switch on the QA tenant that makes the stamp step fail once, and the book names it, so a row posts a line, sees it kept, and sees the last-active moment land on the retry | the rule stays a build rule with no proof row, and the book says why]
recommended: a row reads the saved Add Note automation as stored: the line is created before the stamp, and the stamp step is retried rather than stopping the run (today it stops, so the row fails until it is built)
default_if_no_answer: a row reads the saved Add Note automation as stored: the line is created before the stamp, and the stamp step is retried rather than stopping the run (today it stops, so the row fails until it is built)
door: two-way
level: edge
who: engineering
status: open
answer: none
```
