---
id: obj-lb-playbook.change-owner
kind: action
thing: obj-lb-playbook
verb: domain
title: Hand a playbook to a new owner
feature: feat.playbooks-archive-and-delete.scope.change-owner
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-artifact.change-owner]
started_by: []
touches: [obj-lb-playbook.l.owner, obj-lb-playbook.l.chat]
writes_fields: [obj-lb-playbook.f.owner-user-id, obj-lb-playbook.f.chat-id]
writes_history: [kind.playbook-history.owner-changed]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Hand a playbook to a new owner

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-change-owner.md](../../answers/obj-lb-playbook-change-owner.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, or a Legal Admin, chooses Change owner in the playbook's title menu and
picks a person. The playbook's owner becomes that person, and a history row records it. The old
owner keeps no special rights.

**Nothing does this today.** No code changes `ownerUserId` after the row is made
(obj-lb-playbook.r.the-owner-is-who-created-it); the platform stamps it. Whether an automation may
set that stamp is not known yet; the PM decided to prove it first
(obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept). The control `screen.playbook-artifact.change-owner` is
not built.

## 2. Rules

#### obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over · The owner, or a Legal Admin, may hand a playbook to a new owner
**When** the owner or a Legal Admin picks a new owner, **the system shall** make that person the playbook's owner, checking at the moment of the write that the one who asks is the owner then, or a Legal Admin; **if** anyone else asks, **then it shall** refuse and write nothing. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

```rule
id: obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may, same-time]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-owner-can-change]
examples: [obj-lb-playbook.change-owner.x.ana-hands-it-to-ben, obj-lb-playbook.change-owner.x.two-hand-overs-at-once]
proofs: []
sources:
  - pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

#### obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights · The old owner keeps no special rights
**When** a playbook has been handed over, **the system shall** treat the old owner like anyone else: they see it only as its audience lets them, and a draft or an archived one is no longer theirs to see.

```rule
id: obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights
ears: event
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.may-edit]
cases: [who-may]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-owner-can-change]
examples: [obj-lb-playbook.change-owner.x.ana-hands-it-to-ben]
proofs: []
sources:
  - pm:answers.md "the old owner keeps no special rights"
```

What the old owner's chat on the playbook still lets them do is
obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over.

#### obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row · A hand-over writes one history row of ids
**When** a playbook is handed over, **the system shall** write one history row of kind kind.playbook-history.owner-changed that holds who did it, the old owner and the new owner, as platform user ids, which playbook, and when.

```rule
id: obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row
ears: event
uses: [obj-lb-playbook.f.owner-user-id, obj-lb-playbook.f.playbook-key]
cases: [history]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-owner-can-change]
examples: [obj-lb-playbook.change-owner.x.ana-hands-it-to-ben]
proofs: []
sources:
  - pm:answers.md "a history row records it"
```

#### obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu · Change owner is an item in the playbook's title menu
**When** the owner or a Legal Admin opens the playbook's title menu, **the system shall** offer Change owner.

```rule
id: obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-02.playbook-new-controls-place
questions: [q.obj-lb-playbook-new-controls-place, q.obj-lb-playbook-owner-can-change]
examples: [obj-lb-playbook.change-owner.x.ana-hands-it-to-ben]
proofs: []
sources:
  - pm:answers.md "may hand a playbook to a new owner"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

#### obj-lb-playbook.change-owner.r.who-may-be-the-new-owner · The new owner must hold the Legal access side role
**If** the person picked as the new owner does not hold the Legal access side role, at any level (Admin, Senior or Junior), **then the system shall** refuse the hand-over and write nothing. The new owner's Legal access role is read from `legalAccess`, like every gate.

```rule
id: obj-lb-playbook.change-owner.r.who-may-be-the-new-owner
ears: unwanted
uses: [obj-lb-playbook.c.may-create]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-new-owner-who]
examples: [obj-lb-playbook.change-owner.x.a-requester-picked]
proofs: []
sources:
  - pm:answers.md "the new owner must hold a Legal role (Admin, Senior or Junior), and anyone else is refused"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

#### obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over · A hand-over resets the playbook's chat
**When** a playbook is handed over, **the system shall** clear its chat id, so the old chat no longer edits the playbook, and the new owner's first Edit with chat starts a new chat.

```rule
id: obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over
ears: event
uses: [obj-lb-playbook.f.chat-id, obj-lb-playbook.c.may-edit]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-hand-over-and-the-chat]
examples: [obj-lb-playbook.change-owner.x.the-old-chat]
proofs: []
sources:
  - pm:answers.md "a hand-over clears the playbook's chat id, the old chat no longer edits the playbook"
