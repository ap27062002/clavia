---
id: obj-lb-request-activity.lb-intake-post-activity
kind: action
thing: obj-lb-request-activity
verb: create
title: Post a reply, a comment or an internal note on a request
who_may: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
started_from: [screen.request-page.say-send, screen.request-page.say-box, screen.requester-portal.send-answer]
started_by: []
touches: [obj-lb-request-activity.l.request, obj-lb-request-activity.l.who]
writes_fields: [obj-lb-request-activity.f.activity-key, obj-lb-request-activity.f.request, obj-lb-request-activity.f.seq, obj-lb-request-activity.f.kind, obj-lb-request-activity.f.what, obj-lb-request-activity.f.who, obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.via, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.links, obj-lb-request-activity.f.at, obj-lb-request-activity.f.portal, obj-lb-request.f.updated-at]
writes_history: [kind.obj-lb-request-activity-kind.reply, kind.obj-lb-request-activity-kind.comment, kind.obj-lb-request-activity-kind.note]
edits_kinds: []
status: removed
old_ids: [obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row]
---

# Post a reply, a comment or an internal note on a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-activity-lb-intake-post-activity.md](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row · One post, one row on the timeline
**When** a person sends something from a request composer or from the requester view, **the system shall** add exactly one activity row to that request with the chosen kind, the words as typed, the next order number and the server's own clock, and shall then stamp the request as updated.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row
ears: event
uses: [obj-lb-request-activity.f.activity-key, obj-lb-request-activity.f.seq, obj-lb-request-activity.f.what, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.at, obj-lb-request.f.updated-at]
cases: [time]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.writes-one-row]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Write the activity"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "message_body"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "properties.updated_at"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds · Only a reply, a comment or a note could be posted — superseded
**If** the kind asked for is not reply, comment or note, **then the system shall** refuse and write nothing, and shall say that the other kinds are written by the automations that cause them. That is what `LB | intake.post_activity` does, and it is **no longer what any composer calls**, under chg.2026-10-29.intake-moves-to-legal-objects, where the PM decided on 2026-10-29 to document both layers and mark one superseded. The automation is still on disk at the version cited; LB-72 stopped calling it and LB-74 deletes it (`fe:data/automationTypes.ts "The five retired intake automations"`).

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds
ears: unwanted
uses: [obj-lb-request-activity.c.postable-kind, obj-lb-request-activity.f.kind]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.only-three-kinds]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "ALLOWED_KIND = ['reply', 'comment', 'note']"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "cannot be posted from the composer"
  - fe:data/intakeActions.ts "Those are the only two kinds the automation knows"
```

**Why this is removed and not re-cited: it is wrong twice over against the code that runs.** The
composer now calls `Legal Intake | Add Note`, which knows **two** kinds and not three — comment is
gone, and the wrapper takes `reply` or `note` only
(`fe:data/intakeActions.ts "kind?: 'reply' | 'note'"`, and the composer offers just those two,
`fe:clavia/intake/RequestPage.tsx "const SAID_KINDS = ['reply', 'note']"`). And nothing is
refused for being an unknown kind: the run asks one question of it and treats everything that is not
a reply as a note
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "ev: open ? 'reply' : 'note'"`),
so a kind outside the two is written silently rather than refused. Its only refusal is an empty note
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "an empty note"`).

**That silent fallback fails safe, and it is worth saying which way.** The flag that decides who may
read a row is computed from the very same boolean as the kind
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open"`), in one
expression, so the kind and the flag can never disagree. A row is marked for the requester **only**
when the kind asked for is exactly `reply`; every other value — a mislabelled kind, a typo, a kind
from the old nine, an empty one — lands as a note and is therefore held back from the person who asked.
So the loss of the refusal costs a caller a clear error, and a mislabelled row is hidden rather than
leaked. It is not an exposure. The opposite default would have been, which is why it is recorded here
rather than left to be re-derived.

The closed
list this rule rests on, obj-lb-request-activity.c.postable-kind, belongs to the superseded layer
with it; what the new layer's values are is kind.legal-activity-ev, which this run does not write.

#### obj-lb-request-activity.lb-intake-post-activity.r.needs-a-request-and-words · A post needs a request, a kind and some words
**If** the request number, the kind or the body is missing or is only spaces, **then the system shall** refuse and write nothing, naming the one that is missing.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.needs-a-request-and-words
ears: unwanted
uses: [obj-lb-request-activity.f.message-body]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.needs-a-request-and-words]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "body is required."
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "request_key is required."
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Report the bad input"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel · An unknown channel is refused
**If** a channel is given for the post and it is not one of teams, slack, outlook, gmail, jira, servicenow or salesforce, **then the system shall** refuse and write nothing, listing the seven it accepts.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel
ears: unwanted
uses: [obj-lb-request-activity.f.via]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.via-must-be-a-known-channel]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "ALLOWED_VIA = ['teams', 'slack'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "is not allowed. Use one of"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.unknown-request-writes-nothing · No such request, nothing written
**If** no request carries the number given, **then the system shall** refuse, say so with that number, and leave the store untouched.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.unknown-request-writes-nothing
ears: unwanted
uses: [obj-lb-request-activity.l.request]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.unknown-request-writes-nothing]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "No request found with request_key"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Report it without writing"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member · The row is recorded as the person signed in
**The system shall** record every post as the member it resolves from the signed-in user, copying that member's own full name onto the row, and shall treat the member handed in by the caller as an override only an admin may use.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member
ears: ubiquitous
uses: [obj-lb-request-activity.f.who, obj-lb-request-activity.f.who-label]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.author-is-the-signed-in-member]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "6ae1ad46c683b83e43c3378f"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "n_pb8ew.outputs.result.who"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "n_ql5ty.outputs.result.who_member_key"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "who_member_key is now an admin-only override"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act · Somebody who may not touch the request could not post on it — superseded
**If** the person signed in may not act on the request (obj-lb-request.c.may-touch), **then the system shall** refuse without writing anything, and shall report back which member it decided they were. That is what `LB | intake.post_activity` does, and it is **no longer what any composer calls**, under chg.2026-10-29.intake-moves-to-legal-objects.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act
ears: unwanted
uses: [obj-lb-request.c.may-touch]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.refuses-who-may-not-act]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Refuse without writing anything"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "n_6779w.outputs.may_act"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "who_member_key is now an admin-only override"
```

**Why this is removed: the automation it describes is the retired one.** The rule reads
`LB | intake.post_activity`, which no composer calls any more. What replaced it,
`Legal Intake | Add Note`, went for a while with no check of this kind at all, got one back, and lost it again.

**The gap opened, was closed, and is open again.** When the re-point landed, `Legal Intake | Add Note`
was seven nodes — work out the row, ask whether there is anything to post, write it, stamp the
request, answer — and the only question it asked before writing was whether there were any words:
`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "an empty note"`. It did not
read the request it was posting on, so it could not ask who may touch it. LB-84 put the read and a
member-and-role test back in version 4. Version 5 took the test out again under
dec.2026-10-31.intake-people-are-platform-users, which the run's own comment records
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "no role is checked; roles come later"`): the run still reads
the request and still branches on a verdict before composing, but the verdict asks only whether
somebody is signed in and whether the request could be read
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "{{ n_start.outputs.id }}"`,
`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "{{ n_3ba3q.outputs.result.verdict }}"`,
`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "{{ n_3ba3q.outputs.result.message }}"`).

The author is still overwritten rather than refused: the run takes the signed-in user from the
platform and ignores any actor the caller passes
(`fe:data/intakeActions.ts "WHO ACTS is the signed-in user"`), which is the half of the old
behaviour that never went away — see
obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member.
What the new gate measures is not the same thing as obj-lb-request.c.may-touch, so this rule is not
revived under its old id: the PM's answer is the rule now, and
obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post below carries
it, with what the code does not reach named there.

#### obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post · Only the people on a request may post to it
**If** the person signed in is not one of the people on the request — the person who asked, the person it is assigned to, the deal team, or legal — **then the system shall** refuse the post and write nothing. **The code tests three of those four and not the deal team**, so this rule is still what the app must do rather than a reading of what it does.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post
ears: unwanted
uses: [obj-lb-request-activity.f.who, obj-lb-request-activity.l.request]
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-29.only-people-on-the-request-may-post
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.only-people-on-the-request-may-post]
proofs: []
sources:
  - pm:answers.md "only the people on a request may post to it"
  - pm:answers.md "the person who asked, the person it is assigned to, the deal team, and legal"
  - pm:answers.md "the missing test is a gap for the developers"
```

