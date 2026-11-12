---
id: book.answer-legal-template-update
kind: generated
title: What happens when someone does this: Edit a template's wording, or approve it
status: generated
---

# What happens when: Edit a template's wording, or approve it

Action `legal-template.update`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/update.md](../part-3-templates/legal-template/update.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** ""Edit"" on Templates list (the row menu on the Templates list); ""Publish"" on Templates list (one template's own screen, next to Open in Word).
- **Where the code starts it:** `screen.templates-list.edit-template`, `screen.templates-list.publish`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Two verbs on one automation, the same split
[legal-document.update](../part-3-templates/legal-document/update.md) draws between renaming a document and
renaming a version: **edit** writes any of the template's own fields except `live`, and
**approve** flips `live` on or off and touches nothing else. A legal admin reaches edit on the
template's own screen and approve through Publish (and its reverse, Unpublish).

(from [part-3-templates/legal-template/update.md](../part-3-templates/legal-template/update.md))

## 2. Rules it follows

#### legal-template.update.r.editing-does-not-touch-live · Editing a template's wording never changes whether it is live
**When** a legal admin edits a template's title, kind, request type, description, blocks or field list, **the system shall** write only the fields given and **shall not** change `live`, so a live template's current words can be corrected without first taking it out of use and putting it back.
- Status: decided; answered: q.legal-template-update-editing-a-live-template.
- Example legal-template.update.x.editing-a-live-template: Given "Mutual NDA v2" is live and offered today. When Grace fixes a typo in one paragraph and saves. Then only blocks is written; the template stays live throughout, and is offered with the fixed wording the moment the save lands.

#### legal-template.update.r.approve-sets-live-and-nothing-else · Approve sets live true or false, and writes nothing else
**When** a legal admin presses Publish or Unpublish, **the system shall** write `live` to the given value and **shall** write no other field, so approval is a decision about the words already on the row, not a second chance to change them.
- Status: decided.
- Example legal-template.update.x.publish-makes-it-live: Given "Mutual NDA v2" is a draft, not live. When Grace presses Publish. Then live is set true, and nothing else on the row changes; the template is now offered by both readers; read back: reopening the Templates list afterward shows "Mutual NDA v2" among the live templates, and the request form's picker now offers it too.

#### legal-template.update.r.who-may · Only a legal admin may edit or approve a template
**The system shall** offer editing and Publish/Unpublish to a legal admin only, the same role [create](../part-3-templates/legal-template/create.md) is gated to.
- Status: decided; answered: q.legal-template-create-who-else-may.
- Example legal-template.update.x.a-lawyer-does-not-see-publish: Given Ana is a lawyer, not a legal admin. When Ana opens a template's own screen. Then she can read it, but sees no field she can edit and no Publish or Unpublish control.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, not built yet; the template edit screen's own reload behaviour on a stale read is not asked here.
- **copy**: n/a, editing copies nothing.
- **input-while-busy**: n/a, not built yet; the busy shape for Publish and for saving an edit is not asked here.
- **outside**: [legal-template.update.x.editing-a-live-template](../part-3-templates/legal-template/update.md). Given "Mutual NDA v2" is live and offered today. When Grace fixes a typo in one paragraph and saves. Then only blocks is written; the template stays live throughout, and is offered with the fixed wording the moment the save lands.
- **same-time**: [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md). Answered question: Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard?
- **time**: n/a, it takes effect the moment the call runs.
- **who-may**: [legal-template.update.r.who-may](../part-3-templates/legal-template/update.md) · Only a legal admin may edit or approve a template (decided; answered: q.legal-template-create-who-else-may).

## 8. Where the screen says something else

- screen.templates-list.edit-template shows: "Edit". What really happens: not built yet: today it opens the template's own screen against the browser-only list, under legal-template.conflict.screens-read-another-store (rule [legal-template.update.r.editing-does-not-touch-live](../part-3-templates/legal-template/update.md)).
- screen.templates-list.publish shows: "Publish". What really happens: not built yet: today it writes to the browser-only list, under legal-template.conflict.screens-read-another-store (rule [legal-template.update.r.approve-sets-live-and-nothing-else](../part-3-templates/legal-template/update.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-template-create-who-else-may](../part-3-templates/legal-template/create.md) (two-way door, answered): The PM's own answer names "a legal admin" as who approves a template. It does not say whether a lawyer may also create or edit one before approval, only that a legal admin approves. Is template authoring legal-admin-only, or may a lawyer draft one for a legal admin to approve? If no answer: legal admin only, for both authoring and approval, read literally.
- [q.legal-template-update-editing-a-live-template](../part-3-templates/legal-template/update.md) (two-way door, answered): Editing a live template's wording takes effect at once, the same moment it is offered to the next request that reads it. A request already mid-draft from an earlier version of the wording is untouched — only a new first draft reads the current row. Is taking effect immediately, with no "save as a new draft, publish when ready" step, the right shape for a template that is already live and in active use? If no answer: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
