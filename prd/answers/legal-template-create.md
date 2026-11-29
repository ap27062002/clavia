---
id: book.answer-legal-template-create
kind: generated
title: What happens when someone does this: Add a template to the library
status: generated
---

# What happens when: Add a template to the library

Action `legal-template.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/create.md](../part-3-templates/legal-template/create.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.templates-list.new-template`.
- **Its own rules:** 3 (3 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

**Removed on 2026-11-26.** A template is no longer made with a New Template dialog that names a title,
a kind and a request type. New Template opens a menu of three ways, each with Clavia:
legal-template.start-describing, legal-template.start-uploading and legal-template.start-extracting, and any Legal role may use
them (legal-template.c.may-create). The four kinds are replaced by the contract types
(dec.2026-11-26.templates-use-the-contract-types), the live switch by the statuses
(dec.2026-11-26.owner-or-legal-admin-publishes), and a key is still made once for each new template
(legal-template.f.key). The page and its rules are kept for the record.

What follows is the page as it stood before.

Not built yet (`ours: no-code-yet`). A legal admin presses New Template and names a title, a kind
and the request type it is for. The row is written not live: it is a draft until
[update](../part-3-templates/legal-template/update.md)'s approve verb says otherwise, the same two-step shape `legal-document`'s
Delete confirms before it runs rather than undoing after — approved before it is offered, not
offered then withdrawn.

(from [part-3-templates/legal-template/create.md](../part-3-templates/legal-template/create.md))

## 2. Rules it follows

#### legal-template.create.r.a-new-template-starts-not-live · A new template starts not live
**When** a legal admin creates a template, **the system shall** write it with `live` false and a key generated from the title, and **shall** leave `blocks` and `field-list` empty until the admin fills them on the template's own edit screen.
- Status: removed.
- Example legal-template.create.x.a-new-template-starts-as-a-draft: Given Grace, a legal admin, presses New Template. When she names it "Mutual NDA v2" and picks Agreement and NDA. Then a row is written with key mutual-nda-v2, live false, and empty blocks and field-list; no reader offers it yet, because every reader filters on live.

#### legal-template.create.r.a-key-already-in-use-is-refused · A key already in use is refused
**If** the key generated from the title matches a key already on the object, **the system shall** refuse and ask for a different title, since `legal-template.f.key` is the object's own unique key.
- Status: removed.
- Example legal-template.create.x.a-duplicate-title-is-refused: Given a template already exists with key mutual-nda. When Grace tries to create another one titled "Mutual NDA". Then the create is refused, naming the key already in use.

#### legal-template.create.r.who-may · Only a legal admin may create a template
**The system shall** offer New Template to a legal admin only, the one role the PM's own answer named.
- Status: removed; answered: q.legal-template-create-who-else-may.
- Example legal-template.create.x.a-lawyer-does-not-see-the-control: Given Ana is a lawyer, not a legal admin. When Ana opens the Templates screen. Then she sees the library, but no New Template control on it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

It edits a list that people walk through (kind.legal-template-kind). Each kind with an outside effect has its row in section 4.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, a create starts a new row; there is nothing open on screen before it exists to go stale.
- **copy**: n/a, a create builds a fresh row from what the admin types; it copies nothing from another template.
- **input-while-busy**: n/a, not built yet; the busy shape for the New Template dialog is not asked here.
- **outside**: [legal-template.create.x.a-duplicate-title-is-refused](../part-3-templates/legal-template/create.md). Given a template already exists with key mutual-nda. When Grace tries to create another one titled "Mutual NDA". Then the create is refused, naming the key already in use.
- **same-time**: [legal-template.create.r.a-key-already-in-use-is-refused](../part-3-templates/legal-template/create.md) · A key already in use is refused (removed).
- **time**: n/a, it takes effect the moment the call runs.
- **who-may**: [legal-template.create.r.who-may](../part-3-templates/legal-template/create.md) · Only a legal admin may create a template (removed; answered: q.legal-template-create-who-else-may).

## 8. Where the screen says something else

- screen.templates-list.new-template shows: "New Template". What really happens: not built yet: today it writes to the browser-only list, under legal-template.conflict.screens-read-another-store (rule [legal-template.create.r.a-new-template-starts-not-live](../part-3-templates/legal-template/create.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-template-create-who-else-may](../part-3-templates/legal-template/create.md) (two-way door, answered): The PM's own answer names "a legal admin" as who approves a template. It does not say whether a lawyer may also create or edit one before approval, only that a legal admin approves. Is template authoring legal-admin-only, or may a lawyer draft one for a legal admin to approve? If no answer: legal admin only, for both authoring and approval, read literally.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
