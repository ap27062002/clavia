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
- **Started from:** "Add a stakeholder, over a picker, a box asking what they do on this deal (its hint names an Account Executive), a Business-or-Legal choice, and Add" on Request page (the foot of the Deal Team tab, screen.request-page.tab-deal-team. **This has code now and is no longer a target**: LB-92 built it, and picking a person calls `Legal Intake | Change Deal Team` at once, with the title and side copied from that person's member row; nothing on the screen asks for them. The picker offers **only members carrying a platform user id**, because that id is the handle the automation takes, and when none of them has one it says so in words instead of showing an empty picker. The tab also carries a Remove on each row the store kept an id for — screen.request-page.remove-stakeholder. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row); "Remove, inside a ⋯ menu (More for <name>)" on Request page (a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake | Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option. On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why).
- **Where the code starts it:** `screen.request-page.add-stakeholder`, `screen.request-page.remove-stakeholder`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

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
carries a prerequisite, and it is not a small one. The page a stakeholder would
take part on is the requester view, and that page has no authority check at all: its route sits outside the
shell and its activity read filters on the request alone, so a request number is already enough to read every
row on it. Sending a third kind of person to that page widens who reaches it, so the boundary has to be
closed first; q.obj-lb-request-stakeholder-boundary-first asks in what order. That the grant is narrow does
not make the page safe: the leak is that anybody with a request number reads every row already. The walkthrough showed a Deal Team tab listing the people involved with Add a stakeholder under it. The live tab is now that: it lists the owner and the person who asked, read from fields the request already has, and under them the deal team the request itself keeps, each with the title they hold and the side they are on; below the list are a picker, a title box, a Business-or-Legal choice and an Add, and each deal-team row carries a Remove. So the question this page was written to ask — where a stakeholder is stored — has been answered twice over, once by the PM and once by the code, and the two answers do not match: the PM chose a record of its own and the code uses a list on the request. q.obj-lb-request-person-rows-are-arrays is where that was settled, in the code's favour.

(from [part-4-requests/obj-lb-request/add-stakeholder.md](../part-4-requests/obj-lb-request/add-stakeholder.md))

## 2. Rules it follows

#### obj-lb-request.add-stakeholder.r.records-the-person-and-their-part · Adding a stakeholder records who they are and what they are there for
**When** somebody adds a stakeholder to a request, **the system shall** write a row of its own naming that person and this request, with the part they play in its own column, and show them on the Deal Team tab beside the owner and the person who asked.
- Status: decided.
- Example obj-lb-request.add-stakeholder.x.adds-the-sales-owner: Given RQ-1052 is owned by Priya and was submitted by Ana; Raj in Sales owns the deal behind it. When Priya adds Raj as a stakeholder on the Deal Team tab. Then one row is written naming Raj and RQ-1052, with his part recorded; the Deal Team tab shows Priya, Ana and Raj, each with the part they play; RQ-1052 is still owned by Priya; nothing about the status, the due date or the routing rule changes.

#### obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today · A stakeholder is written into a list the request itself keeps, from a control on the Deal Team tab
**While** Intake reads and writes the request the app keeps today rather than this object, **the system shall** hold a request's deal team as a list on the request itself, each entry carrying the person's platform user id, the title they hold on this deal and the side they are on, and **shall** offer on the Deal Team tab an Add a stakeholder button that opens a searchable list of the members who carry a platform user id, adding the one picked in one click with the title and side copied from their own member row, and a ⋯ on every listed row whose Remove takes a deal-team member off, unassigns the person who has the request, and is shown but cannot be picked on the person who asked or on a row the store kept no id for — so a stakeholder can be put on a request and taken off it from the screen, and the tab shows them beside the owner and the person who asked, each of those two only when that field is set, and says that nobody is on the request when there is nobody at all. dec.2026-10-28.stakeholder-is-a-person-row chose a record of its own instead of this list; q.obj-lb-request-person-rows-are-arrays replaced that choice with the list on 2026-10-29.
- Status: today.
- Example obj-lb-request.add-stakeholder.x.the-tab-shows-two-people: Given RQ-1052 is owned by Priya and was submitted by Ana; Raj is on RQ-1052's deal team as an Account Executive on the business side, and the store kept his platform user id; Mo has a member row with no platform user id. When Priya opens the Deal Team tab today. Then the tab lists Priya and Ana, worked out from the two fields the request already carries, and Raj under them with Account Executive · Business beside his name; Raj's row carries a Remove and the rows for Priya and Ana do not, because only Raj is a deal-team row with an id the automation can take; the picker under the list leaves out both of them: Mo because he has no platform user id to be added by, and Raj because he is on the team already; on an unrouted request, where nobody owns it and nobody is on the deal team, the same tab lists one person; with none of the three it says nobody is on the request yet.

#### obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own · A stakeholder takes part on the requester's side of the thread and sees nothing else
**If** somebody is a stakeholder on a request and nothing else, **then the system shall** let them read and post on the rows marked for the requester's side as freely as the person who asked, **shall not** show them a comment or an internal note, and **shall not** treat them as the request's owner, so adding a stakeholder never moves the work, never changes who answers for it, and never widens what leaves legal.
- Status: decided; open: q.obj-lb-request-stakeholder-boundary-first.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` has since been given the same test in its own words, under LB-84: it reads the request and the team, and refuses without writing when the signed-in person has no member row, or is a requester who did not submit the request. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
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
- **input-while-busy**: n/a, the whole Deal Team sub-form goes dead while the call runs — the person picker, the title box, the side and Add — so there is no input left to take.
- **outside**: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own](../part-4-requests/obj-lb-request/add-stakeholder.md) · A stakeholder takes part on the requester's side of the thread and sees nothing else (decided; open: q.obj-lb-request-stakeholder-boundary-first).
- **same-time**: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part](../part-4-requests/obj-lb-request/add-stakeholder.md) · Adding a stakeholder records who they are and what they are there for (decided).
- **time**: n/a, adding a stakeholder takes effect at once and moves no date.
- **who-may**: [obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own](../part-4-requests/obj-lb-request/add-stakeholder.md) · A stakeholder takes part on the requester's side of the thread and sees nothing else (decided; open: q.obj-lb-request-stakeholder-boundary-first).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.intake-stakeholder-store](../part-4-requests/obj-lb-request/add-stakeholder.md) (one-way door, answered): Where is a stakeholder stored? The request record has no stakeholder field and no list of people, and its own description already calls the deal team a child object that does not exist. Whatever is chosen here decides what every reader of the Deal Team tab joins to, so it is hard to undo once requests carry data in it. Two things to weigh beside the options. q.obj-lb-request-follow-per-person was the other one-way door on this thing, and its own recommended option minted the same shape of record — one row per person per request — so one record with a column for the part a person plays could answer both doors at once, and the two were put to the PM together. And option 3 would unwind dec.2026-10-28.prototype-is-the-target, which named Add a stakeholder in its own question and chose to make every such control a target; that decision leaves the door open for a control that turns out to have been a sketch nobody asked for, so option 3 is allowed, but taking it reverses an agreed choice rather than merely declining a new one. If no answer: wait.
- [q.obj-lb-request-stakeholder-boundary-first](../part-4-requests/obj-lb-request/add-stakeholder.md) (two-way door, open): A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one? If no answer: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it.
- [q.obj-lb-request-stakeholder-may-read](../part-4-requests/obj-lb-request/add-stakeholder.md) (two-way door, answered): What may a stakeholder do? Today a requester may touch only a request they submitted, and a stakeholder is neither the submitter nor a lawyer, so adding one has to widen who may read a request. If no answer: read the request and its replies, and nothing more.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