**What the code does instead, named exactly.** `Legal Intake | Add Note` decides whether the caller
may act before it composes anything, and refuses without writing when they may not
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "verdict: mayAct ? 'allow' : 'deny'"`
and `be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "{{ n_3ba3q.outputs.result.message }}"`);
only then does its write node post the row
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "legal_activity"`). What it
measures is only whether somebody is signed in. LB-84 had made it a member-and-role test in version 4,
and version 5 took that out again under dec.2026-10-31.intake-people-are-platform-users: no member row
is read and no role is checked, so any signed-in user may post on any request
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "You are not signed in, so nothing was recorded."`).

**So none of the four the rule names is what the code tests.** Nothing compares the caller with the
request's submitter, assignee or `dealTeam` list, or asks whether they are legal, so the deal team is
let in, and so is everybody else who is signed in, although this rule refuses them. That is
`f.add-note-is-not-gated` in `prd-work/findings.md`, whole again, still raised to
the developers under dec.2026-10-27.pm-is-the-reference rather than re-asked of the PM.
`Legal Intake | Update Field`, which writes the other changes to a request, still has no gate of any
kind. The read that fills the requester's own view did not have one either, and now has two: LB-85
asks who is looking before it draws the page and narrows the read on the mark, which is
obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking and
obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows. So
`f.requester-view-leaks-every-request` in `prd-work/findings.md` is closed for that screen, and what
is left of its class is the write above and every lawyer-facing read, which ask nobody anything.

**Since 2026-10-29 this rule is the whole of the thread's privacy position, not one gap among
several.** The PM dropped masking altogether (`pm:answers.md "nothing is masked at all: masking is the wrong tool"`) on the
ground that who may reach a request is the protection
(`pm:answers.md "Who may reach a request is the protection"`) — one protection done properly rather
than two done partly (`pm:answers.md "One protection done properly rather than two done partly"`). What a
thread row therefore keeps, and for how long, is obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever
on the thing page. All of it is guarded by this rule and by the read half beside it, and by nothing
else at all — and both halves are unbuilt. That is why the two findings are the most consequential
rows in this part rather than a pair of loose ends.

#### obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind · One flag decides who may read it
**When** the row is written, **the system shall** mark it for the requester only when the kind is reply, and shall leave a comment and a note unmarked, so that one stored flag is the whole of the line between what legal says to itself and what the person who asked can read.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind
ears: event
uses: [obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-portal-is-the-only-boundary]
examples: [obj-lb-request-activity.lb-intake-post-activity.x.portal-comes-from-the-kind]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "portal = (kind == 'reply')"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "n_pb8ew.outputs.result.portal"
  - fe:clavia/intake/RequesterPortal.tsx "filter((a) => reachesViewer(a, viewerId))"
```

**What this rule does not cover.** It is about what the composer writes, where the flag really does follow the kind. The status-move automation reads no kind and marks every row it logs for the requester, and under the PM's answer a move that stops a request waiting logs two of those rows rather than one (`pm:answers.md "say both, as two entries"`), so for that move the flag is set twice and the kind decides neither. Which of those rows the requester should see is q.obj-lb-request-activity-status-rows-reach-the-requester, and the rule that writes them is obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking · The requester view asks who is looking, and tells a stranger nothing
**If** the person who opens a request's requester view is neither somebody who works requests for legal (until roles exist, every signed-in user of the app) nor the person who submitted that request nor on its deal team, **then the system shall** refuse them the page and say nothing about the request — not its title, not who asked for it, not whether that number exists at all — and **shall** refuse a session it cannot put a name to in the same way.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking
ears: unwanted
uses: [obj-lb-request.c.may-touch, obj-lb-request.f.submitter]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.requester-view-asks-who-is-looking]
proofs: []
sources:
  - fe:clavia/intake/RequesterPortal.tsx "maySeeRequesterView({ userId: me.userId, email: me.email, legal }, r)"
  - fe:clavia/intake/RequesterPortal.tsx "const legal = !!followerId(me) || !!me.email?.trim()"
  - fe:data/intakeRecords.ts "if (asker.legal) return true"
  - fe:data/intakeRecords.ts "return false"
  - fe:clavia/intake/RequesterPortal.tsx "This request is not yours to view."
