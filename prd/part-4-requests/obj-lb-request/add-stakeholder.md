---
id: obj-lb-request.add-stakeholder
kind: action
thing: obj-lb-request
verb: domain
title: Add a stakeholder to a request
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.add-stakeholder, screen.request-page.remove-stakeholder]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
status: removed
old_ids: [obj-lb-request.add-stakeholder.r.a-stakeholder-reads-but-does-not-own]
---

# Add a stakeholder to a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-add-stakeholder.md](../../answers/obj-lb-request-add-stakeholder.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Superseded: not what Intake does now.** The old record is untouched on disk and so are its runs; what moved is the caller. The Deal Team tab's Add and Remove now call legal-activity.legal-intake-change-deal-team, which keeps each person as an entry on the request. This page and its rules, marked removed, record how the target looked against the old record.

**The live record answers both of this page's loose ends, and its rule comes first.** The PM settled
on 2026-10-30 that this same control is what Follow means, and that the deal-team list on the record
Intake keeps now is where the person is written — legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both
and legal-request.f.deal-team. So the thing this page was written to ask has been answered on another
page, and what follows is the 2026-10-28 reading of the control against the retired record, kept for
its history.

dec.2026-10-28.stakeholder-is-a-person-row settles where a stakeholder is stored: a row of its own,
one per person per request, carrying the part the person plays, in the same record that holds a follower under
dec.2026-10-28.follower-is-a-person-row. That record has not been built. What has been built, under LB-92,
writes the same facts into a list on the request itself, which is the shape the PM took on 2026-10-29
(q.obj-lb-request-person-rows-are-arrays).

q.obj-lb-request-stakeholder-may-read settled what a stakeholder may do, and it is narrower than it first
reads: a stakeholder takes part as freely as the person who asked, and on the same layer — the rows marked for
the requester's side, and nothing else. A comment and an internal note stay invisible to them, so
duty.intake-note-never-reaches-requester holds for a stakeholder exactly as it holds for a requester, with no
qualification. What the answer grants is freedom of participation, not breadth of sight. That grant still
carries a prerequisite, and it was not a small one. The page a stakeholder would
take part on is the requester view, and when this page was written that page had no authority check at all:
its route sat outside the shell and its activity read filtered on the request alone, so a request number was
enough to read every row on it. Sending a third kind of person to that page widens who reaches it, so the
boundary had to be
closed first, and q.obj-lb-request-stakeholder-boundary-first settled that it is: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it, so no new person is put on an ungated page. **That order was kept, and it is written up elsewhere.** LB-85 shut the view before this control shipped, so the leak this paragraph warned about is closed and a request number alone no longer reads anything; obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only is where that is set out, and legal-request is where it now lives. The walkthrough showed a Deal Team tab listing the people involved with Add a stakeholder under it. The live tab is now that: it lists the owner and the person who asked, read from fields the request already has, and under them the deal team the request itself keeps, each with the title they hold and the side they are on; below the list are a picker, a title box, a Business-or-Legal choice and an Add, and each deal-team row carries a Remove. So the question this page was written to ask — where a stakeholder is stored — has been answered twice over, once by the PM and once by the code, and the two answers do not match: the PM chose a record of its own and the code uses a list on the request. q.obj-lb-request-person-rows-are-arrays is where that was settled, in the code's favour.

## 2. Rules

#### obj-lb-request.add-stakeholder.r.records-the-person-and-their-part · Adding a stakeholder records who they are and what they are there for
**When** somebody adds a stakeholder to a request, **the system shall** write a row of its own naming that person and this request, with the part they play in its own column, and show them on the Deal Team tab beside the owner and the person who asked.

```rule
id: obj-lb-request.add-stakeholder.r.records-the-person-and-their-part
ears: event
uses: [obj-lb-request.f.assignee, obj-lb-request.f.submitter]
cases: []
states: []
status: removed
decision: dec.2026-10-28.stakeholder-is-a-person-row
questions: []
examples: [obj-lb-request.add-stakeholder.x.adds-the-sales-owner]
proofs: []
sources:
  - pm:answers.md:9 "carrying the part they play"
  - pm:request-2026-10-28.md:96 "The people involved, plus"
```

#### obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today · A stakeholder is written into a list the request itself keeps, from a control on the Deal Team tab
**While** Intake reads and writes the request the app keeps today rather than this object, **the system shall** hold a request's deal team as a list on the request itself, each entry carrying the person's platform user id, the title they hold on this deal and the side they are on, and **shall** offer on the Deal Team tab an Add a stakeholder button that opens a searchable list of the app's users who are not on the deal team already, adding the one picked in one click with no title and the business side, and a ⋯ on every listed row whose Remove takes a deal-team member off, unassigns the person who has the request, and is shown but cannot be picked on the person who asked or on a row the store kept no id for — so a stakeholder can be put on a request and taken off it from the screen, and the tab shows them beside the owner and the person who asked, each of those two only when that field is set, and says that nobody is on the request when there is nobody at all. dec.2026-10-28.stakeholder-is-a-person-row chose a record of its own instead of this list; q.obj-lb-request-person-rows-are-arrays replaced that choice with the list on 2026-10-29.