```

The old chat stays in the old owner's history; it just no longer belongs to the playbook.

#### obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept · A hand-over changes the platform's owner stamp, or, if that cannot be done, a stored owner field
**When** a playbook is handed over, **the system shall** write the new owner into the platform's `ownerUserId` stamp, if a developer's test proves an automation may change it; **if** the test proves it may not, **then** an owner field is added to the playbook, every row's stamp is copied into it, and every screen and check reads that field, and a hand-over writes it.

```rule
id: obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [stored-shape]
states: []
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-owner-stamp-cannot-be-set]
examples: [obj-lb-playbook.change-owner.x.the-stamp-is-tested, obj-lb-playbook.change-owner.x.the-stamp-is-fixed]
proofs: []
sources:
  - pm:answers.md "a developer first tests whether an automation may change the platform's owner stamp; if it may, a hand-over changes the stamp; if it may not, an owner field is added and every row's stamp is copied into it"
  - fe:data/playbooks.ts "The platform user who created the row — the playbook's owner. Stamped by the platform."
```

The test comes before any hand-over is built. Until it has run, which branch holds is not known, and
no hand-over is offered.

## 3. Examples

```example
id: obj-lb-playbook.change-owner.x.the-stamp-is-tested
rules: [obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept]
case: stored-shape
states: [obj-lb-playbook.s.draft]
given:
  - a test playbook "Owner test" made by Ana, so its ownerUserId is Ana's user id
when: a developer runs an automation, as Priya, a Legal Admin, that sets the ownerUserId of "Owner test" to Ben's user id
then:
  - the test records whether the platform took the write or refused it
  - read back: "Owner test", read again, has ownerUserId Ben (the stamp can be changed) or still Ana (it cannot)
proof: none
```

```example
id: obj-lb-playbook.change-owner.x.the-stamp-is-fixed
rules: [obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept]
case: stored-shape
states: [obj-lb-playbook.s.draft]
given:
  - the test proved an automation may not change ownerUserId
  - the owner field was added, and every row's stamp copied into it
when: Ana hands "Vendor MSA" to Ben
then:
  - the owner field of "Vendor MSA" holds Ben's user id, and the stamp still holds Ana's
  - read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner
proof: none
```

```example
id: obj-lb-playbook.change-owner.x.ana-hands-it-to-ben
rules: [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over, obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights, obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row, obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu]
case: hand-over
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"; Ben is a Legal Junior
when: Ana chooses Change owner in its title menu and picks Ben
then:
  - Ben is the owner, and one history row of kind owner-changed holds Ana's id, Ana's id as old owner, Ben's id as new owner, the key and the time
  - Ana no longer sees the draft
  - read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner; Ana's list has no "Vendor MSA"
proof: none
```

```example
id: obj-lb-playbook.change-owner.x.two-hand-overs-at-once
rules: [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over]
case: same-time
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "NDA" and has it open in two tabs
when: Ana hands it to Ben in one tab, and a moment later to Chen in the other
then:
  - the first hand-over makes Ben the owner
  - the second is refused, because Ana is no longer the owner, and Ben stays the owner
proof: none
```

```example
id: obj-lb-playbook.change-owner.x.a-requester-picked
rules: [obj-lb-playbook.change-owner.r.who-may-be-the-new-owner]
case: bad-input
states: [obj-lb-playbook.s.draft]
given:
  - Raj works in Sales and does not hold the Legal access side role
when: Ana picks Raj as the new owner of "Vendor MSA"
then:
  - the hand-over is refused, and Ana stays the owner