```

**Until LB-85 there was no test here at all, and that absence is why actor.link-guesser is an actor
of this book.** The address was the whole key. The test that now stands in its place is narrow on
purpose: legal may always look, because opening the requester view from the request's own menu is a
lawyer checking what the person who asked is being shown
(screen.request-page.more-requester-view); otherwise the submitter and the request's own deal team
get in, and nobody else.

**The refusal is deliberately empty of the request, and it is the same answer a request that is not
there gets.** It names no title, no submitter and no number, because confirming to somebody that a
request exists is itself part of what a guessed address used to give them — and for the same reason
"no such request" and "not yours" must not be two distinguishable answers, or the pair of them becomes
the way to find out which requests are real. Only legal is told that a number does not exist, since
legal may see any request and so learns nothing from it. The screen also waits for the two reads
behind it — the request, and who is signed in — before it refuses anything
(`fe:clavia/intake/RequesterPortal.tsx "if (loading || me.loading)"`), so the real
requester is never shown a stranger's refusal in the moment before the answer lands. Since
dec.2026-10-31.intake-people-are-platform-users no member row and no role is read: until roles exist,
every signed-in user counts as legal and is let in, so in practice only a session that names nobody
is refused.

**It matches on platform user id or address, and it does not reuse samePerson, which sits beside it
and compares the same shape.** samePerson is id-exclusive: when both sides carry an id it compares
those and never looks at the address
(`fe:data/intakeRecords.ts "if (a.userId && b.userId) return a.userId === b.userId"`), which is
right where it is used, for deciding who wrote a thread entry, because two ids there mean two actors.
It is wrong for letting somebody in on this tenant, where one person legitimately holds two ids
(`fe:data/intakeRecords.ts "ids: a session can carry"`), so
id-exclusive matching would turn the actual requester away from their own request. Matching on id
**or** address is a widening, and it is safe because an address names one person: it is the unique key
on the member record and unique among platform users
(`fe:data/intakeRecords.ts "identifies one human: it is"`).
It can let nobody new in — only the same person arriving under their other id. Two absent values are
never a match either, so a request with no submitter recorded does not open to somebody with nothing
recorded.

**One person this rule turns away, the book says may come in.** A stakeholder is neither legal nor
the submitter, so this test refuses them, while
obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own has them reading and
posting on the requester's side of the thread as freely as the person who asked, decided on a PM's
own answer row. That rule stands; the code is behind it, and the shortfall is a gap for the
developers under dec.2026-10-27.pm-is-the-reference, in the same way as the deal team's in
obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post. Do not read
the rule above as the product's rule for who may read a request.

**And this is one screen, not the app.** It is the first read in Clavia that asks who is asking. The
reads behind the lawyer-facing screens still go straight to the stored object with no test of any
kind, which is what obj-lb-request.r.who-may and obj-lb-request.c.may-touch say and what LB-109
carries. Nothing here says reading is guarded in general.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows · The requester view asks the server for the marked rows only
**While** the requester view of a request is open, **the system shall** ask the store for that request's rows whose internal mark is exactly false — the rows marked for the requester — and for no others, so the requester view's own read never brings a comment or an internal note to the page, and **shall** keep the browser's own filter behind that clause as a second line of defence and not as the boundary.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows
ears: state
uses: [obj-lb-request-activity.c.requester-may-see, obj-lb-request-activity.f.portal, obj-lb-request-activity.r.read-caps-at-200]
cases: [outside]
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-portal-is-the-only-boundary]
examples: [obj-lb-request-activity.lb-intake-post-activity.x.requester-view-reads-only-marked-rows]
proofs: []
sources:
  - fe:clavia/intake/RequesterPortal.tsx "useRequestActivity(r?.id, activityPages, true, viewerId)"
  - fe:data/intakeRecords.ts "property: 'properties.internal', filter: { operator: 'EQUAL' as const, value: false }"
  - fe:clavia/intake/RequesterPortal.tsx "filter((a) => reachesViewer(a, viewerId))"
```

**Since LB-318 the gated read also sends a note that names the person reading**, and the browser's
filter keeps it, under legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names
(`pm:answers.md "A note that @mentions the requester or a non-legal stakeholder is shown to that person in the requester view under Messages"`).

**This is the rule LB-72 left behind and LB-85 changed; it used to say the opposite.** Under its old
id, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row, this read
narrowed on the request alone, so every row of a request — comments and internal notes with it — was
fetched into the browser of whoever opened that view and merely not drawn. The words were in the
page's memory and in the network tab. The read now carries a second clause, and an unmarked row is
never sent. The documents read went the other way: for a while it too carried a clause, on `shared`,
and once the PM dropped sharing (`pm:answers.md "everyone on a request sees every document on it"`)
LB-85 took the clause and the browser filter out together, so every document on the request is read
(`fe:clavia/intake/RequesterPortal.tsx "= useRequestDocuments(r?.id)"`).

**The clause asks for the mark to be exactly false, and that is deliberate rather than careless.** It
matches how the row the screens read is built, where the requester's mark *is* the stored mark being
exactly false (`fe:data/intakeRecords.ts "portal: row.internal === false"`), so a row whose mark
is missing altogether stays back too. Asking instead for anything that is not true would widen the
read and start sending rows the page then hides, which is the fault being closed and not a tidier
spelling of it.

**Nothing visible changed on the day, and that is worth recording.** Across the 32 rows the stored
activity object holds, the mark is only ever true or missing, and never false, so no row that reached
the page before is held back now. It also means the Messages area shows nothing at all until somebody
posts a reply, because a reply is the one thing that writes the mark false
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open"`). The
boundary is in the right place and barely exercised.

**"Never sent" holds for the page, not for a person who writes the call by hand, and LB-109 found
that.** The clause is written by the browser. The data source behind it serves every object in the
app and takes the object's name and the whole filter from the caller
(`fe:data/bindings.ts "{{object_type}}"`),
so the same call with the clause left out returns every row of the request, internal notes with
them, to anybody signed in. What LB-85 moved is where the app's own page draws the line, from after
the rows arrive to before they are sent; it did not put a test on the server. That test is
legal-request.r.a-read-asks-who-is-reading, and it waits on two one-way questions.

