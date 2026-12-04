---
id: book.answer-legal-template-suggestion-create
kind: generated
title: What happens when someone does this: Keep a tracked change to a template as a suggested change
status: generated
---

# What happens when: Keep a tracked change to a template as a suggested change

Action `legal-template-suggestion.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-suggestion/create.md](../part-3-templates/legal-template-suggestion/create.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the suggested a change (a tracked change made in Word with Track changes on, by whoever made it) kind on Template activity events; Clavia (agent); the action Open a template in Word; the action Bring a closed Word session's changes into the draft.
- **Its own rules:** 10 (8 decided, 1 removed, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.author → keep; legal-template-suggestion.l.field → keep; legal-template-suggestion.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Since 2026-12-03 nothing starts this action:** both of its starters went with Open in Word (dec.2026-12-03.templates-have-no-open-in-word). Whether it stays is q.legal-template-suggestions-with-no-source.

No person presses anything to start it. Since 27 Nov a suggested change comes only from Word's own
tracked changes, when someone turns them on (dec.2026-11-27.editors-edit-the-draft-directly):
pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on".
Clavia's own .docx editor has no Track changes, so nothing typed in Clavia mode is a suggestion
(legal-template.update.r.no-track-changes-in-the-clavia-editor, dec.2026-12-02.no-track-changes-in-the-clavia-editor):
pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there".
From 27 Nov to 2 Dec the book had Track changes in that editor too.
Tracked edits arrive from the Word file in two ways: live, as they sync while it is open
(legal-template.open-in-editor), and in bulk, when a closed session is brought back
(legal-template.reclaim-into-the-draft). Each one is held apart from the draft as a waiting suggestion,
under the author's name that Word records. Whoever made it, the owner, a Legal Admin or an Editor, counts as
Word has it (dec.2026-11-27.word-is-trusted-as-it-is). It waits, marked on the wording, until it is
accepted or rejected (legal-template-suggestion.accept, legal-template-suggestion.reject).

Everything else goes straight into the draft, whoever makes it: anything typed in Clavia's editor, an Editor's typing, rename, field,
placeholder and detail changes, and every change Clavia makes on an ask, which saves a version as
anyone's ask does (legal-template-version.r.each-clavia-change-saves-a-version). The request had every
Editor change kept as a suggestion; that ended on 27 Nov.

How a suggestion looks and who sees its marks are the thing's own rules
(legal-template-suggestion.r.shown-as-word-shows-tracked-changes,
legal-template-suggestion.r.who-sees-the-marks, legal-template-suggestion.r.only-wording-is-suggested).
This page holds what making one keeps and changes. Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-suggestion/create.md](../part-3-templates/legal-template-suggestion/create.md))

## 2. Rules it follows

#### legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion · A tracked change is kept as a suggestion
**When** a change to a template's wording is made with Word's Track changes on, in its Word file, **the system shall** keep it as a waiting suggestion on that template, with the person who made it (as Word records them) as its author and the time it was made, and leave the draft as it was; a change made with Track changes off, and every change typed in Clavia's own editor, which has no Track changes (legal-template.update.r.no-track-changes-in-the-clavia-editor), goes straight into the draft.
- Status: unknown; open: q.legal-template-suggestions-with-no-source.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".
- Example legal-template-suggestion.create.x.matt-in-word: Given Matt opens "Mutual NDA (UK)" in Word, where Track changes is off. When he rewrites clause 2 with tracking off, turns Track changes on, deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word. Then the clause 2 rewrite is in the draft, as any change of his is; the two tracked changes come back as Matt's suggestions, not into the draft, each made on the time Word recorded; read back: Roger reopens the template page; clause 2 reads as Matt rewrote it, two marks wait, and the draft's clause 6 still holds the sentence.

#### legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion · A change Clavia makes on an ask is never a suggestion
**When** Clavia changes a template on anyone's ask, the owner's, a Legal Admin's or an Editor's, in Edit with Chat or when a file becomes a new version of a kept template, **the system shall** put the change into the draft and save a version (legal-template-version.r.each-clavia-change-saves-a-version), and keep no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-suggestion.create.x.matts-ask-goes-into-the-draft: Given "Mutual NDA (UK)" is Published at v4; Matt Rivera is its Editor and opens Edit with Chat on it. When he asks "make confidentiality mutual" and Clavia rewrites clause 3. Then the rewrite is in the draft, with no mark, and Clavia saved v5, marked as made by Clavia; read back: Roger reopens the template; clause 3 reads as Clavia rewrote it, no suggestion waits, and Details reads "v5 · v4 published".

#### legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion · An Editor's rename of the template is a suggestion
**When** an Editor types in the template's title or uses Name ▾ → Rename, **the system shall** keep the new name as a suggestion and leave the template's name as it was until the owner or a Legal Admin accepts it.
- Status: removed.

#### legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was · A waiting suggestion changes nothing anyone uses
**While** a suggestion waits, **the system shall** leave the template's draft, name, fields, details, Last updated, Version and Publish button as they were, so Intake, Use Template and a Publish made meanwhile see none of it.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.writes-a-suggested-a-change-line · Making a suggestion writes one Activity line
**When** a suggestion is kept, **the system shall** write one line in the template's Activity, "suggested a change", naming its author and when, and send no message, email or notification to anyone.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.only-who-may-change-makes-one · Only someone who may change the template makes a suggestion; anyone else's is refused
**If** a tracked change arrives from someone who may not change the template (a Commenter, a person it is not shared with, or anyone else who only reads it), **then the system shall** refuse it on the server, keep no suggestion and leave the draft as it was.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template-suggestion.create.x.lena-calls-the-save: Given Lena is a Commenter on "Mutual NDA (UK)"; she is not offered Open in Word and her page offers no typing. When a call that saves a tracked change arrives at the server in her name. Then it is refused; no suggestion is kept and the draft is unchanged; read back: Roger reopens the template and sees no mark from Lena, and Activity has no line from her.
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.no-suggestion-while-read-only · No suggestion on a read-only template
**If** a tracked change arrives while the template is Archived, or while an older version is on show, **then the system shall** refuse it, keep no suggestion and leave the template as it was.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-suggestion.create.x.matt-on-the-old-msa: Given "Old MSA" is Archived; Matt is its Editor. When a tracked change of Matt's to clause 2 reaches the server. Then the call is refused; no suggestion is kept, and the Archived template offers no Open in Word; read back: once Roger restores "Old MSA" to a draft, a tracked change of Matt's in Word becomes his suggestion again.
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more · An Editor taken off the share list changes nothing more
**If** an Editor is taken off the template's share list, or moved to Commenter, while they still have it open in Word, **then the system shall** refuse their next change, tracked or not, and keep no suggestion from it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template-suggestion.create.x.matt-is-taken-off: Given Matt has one tracked change waiting as a suggestion on "DPA (EU)", a Draft, and still has it open in Word. When Roger takes Matt off the share list, then Matt types in clause 5 in Word. Then Matt's typing is refused and no new suggestion is kept; his earlier suggestion still waits, and Roger sees it named as Matt's; read back: Roger reopens "DPA (EU)" and sees one mark, Matt's earlier one.
- Example legal-template-suggestion.create.x.matt-tracks-thirty-days: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days". Then Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait · A removed Editor's waiting suggestions still wait
**When** a person with suggestions waiting is taken off the template's share list, **the system shall** keep those suggestions waiting, to be accepted or rejected, with that person still named as their author.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-is-taken-off: Given Matt has one tracked change waiting as a suggestion on "DPA (EU)", a Draft, and still has it open in Word. When Roger takes Matt off the share list, then Matt types in clause 5 in Word. Then Matt's typing is refused and no new suggestion is kept; his earlier suggestion still waits, and Roger sees it named as Matt's; read back: Roger reopens "DPA (EU)" and sees one mark, Matt's earlier one.

#### legal-template-suggestion.create.r.how-much-is-one-suggestion · How much of a tracked change is one suggestion
**When** tracked changes are kept, **the system shall** keep one suggestion for each change as Word counts tracked changes, so a run of typed words is one, a replaced word is one, and each tracked change of a Word session comes back as its own; a placeholder typed among tracked words whose field is new is one wording suggestion that also adds the field when accepted.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-in-word: Given Matt opens "Mutual NDA (UK)" in Word, where Track changes is off. When he rewrites clause 2 with tracking off, turns Track changes on, deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word. Then the clause 2 rewrite is in the draft, as any change of his is; the two tracked changes come back as Matt's suggestions, not into the draft, each made on the time Word recorded; read back: Roger reopens the template page; clause 2 reads as Matt rewrote it, two marks wait, and the draft's clause 6 still holds the sentence.
- Example legal-template-suggestion.create.x.matt-types-a-new-placeholder: Given "Mutual NDA (UK)" has no field Notice address; Matt is its Editor and has it open in Word with Track changes on. When Matt types "[Notice address]" at the end of clause 12. Then one wording suggestion is kept; the Fields list still has no Notice address; had Matt typed a word and deleted it again before it synced, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back); read back: after Roger accepts it, the Fields list shows Notice address, Used once.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.author** (legal-template-suggestion → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The author's user record is not touched; the suggestion keeps the id of the person Word names.
  - Rule [legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion](../part-3-templates/legal-template-suggestion/create.md) · A tracked change is kept as a suggestion (its words are above).
- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A field a tracked placeholder names stays as it is, listed and used as before, until the suggestion is accepted.
  - Rule [legal-template-suggestion.r.only-wording-is-suggested](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **The system shall** keep as suggestions only tracked changes to the wording, a placeholder typed or deleted among the tracked words included, whose field follows when the suggestion is accepted; a field added, renamed or deleted, a placeholder deleted from the Fields tab or the wording's own controls, and a change of the name, type, language or jurisdiction go straight into the draft, whoever makes them, and are never suggestions.
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. The template's draft, name, fields, details and Last updated stay as they were; the suggestion only points at it.
  - Rule [legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was](../part-3-templates/legal-template-suggestion/create.md) · A waiting suggestion changes nothing anyone uses (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- suggested a change (a tracked change made in Word with Track changes on, by whoever made it) (kind.legal-template-activity.change-suggested): the suggested a change (a tracked change made in Word with Track changes on, by whoever made it) kind on Template activity events. Home: [kind.legal-template-activity.change-suggested](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- suggested a change (a tracked change made in Word with Track changes on, by whoever made it) (kind.legal-template-activity.change-suggested). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.change-suggested](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.change-suggested: the id of the person Word names as the tracked change's author, when, and the suggestion. Copies: n/a: ids only; the suggestion keeps its own words (legal-template-suggestion.f.change). Name readable after the target is deleted: no: the person's name is read live. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type suggested a change (a tracked change made in Word with Track changes on, by whoever made it) (kind.legal-template-activity.change-suggested); see [kind.legal-template-activity.change-suggested](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **copy**: n/a, a suggestion is never copied; a clone carries the wording without its waiting suggestions (legal-template-suggestion.l.template).
- **deleted-link**: [legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more](../part-3-templates/legal-template-suggestion/create.md) · An Editor taken off the share list changes nothing more (decided).
- **empty-input**: [legal-template-suggestion.create.x.matt-types-a-new-placeholder](../part-3-templates/legal-template-suggestion/create.md). Given "Mutual NDA (UK)" has no field Notice address; Matt is its Editor and has it open in Word with Track changes on. When Matt types "[Notice address]" at the end of clause 12. Then one wording suggestion is kept; the Fields list still has no Notice address; had Matt typed a word and deleted it again before it synced, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back); read back: after Roger accepts it, the Fields list shows Notice address, Used once.
- **lands-where**: n/a, a suggestion is filed on the template whose Word file holds the tracked change, the only place it can go; no other parent can be picked.
- **outside**: [legal-template-suggestion.create.r.writes-a-suggested-a-change-line](../part-3-templates/legal-template-suggestion/create.md) · Making a suggestion writes one Activity line (decided).
- **read-cap**: n/a, it reads one template and its fields to place the change; no list of rows is read.
- **read-only**: [legal-template-suggestion.create.r.no-suggestion-while-read-only](../part-3-templates/legal-template-suggestion/create.md) · No suggestion on a read-only template (decided).
- **same-time**: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- **server-check**: [legal-template-suggestion.create.r.only-who-may-change-makes-one](../part-3-templates/legal-template-suggestion/create.md) · Only someone who may change the template makes a suggestion; anyone else's is refused (decided).
- **time**: n/a, a suggestion is kept when a tracked change reaches Clavia, live from an open Word file or when a Word session's changes come back; no timer or date changes it afterwards.
- **who-may**: [legal-template-suggestion.create.r.only-who-may-change-makes-one](../part-3-templates/legal-template-suggestion/create.md) · Only someone who may change the template makes a suggestion; anyone else's is refused (decided).

## 8. Where the screen says something else

- screen.template-page.tab-activity shows: suggested a change. What really happens: one line per suggestion kept, naming its author and when; the line holds no suggested words (rule [legal-template-suggestion.create.r.writes-a-suggested-a-change-line](../part-3-templates/legal-template-suggestion/create.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.r.only-wording-is-suggested](../part-3-templates/legal-template-suggestion/00-about.md) · Only wording is ever a suggestion (decided).
- [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).

## 10. Open questions on the way

- [q.legal-template-suggestions-with-no-source](../part-3-templates/legal-template-suggestion/00-about.md) (one-way door, open): Since dec.2026-12-02.no-track-changes-in-the-clavia-editor a suggested change came only from Word's tracked changes, and legal-template-suggestion.create was started only by Open in Word and by a closed Word session coming back (legal-template.open-in-editor, legal-template.reclaim-into-the-draft). With Open in Word removed from Templates (dec.2026-12-03.templates-have-no-open-in-word), nothing makes a suggestion. Do suggestions stay in Templates? If no answer: wait.
- [q.legal-template-suggestion-how-much-is-one](../part-3-templates/legal-template-suggestion/create.md) (two-way door, answered): How much of an Editor's change is one suggestion, which Accept and Reject then take at a time and Activity counts as one line? If no answer: as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted.
- [q.legal-template-suggestion-when-the-editor-loses-access](../part-3-templates/legal-template-suggestion/create.md) (two-way door, answered): An Editor with suggestions still waiting is taken off the template's share list, or moved to Commenter. What becomes of those suggestions? If no answer: they keep waiting for the owner or a Legal Admin, still named as that Editor's.

See also: [the legal-template-suggestion page](../part-3-templates/legal-template-suggestion/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