proof: none
```

```example
id: obj-lb-playbook.change-owner.x.the-old-chat
rules: [obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana worked on "Vendor MSA" in its chat, then handed it to Ben
when: Ana opens that chat again
then:
  - the chat opens as part of Ana's history, and no longer edits "Vendor MSA"
  - read back: Ben presses Edit with chat on "Vendor MSA" and a new, empty chat opens
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.change-owner~obj-lb-playbook.l.owner | obj-lb-playbook.l.owner | clear | the old owner is cleared from the playbook and the new owner put in; the old owner is kept only in the history row, by id (dec.2026-11-19.side-and-level-roles-given-by-six-teams decides who may ask) | obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | decided | see obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over |
| obj-lb-playbook.change-owner~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | clear | the playbook's chat id is cleared; the old chat stays in the old owner's history | obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over | decided | see obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.change-owner.k.same-time | same-time | obj-lb-playbook.change-owner.x.two-hand-overs-at-once |
| obj-lb-playbook.change-owner.k.copy | copy | n/a: a copy is owned by whoever made it (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries) |
| obj-lb-playbook.change-owner.k.outside | outside | n/a: the new owner is not sent a message; nothing leaves Legal Brain |
| obj-lb-playbook.change-owner.k.who-may | who-may | obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over |
| obj-lb-playbook.change-owner.k.time | time | n/a: the hand-over takes effect at once |
| obj-lb-playbook.change-owner.k.changed-while-open | changed-while-open | obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights |
| obj-lb-playbook.change-owner.k.empty-input | empty-input | n/a: the new owner is picked from a list of people, and with no one picked there is nothing to send |
| obj-lb-playbook.change-owner.k.deleted-link | deleted-link | conv.deleted-link.r.a-deleted-link-reads-as-deleted |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.change-owner.t.menu-item | screen.playbook-artifact.change-owner | Change owner (not built) | the control does not exist yet, and no code changes the owner | obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu | no |

## 8. Open questions

```question
id: q.obj-lb-playbook-owner-can-change
blocks: [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over, obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights, obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row]
ask: The owner is the person who made the playbook, and nothing can change it. Should a playbook be handed to a new owner, by whom, and what does the old owner keep?
options: [the owner, or an Admin on the Legal team, may hand it over; a history row records it; the old owner keeps no special rights (recommended); never, as today]
recommended: the owner, or an Admin on the Legal team, may hand it over; a history row records it; the old owner keeps no special rights (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner; a history row records it, and the old owner keeps no special rights". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-new-owner-who
blocks: [obj-lb-playbook.change-owner.r.who-may-be-the-new-owner]
ask: Only the Legal team may create a playbook. May a playbook be handed to someone outside the Legal team?
options: [no: the new owner must hold a Legal role (Admin, Senior or Junior), and anyone else is refused (recommended); yes: anyone signed in]
recommended: no: the new owner must hold a Legal role (Admin, Senior or Junior), and anyone else is refused (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "Legal roles only: the new owner must hold a Legal role (Admin, Senior or Junior), and anyone else is refused". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-hand-over-and-the-chat
blocks: [obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over]
ask: A playbook's chat is its owner's. Anyone who may open it may edit the playbook. After a hand-over, may the old owner still edit through the old chat?
options: [no: a hand-over clears the playbook's chat id, the old chat no longer edits the playbook, and the new owner's first Edit with chat starts a new one (recommended); yes: the old chat stays the playbook's, and the old owner may still edit through it]
recommended: no: a hand-over clears the playbook's chat id, the old chat no longer edits the playbook, and the new owner's first Edit with chat starts a new one (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "no, the chat resets: a hand-over clears the playbook's chat id". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-owner-stamp-cannot-be-set
blocks: [obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept]
ask: The owner is the platform's ownerUserId stamp, set when the row is made. If no automation may change it, where is the new owner of a handed-over playbook kept?
options: [first prove whether an automation may set ownerUserId; if it may not, add a stored owner field that every screen and check reads, and copy every row's stamp into it (recommended); hand over by copying the playbook to the new owner and archiving the old one]
recommended: first prove whether an automation may set ownerUserId; if it may not, add a stored owner field that every screen and check reads, and copy every row's stamp into it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: prove first, then decide — pm:answers.md "prove first, then decide: a developer first tests whether an automation may change the platform's owner stamp". dec.2026-11-02.playbook-stored-shape carries it
```