**The filter in the browser was kept on purpose, and a reader should not take it for a leftover.** It
is no longer what holds the line; it is what keeps a mistake in the clause above from becoming an
exposure instead of a glitch, and the screen says so where it stands
(`fe:clavia/intake/RequesterPortal.tsx "as a second line of defence, not as the boundary."`).

q.obj-lb-request-activity-portal-is-the-only-boundary stays on this rule because the code has taken
its recommended option — the read asks the server for marked rows only — without anybody choosing it
as the product's rule, and because the option the question offers beyond that, a call of the view's
own that returns only the fields and rows a requester may have, is not built. What is closed is the
exposure; what is open is which of the four the product means.

#### obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only · The server decides what the requester may see, not the browser
**When** the requester view reads a request's thread, **the system shall** ask the server for the rows marked for the requester and no others, so a row that is not marked never leaves the server.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only
ears: event
uses: [obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see]
cases: [outside, who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.the-read-asks-for-marked-rows-only]
proofs: []
sources:
  - pm:answers.md "asks the server for marked rows only"
  - pm:answers.md "the browser filter stops being the protection"
```

This is the rule that closes `f.requester-view-leaks-every-request`. Until it is built the row above,
obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row, is what runs, and
the words of an internal note are in the response before anything drops them.

**With masking dropped, this rule and obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post are the whole
privacy position of the thread between them** — one on the read, one on the write. Nothing in a row
is masked, nothing is erased, and every row is kept for ever, so there is no second line of defence
behind these two. Both are decided and neither is built.

#### obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one · The order number was read and then added to, so two posts could collide — superseded
**When** the row is numbered, **the system shall** read the highest order number on that request and add one, which means two posts landing together can be given the same number and the order of those two rows then rests on the clock alone. The code's own comment named ticket LB-52 as the open fix; nothing that ran named it, so the ticket was the comment's word, not the code's. What made the collision harmless here and not elsewhere was the key: this automation puts the clock in it, so two rows that share an order number still get two keys — which was not true of every writer of the table (obj-lb-request-activity.r.key-is-built-three-ways).

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one
ears: event
uses: [obj-lb-request-activity.f.seq, obj-lb-request-activity.f.activity-key, obj-lb-request-activity.r.key-is-built-three-ways]
cases: [same-time]
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-seq-collides]
examples: [obj-lb-request-activity.lb-intake-post-activity.x.seq-is-max-plus-one]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Read the highest activity seq on this request"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "seq = maxSeq + 1L"
  - be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "legal_activity"
```

**Why this is removed: there is no order number on the new layer to collide.** `legal_activity` has
no `seq` field at all. The row the screens read ends without one: the adapter gives a row its
platform id as its key and composes nothing
(`fe:data/intakeRecords.ts "activity_key: row.id"`). The automations that allocated it on the
Contracts side moved to `legal_activity`, and their write nodes name that object and carry no order
number: the quote cited above on `LB | review.start`, and the same object on `LB | review.decide_clause`
(`be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json "legal_activity"`)
and on `LB | review.complete`
(`be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json "legal_activity"`).

**So LB-52 is answered by deletion, not by a fix, and q.obj-lb-request-activity-seq-collides loses
its subject.** Two posts landing together can no longer share a number because there is no number.
What orders the timeline instead is the clock and the row id, which is
obj-lb-request-activity.r.ordered-by-seq's own supersession — read it there. The question stays open
on this page as the record of what was asked; **nobody should answer it against the new layer**,
where the mechanism it offers (a unique index on request and order number) has nothing to index.

#### obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number · The store issues the number, so two posts can never share one
**When** a row is written, **the system shall** take its order number from a counter the store keeps, so two posts landing together are given different numbers and the order of a thread can be proved.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number
ears: event
uses: [obj-lb-request-activity.f.seq]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.the-store-issues-the-order-number]
proofs: []
sources:
  - pm:answers.md "the number is taken from a counter the store keeps"
  - pm:answers.md "so two writes can never share one"
```

This is the PM's answer to the collision the row above records, and it closes LB-52 by making the
race impossible rather than by catching it. Note what the PM kept and what was handed over: **the
order number is a product decision**, because it is what lets a legal thread prove what was said in
what order, while the **shape** of the primary key was given to the developers
(obj-lb-request-activity.r.key-is-built-three-ways). The two were one mechanism in the book and are
two decisions now.

**This ruling is history, and nothing carries it forward, because the thing it is about does not
exist on the record Intake writes now.** It was given about `seq`, the order number this retired
record kept, and the counter it asks for is a counter for that number. `legal_activity` declares no
order number at all: the whole of its order is the clock and the row's own handle, there is no column
a counter could fill, and no automation on disk keeps one. So there is no successor rule to write and
no page to write it on — the answer has become moot rather than been dropped, and that is the
difference a reader meeting `pm:answers.md:47` needs to be able to tell.

**The same person settled the new order the same day, the other way.** On 2026-10-29 the PM also
answered that ordering a thread by time and then by row id is enough and that no field needs to
record write order, accepting in terms that two entries landing in the same millisecond may read the
wrong way round (`pm:answers.md "no field needs to record write order"`). That is
dec.2026-10-29.thread-order-is-time-then-row-id, carried by
legal-activity.r.ordered-by-time-then-row-id on the live record. So the product requirement this
ruling served — proving what was said in what order — was not abandoned when the counter went: it
was re-answered with a weaker promise, knowingly, and the weaker promise is where it now lives.

What did travel from the answer above is its other half, and it travelled under an id of its own.
The product's one requirement, that neither of two simultaneous writes is lost, is now
legal-activity.r.two-writes-never-lose-one-anothers-row, which quotes `pm:answers.md:46`.

#### obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward · A reply is written, not sent
**When** a reply is posted, **the system shall** write it on the request and send nothing to the channel the ask arrived on, so the person who asked learns of it only by opening their own view of the request.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward
ears: event
uses: [obj-lb-request-activity.f.portal]
cases: [outside]
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-reply-goes-back-to-the-thread]
examples: [obj-lb-request-activity.lb-intake-post-activity.x.sends-nothing-outward]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_2.json "Sends nothing outward."
  - fe:clavia/intake/RequesterPortal.tsx "kind: 'reply', text: body })"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.a-reply-goes-back-to-the-thread · A reply is sent back to where the person asked; a comment and a note never are
**When** a reply is posted on a request, **the system shall** send it back to the thread the person asked in, and **shall** send nothing outward for a comment or an internal note.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.a-reply-goes-back-to-the-thread
ears: event
uses: [obj-lb-request-activity.f.portal, obj-lb-request-activity.f.via]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.a-reply-goes-back-to-the-thread]
proofs: []
sources:
  - pm:answers.md "a reply is sent back to the original thread the person asked in"
  - pm:answers.md "a comment and an internal note never are"
```

