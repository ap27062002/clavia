---
id: legal-repository-document.set-counterparty
kind: action
thing: legal-repository-document
verb: update
title: Set, edit or remove a document's counterparty name
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.counterparty-name-save, screen.repository-details.counterparty-name-input, screen.repository-details.counterparty-remove]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Set, edit or remove a document's counterparty name

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-counterparty.md](../../answers/legal-repository-document-set-counterparty.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user fixes who a document was signed with, on its details page. Counterparty lists each of
the document's names on its own line. Clicking a name opens a box with the name, Cancel and Save, as
a custom text field does; Enter or Save keeps the change. The × beside a name takes it off. A
document with no name reads as the greyed "Set" placeholder every other empty Document Field shows;
clicking it opens an empty box whose Save sets the one name. Since Atlas LB-893
(dec.2026-11-17.one-counterparty-name-by-hand) there is no "Add counterparty": a Legal user never adds
a second name by hand. Each saved change moves Last updated, and the message names the field's new
value: "Counterparty set to <names>.", or "Counterparty cleared." when no name is left. The names are
free text on this document only: nothing is picked from a list and nothing is
matched (dec.2026-11-15.counterparty-is-free-text-on-each-document).

Built in the details page's Counterparty line (fe:clavia/repository/RepositoryCounterparties.tsx "export function CounterpartyNames({"),
saved as the whole list through Update's op `counterparties`
(fe:clavia/repository/RepositoryDocumentPage.tsx "op: 'counterparties', value: '', names"), with one
message pattern for every field save since Atlas LB-874
(fe:clavia/repository/RepositoryDocumentPage.tsx "return names.length ? set('Counterparty', names.join(', ')) : cleared('Counterparty')").

The thing page holds what every Document Field edit shares: Last updated moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a save from an out-of-date
page is refused (legal-repository-document.r.two-people-change-one-document). An emptied box is
legal-repository-document.r.a-blank-counterparty-is-not-a-name. How the list shows several names is
legal-repository-document.r.several-counterparty-names-on-the-list. A changed counterparty never
renames a numbered duplicate (legal-repository-document.add.r.a-number-is-given-once). The change
writes no history row (legal-repository-document.history.none).

Until 2026-11-15 this action picked a name from a company-wide list, or typed one that joined the
list. Those rules are kept below as removed, with "Add counterparty", removed on 2026-11-17.

## 2. Rules

#### legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name · A name changed in its box replaces that one name on Enter or Save
**When** a Legal user clicks one of a document's counterparty names, changes the text in the box that opens and presses Enter or Save, **the system shall** store the new text, with the spaces at each end dropped, in place of that one name, keep the document's other names and their order, close the box, and show "Counterparty set to <names>.", every name the document now holds joined by ", "; Escape, Cancel or a click outside closes the box and keeps the name as it was.

```rule
id: legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: []
states: []
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "lets make it free form (in case there are multiple counterparties, then show all of them in list and eaxh editable free from)"
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Click the name to open a box with Cancel and Save. Enter saves; Escape, Cancel or a click outside drops the change. Same as custom text fields today."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Like custom text (Recommended)"
```



Ours (`ours: yes`): keeping the other names in their order; the request says each name is edited
on its own and is silent on order. Save is off until the text has changed and is not empty, as for custom text
(legal-repository-field.edit.r.save-is-off-until-the-text-changes); an emptied box is
legal-repository-document.r.a-blank-counterparty-is-not-a-name. Dropping the spaces at each end
follows custom text (legal-repository-field.edit.r.spaces-around-a-value).

#### legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set · An empty Counterparty reads "Set", and its box sets the one name
**When** a Legal user clicks the greyed "Set" that a document with no counterparty name shows in Counterparty, types a name in the empty box that opens and presses Enter or Save, **the system shall** store that name, with the spaces at each end dropped, as the document's one counterparty name, close the box and show "Counterparty set to <name>."; Escape, Cancel or a click outside stores nothing. The "Set" is the full word, in the same light text and at the same width as an empty End date.

```rule
id: legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-17.one-counterparty-name-by-hand
questions: [q.legal-repository-document-one-counterparty-name]
examples: [legal-repository-document.set-counterparty.x.orbit-ltd-is-set]
proofs: []
sources:
  - pm:request-2026-11-17-lb-893-one-counterparty-name.md "It should currently be like other fields -> Set placeholder (greyed out), on clicking a free form like how its currently can appear where they can edit and add counterparty"
  - pm:request-2026-11-17-lb-893-one-counterparty-name.md "in light text, the same width and style as an empty End date."
  - pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document"
```

Ours (`ours: yes`): the message "Counterparty set to <name>.", the one pattern every field save shows
since Atlas LB-874 (fe:clavia/repository/RepositoryDocumentPage.tsx "const set = (label: string, value: string) => `${label} set to ${value}.`"),
and dropping the spaces at each end, as for an edited name
(legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name). Built as SetName
(fe:clavia/repository/RepositoryCounterparties.tsx "function SetName({ busy, onSet }"), the same
button look as an empty custom text field.

#### legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand · No "Add counterparty": a second name is never added by hand
**While** a document holds one counterparty name or more, **the system shall** show no "Add counterparty" control, or any other way to add a name, on its details page, so a Legal user never adds a second name by hand; a document that already holds several names, read on arrival or saved before 2026-11-17, keeps every one of them, each with its box and its ×, and nothing is taken off it.

```rule
id: legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand
ears: state
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
status: decided
decision: dec.2026-11-17.one-counterparty-name-by-hand
questions: [q.legal-repository-document-one-counterparty-name]
examples: [legal-repository-document.set-counterparty.x.no-add-beside-acme-corp]
proofs: []
sources:
  - pm:request-2026-11-17-lb-893-one-counterparty-name.md "Even after adding 1 or multiple fields, we should not see the Add Counterparty button at all. For now, we wont be having multiple parties in the Counterparty field."
  - pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document"
```

Ours (`ours: yes`): keeping, unchanged, the several names a document already holds. The answer says
no button, not that stored names go: taking names off would delete data, a one-way door nobody
decided. Whether the extractor still keeps several names read on arrival is in
prd-work/findings/part-6-vault.md (F-2026-11-17-893001), not changed here (legal-repository-document.r.read-counterparty-names-are-kept-as-read).

#### legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name · "Add counterparty" adds one name at the end
**When** a Legal user clicks "Add counterparty", types a name in the empty box that opens and presses Enter or Save, **the system shall** add that name, with the spaces at each end dropped, after the document's other names, close the box and show "Counterparty updated."; Escape, Cancel or a click outside adds nothing.

```rule
id: legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated]
cases: [empty-input]
states: []
status: removed
decision: dec.2026-11-17.one-counterparty-name-by-hand
questions: [q.legal-repository-document-one-counterparty-name]
examples: []
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×, plus an 'Add counterparty' link."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Edit, add, remove (Recommended)"
```

Removed on 2026-11-17 (dec.2026-11-17.one-counterparty-name-by-hand): pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document".
An empty document's box is now legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set.

Ours, before removal: adding at the end, after the other names, and the message "Counterparty
updated." for an add; the request names the link, not where the name goes or what shows. A name
typed twice on one document is stored twice, since nothing compares names (ours, from the card's
"No matching to earlier names").

#### legal-repository-document.set-counterparty.r.the-cross-removes-that-name · The × beside a name takes that name off at once
**When** a Legal user presses the × beside one of a document's counterparty names, **the system shall** take that name off the document at once, keep the other names, and show "Counterparty set to <names left>."; when it was the last name, the document is left with no counterparty name and the message is "Counterparty cleared."

```rule
id: legal-repository-document.set-counterparty.r.the-cross-removes-that-name
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.f.last-updated]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.set-counterparty.x.the-last-name-is-removed]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×, plus an 'Add counterparty' link. The list may end up empty."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Edit, add, remove (Recommended)"
```

Ours (`ours: yes`): the name goes at once, with no confirm and no Undo, as a field dropdown saves at
once (legal-repository-document.r.a-field-dropdown-saves-at-once); and the message, the one
pattern of every field save since Atlas LB-874. The request names the ×, not how it confirms. A document with no name shows Counterparty
blank, and grouped by Counterparty sits under "No counterparty"
(legal-repository-document.r.one-level-of-grouping).

Removed on 2026-11-15 (dec.2026-11-15.counterparty-is-free-text-on-each-document): the three rules below picked a name from the company-wide list and
handed every saved name to it.

#### legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty · A name picked from the list becomes the document's counterparty
**When** a Legal user picks a name other than the current one in the Counterparty dropdown, **the system shall** store that name as the document's counterparty, so the list's Counterparty cell, its Counterparty chip and its Counterparty groups show the document under the new name from their next read.

```rule
id: legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty
ears: event
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each counterparty stands alone: filtering, grouping and the details-page dropdown all use the legal entity."
  - pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows"
```

#### legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list · Every saved counterparty is handed to the name list
**When** a counterparty is saved on a document, picked or typed, **the system shall** start legal-counterparty-name.add with it, and leave to that action alone whether the name is new to the list.

```rule
id: legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
ears: event
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
  - pm:request-2026-11-12-repository.md "Store names only"
```

#### legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time · The Counterparty dropdown reads 25 names at a time
**The system shall** read the Counterparty dropdown's names 25 at a time as the person scrolls, and narrow them on the server as the person types, so no name past the first 25 is out of reach.

```rule
id: legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time
ears: ubiquitous
uses: [legal-counterparty-name.f.name]
cases: [read-cap]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-counterparty-dropdown-read-cap]
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:answers.md "25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does"
```

## 3. Examples

```example
id: legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh
rules: [legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name]
case: happy path
states: []
given:
  - "Acme MSA" holds Acme Corp, and it is the only document with that name; "Acme NDA" holds Acme GmbH
when: Ana, a Legal Senior, clicks Acme Corp on "Acme MSA", changes it to "  Acme GmbH " and presses Enter
then:
  - the box closes and "Counterparty set to Acme GmbH." shows
  - Last updated moves to now
  - read back: Ana goes back to the list; the Counterparty chip offers Acme GmbH counting 2 and no Acme Corp; grouped by Counterparty, both documents sit under Acme GmbH
proof: none
```

```example
id: legal-repository-document.set-counterparty.x.orbit-ltd-is-set
rules: [legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set]
case: empty-input
states: []
given:
  - "Notice to Orbit" holds no counterparty name; its End date is blank too
when: Meera, a Legal Admin, opens it; clicks the greyed "Set" in Counterparty and presses Escape; clicks it again, types "  Orbit Ltd " and presses Enter
then:
  - before the click, Counterparty reads "Set" in full, in the same light text and at the same width as End date's "Set"
  - after Escape nothing is stored and "Set" shows again
  - after Enter the box closes, "Counterparty set to Orbit Ltd." shows, and Counterparty reads Orbit Ltd with its × and no "Add counterparty"
  - read back: Meera reloads the page and sees Orbit Ltd; on the list its Counterparty cell reads Orbit Ltd
proof: none
```

```example
id: legal-repository-document.set-counterparty.x.no-add-beside-acme-corp
rules: [legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand]
case: happy path
states: []
given:
  - "Acme MSA" holds Acme Corp; "Tri-Party MSA" holds Acme Corp and Beta LLC, read on arrival
when: Raj, a Legal Junior, opens "Acme MSA", then "Tri-Party MSA"
then:
  - on "Acme MSA", Counterparty shows Acme Corp with its × and no "Add counterparty"
  - on "Tri-Party MSA", Counterparty shows Acme Corp and Beta LLC on two lines, each with its ×, and no "Add counterparty"
  - read back: on the list the Counterparty cell of "Tri-Party MSA" still reads "Acme Corp +1"
proof: none
```

```example
id: legal-repository-document.set-counterparty.x.the-last-name-is-removed
rules: [legal-repository-document.set-counterparty.r.the-cross-removes-that-name]
case: empty-input
states: []
given:
  - "Notice to Orbit" holds Orbit Ltd only
when: Meera, a Legal Admin, presses the × beside Orbit Ltd
then:
  - the document holds no counterparty name, and "Counterparty cleared." shows
  - Counterparty shows the greyed "Set" placeholder, and no "Add counterparty"
  - read back: on the list its Counterparty cell is blank, and grouped by Counterparty it sits under "No counterparty"
proof: none
```

## 4. Ripple
None: the counterparty names are held as words on the one document, not as links, so the change
reaches no other record.

## 5. People part way through
None: a counterparty is no state anybody waits in, and a document has no part-way state that its
counterparty moves (legal-repository-document, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-counterparty.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-counterparty.k.copy | copy | n/a: changing a counterparty copies nothing; the name is held on the one document |
| legal-repository-document.set-counterparty.k.outside | outside | n/a: the name is saved inside the app and sent nowhere |
| legal-repository-document.set-counterparty.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.set-counterparty.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-counterparty.k.time | time | n/a: a name is saved the moment Enter, Save or × is pressed; nothing about it depends on a date |
| legal-repository-document.set-counterparty.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-counterparty.k.empty-input | empty-input | legal-repository-document.r.a-blank-counterparty-is-not-a-name |
| legal-repository-document.set-counterparty.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.set-counterparty.k.part-done | part-done | n/a: one save writes the names and Last updated in one write of the document row, as a custom field's does (legal-repository-field.edit.r.the-value-and-last-updated-save-together) |
| legal-repository-document.set-counterparty.k.call-fails | call-fails | legal-repository-field.edit.x.the-write-fails |
| legal-repository-document.set-counterparty.k.read-cap | read-cap | n/a: it reads the one document row it changes; there is no list of names to read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-counterparty.t.set-to | screen.repository-details.counterparty-name-save | Counterparty set to <names>. | that one name is replaced and Last updated moves; the document's other names stay, and the message names every name it now holds, joined by ", " | legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | yes |
| legal-repository-document.set-counterparty.t.set | screen.repository-details.counterparty-name-save | Counterparty set to <name>. | the one name is set on a document that had none, and Last updated moves | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | yes |
| legal-repository-document.set-counterparty.t.removed | screen.repository-details.counterparty-remove | Counterparty set to <names left>. / Counterparty cleared. | that name is taken off and Last updated moves; the message names the names left, or says cleared when none is left | legal-repository-document.set-counterparty.r.the-cross-removes-that-name | yes |
| legal-repository-document.set-counterparty.t.set-link | screen.repository-details.counterparty-set | Set | opens an empty box; nothing is saved until Enter or Save | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | yes |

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
hold several Counterparty names. The three questions below asked how the list screen, the matching
on arrival and a group's .zip file names treat that; all three are answered.

```question
id: q.legal-repository-document-several-counterparty-names-filters-and-groups
blocks: [legal-repository-document.r.several-counterparty-names-on-the-list]
ask: A document can now hold several Counterparty names (Atlas LB-788). When the Counterparty filter chip, the Counterparty search, or grouping by Counterparty is used, does a document with several names match or group under every one of them, or only its first name?
options: [match or group under every one of its names; match or group under its first name only]
recommended: match or group under every one of its names
default_if_no_answer: match or group under every one of its names
door: two-way
level: edge
who: [product]
status: answered
answer: match or group under every one of its names — pm:request-2026-11-15-repository-counterparty-free-text.md "Under every name (Recommended)" (dec.2026-11-15.counterparty-is-free-text-on-each-document)
```

```question
id: q.legal-repository-document-several-counterparty-names-matching-on-arrival
blocks: [legal-repository-document.r.read-counterparty-names-are-kept-as-read, legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, legal-repository-document.set-counterparty.r.the-cross-removes-that-name]
ask: On arrival, a document's counterparty names are each matched to the stored list the same way a single name was (the approximate match, since removed), one match per name read. Is that right for several names, and can a Legal user add or remove one of several names by hand on the details page the same way Counterparty is set today?
options: [yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page; names are matched and edited together, as one typed list]
recommended: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page
default_if_no_answer: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page
door: two-way
level: main
who: [product]
status: answered
answer: names are not matched at all; each name read is kept as read, and a Legal user edits, adds or removes one name at a time — pm:request-2026-11-15-repository-counterparty-free-text.md "Remove it (Recommended)", pm:request-2026-11-15-repository-counterparty-free-text.md "Edit, add, remove (Recommended)" (dec.2026-11-15.counterparty-is-free-text-on-each-document). Superseded in part on 2026-11-17 by dec.2026-11-17.one-counterparty-name-by-hand: a Legal user no longer adds a name by hand; editing and removing stay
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

Since Atlas LB-893 (dec.2026-11-17.one-counterparty-name-by-hand), a Legal user keeps one name by
hand; the question below asked it, and is answered.

```question
id: q.legal-repository-document-one-counterparty-name
blocks: [legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name]
ask: On a document's details page, may a Legal user add a second counterparty name with "Add counterparty", and how does an empty Counterparty look?
options: [no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name; keep Add counterparty under the names to add one more]
recommended: no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name
default_if_no_answer: no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name
door: two-way
level: main
who: [product]
status: answered
answer: no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name — pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document" (dec.2026-11-17.one-counterparty-name-by-hand)
```
