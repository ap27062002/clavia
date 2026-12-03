---
id: legal-repository-document.set-type
kind: action
thing: legal-repository-document
verb: update
title: Change a document's type
feature: feat.repository-details.scope.document-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.type-option]
started_by: []
touches: []
writes_fields: [legal-repository-document.f.type, legal-repository-document.f.last-updated]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Change a document's type

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-set-type.md](../../answers/legal-repository-document-set-type.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user corrects what kind of document it is, by picking another of the eight types in the
Type field of its details page: the seven fixed ones or Other. The document's type changes and Last updated moves. Nothing of
this is built yet (`ours: no-code-yet`).

The eight values are the closed list kinds-legal-repository-type.md. The type matcher sets a type
once, on arrival (legal-repository-document.r.type-is-matched-once-at-50-percent); a type picked by
hand is never matched again. What every Document Field edit shares is on the thing page:
legal-repository-document.r.a-field-dropdown-saves-at-once,
legal-repository-document.r.last-updated-moves-on-every-change and
legal-repository-document.r.two-people-change-one-document. A changed type never renames a numbered
duplicate (legal-repository-document.add.r.a-number-is-given-once). The change writes no history
row (legal-repository-document.history.none).

The request's details-page table says every Legal role may edit Type, by a dropdown; since LB-789 that is every Editor of the document (legal-repository-document.r.viewer-and-editor). Types the
company sets in settings are planned for later (feat.repository-details.scope.type-settings).

## 2. Rules

#### legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types · The Type dropdown offers the seven types and Other
**The system shall** offer, in the Type dropdown, exactly the eight types of kinds-legal-repository-type.md, each by its full name (Mutual Non-Disclosure Agreement, not Mutual NDA), in that list's order with Other last, the current one ticked, and nothing else: no template, and no empty choice.

```rule
id: legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types
ears: ubiquitous
uses: [legal-repository-document.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-12.type-is-one-of-seven-or-other
questions: [q.legal-repository-type-label-short-or-long]
examples: [legal-repository-document.set-type.x.other-becomes-dpa]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal."
  - pm:request-2026-11-12-repository.md "otherwise just mention 'Other'"
  - pm:request-2026-11-12-repository.md "It becomes 'Other'"
  - pm:answers.md "long for both"
```

So Other can be picked by hand like any type, and a document's type can never be emptied.

#### legal-repository-document.set-type.r.a-picked-type-is-saved · A type picked by hand is saved and stays
**When** a Legal user picks a type other than the current one, **the system shall** store it as the document's type, and keep it: no later match, and no type added later, changes it.

```rule
id: legal-repository-document.set-type.r.a-picked-type-is-saved
ears: event
uses: [legal-repository-document.f.type, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.set-type.x.other-becomes-dpa]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows"
  - pm:request-2026-11-12-repository.md "Documents are matched once, when they arrive."
  - pm:request-2026-11-12-repository.md "its fields on the left (some editable)"
```



## 3. Examples

```example
id: legal-repository-document.set-type.x.other-becomes-dpa
rules: [legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, legal-repository-document.set-type.r.a-picked-type-is-saved]
case: happy path
states: []
given:
  - the matcher could not place "Kestrel data terms" with confidence, so its type is Other
when: Meera, a Legal Admin, opens its Type dropdown
then:
  - it offers Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work, Order Form, Notice of Non-renewal, then Other, ticked; there is no blank choice
  - she picks Data Processing Agreement; the dropdown closes and the message reads "Type set to Data Processing Agreement by Meera Rao."
  - read back: Meera goes back to the list; the row shows Type Data Processing Agreement, the Type chip counts it under Data Processing Agreement and one fewer under Other, and grouped by Type it sits under Data Processing Agreement
proof: none
```

## 4. Ripple
None: the type is a fixed value held on the document, not a link, so the change reaches no other
record.

## 5. People part way through
None: a type is no state anybody waits in, and a document has no part-way state that its type
moves (legal-repository-document, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.set-type.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-type.k.copy | copy | n/a: changing a type copies nothing; the value is held on the one document |
| legal-repository-document.set-type.k.outside | outside | n/a: the type is saved inside the app and sent nowhere |
| legal-repository-document.set-type.k.who-may | who-may | legal-repository-document.r.viewer-and-editor |
| legal-repository-document.set-type.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.set-type.k.time | time | n/a: the type is saved the moment it is picked; nothing about it depends on a date |
| legal-repository-document.set-type.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-document.set-type.k.empty-input | empty-input | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types |
| legal-repository-document.set-type.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-type.t.set-to | screen.repository-details.type-option | Type set to <value> by <person>. | the document's type is the picked one of the eight, and Last updated moves | legal-repository-document.set-type.r.a-picked-type-is-saved | n/a: no code yet |

## 8. Open questions
None: the eight types are fixed by the card answer, and every other case is a rule on the thing
page.
