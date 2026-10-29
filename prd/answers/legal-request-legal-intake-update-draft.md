---
id: book.answer-legal-request-legal-intake-update-draft
kind: generated
title: What happens when someone does this: Make and fill the assistant's draft request in a chat
status: generated
---

# What happens when: Make and fill the assistant's draft request in a chat

Action `legal-request.legal-intake-update-draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/legal-intake-update-draft.md](../part-4-requests/legal-request/legal-intake-update-draft.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** Clavia (agent).
- **Where the code starts it:** `actor.clavia`.
- **Its own rules:** 3 (1 decided, 2 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-request.l.draft-case → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Intake | Update Draft` is the assistant's update_draft tool. On its first call in a chat it makes a draft request; on every call it stores what the assistant learned, with where each fact came from, works out what is still missing for the type, and names the chat after the request. Clavia starts it, not a screen control. A draft goes to legal through legal-intake-settings.legal-intake-create-request.

It writes no thread line. It replaced the retired check-details page under chg.2026-10-29.intake-moves-to-legal-objects, because working out what is missing now happens here.

(from [part-4-requests/legal-request/legal-intake-update-draft.md](../part-4-requests/legal-request/legal-intake-update-draft.md))

## 2. Rules it follows

#### legal-request.legal-intake-update-draft.r.one-draft-per-chat · The first call makes one draft for the chat
**When** the assistant first stores a fact in a chat that has no draft, **the system shall** make a draft request for that chat, from the signed-in person, with the source chat and only the type missing; **if** no chat is given, **then it shall** refuse.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.ana-starts-a-chat: Given Ana opens the assistant and asks for an NDA with Birch Labs. When the assistant stores the type NDA and the counterparty Birch Labs. Then one draft is made for the chat, from Ana, with the source chat; its title becomes Birch Labs — NDA, and each fact records that it came from the chat; the missing list is what the NDA's details still lack, and the draft is ready when nothing on it blocks.

#### legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing · Each call stores the facts it is given and works out what is missing
**When** facts are stored, **the system shall** keep only the fields it knows, refuse a value it cannot read, record where each fact came from, and set the missing list and whether the draft is ready from the type's details in the settings row, or the built-in list when the row names none; **if** the draft has already gone to legal, **then it shall** refuse.
- Status: today.
- Example legal-request.legal-intake-update-draft.x.ana-starts-a-chat: Given Ana opens the assistant and asks for an NDA with Birch Labs. When the assistant stores the type NDA and the counterparty Birch Labs. Then one draft is made for the chat, from Ana, with the source chat; its title becomes Birch Labs — NDA, and each fact records that it came from the chat; the missing list is what the NDA's details still lack, and the draft is ready when nothing on it blocks.

#### legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list · A check that could check nothing leaves the stored list alone
**If** the request's type has no list of details, or the settings cannot be read, **then the system shall** leave the stored missing list as it found it and say that nothing was checked. Today a type with no list stores an empty missing list, which reads as nothing outstanding.
- Status: decided.
- Example legal-request.legal-intake-update-draft.x.nothing-could-be-checked: Given a draft has two details stored as missing, and its type has no list of details. When the assistant stores another fact. Then the two details are still stored as missing; the assistant is told nothing was checked, which is not the same as nothing missing.

## 3. What happens to linked things

### Links this action changes

- **legal-request.l.draft-case** (legal-request → n/a: a chat case, stored in `service_hub_case`, which this app does not define; see the Not written table on part-0-front/features.md): **keep**. The chat case is kept, and its subject is set to the draft's title.
  - Rule [legal-request.legal-intake-update-draft.r.one-draft-per-chat](../part-4-requests/legal-request/legal-intake-update-draft.md) · The first call makes one draft for the chat (its words are above).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. The templates named are stored on the draft and are not changed.
  - Rule [legal-request.legal-intake-update-draft.r.stores-the-facts-and-what-is-missing](../part-4-requests/legal-request/legal-intake-update-draft.md) · Each call stores the facts it is given and works out what is missing (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, no automation copies a draft.
- **outside**: [legal-request.legal-intake-update-draft.x.ana-starts-a-chat](../part-4-requests/legal-request/legal-intake-update-draft.md). Given Ana opens the assistant and asks for an NDA with Birch Labs. When the assistant stores the type NDA and the counterparty Birch Labs. Then one draft is made for the chat, from Ana, with the source chat; its title becomes Birch Labs — NDA, and each fact records that it came from the chat; the missing list is what the NDA's details still lack, and the draft is ready when nothing on it blocks.
- **part-done**: [q.legal-request-update-draft-same-time](../part-4-requests/legal-request/legal-intake-update-draft.md). Open question: `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then names the chat after it, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to name the chat leaves the chat with an old name. What should happen?
- **same-time**: [q.legal-request-update-draft-same-time](../part-4-requests/legal-request/legal-intake-update-draft.md). Open question: `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then names the chat after it, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to name the chat leaves the chat with an old name. What should happen?
- **time**: n/a, a fact is stored at once and nothing about a draft falls due.
- **who-may**: [q.legal-request-update-draft-who-may](../part-4-requests/legal-request/legal-intake-update-draft.md). Open question: `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. Who may change a draft request?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-update-draft-who-may](../part-4-requests/legal-request/legal-intake-update-draft.md) (one-way door, open): `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. Who may change a draft request? If no answer: wait.
- [q.legal-request-update-draft-same-time](../part-4-requests/legal-request/legal-intake-update-draft.md) (two-way door, open): `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then names the chat after it, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to name the chat leaves the chat with an old name. What should happen? If no answer: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
