---
id: book.answer-obj-lb-request-add-stakeholder
kind: generated
title: What happens when someone does this: Add a stakeholder to a request
status: generated
---

# What happens when: Add a stakeholder to a request

Action `obj-lb-request.add-stakeholder`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/add-stakeholder.md](../part-4-requests/obj-lb-request/add-stakeholder.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add a stakeholder" on Request page (target, no code yet: on the Deal Team tab, screen.request-page.tab-deal-team, under dec.2026-10-28.prototype-is-the-target. **The write exists and the control does not**: `Legal Intake | Change Deal Team` writes the request's `dealTeam` list, and the tab now reads that list back beside the assignee and the submitter (fe:clavia/intake/RequestPage.tsx:568 "...(r.deal_team ?? [])"), but the tab still holds no control of any kind, so there is nothing on a screen that adds a person. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row. **No screen calls that write either, and it is not the only one of its set in that position**: the frontend reaches four of the Legal Intake automations and leaves the others alone, Change Deal Team among them (fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE," is one of the four it names). So the write has no action of its own in this book: nothing starts it, and it is accounted for by a not-written row on part-0-front/features.md instead of by a page. The cell names the book's Add a stakeholder action, which the open change note keeps live).
- **Where the code starts it:** `screen.request-page.add-stakeholder`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-4-requests/obj-lb-request/add-stakeholder.md](../part-4-requests/obj-lb-request/add-stakeholder.md))

## 2. Rules it follows

#### obj-lb-request.add-stakeholder.r.records-the-person-and-their-part · Adding a stakeholder records who they are and what they are there for
**When** somebody adds a stakeholder to a request, **the system shall** write a row of its own naming that person and this request, with the part they play in its own column, and show them on the Deal Team tab beside the owner and the person who asked.
- Status: decided.
- Example obj-lb-request.add-stakeholder.x.adds-the-sales-owner: Given RQ-1052 is owned by Priya and was submitted by Ana; Raj in Sales owns the deal behind it. When Priya adds Raj as a stakeholder on the Deal Team tab. Then one row is written naming Raj and RQ-1052, with his part recorded; the Deal Team tab shows Priya, Ana and Raj, each with the part they play; RQ-1052 is still owned by Priya; nothing about the status, the due date or the routing rule changes.

#### obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today · There is nowhere on the record to put a stakeholder
**While** the request record carries no stakeholder field and no list of people, **the system shall** have nowhere to keep a stakeholder, so the Deal Team tab can show nobody but the owner and the person who asked, each only when that field is set, and shows that nobody is on the request when neither is; dec.2026-10-28.stakeholder-is-a-person-row settles what replaces it.
- Status: today.
- Example obj-lb-request.add-stakeholder.x.the-tab-shows-two-people: Given RQ-1052 is owned by Priya and was submitted by Ana. When Priya opens the Deal Team tab today. Then the tab lists Priya and Ana, worked out from the two fields the request already carries; the tab holds no control, so there is nothing to press; adding anybody else is impossible, whatever the screen offered; on an unrouted request, where nobody owns it, the same tab lists one person; with neither field set it says nobody is on the request yet.

#### obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own · A stakeholder takes part on the requester's side of the thread and sees nothing else
**If** somebody is a stakeholder on a request and nothing else, **then the system shall** let them read and post on the rows marked for the requester's side as freely as the person who asked, **shall not** show them a comment or an internal note, and **shall not** treat them as the request's owner, so adding a stakeholder never moves the work, never changes who answers for it, and never widens what leaves legal.
- Status: decided; open: q.obj-lb-request-stakeholder-boundary-first.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test describes the retired layer, and nothing applies it now.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them: the run that posts a note never reads the request it is posting on, so it cannot ask who may touch it, and the run that changes a field carries no role test of any kind. So the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.add-stakeholder.x.a-stakeholder-may-read-it: Given Raj is a stakeholder on RQ-1052 and did not submit it; actor.link-guesser is a requester who is neither the submitter nor a stakeholder. When each of them opens RQ-1052. Then Raj may read and post on the rows marked for the requester's side, as freely as Ana does; Raj is shown no comment and no internal note, so what legal says to itself stays inside legal; the guesser is refused, as they are today, and the owner of RQ-1052 is unchanged by either.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a request is never copied, so a stakeholder list is never copied either.
- **outside**: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own](../part-4-requests/obj-lb-request/add-stakeholder.md) · A stakeholder takes part on the requester's side of the thread and sees nothing else (decided; open: q.obj-lb-request-stakeholder-boundary-first).
- **same-time**: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part](../part-4-requests/obj-lb-request/add-stakeholder.md) · Adding a stakeholder records who they are and what they are there for (decided).
- **time**: n/a, adding a stakeholder takes effect at once and moves no date.
- **who-may**: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own](../part-4-requests/obj-lb-request/add-stakeholder.md) · A stakeholder takes part on the requester's side of the thread and sees nothing else (decided; open: q.obj-lb-request-stakeholder-boundary-first).

## 8. Where the screen says something else

- screen.request-page.add-stakeholder shows: Add a stakeholder. What really happens: a target: the tab holds no control today, and the class the reference used for this button now sits on Upload a document; dec.2026-10-28.stakeholder-is-a-person-row settles what it would write (rule [obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today](../part-4-requests/obj-lb-request/add-stakeholder.md)).
- screen.request-page.tab-deal-team shows: Deal Team. What really happens: the tab now names a real team: beside the owner and the person who asked, worked out from two fields, it lists the deal team the request itself keeps, each with the part that person plays, and leaves out anybody already shown as owner or asker. So the tab is no longer a label over two derived names. It still holds no control that adds one, and the store it reads is a list on the request rather than the row per person dec.2026-10-28.stakeholder-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list (rule [obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today](../part-4-requests/obj-lb-request/add-stakeholder.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.intake-stakeholder-store](../part-4-requests/obj-lb-request/add-stakeholder.md) (one-way door, answered): Where is a stakeholder stored? The request record has no stakeholder field and no list of people, and its own description already calls the deal team a child object that does not exist. Whatever is chosen here decides what every reader of the Deal Team tab joins to, so it is hard to undo once requests carry data in it. Two things to weigh beside the options. q.obj-lb-request-follow-per-person was the other one-way door on this thing, and its own recommended option minted the same shape of record — one row per person per request — so one record with a column for the part a person plays could answer both doors at once, and the two were put to the PM together. And option 3 would unwind dec.2026-10-28.prototype-is-the-target, which named Add a stakeholder in its own question and chose to make every such control a target; that decision leaves the door open for a control that turns out to have been a sketch nobody asked for, so option 3 is allowed, but taking it reverses an agreed choice rather than merely declining a new one. If no answer: wait.
- [q.obj-lb-request-stakeholder-boundary-first](../part-4-requests/obj-lb-request/add-stakeholder.md) (two-way door, answered): A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one? If no answer: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it.
- [q.obj-lb-request-stakeholder-may-read](../part-4-requests/obj-lb-request/add-stakeholder.md) (two-way door, answered): What may a stakeholder do? Today a requester may touch only a request they submitted, and a stakeholder is neither the submitter nor a lawyer, so adding one has to widen who may read a request. If no answer: read the request and its replies, and nothing more.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
