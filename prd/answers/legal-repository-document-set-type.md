---
id: book.answer-legal-repository-document-set-type
kind: generated
title: What happens when someone does this: Change a document's type
status: generated
---

# What happens when: Change a document's type

Action `legal-repository-document.set-type`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-type.md](../part-6-vault/legal-repository-document/set-type.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work, Order Form, Notice of Non-renewal or Other" on Document details page (ours: the Type dropdown, the eight values, the current one ticked).
- **Where the code starts it:** `screen.repository-details.type-option`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-6-vault/legal-repository-document/set-type.md](../part-6-vault/legal-repository-document/set-type.md))

## 2. Rules it follows

#### legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types · The Type dropdown offers the seven types and Other
**The system shall** offer, in the Type dropdown, exactly the eight types of kinds-legal-repository-type.md, each by its full name (Mutual Non-Disclosure Agreement, not Mutual NDA), in that list's order with Other last, the current one ticked, and nothing else: no template, and no empty choice.
- Status: decided; answered: q.legal-repository-type-label-short-or-long.
- Example legal-repository-document.set-type.x.other-becomes-dpa: Given the matcher could not place "Kestrel data terms" with confidence, so its type is Other. When Meera, a Legal Admin, opens its Type dropdown. Then it offers Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work, Order Form, Notice of Non-renewal, then Other, ticked; there is no blank choice; she picks Data Processing Agreement; the dropdown closes and the message reads "Type set to Data Processing Agreement by Meera Rao."; read back: Meera goes back to the list; the row shows Type Data Processing Agreement, the Type chip counts it under Data Processing Agreement and one fewer under Other, and grouped by Type it sits under Data Processing Agreement.

#### legal-repository-document.set-type.r.a-picked-type-is-saved · A type picked by hand is saved and stays
**When** a Legal user picks a type other than the current one, **the system shall** store it as the document's type, and keep it: no later match, and no type added later, changes it.
- Status: decided.
- Example legal-repository-document.set-type.x.other-becomes-dpa: Given the matcher could not place "Kestrel data terms" with confidence, so its type is Other. When Meera, a Legal Admin, opens its Type dropdown. Then it offers Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work, Order Form, Notice of Non-renewal, then Other, ticked; there is no blank choice; she picks Data Processing Agreement; the dropdown closes and the message reads "Type set to Data Processing Agreement by Meera Rao."; read back: Meera goes back to the list; the row shows Type Data Processing Agreement, the Type chip counts it under Data Processing Agreement and one fewer under Other, and grouped by Type it sits under Data Processing Agreement.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, changing a type copies nothing; the value is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types](../part-6-vault/legal-repository-document/set-type.md) · The Type dropdown offers the seven types and Other (decided; answered: q.legal-repository-type-label-short-or-long).
- **outside**: n/a, the type is saved inside the app and sent nowhere.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the type is saved the moment it is picked; nothing about it depends on a date.
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-details.type-option shows: Type set to <value> by <person>.. What really happens: the document's type is the picked one of the eight, and Last updated moves (rule [legal-repository-document.set-type.r.a-picked-type-is-saved](../part-6-vault/legal-repository-document/set-type.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-type-label-short-or-long](../part-6-vault/kinds-legal-repository-type.md) (two-way door, answered): The Type filter, column and Details picker show the short labels (Mutual NDA, MSA, DPA, SoW); the design shows the full names. Should the type labels be long for both the Repository and Templates, or stay short? If no answer: short for both, as today.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