The row above, obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward, is what runs: nothing leaves the app at all. Two
things this rule needs that the thread does not have yet — the channel a row came in on, which
nothing writes (obj-lb-request-activity.f.via), and a connector to send through, which is part-9.

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-posts-a-reply · From the requester view, the only thing postable is a reply
**When** the person who asked sends an answer from their own view of the request, **the system shall** post it as a reply, which is the one kind that view ever asks for, so a requester can never leave a comment or an internal note.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.requester-posts-a-reply
ears: event
uses: [obj-lb-request-activity.f.kind]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.requester-posts-a-reply]
proofs: []
sources:
  - fe:clavia/intake/RequesterPortal.tsx "kind: 'reply', text: body })"
  - fe:clavia/intake/RequesterPortal.tsx "r.waiting_on === 'requester'"
```

This rule survived the re-point with only the call under it changed: the requester view's one send
still asks for a reply and for nothing else, now through `Legal Intake | Add Note` rather than
`LB | intake.post_activity`. It is the one kind of the two that automation knows which marks the row
for the requester (`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open"`),
so a requester still cannot post anything the requester cannot then read.

#### obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row · A failed stamp never takes a post back
**If** the run writes the activity row and then fails to stamp the request as updated, **then the system shall** keep the row and retry the stamp, and **shall** never remove a row somebody wrote because a timestamp failed.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row
ears: unwanted
uses: [obj-lb-request-activity.f.activity-key, obj-lb-request.f.updated-at]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.a-half-written-run-keeps-the-row]
proofs: []
sources:
  - pm:answers.md "the row stands and the stamp is retried"
  - pm:answers.md "nothing a person wrote is taken back out because a timestamp failed"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.enter-posts-it · In the request composer, Enter posts and Shift with Enter adds a line
**While** the request composer's box has what someone is typing, **when** Enter is pressed without Shift, **the system shall** post it there and then, and with Shift held **shall** add a line instead.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.enter-posts-it
ears: complex
uses: [obj-lb-request-activity.f.message-body]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.enter-posts-it]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx "if (e.key === 'Enter' && !e.shiftKey) {"
  - fe:clavia/intake/RequestPage.tsx "disabled={!note.trim() || posting"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button · In the requester view, only the button sends
**While** the requester view's answer box has what someone is typing, **when** Enter is pressed, **the system shall** add a line and send nothing; only Send Answer sends, and it stays dead until something has been typed.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button
ears: complex
uses: [obj-lb-request-activity.f.message-body]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.requester-box-needs-the-button]
proofs: []
sources:
  - fe:clavia/intake/RequesterPortal.tsx "onChange={(e) => setAnswer(e.target.value)}"
  - fe:clavia/intake/RequesterPortal.tsx "disabled={!answer.trim() || isPending}"
  - fe:clavia/intake/RequesterPortal.tsx "if (!body || posting) return"
```

#### obj-lb-request-activity.lb-intake-post-activity.r.mentions · Naming a colleague offers the team, stores the name, and tells them
**When** someone writes a post and names a colleague, **the system shall** offer the legal team and the deal team to pick from, store the name in the words as written, and tell the person named.

```rule
id: obj-lb-request-activity.lb-intake-post-activity.r.mentions
ears: event
uses: [obj-lb-request-activity.f.message-body]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.lb-intake-post-activity.x.mentions]
proofs: []
sources:
  - pm:answers.md "the box offers the legal team and the deal team to pick from"
  - pm:answers.md "the name is stored, and the person named is told"
  - proto:src/modules-work.js "Mention someone"
  - proto:src/modules-work.js "const tag = (anchor, typed) => menu(anchor, people()"
  - fe:clavia/intake/mentions.ts "export function mentionRows"