```rule
id: obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today
ears: state
uses: [obj-lb-request.f.assignee, obj-lb-request.f.submitter]
cases: []
states: []
status: removed
decision: dec.2026-10-28.stakeholder-is-a-person-row
questions: []
examples: [obj-lb-request.add-stakeholder.x.the-tab-shows-two-people]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx:1688 "const teamNames: TeamRow[] = ["
  - fe:clavia/intake/RequestPage.tsx:1700 "role: 'Has this request'"
  - fe:clavia/intake/RequestPage.tsx:1702 "role: `Asked for it"
  - fe:clavia/intake/RequestPage.tsx:2007 "onPick={(id) => void changeTeam('add', id)}"
  - fe:clavia/intake/RequestPage.tsx:1749 "They asked for this request, so they stay on it."
  - fe:clavia/intake/RequestPage.tsx:1693 "...(r.deal_team ?? [])"
  - fe:clavia/intake/RequestPage.tsx:1698 "remove: p.user_id ? { userId: p.user_id } : null"
  - fe:clavia/intake/RequestPage.tsx:1978 "Nobody is on this request yet."
  - fe:clavia/intake/RequestPage.tsx:1988 "Add a stakeholder"
  - fe:clavia/intake/RequestPage.tsx:713 "return people.users.filter((u) => !already.has(u.id))"
  - fe:data/intakeActions.ts:646 "export function useChangeDealTeam()"
  - fe:data/callables.ts:296 "export const LEGAL_CHANGE_DEAL_TEAM = {"
```

**The id and the heading keep the words of the thing this rule used to say, because
chg.2026-10-29.intake-moves-to-legal-objects names this row by that id.** What it used to say was that
the request carried no stakeholder field and no list of people, so the tab could show nobody but two
derived names and held no control at all. Both halves have gone: the store has the list and the tab
has the controls.

**The title and the side are two fields, not one.** The adapter that feeds the tab used to fold them
into a single `role` and drop the person's id altogether; since LB-92 it keeps `user_id`, `title` and
`side` apart, which is what lets the tab show what somebody does on the deal separately from which
side they are on, and what lets a row offer a Remove at all. The id **is** the handle
`Legal Intake \| Change Deal Team` takes, so a row the store kept without one cannot be removed and
is deliberately given no button; the person who has the request and the person who asked for it are
not deal-team rows, carry no id, and are changed with the assignee control rather than here.

**The picker offers the app's users.** Since dec.2026-10-31.intake-people-are-platform-users it
offers every user of the app by platform user id, the handle the automation takes, and leaves out
anybody already on the team. It sends no title and no side, because nothing of the app's own says
what a user does, so the automation's default side, business, stands. When everybody is on the team
already it says so in words rather than showing an empty picker.

#### obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own · A stakeholder takes part on the requester's side of the thread and sees nothing else
**If** somebody is a stakeholder on a request and nothing else, **then the system shall** let them read and post on the rows marked for the requester's side as freely as the person who asked, **shall not** show them a comment or an internal note, and **shall not** treat them as the request's owner, so adding a stakeholder never moves the work, never changes who answers for it, and never widens what leaves legal.

```rule
id: obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own
ears: unwanted
uses: [obj-lb-request.c.may-touch, obj-lb-request.f.assignee]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-request-stakeholder-boundary-first]
examples: [obj-lb-request.add-stakeholder.x.a-stakeholder-may-read-it]
old_ids: []
proofs: []
sources:
  - pm:answers.md:21 "read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note"
  - be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_1.json:396 "may not act on it"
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
  - Raj is on RQ-1052's deal team as an Account Executive on the business side, and the store kept his platform user id
  - Mo is a user of the app and is not on the deal team
when: Priya opens the Deal Team tab today
then:
  - the tab lists Priya as "Has this request" and Ana as "Asked for it", worked out from the two fields the request already carries, and Raj under them with Account Executive · Business beside his name
  - Raj's row carries a Remove and the rows for Priya and Ana do not, because only Raj is a deal-team row with an id the automation can take
  - the picker under the list offers Mo and leaves out Raj, because Raj is on the team already
  - on an unrouted request, where nobody owns it and nobody is on the deal team, the same tab lists one person; with none of the three it says nobody is on the request yet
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
None: a stakeholder is written into a list on the request itself, and the ids in it are platform user ids rather than rows of any record this book has a page for, so this action names no link. The link row belongs on the legal-request page the re-point plan has yet to write; q.intake-stakeholder-store is where the store was chosen and q.obj-lb-request-person-rows-are-arrays is where the list won.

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
| obj-lb-request.add-stakeholder.k.input-while-busy | input-while-busy | n/a: the whole Deal Team sub-form goes dead while the call runs — the person picker, the title box, the side and Add — so there is no input left to take |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.add-stakeholder.t.add | screen.request-page.add-stakeholder | Add a stakeholder, over a picker, a box asking what they do on this deal (its hint names an Account Executive), a side and Add | exactly that since LB-92: choosing somebody, giving a title and pressing Add puts them on the request's deal team with that title and side. The one thing the words do not say is who can be chosen — every user of the app not on the team already, by the platform user id the automation takes — and that today no title or side is asked for: the entry gets no title and the business side. What it writes is a list on the request rather than the row per person dec.2026-10-28.stakeholder-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list | obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | yes |
| obj-lb-request.add-stakeholder.t.remove | screen.request-page.remove-stakeholder | Remove | exactly that: it takes that person off the request's deal team. It is offered only on a row the store kept a platform user id for, so a row without one shows no button rather than one that would fail, and the owner and the person who asked show none either because they are not deal-team rows at all. What it takes them off is the list the request itself keeps, not the row per person dec.2026-10-28.stakeholder-is-a-person-row chose, which the PM replaced on 2026-10-29 | obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | yes |
| obj-lb-request.add-stakeholder.t.tab | screen.request-page.tab-deal-team | Deal Team | the tab names a real team: beside the owner and the person who asked, worked out from two fields, it lists the deal team the request itself keeps, each with the title that person holds and the side they are on, and leaves out anybody already shown as owner or asker. It now holds the controls that put somebody on the team and take them off, so it is no longer a label over two derived names. The store it reads is a list on the request rather than the row per person dec.2026-10-28.stakeholder-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list | obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | yes |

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
