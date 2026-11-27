---
id: book.answer-legal-template-suggestion-create
kind: generated
title: What happens when someone does this: Keep an Editor's change to a template as a suggested change
status: generated
---

# What happens when: Keep an Editor's change to a template as a suggested change

Action `legal-template-suggestion.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-suggestion/create.md](../part-3-templates/legal-template-suggestion/create.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the suggested a change (an Editor, in Clavia, in Word or through Clavia) kind on Template activity events; Clavia (agent); the action Type into a template's wording, or rename it; the action Change a template's type, jurisdiction or language in Details; the action Change a template by asking Clavia in its conversation; the action Rework a template in its conversation when the change is one of scope; the action Bring a closed Word session's changes into the draft; the action Take a new version of a kept template from an uploaded file or signed contracts; the action Add a field by typing a placeholder; the action Rename a field everywhere it is used; the action Delete a field, turning its placeholders back into words; the action Delete one placeholder, and its field when it was the last.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.author → keep; legal-template-suggestion.l.field → keep; legal-template-suggestion.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

No person presses anything to start it. Whenever a template's Editor changes it, the change is kept
as a suggested change instead of going into the draft: typing in the wording or the title, a field
added, renamed or deleted, a placeholder deleted, a detail changed, a change made in Word in
Reviewing mode, or a change asked of Clavia (the actions in `started_by`). The suggestion waits,
marked on the wording, until the owner or a Legal Admin accepts or rejects it
(legal-template-suggestion.accept, legal-template-suggestion.reject).

How a suggestion looks and who sees its marks are the thing's own rules
(legal-template-suggestion.r.shown-as-word-shows-tracked-changes,
legal-template-suggestion.r.who-sees-the-marks,
legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names,
legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too). This page holds what
making one keeps and changes. Who is an Editor is legal-template.c.may-suggest: someone on the share
list as Editor (in chat share, Admin or Contributor) who is neither the owner nor a Legal Admin.
Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-suggestion/create.md](../part-3-templates/legal-template-suggestion/create.md))

## 2. Rules it follows

#### legal-template-suggestion.create.r.every-editor-change-is-a-suggestion · Every change an Editor makes is kept as a suggestion
**When** an Editor of a template changes it, typed in Clavia, made in Word in Reviewing mode, or asked of Clavia, **the system shall** keep the change as a waiting suggestion on that template, with the Editor as its author and the time it was made, and leave the draft as it was.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".
- Example legal-template-suggestion.create.x.matt-in-word: Given Matt opens "Mutual NDA (UK)" in Word, which opens in Reviewing mode for him. When he deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word. Then the session's changes come back as Matt's suggestions, not into the draft; there are two suggestions, one per tracked change, each made on the time Word recorded; read back: Roger reopens the template page and sees both marks; the draft's clause 6 still holds the sentence.

#### legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors · A change Clavia makes on an Editor's ask is the Editor's suggestion
**When** Clavia changes a template on an Editor's ask, in Edit with Chat or when a file becomes a new version of a kept template, **the system shall** keep each change as a suggestion whose author is that Editor, marked as made via Clavia, and never as a change to the draft or as Clavia's own.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-suggestion.create.x.matt-asks-for-mutual-confidentiality: Given Matt opens Edit with Chat on "Mutual NDA (UK)". When he asks "make confidentiality mutual" and Clavia rewrites clause 3. Then the rewrite is kept as Matt's suggestion, made via Clavia; the draft's clause 3 is unchanged; read back: Roger reopens the template and points at the change in clause 3; it reads "Matt Rivera via Clavia".

#### legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion · An Editor's rename of the template is a suggestion
**When** an Editor types in the template's title or uses Name ▾ → Rename, **the system shall** keep the new name as a suggestion and leave the template's name as it was until the owner or a Legal Admin accepts it.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-renames-the-nda: Given Matt is the Editor of "Mutual NDA (UK)". When he picks Name ▾ → Rename, types "Mutual NDA (England)" and presses Enter. Then the name is kept as Matt's suggestion; the list and the header still read "Mutual NDA (UK)"; read back: Roger opens the Templates list and the row still reads "Mutual NDA (UK)"; on the template page he sees Matt's suggested name.

#### legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was · A waiting suggestion changes nothing anyone uses
**While** a suggestion waits, **the system shall** leave the template's draft, name, fields, details, Last updated, Version and Publish button as they were, so Intake, Use Template and a Publish made meanwhile see none of it.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.writes-a-suggested-a-change-line · Making a suggestion writes one Activity line
**When** a suggestion is kept, **the system shall** write one line in the template's Activity, "suggested a change", naming the Editor and when, and send no message, email or notification to anyone.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.only-an-editor-suggests · Only an Editor's change becomes a suggestion; anyone else's is refused
**If** a change arrives from someone who may neither change the template directly nor suggest (a Commenter, a person it is not shared with, or anyone else who only reads it), **then the system shall** refuse it on the server, keep no suggestion and leave the draft as it was.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template-suggestion.create.x.lena-calls-the-save: Given Lena is a Commenter on "Mutual NDA (UK)"; her page offers no typing in the wording. When the call that saves typing arrives at the server in her name. Then it is refused; no suggestion is kept and the draft is unchanged; read back: Roger reopens the template and sees no mark from Lena, and Activity has no line from her.
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.no-suggestion-while-read-only · No suggestion on a read-only template
**If** an Editor's change arrives while the template is Archived, or while an older version is on show, **then the system shall** refuse it, keep no suggestion and leave the template as it was.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-suggestion.create.x.matt-on-the-old-msa: Given "Old MSA" is Archived; Matt is its Editor. When Matt opens it and tries to type in clause 2, and a call to save his typing reaches the server. Then the wording takes no typing, and the call is refused; no suggestion is kept; read back: once Roger restores "Old MSA" to a draft, Matt's typing in clause 2 becomes his suggestion again.
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more · An Editor taken off the share list suggests no more
**If** an Editor is taken off the template's share list, or moved to Commenter, while they still have it open, **then the system shall** refuse their next change and keep no suggestion from it.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template-suggestion.create.x.matt-is-taken-off: Given Matt has one suggestion waiting on "DPA (EU)", a Draft, and still has its page open. When Roger takes Matt off the share list, then Matt types in clause 5. Then Matt's typing is refused and no new suggestion is kept; his earlier suggestion still waits, and Roger sees it named as Matt's; read back: Roger reopens "DPA (EU)" and sees one mark, Matt's earlier one.
- Example legal-template-suggestion.create.x.matt-types-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor. When Matt selects "60 days" in clause 4 and types "30 days". Then Matt sees "60" struck through and "30" marked, with his name and the time when he points at it; the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved; Activity has a new line: Matt Rivera suggested a change; no one gets an email or a notification; read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days".

#### legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait · A removed Editor's waiting suggestions still wait
**When** an Editor with suggestions waiting is taken off the template's share list, **the system shall** keep those suggestions waiting, for the owner and Legal Admins to accept or reject, with the Editor still named as their author.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-is-taken-off: Given Matt has one suggestion waiting on "DPA (EU)", a Draft, and still has its page open. When Roger takes Matt off the share list, then Matt types in clause 5. Then Matt's typing is refused and no new suggestion is kept; his earlier suggestion still waits, and Roger sees it named as Matt's; read back: Roger reopens "DPA (EU)" and sees one mark, Matt's earlier one.

#### legal-template-suggestion.create.r.how-much-is-one-suggestion · How much of an Editor's change is one suggestion
**When** an Editor's change is kept, **the system shall** keep one suggestion for each change as Word counts tracked changes, so a run of typed words is one, a replaced word is one, and each change of a Reviewing session comes back as its own; a placeholder typed by an Editor whose field is new is one wording suggestion that also adds the field when accepted.
- Status: decided.
- Example legal-template-suggestion.create.x.matt-in-word: Given Matt opens "Mutual NDA (UK)" in Word, which opens in Reviewing mode for him. When he deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word. Then the session's changes come back as Matt's suggestions, not into the draft; there are two suggestions, one per tracked change, each made on the time Word recorded; read back: Roger reopens the template page and sees both marks; the draft's clause 6 still holds the sentence.
- Example legal-template-suggestion.create.x.matt-types-a-new-placeholder: Given "Mutual NDA (UK)" has no field Notice address; Matt is its Editor. When Matt types "[Notice address]" at the end of clause 12. Then one wording suggestion is kept; the Fields list still has no Notice address; had Matt typed a word and deleted it again before it saved, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back); read back: after Roger accepts it, the Fields list shows Notice address, Used once.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.author** (legal-template-suggestion → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The Editor's user record is not touched; the suggestion keeps their id as its author.
  - Rule [legal-template-suggestion.create.r.every-editor-change-is-a-suggestion](../part-3-templates/legal-template-suggestion/create.md) · Every change an Editor makes is kept as a suggestion (its words are above).
- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **keep**. A field the suggestion would rename or delete stays as it is, listed and used as before, until the suggestion is accepted.
  - Rule [legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **When** an Editor adds, renames or deletes a field, deletes a placeholder, or changes the type, language or jurisdiction, **the system shall** keep it as a suggestion that reads like "Matt Rivera suggests: rename [Customer] to [Client]", and leave the draft's fields and details as they were.
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. The template's draft, name, fields, details and Last updated stay as they were; the suggestion only points at it.
  - Rule [legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was](../part-3-templates/legal-template-suggestion/create.md) · A waiting suggestion changes nothing anyone uses (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- suggested a change (an Editor, in Clavia, in Word or through Clavia) (kind.legal-template-activity.change-suggested): the suggested a change (an Editor, in Clavia, in Word or through Clavia) kind on Template activity events. Home: [kind.legal-template-activity.change-suggested](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- suggested a change (an Editor, in Clavia, in Word or through Clavia) (kind.legal-template-activity.change-suggested). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.change-suggested](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.change-suggested: the Editor's id, when, and the suggestion. Copies: n/a: ids only; the suggestion keeps its own words (legal-template-suggestion.f.change). Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type suggested a change (an Editor, in Clavia, in Word or through Clavia) (kind.legal-template-activity.change-suggested); see [kind.legal-template-activity.change-suggested](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **copy**: n/a, a suggestion is never copied; a clone carries the wording without its waiting suggestions (legal-template-suggestion.l.template).
- **deleted-link**: [legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more](../part-3-templates/legal-template-suggestion/create.md) · An Editor taken off the share list suggests no more (decided).
- **empty-input**: [legal-template-suggestion.create.x.matt-types-a-new-placeholder](../part-3-templates/legal-template-suggestion/create.md). Given "Mutual NDA (UK)" has no field Notice address; Matt is its Editor. When Matt types "[Notice address]" at the end of clause 12. Then one wording suggestion is kept; the Fields list still has no Notice address; had Matt typed a word and deleted it again before it saved, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back); read back: after Roger accepts it, the Fields list shows Notice address, Used once.
- **lands-where**: n/a, a suggestion is filed on the template the Editor changed, the only place it can go; no other parent can be picked.
- **outside**: [legal-template-suggestion.create.r.writes-a-suggested-a-change-line](../part-3-templates/legal-template-suggestion/create.md) · Making a suggestion writes one Activity line (decided).
- **read-cap**: n/a, it reads one template and its fields to place the change; no list of rows is read.
- **read-only**: [legal-template-suggestion.create.r.no-suggestion-while-read-only](../part-3-templates/legal-template-suggestion/create.md) · No suggestion on a read-only template (decided).
- **same-time**: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- **server-check**: [legal-template-suggestion.create.r.only-an-editor-suggests](../part-3-templates/legal-template-suggestion/create.md) · Only an Editor's change becomes a suggestion; anyone else's is refused (decided).
- **time**: n/a, a suggestion is kept when the change that starts it saves, a moment after typing stops as legal-template.update saves, or when a Word session's changes come back; no timer or date changes it afterwards.
- **who-may**: [legal-template-suggestion.create.r.only-an-editor-suggests](../part-3-templates/legal-template-suggestion/create.md) · Only an Editor's change becomes a suggestion; anyone else's is refused (decided).

## 8. Where the screen says something else

- screen.template-page.suggestion-mark shows: Matt Rivera via Clavia. What really happens: the change was asked of Clavia by the Editor named; it is that Editor's suggestion, not Clavia's, and waits for the owner or a Legal Admin (rule [legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors](../part-3-templates/legal-template-suggestion/create.md)).
- screen.template-page.suggestion-mark shows: Matt Rivera suggests: rename [Customer] to [Client]. What really happens: the field keeps its old name in the Fields list and in every placeholder until the suggestion is accepted (rule [legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too](../part-3-templates/legal-template-suggestion/00-about.md)).
- screen.template-page.tab-activity shows: suggested a change. What really happens: one line per suggestion kept, naming the Editor and when; the line holds no suggested words (rule [legal-template-suggestion.create.r.writes-a-suggested-a-change-line](../part-3-templates/legal-template-suggestion/create.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too](../part-3-templates/legal-template-suggestion/00-about.md) · Field and detail changes by an Editor are suggestions too (decided).
- [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-suggestion-how-much-is-one](../part-3-templates/legal-template-suggestion/create.md) (two-way door, answered): How much of an Editor's change is one suggestion, which Accept and Reject then take at a time and Activity counts as one line? If no answer: as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted.
- [q.legal-template-suggestion-when-the-editor-loses-access](../part-3-templates/legal-template-suggestion/create.md) (two-way door, answered): An Editor with suggestions still waiting is taken off the template's share list, or moved to Commenter. What becomes of those suggestions? If no answer: they keep waiting for the owner or a Legal Admin, still named as that Editor's.

See also: [the legal-template-suggestion page](../part-3-templates/legal-template-suggestion/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