```

**This control is of the superseded layer; what got built, got built on the live one.** Since LB-96
the live note composer does offer people and does store the name
(`fe:clavia/intake/mentions.ts "export function mentionRows"`), under
legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them, which is
this rule's successor and where the detail now lives. The prototype's own comment box was the only
working version of it before that, offering the names and storing them but telling nobody
(`proto:src/modules-work.js "const tag = (anchor, typed) => menu(anchor, people()"`).
Telling the person named is the half that exists nowhere yet. **Telling somebody is an outside
effect**, so it is the first thing on this page that reaches beyond the store, and it lands on a
thread whose rows are kept whole and for ever: a name picked into a message body is stored in free
text that no operation can find, exactly as
obj-lb-request-activity.conflict.what-names-people records for the description line.

## 3. Examples

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.writes-one-row
rules: [obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row]
case: time
states: []
given:
  - request RQ-1052 has three activity rows, the highest order number being 3
  - Ana is a lawyer, signed in, and RQ-1052 is hers
when: Ana picks Comment, types "chasing Northwind for the signatory" and presses the send button
then:
  - one new activity row sits on RQ-1052 with order number 4
  - its message holds the words Ana typed, and its line reads that she commented
  - the moment on it is the server's clock, not the browser's
  - RQ-1052 now counts as updated at that same moment
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.only-three-kinds
rules: [obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds]
case: n/a: an input refusal, not one of the six cases
states: []
given:
  - request RQ-1052 exists
when: a caller asks to post a row of kind status on RQ-1052
then:
  - nothing is written
  - the answer says that kind cannot be posted from the composer, and that status rows are written by the automation that moves a status
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.needs-a-request-and-words
rules: [obj-lb-request-activity.lb-intake-post-activity.r.needs-a-request-and-words]
case: n/a: an input refusal, not one of the six cases
states: []
given:
  - Ana has RQ-1052 open, with Comment picked
when: Ana presses Enter with only spaces in the box
then:
  - nothing is written
  - the timeline is unchanged, and RQ-1052's updated moment does not move
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.via-must-be-a-known-channel
rules: [obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel]
case: n/a: an input refusal, not one of the six cases
states: []
given:
  - request RQ-1052 exists
when: a caller posts a reply on RQ-1052 with the channel given as whatsapp
then:
  - nothing is written
  - the answer says whatsapp is not allowed and lists the seven channels it takes
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.unknown-request-writes-nothing
rules: [obj-lb-request-activity.lb-intake-post-activity.r.unknown-request-writes-nothing]
case: n/a: an input refusal, not one of the six cases
states: []
given:
  - no request carries the number RQ-9999
when: Ana posts a comment on RQ-9999
then:
  - nothing is written
  - the answer names RQ-9999 and says nothing was written
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.author-is-the-signed-in-member
rules: [obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member]
case: who-may
states: []
given:
  - Ana is signed in and is a lawyer, not an admin
  - Ana's browser asks for the post to be recorded as Ben
when: Ana posts a comment on RQ-1052
then:
  - the row is recorded as Ana, with Ana's own full name on it
  - the answer tells the screen it was recorded as Ana, and the screen says so under the confirmation
  - Ben appears nowhere on the row
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.refuses-who-may-not-act
rules: [obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act]
case: who-may
states: []
given:
  - Roger is a requester and submitted RQ-1040, not RQ-1052
  - Roger guesses the address of RQ-1052 and opens its requester view
when: Roger sends an answer on RQ-1052
then:
  - nothing is written on RQ-1052
  - Roger is told his answer could not be sent
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.only-people-on-the-request-may-post
rules: [obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post]
case: who-may
states: []
given:
  - RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team
  - Mia is signed in; she is in sales, is not on the deal team, and RQ-1052 is nothing to do with her
  - Mia has the id of RQ-1052, which she read in a message somebody forwarded her
when: Mia posts an internal note on RQ-1052
then:
  - the post is refused and nothing is written on RQ-1052
  - Roger, Ana and Dev could each have posted on it, and so could anybody in legal
  - today Mia is refused as well, because her member row is in sales and the run allows only an admin, a lawyer, or the requester who submitted the request
  - Dev is the one the code and this rule still disagree about: he is on the deal team and did not submit RQ-1052, so the code refuses him and this rule allows him
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.portal-comes-from-the-kind
rules: [obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind]
case: n/a: named by the screen text rows, not by one of the six cases
states: []
given:
  - Ana has RQ-1052 open
when: Ana posts one internal note and then one reply
then:
  - the note's row is not marked for the requester, and the confirmation says it stays inside legal
  - the reply's row is marked for the requester, and the confirmation says the requester can see it
  - what the confirmation says comes from the row that was written, not from the mode the composer was in
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.requester-view-reads-only-marked-rows
rules: [obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows]
case: outside
states: []
given:
  - RQ-1052 has one reply and one internal note on it
  - Roger submitted RQ-1052 and opens its requester view
when: the page loads
then:
  - the Messages area shows the reply and not the note
  - the read that filled the page came back with the reply alone, so the note's words were never in Roger's browser
  - a third row whose internal mark was never written is held back as well, with the note
  - the browser still drops anything unmarked that reached it, and on this load there is nothing for it to drop
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.requester-view-asks-who-is-looking
rules: [obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking]
case: who-may
states: []
given:
  - RQ-1052 was submitted by Roger, whose platform user carries one id and his address
  - Ana is a lawyer; Mia is in sales and is neither on RQ-1052 nor the person who asked; both are signed in
when: Roger, Ana and Mia each open the requester view of RQ-1052, and so does a browser nobody is signed in to
then:
  - Roger is let in, and is let in again on a day his session carries his other platform user id, because his address matches the one on the request
  - Ana is let in, because legal may always see what the requester is being shown
  - Mia is let in too today, because until roles exist every signed-in user counts as legal; once roles come she is refused, and is told only that the request is not hers to view
  - the signed-out browser is refused, and is told nothing of RQ-1052's title, of Roger, or of whether RQ-1052 exists
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.seq-is-max-plus-one
rules: [obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one]
case: same-time
states: []
given:
  - RQ-1052's highest order number is 7
  - Ana and Ben both have RQ-1052 open
when: Ana and Ben each press send in the same instant
then:
  - both rows are written, and both carry order number 8
  - the timeline puts them in clock order, and the numbers no longer say which came first
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.sends-nothing-outward
rules: [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward]
case: outside
states: []
given:
  - RQ-1052 came in on Outlook, and Roger asked for it there
when: Ana posts a reply on RQ-1052
then:
  - the row is on the timeline and marked for the requester
  - no mail leaves the app, and the Outlook thread Roger asked in is untouched
  - Roger sees it only if he opens the link he was given
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.requester-posts-a-reply
rules: [obj-lb-request-activity.lb-intake-post-activity.r.requester-posts-a-reply]
case: n/a: the shape of one start, not one of the six cases
states: []
given:
  - RQ-1052 is waiting on Roger, who submitted it
when: Roger types his answer and presses Send Answer
then:
  - a row of kind reply is written, marked for the requester
  - there is nothing on that page that could have written a comment or an internal note
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.enter-posts-it
rules: [obj-lb-request-activity.lb-intake-post-activity.r.enter-posts-it]
case: n/a: the shape of one start, not one of the six cases
states: []
given:
  - Ana has RQ-1052 open with Internal note picked and one line typed
when: Ana presses Shift and Enter, types a second line, then presses Enter alone
then:
  - the first press adds a line and writes nothing
  - the second press writes one row holding both lines
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.requester-box-needs-the-button
rules: [obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button]
case: n/a: the shape of one start, not one of the six cases
states: []
given:
  - Roger has the requester view of RQ-1052 open and the box is empty
when: Roger presses Enter, then types an answer, then presses Enter again, then presses Send Answer
then:
  - neither press of Enter sends anything; each adds a line
  - Send Answer is dead while the box is empty and alive once there are words in it
  - only the press of Send Answer writes a row
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.mentions
rules: [obj-lb-request-activity.lb-intake-post-activity.r.mentions]
case: outside
states: []
given:
  - Ana has RQ-1052 open with Internal note picked, and Ben is on the deal team
when: Ana types an at sign, picks Ben from the list the box offers, finishes "can you look at clause 7" and sends it
then:
  - the note is stored with Ben's name in the words, as written
  - Ben is told that Ana named him on RQ-1052
  - none of this happens today: the box offers no list, so Ana types the name herself and Ben is told nothing
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.the-read-asks-for-marked-rows-only
rules: [obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only]
case: who-may
states: []
given:
  - RQ-1052 has one reply and one internal note on it
  - Roger submitted RQ-1052 and opens its requester view
when: the page loads
then:
  - the read comes back with the reply alone
  - the note's words are never sent to Roger's browser, so there is nothing for a filter to drop
  - before LB-85 the read came back with both rows and the browser dropped one, which was obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.a-reply-goes-back-to-the-thread
rules: [obj-lb-request-activity.lb-intake-post-activity.r.a-reply-goes-back-to-the-thread]
case: outside
states: []
given:
  - RQ-1052 came in on Outlook, in a thread Roger started
when: Ana posts a reply, then a comment, then an internal note
then:
  - the reply lands in Roger's Outlook thread
  - nothing is sent for the comment or the note
  - today none of the three sends anything, and Roger learns of the reply only by opening his own view
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.a-half-written-run-keeps-the-row
rules: [obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row]
case: part-done
states: []
given:
  - Ana posts a comment on RQ-1052 and the activity row is written
when: the stamp of the request's updated moment fails
then:
  - Ana's comment is on the thread and stays there
  - the stamp is retried until it lands
  - the thread is never left short of a post somebody wrote
proof: none
```

