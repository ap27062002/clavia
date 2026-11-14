---
id: book.answer-legal-counterparty-name-add
kind: generated
title: What happens when someone does this: Put a new counterparty name in the stored list
status: generated
---

# What happens when: Put a new counterparty name in the stored list

Action `legal-counterparty-name.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-counterparty-name/add.md](../part-6-vault/legal-counterparty-name/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`), Clavia (`actor.clavia`).
- **Started from:** the action Make a Repository document from a file that passed its checks; the action Change a document's counterparty; the action Change one field of a request; the action Submit a request.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Four actions set a counterparty name that joins the list: on a Repository document,
legal-repository-document.add and legal-repository-document.set-counterparty; on an Intake request,
legal-activity.legal-intake-update-field and legal-intake-settings.legal-intake-create-request. A
name on Clavia's chat draft joins only when the request is submitted, so
legal-request.legal-intake-update-draft does not start it
(legal-counterparty-name.add.r.a-drafts-name-joins-on-submit). Each hands this action every
counterparty name it saves, matched or not, and this action is the one place that decides whether
the name is new: it reads the stored names and compares
(legal-repository-document.c.names-match, legal-counterparty-name.r.names-only-never-removed). No person
starts it from a screen, and nothing on a screen tells anyone it ran; see
legal-counterparty-name.r.only-the-counterparty-dropdown-shows-it for where the names are seen.
Nothing of this is built yet.

(from [part-6-vault/legal-counterparty-name/add.md](../part-6-vault/legal-counterparty-name/add.md))

## 2. Rules it follows

#### legal-counterparty-name.add.r.a-new-name-is-stored-as-saved · A name no stored name matches is stored as its record holds it
**When** it is handed a name from any starter but a Legal user's typing in the Repository's Counterparty field, and legal-repository-document.c.names-match finds it in no stored row, **the system shall** write one new row holding that name in the exact spelling of the record that first held it, in the same moment that record is saved.
- Status: decided.
- Uses the test [legal-repository-document.c.names-match](../part-6-vault/legal-repository-document/00-about.md) (the two names match): two counterparty names approximately match: they are the same once case, punctuation, extra spaces and a legal-form ending like Ltd or Inc are ignored (which other endings count is q.legal-repository-document-counterparty-fuzzy-score); or they differ by at most 1 letter at any length, or at most 2 letters for names of 8 or more letters; or a fuzzy match, scored as the developers decide, says they are the same (q.legal-repository-document-counterparty-fuzzy-score). When more than one stored name matches, the most used is taken: the one the most Repository documents and Intake requests carry. Used on arrival (legal-repository-document.r.a-read-name-takes-the-matching-name-in-use), never on a name a person types
- Example legal-counterparty-name.add.x.a-new-subsidiary-from-intake: Given the list holds "Alpen Bank AG" and "Birch Labs", and no name like "Orion Freight". When a requester submits an Intake request whose counterparty is "Orion Freight". Then "Orion Freight" is stored in the list; read back: the next day, a Legal user opens the Counterparty dropdown on any Repository document and it offers "Orion Freight".

#### legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored · A name typed in the Repository is stored unless the very same name is
**When** it is handed a name a Legal user typed and saved in a Repository document's Counterparty field (legal-repository-document.set-counterparty), **the system shall** store it as a new name unless a stored name is exactly the same, capitals and leading, trailing and repeated spaces aside; a name that only approximately matches a stored one is stored as a new name, since the person chose to type it rather than pick it.
- Status: decided.
- Example legal-counterparty-name.add.x.a-typed-name-on-a-document: Given the list holds "Birch Labs", and Ravi types "Birch Labs GmbH" into a document's Counterparty field. When the dropdown offers "Birch Labs" as he types, and he presses Enter on what he typed. Then "Birch Labs GmbH" is stored as a new name, though it approximately matches "Birch Labs"; read back: the Counterparty dropdown on another document offers both "Birch Labs" and "Birch Labs GmbH".
- Example legal-counterparty-name.add.x.an-exact-name-is-typed: Given the list holds "Kestrel Ltd". When Ravi types "kestrel  ltd " into a document's Counterparty field and clicks outside the box. Then it is an exact match once capitals and spaces are set aside, so no new name is stored; the document's counterparty is the stored spelling, "Kestrel Ltd"; read back: the Counterparty dropdown offers "Kestrel Ltd" once.

#### legal-counterparty-name.add.r.spaces-around-a-name · Spaces around a name are trimmed before the match
**If** the saved name has spaces at its start or end, or is only spaces, **then the system shall** trim them before it matches and stores, so a name of only spaces is blank and adds nothing.
- Status: decided.
- Example legal-counterparty-name.add.x.trailing-space: Given no stored name is like "Kestrel Ltd". When a document is saved with the counterparty "  Kestrel Ltd ", and another with "   ". Then "Kestrel Ltd" is stored, with no spaces around it; nothing is stored for the name of only spaces.

#### legal-counterparty-name.add.r.a-drafts-name-joins-on-submit · A name on a chat draft request joins the list only when the request is submitted
**When** Clavia's draft request in a chat is given a counterparty name, **the system shall** add nothing to the list until the request is submitted; on submit (legal-intake-settings.legal-intake-create-request) the name joins as for any request, and a draft never submitted adds nothing.
- Status: decided.
- Example legal-counterparty-name.add.x.a-draft-never-sent: Given Priya tells Clavia in a chat that she needs an NDA with "Northwind Traders", a name the list does not hold. When Clavia's draft request is given that counterparty, and Priya never submits it. Then nothing is stored in the list; read back: a Legal user's Counterparty dropdown on a Repository document does not offer "Northwind Traders"; if Priya later submits the request, "Northwind Traders" is stored then.

