---
id: obj-lb-request.add-stakeholder
kind: action
thing: obj-lb-request
verb: domain
title: Add a stakeholder to a request
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.add-stakeholder]
started_by: []
ours: no-code-yet
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
status: draft
old_ids: [obj-lb-request.add-stakeholder.r.a-stakeholder-reads-but-does-not-own]
---

# Add a stakeholder to a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-add-stakeholder.md](../../answers/obj-lb-request-add-stakeholder.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**The live record answers both of this page's loose ends, and its rule comes first.** The PM settled
on 2026-10-30 that this same control is what Follow means, and that the deal-team list on the record
Intake keeps now is where the person is written — legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both
and legal-request.f.deal-team. So the thing this page was written to ask has been answered on another
page, and what follows is the 2026-10-28 reading of the control against the retired record, kept for
its history.

A target. dec.2026-10-28.stakeholder-is-a-person-row settles where a stakeholder is stored: a row of its own,
one per person per request, carrying the part the person plays, in the same record that holds a follower under
dec.2026-10-28.follower-is-a-person-row. Until that record exists there is still nowhere to write.

q.obj-lb-request-stakeholder-may-read settled what a stakeholder may do, and it is narrower than it first
reads: a stakeholder takes part as freely as the person who asked, and on the same layer — the rows marked for
the requester's side, and nothing else. A comment and an internal note stay invisible to them, so
duty.intake-note-never-reaches-requester holds for a stakeholder exactly as it holds for a requester, with no
qualification. What the answer grants is freedom of participation, not breadth of sight. That grant still
carries a prerequisite, and it is not a small one. The page a stakeholder would
take part on is the requester view, and that page has no authority check at all: its route sits outside the
shell and its activity read filters on the request alone, so a request number is already enough to read every
row on it. Sending a third kind of person to that page widens who reaches it, so the boundary has to be
closed first, and q.obj-lb-request-stakeholder-boundary-first settled that it is: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it, so no new person is put on an ungated page. That the grant is narrow does
not make the page safe: the leak is that anybody with a request number reads every row already. The walkthrough showed a Deal Team tab listing the people involved with Add a stakeholder under it. The live tab lists exactly two people, the owner and the person who asked, both read from fields the request already has, and it holds no control at all. The request record carries no stakeholder field and no list of people, so this action cannot be built until somebody says where a stakeholder is stored. That is the question this page exists to ask.

## 2. Rules

#### obj-lb-request.add-stakeholder.r.records-the-person-and-their-part · Adding a stakeholder records who they are and what they are there for
**When** somebody adds a stakeholder to a request, **the system shall** write a row of its own naming that person and this request, with the part they play in its own column, and show them on the Deal Team tab beside the owner and the person who asked.

```rule
id: obj-lb-request.add-stakeholder.r.records-the-person-and-their-part
ears: event
uses: [obj-lb-request.f.assignee, obj-lb-request.f.submitter]
cases: []
states: []
status: decided
decision: dec.2026-10-28.stakeholder-is-a-person-row
questions: []
examples: [obj-lb-request.add-stakeholder.x.adds-the-sales-owner]
proofs: []
sources:
  - pm:answers.md:9 "carrying the part they play"
  - pm:request-2026-10-28.md:96 "The people involved, plus"
```

#### obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today · There is nowhere on the record to put a stakeholder
**While** the request record carries no stakeholder field and no list of people, **the system shall** have nowhere to keep a stakeholder, so the Deal Team tab can show nobody but the owner and the person who asked, each only when that field is set, and shows that nobody is on the request when neither is; dec.2026-10-28.stakeholder-is-a-person-row settles what replaces it.

```rule
id: obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today
ears: state
uses: [obj-lb-request.f.assignee, obj-lb-request.f.submitter]
cases: []
states: []
status: today
decision: dec.2026-10-28.stakeholder-is-a-person-row
questions: []
examples: [obj-lb-request.add-stakeholder.x.the-tab-shows-two-people]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx:564 "const teamNames = ["
  - fe:clavia/intake/RequestPage.tsx:565 "name: assignee, role: 'Has this request'"
  - fe:clavia/intake/RequestPage.tsx:566 "name: submitter, role: `Asked for it"
  - fe:clavia/intake/RequestPage.tsx:734 "Nobody is on this request yet."
```

#### obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own · A stakeholder takes part on the requester's side of the thread and sees nothing else
**If** somebody is a stakeholder on a request and nothing else, **then the system shall** let them read and post on the rows marked for the requester's side as freely as the person who asked, **shall not** show them a comment or an internal note, and **shall not** treat them as the request's owner, so adding a stakeholder never moves the work, never changes who answers for it, and never widens what leaves legal.

```rule
id: obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own
ears: unwanted
uses: [obj-lb-request.c.may-touch, obj-lb-request.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-request-stakeholder-boundary-first]
examples: [obj-lb-request.add-stakeholder.x.a-stakeholder-may-read-it]
old_ids: []
proofs: []
sources:
  - pm:answers.md:21 "read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note"
  - be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_0.json:396 "may not act on it"
```

## 3. Examples

```example
id: obj-lb-request.add-stakeholder.x.adds-the-sales-owner
rules: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part]
case: outside
states: []
given:
  - RQ-1052 is owned by Priya and was submitted by Ana
  - Raj in Sales owns the deal behind it
when: Priya adds Raj as a stakeholder on the Deal Team tab
then:
  - one row is written naming Raj and RQ-1052, with his part recorded
  - the Deal Team tab shows Priya, Ana and Raj, each with the part they play
  - RQ-1052 is still owned by Priya
  - nothing about the status, the due date or the routing rule changes