```example
id: obj-lb-request-activity.lb-intake-post-activity.x.the-store-issues-the-order-number
rules: [obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number]
case: same-time
states: []
given:
  - RQ-1052's thread has seven rows
  - Ana and Ben both have RQ-1052 open
when: Ana and Ben each press send in the same instant
then:
  - the two rows are given two different numbers, 8 and 9
  - the order of the thread can be read off the numbers alone
  - today both would be given 8 and the clock would have to break the tie
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request-activity.lb-intake-post-activity~obj-lb-request-activity.l.request | obj-lb-request-activity.l.request | keep | the request keeps every row already on its timeline and gains one more; the run then moves the request's own updated moment forward, and changes nothing else about it | obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row | today | see obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row |
| obj-lb-request-activity.lb-intake-post-activity~obj-lb-request-activity.l.who | obj-lb-request-activity.l.who | copy | the member record is not touched; the new row stores that member's id and takes a copy of their full name as plain text, which then stands on its own if the member record ever goes | obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member | today | see obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member |

## 5. People part way through
None: no reach row names this thing, and nothing waits inside an activity row. A request can be waiting on the person who asked, which is a state of the request and is answered on its own page.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request-activity.lb-intake-post-activity.k.same-time | same-time | obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one |
| obj-lb-request-activity.lb-intake-post-activity.k.copy | copy | n/a: an activity row is never copied, and the request it sits on is never copied either |
| obj-lb-request-activity.lb-intake-post-activity.k.outside | outside | obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward |
| obj-lb-request-activity.lb-intake-post-activity.k.who-may | who-may | obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post |
| obj-lb-request-activity.lb-intake-post-activity.k.time | time | obj-lb-request-activity.lb-intake-post-activity.x.writes-one-row |
| obj-lb-request-activity.lb-intake-post-activity.k.part-done | part-done | obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row |
| obj-lb-request-activity.lb-intake-post-activity.k.call-fails | call-fails | obj-lb-request-activity.lb-intake-post-activity.r.a-half-written-run-keeps-the-row |
| obj-lb-request-activity.lb-intake-post-activity.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-activity-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request-activity.lb-intake-post-activity.t.send-the-reply | screen.request-page.say-send | Send (aria-label), under the Reply to <first name> switch | nothing is sent: the words are written on the request, and the person who asked reads them only if they open their own view | obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward | no |
| obj-lb-request-activity.lb-intake-post-activity.t.never-shown-a-note | screen.request-page.say-note | Internal note, the second side of the switch. The sentence that once said who sees it is gone from the composer; the toast after posting, Posted. This stays inside legal., is the only words left that say so | exactly that since LB-85, and of the read and not only of the page: the requester view's read asks for the marked rows alone, so a note is never sent to it. Before LB-85 the sentence was true of the page only, because the note arrived and was dropped in the browser | obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows | yes |
| obj-lb-request-activity.lb-intake-post-activity.t.posted-toast | screen.request-page.say-send | Posted. The requester can see this. / Posted. This stays inside legal. | neither sentence is ever read. Both are the fallback the screen holds for a run that comes back with no message, and the automation always sends one, so what a lawyer sees is Replied on RQ-1052. The requester can see it. or Commented on RQ-1052. It stays inside Clavia. The two differ in more than wording: the written one names the request, and it says Clavia where the screen says legal | obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind | no |
| obj-lb-request-activity.lb-intake-post-activity.t.recorded-as | screen.request-page.say-send | Recorded as <name>. | exactly that: the name is the member the run resolved from the signed-in user, which is why it is worth saying | obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member | yes |
| obj-lb-request-activity.lb-intake-post-activity.t.timeline-caps-at-200 | screen.request-page.tab-activity | the tab draws the newest 50 entries, with Show earlier activity above them while older ones exist | exactly that, since LB-97: the page comes off the newest end and the control is drawn only when something older is being held back, so the tab no longer hides part of a thread in silence. The row's id names the 200-row cap this replaced | obj-lb-request-activity.r.read-caps-at-200 | yes |
| obj-lb-request-activity.lb-intake-post-activity.t.channel-icon | screen.request-page.tab-activity | each entry carries the channel it came in on, drawn as "via <channel>" | the automation takes a channel and stores it, but neither composer passes one, so the line never appears on a row posted from a screen | obj-lb-request-activity.lb-intake-post-activity.r.via-must-be-a-known-channel | no |
| obj-lb-request-activity.lb-intake-post-activity.t.replied-to-name | screen.request-page.tab-activity | replied to <first name> | the automation takes that name and stores it, and neither composer passes one, so every reply posted from a screen reads "replied to the requester" | obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row | no |
| obj-lb-request-activity.lb-intake-post-activity.t.send-answer | screen.requester-portal.send-answer | Send Answer / Sending… | it writes a reply on the request; nothing is sent to legal or to any channel | obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward | no |
| obj-lb-request-activity.lb-intake-post-activity.t.or-reply-to-the-channel | screen.requester-portal.answer-box | nothing about the channel since LB-320, which took out Or reply to the <channel>; it lands here too (fe:clavia/intake/requesterAnswerText.test.ts "expect(source).not.toContain('lands here too')") | true: nothing in this run reads a channel, and the box no longer promises that a reply sent in the original thread lands here | obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward | yes |
| obj-lb-request-activity.lb-intake-post-activity.t.enter-does-not-send | screen.requester-portal.answer-box | Your answer | the box takes Enter as a new line, unlike the request composer's box, where Enter sends | obj-lb-request-activity.lb-intake-post-activity.r.requester-box-needs-the-button | yes |

## 8. Open questions

```question
id: q.obj-lb-request-activity-who-may-post
blocks: [obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post, obj-lb-request-activity.lb-intake-post-activity.k.who-may]
ask: The automation that posts on a request never reads the request, so it cannot ask who is acting on it. Its only question before writing is whether there are any words. The automation it replaced did resolve the actor and refuse, so the re-point widened who may write to a thread — anybody signed in can post on any request whose id they have, and the thread is where legal talks to itself. Who may post on a request? Answering this is no longer one safeguard among several: on 2026-10-29 the PM dropped masking altogether and made who may reach a request the only protection there is (`pm:answers.md "Who may reach a request is the protection"`), so a thread kept whole and for ever has nothing between it and anybody who can guess a request number except the answer to this question and its read half, f.requester-view-leaks-every-request. Both are unbuilt.
options: [only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused; anybody signed in to the workspace may post on any request, which is what the code does today; legal may post on any request, and the person who asked may post only on their own, with the deal team left out; only the person a request is assigned to, and legal admins, may post, so a requester answers through their own view alone]
recommended: only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused
default_if_no_answer: only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: only the people on a request may post to it, and the absence of any test for it is a developer gap rather than a reason to write the code's behaviour as the rule (pm:answers.md "the missing test is a gap for the developers"). Carried by dec.2026-10-29.only-people-on-the-request-may-post
```

```question
id: q.obj-lb-request-activity-portal-is-the-only-boundary
blocks: [obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows, obj-lb-request-activity.c.requester-may-see]
ask: "Internal notes are never sent" rests on one boolean on one row. LB-85 has since moved the requester view's read behind that boolean, so an unmarked row no longer leaves the server — the first of the options below is what the code does now, taken by the developers rather than chosen as the product's rule. What is still to settle is which of the four the product means, because the flag is written by several automations and only one of them reads a kind, and because the view is still served by the same general read as every other screen rather than by a call of its own. Should the mark plus that one clause be the whole boundary?
options: [the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server (recommended); the flag stays the only test, and a proof is written that posts one note and checks it is not in the read; the requester view is served by its own call that returns only the fields and rows a requester may have; nothing changes: the flag and the browser filter are enough]
recommended: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server
default_if_no_answer: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the app's reads
status: answered
answer: the read asks the server for marked rows only, so an unmarked row never leaves the server, and the browser filter stops being the protection (pm:answers.md "asks the server for marked rows only")
```

```question
id: q.obj-lb-request-activity-seq-collides
blocks: [obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one, obj-lb-request-activity.r.ordered-by-seq]
ask: Two posts landing together are given the same order number, because the number is the highest one read plus one. A comment in the screen code names ticket LB-52 as the open fix; nothing that runs names it, and the book could not confirm from the code that the ticket exists, so read the ticket as the comment's word and not as a commitment. What should the order number promise? Two things to weigh first. A unique index only works if no writer puts the clock in the key, and two of the seven writers do, so this question, q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time decide one mechanism between them and should be answered together. And making the number unique would leave the second and third tiebreaks of obj-lb-request-activity.r.ordered-by-seq, the clock and the row id, as dead letter.
options: [a unique index on request and order number, so the second write is refused and tried again with the next number (recommended; this is what the code comment says LB-52 covers, unconfirmed); the number is taken from a counter the store keeps, so two writes can never share one; the number stops being a promise, and the timeline is ordered by the clock alone, with the number kept only for reading; nothing changes: two rows may share a number and the clock breaks the tie, which is what the two writers that put the clock in the key already rely on]
recommended: a unique index on request and order number, so the second write is refused and tried again with the next number
default_if_no_answer: a unique index on request and order number, so the second write is refused and tried again with the next number
door: two-way
who: the PM, Apoorva Ankit, with whoever owns LB-52
status: answered
answer: the store issues the number, so two writes can never share one (pm:answers.md "the number is taken from a counter the store keeps")
```

```question
id: q.obj-lb-request-activity-reply-goes-back-to-the-thread
blocks: [obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward]
ask: The walkthrough says the person who asked hears back where they asked, and that internal notes never do. Posting a reply today writes a row and sends nothing. Should posting a reply send it to the channel the ask arrived on?
options: [yes: a reply is sent back to the original thread, and a comment and a note never are (recommended); yes, but only the three moments the walkthrough names: when legal picks it up, when legal is waiting on the requester, and when it is done; no: the requester view is the only place a reply is read, and the acknowledgement already carries its link; the person posting chooses, with sending back as what the box does unless they say otherwise]
recommended: yes: a reply is sent back to the original thread, and a comment and a note never are
default_if_no_answer: yes: a reply is sent back to the original thread, and a comment and a note never are
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes: a reply goes back to the thread the person asked in, and a comment and a note never do (pm:answers.md "a reply is sent back to the original thread the person asked in")
```

```question
id: q.obj-lb-request-activity-mentions
blocks: [obj-lb-request-activity.lb-intake-post-activity.r.mentions]
ask: The walkthrough's comment box lets you name a colleague with an at sign while writing an internal note. The live box is a plain text area with nothing of the kind. What should naming a colleague do?
options: [the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does (recommended); the box offers names to pick from and stores them, and nobody is told, so the name is only something to read; nothing: the box stays plain text and an at sign is just a character]
recommended: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does
default_if_no_answer: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: built in full: the box offers the legal team and the deal team, the name is stored, and the person named is told (pm:answers.md "the name is stored, and the person named is told")
```

```question
id: q.obj-lb-request-activity-half-written
blocks: [obj-lb-request-activity.lb-intake-post-activity.k.part-done]
ask: The run writes the activity row first and then stamps the request as updated. If it stops between the two, the timeline has the post and the request's updated moment is behind it. What should a half-finished run leave?
options: [the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters (recommended); the two writes go together, so a failed stamp takes the row back out; the stamp is dropped from this action, and the request's updated moment is worked out from the newest row on its timeline]
recommended: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters
default_if_no_answer: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the automations
status: answered
answer: the row stands and the stamp is retried (pm:answers.md "the row stands and the stamp is retried")
```