#### legal-counterparty-name.add.r.two-near-names-at-once · Two near names saved at once store one name
**If** two actions save approximately matching new names at the same moment, **then the system shall** store only the first to reach the list, and the second shall add nothing.
- Status: decided; answered: q.legal-counterparty-name-add-two-at-once.
- Uses the test [legal-repository-document.c.names-match](../part-6-vault/legal-repository-document/00-about.md) (the two names match): two counterparty names approximately match: they are the same once case, punctuation, extra spaces and a legal-form ending like Ltd or Inc are ignored (which other endings count is q.legal-repository-document-counterparty-fuzzy-score); or they differ by at most 1 letter at any length, or at most 2 letters for names of 8 or more letters; or a fuzzy match, scored as the developers decide, says they are the same (q.legal-repository-document-counterparty-fuzzy-score). When more than one stored name matches, the most used is taken: the one the most Repository documents and Intake requests carry. Used on arrival (legal-repository-document.r.a-read-name-takes-the-matching-name-in-use), never on a name a person types
- Example legal-counterparty-name.add.x.acme-twice-in-one-second: Given no stored name is like "Acme Corp". When within one second, a document is added with "Acme Corp" and an Intake request is saved with "ACME Corp.". Then one Acme name is stored, and the other save adds none.

#### legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved · A failed add leaves the document or request saved
**If** storing the name fails or does not answer, **then the system shall** keep the document or request saved with its name, and add the name the next time any record is saved with it.
- Status: decided; answered: q.legal-counterparty-name-add-fails.
- Example legal-counterparty-name.add.x.the-list-does-not-answer: Given a requester submits a request with the counterparty "Orion Freight", a name the list does not hold, and the list does not answer. When the request is saved. Then the request is saved with "Orion Freight", and the requester sees no error; the name is stored the next time a document or request is saved with it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-counterparty-name.history.none](../part-6-vault/legal-counterparty-name/00-about.md): none: adding a name leaves no history, audit, log or activity row; the name row itself is the only trace. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-counterparty-name.add.x.the-list-does-not-answer](../part-6-vault/legal-counterparty-name/add.md). Given a requester submits a request with the counterparty "Orion Freight", a name the list does not hold, and the list does not answer. When the request is saved. Then the request is saved with "Orion Freight", and the requester sees no error; the name is stored the next time a document or request is saved with it.
- **copy**: n/a, a name is never copied.
- **deleted-link**: n/a, it stores only the name and links to no record; a document or request deleted after it saved the name leaves the name in the list (legal-counterparty-name.r.names-only-never-removed).
- **empty-input**: [legal-counterparty-name.r.names-only-never-removed](../part-6-vault/legal-counterparty-name/00-about.md) · The list keeps names only, adds a new one once, and never removes one (decided).
- **outside**: n/a, the name is stored in the app, and nothing is sent out of it.
- **part-done**: [legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved](../part-6-vault/legal-counterparty-name/add.md) · A failed add leaves the document or request saved (decided; answered: q.legal-counterparty-name-add-fails).
- **read-cap**: n/a, the match reads every stored name on the server to compare one name with them, with no row cap, and returns no list to a screen.
- **same-time**: [legal-counterparty-name.add.r.two-near-names-at-once](../part-6-vault/legal-counterparty-name/add.md) · Two near names saved at once store one name (decided; answered: q.legal-counterparty-name-add-two-at-once).
- **time**: n/a, the name is stored in the same moment its record is saved.
- **who-may**: n/a, no person calls it; it runs inside the four actions that start it, each of which checks its own who-may on the server.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-counterparty-name.r.names-only-never-removed](../part-6-vault/legal-counterparty-name/00-about.md) · The list keeps names only, adds a new one once, and never removes one (decided).

## 10. Open questions on the way

- [q.legal-counterparty-name-add-fails](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): A document or request is saved with a new counterparty name, and storing the name in the list fails. What happens? If no answer: the record stays saved with no error shown, and the name is added the next time any record is saved with it.
- [q.legal-counterparty-name-add-from-a-draft](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): Clavia builds a draft request in a chat, and a person may never submit it. Does a counterparty name on such a draft join the stored list? If no answer: yes, at once, since the answer names requests and a draft is one.
- [q.legal-counterparty-name-add-spaces](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): A counterparty name is saved with spaces at its start or end, or is only spaces. What goes in the stored list? If no answer: the spaces at both ends are trimmed before the match, and a name of only spaces is blank and adds nothing.
- [q.legal-counterparty-name-add-two-at-once](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): Two saves at the same moment bring two new names that approximately match each other, such as "Acme Corp" and "ACME Corp.". How many names are stored? If no answer: one: the store refuses a name that matches one written a moment before, and the second adds nothing.
- [q.legal-counterparty-name-add-what-exact-means](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): A typed counterparty name adds no new name only when it is an exact match of a stored one. Is "kestrel ltd" an exact match of "Kestrel Ltd"? If no answer: yes: letter case is ignored, and spaces at the ends are trimmed, nothing else.

See also: [the legal-counterparty-name page](../part-6-vault/legal-counterparty-name/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