proof: none
```

```example
id: obj-lb-request.add-stakeholder.x.the-tab-shows-two-people
rules: [obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today]
case: outside
states: []
given:
  - RQ-1052 is owned by Priya and was submitted by Ana
when: Priya opens the Deal Team tab today
then:
  - the tab lists Priya and Ana, worked out from the two fields the request already carries
  - the tab holds no control, so there is nothing to press
  - adding anybody else is impossible, whatever the screen offered
  - on an unrouted request, where nobody owns it, the same tab lists one person; with neither field set it says nobody is on the request yet
proof: none
```

```example
id: obj-lb-request.add-stakeholder.x.a-stakeholder-may-read-it
rules: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own]
case: who-may
states: []
given:
  - Raj is a stakeholder on RQ-1052 and did not submit it
  - actor.link-guesser is a requester who is neither the submitter nor a stakeholder
when: each of them opens RQ-1052
then:
  - Raj may read and post on the rows marked for the requester's side, as freely as Ana does
  - Raj is shown no comment and no internal note, so what legal says to itself stays inside legal
  - the guesser is refused, as they are today, and the owner of RQ-1052 is unchanged by either
proof: none
```

## 4. Ripple
None: there is nowhere on the request to store a stakeholder, so this action names no link. Where one is stored is q.intake-stakeholder-store, and the link row belongs with whatever that answer chooses.

## 5. People part way through
None: adding a stakeholder does not touch the status, so nobody's wait starts or ends because of it. The two waits on the thing page belong to obj-lb-request.lb-intake-change-status.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.add-stakeholder.k.same-time | same-time | obj-lb-request.add-stakeholder.r.records-the-person-and-their-part |
| obj-lb-request.add-stakeholder.k.copy | copy | n/a: a request is never copied, so a stakeholder list is never copied either |
| obj-lb-request.add-stakeholder.k.outside | outside | obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own |
| obj-lb-request.add-stakeholder.k.who-may | who-may | obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own |
| obj-lb-request.add-stakeholder.k.time | time | n/a: adding a stakeholder takes effect at once and moves no date |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.add-stakeholder.t.add | screen.request-page.add-stakeholder | Add a stakeholder | a target: the tab holds no control today, and the class the reference used for this button now sits on Upload a document; dec.2026-10-28.stakeholder-is-a-person-row settles what it would write | obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | no |
| obj-lb-request.add-stakeholder.t.tab | screen.request-page.tab-deal-team | Deal Team | the tab now names a real team: beside the owner and the person who asked, worked out from two fields, it lists the deal team the request itself keeps, each with the part that person plays, and leaves out anybody already shown as owner or asker. So the tab is no longer a label over two derived names. It still holds no control that adds one, and the store it reads is a list on the request rather than the row per person dec.2026-10-28.stakeholder-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list | obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | no |

## 8. Open questions

```question
id: q.intake-stakeholder-store
blocks: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part, obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, obj-lb-request.add-stakeholder.k.same-time]
ask: Where is a stakeholder stored? The request record has no stakeholder field and no list of people, and its own description already calls the deal team a child object that does not exist. Whatever is chosen here decides what every reader of the Deal Team tab joins to, so it is hard to undo once requests carry data in it. Two things to weigh beside the options. q.obj-lb-request-follow-per-person was the other one-way door on this thing, and its own recommended option minted the same shape of record — one row per person per request — so one record with a column for the part a person plays could answer both doors at once, and the two were put to the PM together. And option 3 would unwind dec.2026-10-28.prototype-is-the-target, which named Add a stakeholder in its own question and chose to make every such control a target; that decision leaves the door open for a control that turns out to have been a sketch nobody asked for, so option 3 is allowed, but taking it reverses an agreed choice rather than merely declining a new one.
options: [a new record, one row per person per request, carrying the part they play, which is what the record's own description points at and which could also carry a follower; a list of member keys on the request itself, with no part recorded; no store at all: keep the tab as the owner and the person who asked, and drop Add a stakeholder, which unwinds dec.2026-10-28.prototype-is-the-target for this one control]
recommended: a new record, one row per person per request, carrying the part they play, which is what the record's own description points at and which could also carry a follower
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: a new record, one row per person per request, carrying the part they play, which is the same record that stores a follower (dec.2026-10-28.stakeholder-is-a-person-row, pm:answers.md:9 "carrying the part they play")
```

```question
id: q.obj-lb-request-stakeholder-may-read
blocks: [obj-lb-request.add-stakeholder.r.a-stakeholder-reads-but-does-not-own, obj-lb-request.add-stakeholder.k.outside]
ask: What may a stakeholder do? Today a requester may touch only a request they submitted, and a stakeholder is neither the submitter nor a lawyer, so adding one has to widen who may read a request.
options: [read the request and its replies, and nothing more; read the request and post a reply the person who asked can see; read only what the person who asked sees, on the requester view, with nothing internal]
recommended: read only what the person who asked sees, on the requester view, with nothing internal
default_if_no_answer: read the request and its replies, and nothing more
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note (pm:answers.md:21 "never see a comment or an internal note")
```

```question
id: q.obj-lb-request-stakeholder-boundary-first
blocks: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own]
ask: A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one?
options: [yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it; yes, and further: a stakeholder takes part on the request page rather than the requester view, so no new person is sent to an ungated page; no: give stakeholders a seat now and fix the boundary as its own piece of work]
recommended: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it
default_if_no_answer: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it, so nobody new is put on an ungated page (pm:answers.md:39 "before any stakeholder is given a seat on it")
```
