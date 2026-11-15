---
id: legal-repository-document.set-counterparty
kind: action
thing: legal-repository-document
verb: update
title: Change a document's counterparty
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.counterparty-option, screen.repository-details.counterparty-input]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-counterparty-name]
ours: no-code-yet
status: draft
old_ids: []
---

# Change a document's counterparty

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-counterparty.md](../../answers/legal-repository-document-set-counterparty.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user fixes who a document was signed with: in the Counterparty field of its details page,
they pick another name from the company's list of counterparty names, or types a name and saves it. The document's counterparty
changes and Last updated moves. Every saved name, picked or typed, goes to
legal-counterparty-name.add, which alone decides whether it is new. Nothing of this is built yet (`ours: no-code-yet`).

The thing page holds what every Document Field edit shares: the dropdown saves at once
(legal-repository-document.r.a-field-dropdown-saves-at-once), Last updated moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a save from an out-of-date
page is refused (legal-repository-document.r.two-people-change-one-document). The names the
dropdown offers are legal-repository-document.r.the-counterparty-list-is-the-names-in-use; a typed
name is legal-repository-document.r.a-typed-name-joins-the-list, a typed name near one in use is
legal-repository-document.r.a-typed-name-near-one-in-use, and an emptied field is
legal-repository-document.r.a-blank-counterparty-is-not-a-name. A changed counterparty never
renames a numbered duplicate (legal-repository-document.add.r.a-number-is-given-once). The change
writes no history row (legal-repository-document.history.none).

## 2. Rules

#### legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty · A name picked from the list becomes the document's counterparty
**When** a Legal user picks a name other than the current one in the Counterparty dropdown, **the system shall** store that name as the document's counterparty, so the list's Counterparty cell, its Counterparty chip and its Counterparty groups show the document under the new name from their next read.

```rule
id: legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty
ears: event
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each counterparty stands alone: filtering, grouping and the details-page dropdown all use the legal entity."
  - pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows"
```

A name no document holds any more leaves the Counterparty chip, which lists only values in use
(legal-repository-document.r.a-chip-offers-only-values-in-use), and stays in the dropdown.

#### legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list · Every saved counterparty is handed to the name list
**When** a counterparty is saved on a document, picked or typed, **the system shall** start legal-counterparty-name.add with it, and leave to that action alone whether the name is new to the list.

```rule
id: legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
ears: event
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.set-counterparty.x.a-typed-subsidiary-reaches-the-name-list]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
  - pm:request-2026-11-12-repository.md "Store names only"
```

A picked name is already stored, so the action finds it and adds nothing.

#### legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time · The Counterparty dropdown reads 25 names at a time
**The system shall** read the Counterparty dropdown's names 25 at a time as the person scrolls, and narrow them on the server as the person types, so no name past the first 25 is out of reach.

```rule
id: legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time
ears: ubiquitous
uses: [legal-counterparty-name.f.name]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-counterparty-dropdown-read-cap]
examples: [legal-repository-document.set-counterparty.x.the-300th-name]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:answers.md "25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does"
```

## 3. Examples

```example
id: legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh
rules: [legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty]
case: happy path
states: []
given:
  - "Acme MSA" has counterparty Acme Corp, and it is the only document with that name
  - the stored list holds Acme Corp and Acme GmbH
when: Ana, a Legal Senior, opens the Counterparty dropdown on "Acme MSA" and picks Acme GmbH
then:
  - the dropdown closes and the message reads "Counterparty set to Acme GmbH by Ana Silva."
  - Last updated moves to now
  - read back: Ana goes back to the list, opens the Counterparty chip, and sees Acme GmbH and no Acme Corp; grouped by Counterparty, "Acme MSA" sits under Acme GmbH; reopening "Acme MSA" shows Counterparty Acme GmbH, and its Counterparty dropdown still offers Acme Corp
proof: none
```

```example
id: legal-repository-document.set-counterparty.x.a-typed-subsidiary-reaches-the-name-list
rules: [legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list]
case: happy path
states: []
given:
  - the stored list holds no name like Birch Labs Ireland Ltd
when: Raj, a Legal Junior, types Birch Labs Ireland Ltd in the Counterparty box of "Birch Labs NDA" and presses Enter
then:
  - the document's counterparty is Birch Labs Ireland Ltd, and the name is handed to legal-counterparty-name.add, which stores it
  - read back: Raj opens "Orbit SOW" and its Counterparty dropdown offers Birch Labs Ireland Ltd
proof: none
```

```example
id: legal-repository-document.set-counterparty.x.the-300th-name
rules: [legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time]
case: read-cap
states: []
given:
  - the stored list holds 300 names, and Zephyr Holdings is the last A to Z
when: Ana opens the Counterparty dropdown, then types zeph
then:
  - the dropdown first shows 25 names, and more come as she scrolls
  - after she types, the server narrows the names and Zephyr Holdings is offered
  - read back: Ana picks it, and reopening the document shows Counterparty Zephyr Holdings
proof: none
```

## 4. Ripple
None: the counterparty is held as a name, not a link, so the change reaches no other record. The
stored list is fed by legal-counterparty-name.add, whose own page holds what it writes.

## 5. People part way through
None: a counterparty is no state anybody waits in, and a document has no part-way state that its
counterparty moves (legal-repository-document, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-counterparty.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-counterparty.k.copy | copy | n/a: changing a counterparty copies nothing; the name is held on the one document |
| legal-repository-document.set-counterparty.k.outside | outside | n/a: the name is saved inside the app and sent nowhere |
| legal-repository-document.set-counterparty.k.who-may | who-may | legal-repository-document.r.only-legal-roles-use-the-repository |
| legal-repository-document.set-counterparty.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-counterparty.k.time | time | n/a: the name is saved the moment it is picked or typed and saved; nothing about it depends on a date |
| legal-repository-document.set-counterparty.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-counterparty.k.empty-input | empty-input | legal-repository-document.r.a-blank-counterparty-is-not-a-name |
| legal-repository-document.set-counterparty.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.set-counterparty.k.part-done | part-done | legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved |
| legal-repository-document.set-counterparty.k.call-fails | call-fails | legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved |
| legal-repository-document.set-counterparty.k.read-cap | read-cap | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-counterparty.t.set-to | screen.repository-details.counterparty-option | Counterparty set to <value> by <person>. | the document's counterparty is the new name and Last updated moves; a typed name new to the list is stored for every document's dropdown | legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-repository-document-counterparty-dropdown-read-cap
blocks: [legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time]
ask: The stored counterparty list only grows, since no name is ever removed. How many names does the Counterparty dropdown read at once, and how does a person reach the rest?
options: [25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does; every name in one read, narrowed in the browser; the first 100 names, and typing searches the rest]
recommended: 25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does
default_if_no_answer: 25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does
door: two-way
level: edge
who: [engineering]
status: answered
answer: 25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does — pm:answers.md "25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does". Decided by Sujal Aggarwal, 2026-11-14
```

It is recommended because the switcher on the same page already reads that way
(pm:request-2026-11-12-repository.md "25 at a time as it scrolls, search on the server"), and one
read of a list that never shrinks would grow without end.

Since Atlas LB-788 (dec.2026-11-14.a-document-may-hold-several-counterparty-names), a document may
hold several Counterparty names. How the list screen, the matching on arrival and a group's .zip
file names treat that are open.

```question
id: q.legal-repository-document-several-counterparty-names-filters-and-groups
blocks: [legal-repository-document.r.the-counterparty-list-is-the-names-in-use, legal-repository-document.r.chips-or-within-and-and-across, legal-repository-document.r.one-level-of-grouping]
ask: A document can now hold several Counterparty names (Atlas LB-788). When the Counterparty filter chip, the Counterparty search, or grouping by Counterparty is used, does a document with several names match or group under every one of them, or only its first name?
options: [match or group under every one of its names; match or group under its first name only]
recommended: match or group under every one of its names
default_if_no_answer: match or group under every one of its names
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-repository-document-several-counterparty-names-matching-on-arrival
blocks: [legal-repository-document.r.a-read-name-takes-the-matching-name-in-use, legal-repository-document.r.a-typed-name-joins-the-list]
ask: On arrival, a document's counterparty names are each matched to the stored list the same way a single name was (legal-repository-document.c.names-match), one match per name read. Is that right for several names, and can a Legal user add or remove one of several names by hand on the details page the same way Counterparty is set today?
options: [yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page; names are matched and edited together, as one typed list]
recommended: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page
default_if_no_answer: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.legal-repository-document-several-counterparty-names-zip-names
blocks: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]
ask: A group's .zip download names each file, and a group can be grouped by Counterparty. For a document with several Counterparty names, which name does a .zip grouped by Counterparty file it under, and does the file name itself show more than one name?
options: [filed under every one of its names, once per name, with the file name unchanged; filed under its first name only, with the file name unchanged; filed under every name, with every name joined into the file name]
recommended: filed under every one of its names, once per name, with the file name unchanged
default_if_no_answer: filed under every one of its names, once per name, with the file name unchanged
door: two-way
level: edge
who: [product]
status: answered
answer: filed under every one of its names, once per name, with the file name unchanged (dec.2026-11-15.repository-download-group-zip-several-counterparty-names)
```
