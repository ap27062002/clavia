---
id: legal-template-suggestion
kind: thing
title: Suggested change
part: part-3-templates
features: [feat.template-review]
stored_as: planned, only as a tracked change in the template's wording, made in the Word file and shown in Clavia's own editor too (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change, dec.2026-12-02.no-track-changes-in-the-clavia-editor)
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too -> legal-template-suggestion.r.only-wording-is-suggested, legal-template-suggestion.x.customer-to-client -> legal-template-suggestion.x.matt-renames-customer-in-word]
---

# Suggested change

## 1. What it is
**Since 2026-12-03 nothing makes a suggestion.** Templates have no Open in Word (dec.2026-12-03.templates-have-no-open-in-word), and
Clavia's own editor has no Track changes (dec.2026-12-02.no-track-changes-in-the-clavia-editor), so the one
source of a suggested change is gone. Whether suggestions leave Templates is open: q.legal-template-suggestions-with-no-source,
for Hitansh Chandra to confirm. Until it is answered nothing here is removed, and what this page says about
Word and Word mode no longer applies.

One tracked change to a template's wording, kept as a suggestion instead of a change to the draft.
A suggestion exists only where Word's Track changes was on for the change, in the template's Word file
(legal-template-suggestion.create, dec.2026-11-27.editors-edit-the-draft-directly), never in Clavia's own .docx
editor, which offers no Track changes (legal-template.update.r.no-track-changes-in-the-clavia-editor);
everything else, an Editor's typing, renames, field and detail changes and every change asked of Clavia,
goes straight into the draft. A suggestion is only ever wording
(legal-template-suggestion.r.only-wording-is-suggested). It waits until it is accepted into the draft
or rejected: in Clavia by the owner or a Legal Admin, in Clavia mode (legal-template-suggestion.accept,
legal-template-suggestion.reject); in Word by whoever Word lets (dec.2026-11-27.word-is-trusted-as-it-is).
While the company edits in Word, Clavia shows the marks with no Accept or Reject
(legal-template.r.in-word-mode-the-content-is-read-only-in-clavia).
How they are settled follows Intake's tracked changes once those are settled
(q.legal-template-suggestion-accept-and-reject-follow-intake).

Suggestions are shown the way Word shows tracked changes, as in Intake; whoever may open the draft
sees all of them, whoever made them (legal-template-suggestion.r.who-sees-the-marks). Nothing of it is built. A suggestion has no row
of its own: it lives only as a tracked change where the wording is edited, in the template's Word file in
Word mode and, for one made in Word that still waits after the company switches to Clavia mode, in Clavia's
own editor, which shows it but makes none (dec.2026-12-02.no-track-changes-in-the-clavia-editor), with its author, date and via Clavia on the
change itself; its marks are worked out when the wording is read; and once it is accepted or rejected
the change is gone, and only the template's Activity line is left (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.f.template | template | on the tracked change, inside its template's wording (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | id | yes | no | legal-template-suggestion.l.template | the template the change is suggested on. Written once by legal-template-suggestion.create. Not stored apart: the tracked change sits inside its template's wording (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." · pm:answers.md "A wording suggestion lives only as a tracked change where the wording is edited: Clavia's editor in Edit in Clavia, the Word file in Edit in Word." |
| legal-template-suggestion.f.kind | kind | n/a: not stored; a tracked change is always wording (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | choice: wording, field, detail | yes | no | n/a: a choice, not an id | what the suggestion changes. Since 27 Nov always `wording`, words of the wording, a placeholder typed or deleted among them included (legal-template-suggestion.r.only-wording-is-suggested); `field` and `detail`, which the request had for an Editor's field and detail changes, are no longer made, so no choice is stored: a tracked change is wording, and a field or detail suggestion, should one be made again, would go in a list on the template row (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change). Written once by legal-template-suggestion.create. The shape of legal-template-suggestion.f.change follows it | pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on" · pm:answers.md "Field and detail suggestions go in a list on the template row." |
| legal-template-suggestion.f.author | author | the tracked change's author (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | id | yes | yes | legal-template-suggestion.l.author | the person Word, or Clavia's editor, names as the tracked change's author: the owner, a Legal Admin or an Editor. Pointing at a mark shows this person. Written once by legal-template-suggestion.create; everyone who can see the draft sees the suggestion and who made it (legal-template-suggestion.r.who-sees-the-marks). Marked personal: it names a person. It rides on the tracked change itself (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." · pm:answers.md "Its author, date and via Clavia ride on the change itself." |
| legal-template-suggestion.f.via-clavia | via Clavia | the tracked change's via Clavia mark (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | bool | yes | no | n/a: a yes or no, not an id | no for every suggestion since 27 Nov: a change Clavia makes on an ask goes into the draft and is never a suggestion (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), so no mark carries "via Clavia" any more. Written once, as no, on the tracked change itself (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" · pm:answers.md "Its author, date and via Clavia ride on the change itself." |
| legal-template-suggestion.f.made-on | made on | the tracked change's date (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | date | yes | no | n/a: a timestamp, not an id | when the change was made. Pointing at a mark shows it. Written once. It rides on the tracked change itself (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." · pm:answers.md "Its author, date and via Clavia ride on the change itself." |
| legal-template-suggestion.f.change | change | the tracked change itself, in Clavia's editor or the Word file (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | json | yes | no | legal-template-suggestion.l.field | what the suggestion would do. When legal-template-suggestion.f.kind = wording: the words it inserts and the words it deletes, and where in the wording, by paragraph handle and place, plus the tracked change's id in the Word file. A placeholder among the inserted or deleted words names its field by its key. The paragraph handles and the Word id name nothing of this book; a field's key is the link legal-template-suggestion.l.field. Written once. It is the tracked change itself, where the wording is edited (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "inserted words marked, deleted words struck through" · pm:answers.md "A wording suggestion lives only as a tracked change where the wording is edited: Clavia's editor in Edit in Clavia, the Word file in Edit in Word." |
| legal-template-suggestion.f.text-changed-since | text changed since | n/a: worked out when the wording is read, not saved (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | bool | yes | no | n/a: a yes or no, not an id | yes once someone changed the text a waiting suggestion is on; then the suggestion reads "The text changed since this was suggested" (legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text). No when it is made. Worked out when the wording is read, never saved (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change): it holds once any of these has changed the draft under a waiting suggestion: legal-template.update, legal-template.edit-with-chat-land-the-change, legal-template.start-reworking-with-chat, legal-template.reclaim-into-the-draft, legal-template.restore-a-version, legal-template-suggestion.accept of another suggestion | pm:request-2026-11-26-templates.md "the suggestion stays, marked" · pm:answers.md "The text changed since and no longer fits marks are worked out on read, not saved." |
| legal-template-suggestion.f.state | state | n/a: not stored; a tracked change still in the wording is waiting, and an accepted or rejected one is gone (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | choice: waiting, accepted, rejected | yes | no | n/a: a choice, not an id | where the suggestion stands: one of the three states in section 3. Not saved: a tracked change still in the wording is waiting; legal-template-suggestion.accept and legal-template-suggestion.reject each write an Activity line and remove the change, so accepted and rejected are known only from Activity (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | pm:request-2026-11-26-templates.md "follows Intake's tracked changes, which are being updated" · pm:answers.md "Each accept or reject writes an Activity line, and the change is then gone." |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template-suggestion.s.waiting | Waiting | made, and not yet accepted or rejected. Shown as a mark to everyone who can see the draft (legal-template-suggestion.r.who-sees-the-marks). Not in the draft, so not in a Publish made while it waits (legal-template-version.publish). While its template is Archived it waits and cannot be accepted, since the template is read only | the tracked change is in the wording (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | legal-template-suggestion.create | legal-template-suggestion.accept; legal-template-suggestion.reject; its template's delete (legal-template.delete.r.what-a-delete-takes) | no | pm:request-2026-11-26-templates.md "Publish with suggestions waiting: allowed, with a warning (10.1)." |
| legal-template-suggestion.s.accepted | Accepted | the owner or a Legal Admin took it into the draft in Clavia, or someone accepted it in Word, where Word allows it; its mark is gone, and Activity shows it was accepted | n/a: not stored; the tracked change is gone and only the Activity line is left (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | legal-template-suggestion.accept, from Waiting | n/a: an accepted suggestion is not reopened | yes | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |
| legal-template-suggestion.s.rejected | Rejected | the owner or a Legal Admin turned it down in Clavia, or someone rejected it in Word; the draft is unchanged, its mark is gone, and Activity shows it was rejected | n/a: not stored; the tracked change is gone and only the Activity line is left (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change) | legal-template-suggestion.reject, from Waiting | n/a: a rejected suggestion is not reopened | yes | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |

## 4. Part-way states
None: a waiting suggestion is a state of the suggestion (section 3), not a person part way through
something that moves on its own. Its author is not held anywhere while it waits.

## 5. Part-way things that reach it
None: no other thing holds people part way through something that reaches a suggestion.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.l.template | legal-template | planned `templateId` | one | nothing | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged | n/a: a suggestion is never copied; a clone copies the template's wording without its waiting suggestions (legal-template.clone) | pm:request-2026-11-26-templates.md "Publish with suggestions waiting: allowed, with a warning (10.1)." |
| legal-template-suggestion.l.author | n/a: a platform user of the tenant, which is not a record of this app and has no page | planned `authorId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays, and the mark shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a suggestion is never copied | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." |
| legal-template-suggestion.l.field | legal-template-field | planned `change.fieldKey`, when the tracked words hold a placeholder | one | nothing | id only | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | n/a: a field has no archive | n/a: fields are never merged | n/a: a suggestion is never copied | pm:request-2026-11-26-templates.md "suggests: rename [Customer] to [Client]" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Accept a suggested change into the template's draft](../../answers/legal-template-suggestion-accept.md), [Keep a tracked change to a template as a suggested change](../../answers/legal-template-suggestion-create.md), [Reject a suggested change](../../answers/legal-template-suggestion-reject.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template-field.delete (Delete a field, turning its placeholders back into words) | legal-template-suggestion.l.field | keep | A suggestion whose text or field is gone | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-suggestion.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-suggestion.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template-field.delete-placeholder (Delete one placeholder, and its field when it was the last) | legal-template-suggestion.l.field | keep | when the last place takes the field with it, a waiting suggestion whose tracked words hold that field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete-placeholder.md) |
| legal-template-field.delete (Delete a field, turning its placeholders back into words) | legal-template-suggestion.l.field | keep | a waiting suggestion whose tracked words hold a placeholder of the deleted field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete.md) |
| legal-template-field.rename (Rename a field everywhere it is used) | legal-template-suggestion.l.field | keep | a waiting wording suggestion whose words hold a placeholder of the field names the field by its key, so it stays on the renamed field and still applies | legal-template-field.rename.r.renames-every-placeholder | [open](../../answers/legal-template-field-rename.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-template-suggestion.l.template | keep | a suggestion still waiting stays waiting, marked as before, and is not in the version | legal-template-version.publish.r.only-accepted-wording-is-published | [open](../../answers/legal-template-version-publish.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-suggestion.l.template | keep | a waiting suggestion stays waiting and marked, and cannot be accepted or rejected until a Restore | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-suggestion.l.template | keep | the original's suggestions stay on it, waiting or settled; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-suggestion.l.template | cascade | every suggestion, waiting or settled, goes with the template | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.reclaim-into-the-draft (Bring a closed Word session's changes into the draft) | legal-template-suggestion.l.template | keep | a waiting suggestion on words changed in Word stays, marked "The text changed since this was suggested" | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-reclaim-into-the-draft.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template-suggestion.l.template | keep | a waiting suggestion whose text the restore changed stays, marked "The text changed since this was suggested"; one whose text or field is gone is legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-restore-a-version.md) |
| legal-template.restore (Restore an archived template as a draft) | legal-template-suggestion.l.template | keep | a suggestion that waited through the archive is waiting again and can be accepted or rejected | legal-template.restore.r.restore-always-comes-back-as-a-draft | [open](../../answers/legal-template-restore.md) |
| legal-template.update (Type into a template's wording, or rename it) | legal-template-suggestion.l.template | keep | a waiting suggestion on words the owner, a Legal Admin or an Editor changes stays, marked "The text changed since this was suggested", and accepting it still applies it | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-update.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the accepted <name>'s change kind on Template activity events (`kind.legal-template-activity.change-accepted`) | legal-template-suggestion.accept | [open](../../answers/legal-template-suggestion-accept.md) |
| the added a field kind on Template activity events (`kind.legal-template-activity.field-added`) | legal-template-suggestion.accept | [open](../../answers/legal-template-suggestion-accept.md) |
| the action Open a template in Word (`legal-template.open-in-editor`) | legal-template-suggestion.accept | [open](../../answers/legal-template-suggestion-accept.md) |
| the suggested a change (a tracked change made in Word with Track changes on, by whoever made it) kind on Template activity events (`kind.legal-template-activity.change-suggested`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| Clavia (agent) (`actor.clavia`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Open a template in Word (`legal-template.open-in-editor`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Bring a closed Word session's changes into the draft (`legal-template.reclaim-into-the-draft`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the rejected <name>'s change kind on Template activity events (`kind.legal-template-activity.change-rejected`) | legal-template-suggestion.reject | [open](../../answers/legal-template-suggestion-reject.md) |
| the action Open a template in Word (`legal-template.open-in-editor`) | legal-template-suggestion.reject | [open](../../answers/legal-template-suggestion-reject.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may see a suggestion is one rule (legal-template-suggestion.r.who-sees-the-marks), and who
may make or settle one are the template's conditions (legal-template.c.may-suggest,
legal-template.c.may-manage), with Word's own say in Word (dec.2026-11-27.word-is-trusted-as-it-is).

## 9. Always-true rules

#### legal-template-suggestion.r.shown-as-word-shows-tracked-changes · Suggestions look the way Word shows tracked changes
**The system shall** show a wording suggestion the way Word shows tracked changes, as Intake does (legal-document.track-changes.r.every-edit-is-marked, legal-document.edit-in-place.r.the-word-view-draws-moved-words): inserted words marked, deleted words struck through, and pointing at one shows who made it and when.

```rule
id: legal-template-suggestion.r.shown-as-word-shows-tracked-changes
ears: ubiquitous
uses: [legal-template-suggestion.f.change, legal-template-suggestion.f.author, legal-template-suggestion.f.made-on]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.thirty-for-sixty]
sources:
  - pm:request-2026-11-26-templates.md "They appear **the way Word shows tracked changes**, as in Intake: inserted words marked, deleted words struck through; pointing at one shows who made it and when."
```

```example
id: legal-template-suggestion.x.thirty-for-sixty
rules: [legal-template-suggestion.r.shown-as-word-shows-tracked-changes]
case: n/a: an always-true rule, not a case
states: [legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor, replaced "60 days" with "30 days" in clause 4 on 3 Nov
when: Roger, the owner, points at the change
then:
  - "60" is struck through and "30" is marked as inserted
  - the hover shows Matt Rivera and 3 Nov
proof: none
```

#### legal-template-suggestion.r.who-sees-the-marks · Everyone who can see the draft sees every suggestion, as Word does
**The system shall** show every waiting suggestion of a template, whoever made it, to everyone who can see its draft (its owner, Legal Admins, and every Editor and Commenter on its share list: legal-template.r.a-non-legal-person-sees-published-and-shared-drafts), in Clavia and in its Word file, the way Word shows every tracked change in a file to everyone in it; anyone who sees only the published version sees no suggestion. This replaces the request's "each Editor sees their own".

```rule
id: legal-template-suggestion.r.who-sees-the-marks
ears: ubiquitous
uses: [legal-template-suggestion.f.author, legal-template.f.shared-with, legal-template.f.owner]
cases: [who-may]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-11-27.every-suggestion-is-seen-by-who-sees-the-draft
questions: [q.legal-template-two-editors-in-the-one-word-file]
examples: [legal-template-suggestion.x.two-editors]
sources:
  - pm:answers.md "In both places let it behave the way Word does (everyone in the Word file sees every tracked change, as Word does, and in Clavia too every suggested change is shown to everyone who can see the draft)"
  - pm:request-2026-11-26-templates.md "every tracked change is seen by everyone who can see the draft, in Word and in Clavia (this replaces"
```

On 27 Nov, asked about two Editors in the one Word file, the PM chose Word's way for Clavia as well. So the request's line that the owner and Legal Admins see every suggested
change, each Editor their own, and other Editors and Commenters none, no longer holds.

```example
id: legal-template-suggestion.x.two-editors
rules: [legal-template-suggestion.r.who-sees-the-marks]
case: who-may
states: [legal-template-suggestion.s.waiting]
given:
  - "DPA (EU)" is Published; Matt and Sana are Editors of it, and Lena is its Commenter; Priya is on no list
  - Matt and Sana each have one suggestion waiting
when: each of them, Roger the owner, and Priya opens it
then:
  - Roger, Matt, Sana and Lena each see both marks, Matt's and Sana's
  - Priya sees the published version, with no mark
  - read back: Lena reloads the page; both marks are still shown to her
proof: none
```

#### legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names · A change asked of Clavia carries both names
**When** an Editor asks Clavia to change a template, **the system shall** mark each change it makes with both names, "Matt Rivera via Clavia" in Clavia and "Matt Rivera (via Clavia)" in Word, where a change has one author name.

```rule
id: legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names
ears: event
uses: [legal-template-suggestion.f.via-clavia, legal-template-suggestion.f.author]
cases: []
states: [legal-template-suggestion.s.waiting]
status: removed
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: []
sources:
  - pm:request-2026-11-26-templates.md "A change asked of Clavia by an Editor carries **both names**:"
  - pm:request-2026-11-26-templates.md "(in Word, where a change has one author name:"
```

Removed on 2026-11-27: a change Clavia makes on an Editor's ask goes into the draft and saves a
version, as anyone's does, and is never a suggestion
(legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), so no mark carries two
names; the version is marked as made by Clavia (legal-template-version.r.each-clavia-change-saves-a-version).

#### legal-template-suggestion.r.only-wording-is-suggested · Only wording is ever a suggestion
**The system shall** keep as suggestions only tracked changes to the wording, a placeholder typed or deleted among the tracked words included, whose field follows when the suggestion is accepted; a field added, renamed or deleted, a placeholder deleted from the Fields tab or the wording's own controls, and a change of the name, type, language or jurisdiction go straight into the draft, whoever makes them, and are never suggestions.

```rule
id: legal-template-suggestion.r.only-wording-is-suggested
ears: ubiquitous
uses: [legal-template-suggestion.f.kind, legal-template-suggestion.f.change, legal-template.c.may-change]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-suggestion.x.matt-renames-customer-in-word]
sources:
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The request had an Editor's field and detail changes kept as suggestions, reading like "Matt Rivera
suggests: rename [Customer] to [Client]" (pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too");
that ended on 27 Nov with the Editor's direct edits (dec.2026-11-27.editors-edit-the-draft-directly).

```example
id: legal-template-suggestion.x.matt-renames-customer-in-word
rules: [legal-template-suggestion.r.only-wording-is-suggested]
case: n/a: an always-true rule, not a case
states: [legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor, renames the field Customer to Client in the Fields tab and sets Jurisdiction to Ireland in Details
  - later the company edits in Word, and Matt, with Track changes on, replaces one [Client] in clause 2 with "the Buyer"
when: Roger opens the template
then:
  - the Fields tab lists Client and Details reads Ireland, with no suggestion on either
  - the one change in clause 2 waits as Matt's wording suggestion: [Client] struck through and "the Buyer" marked
  - read back: Roger reloads the page; Client is used one place fewer only once he accepts it
proof: none
```

#### legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text · A suggestion survives a change to its text
**When** someone who may change the draft changes text that has a waiting suggestion, **the system shall** keep the suggestion waiting, mark it "The text changed since this was suggested", and still apply it when it is accepted.

```rule
id: legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text
ears: event
uses: [legal-template-suggestion.f.text-changed-since]
cases: [changed-while-open]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.roger-rewrites-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "If the owner changes text that has a waiting suggestion, the suggestion stays, marked"
  - pm:request-2026-11-26-templates.md "accepting it still applies it."
```

```example
id: legal-template-suggestion.x.roger-rewrites-clause-4
rules: [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text]
case: changed-while-open
states: [legal-template-suggestion.s.waiting]
given:
  - Matt's suggestion "30 days" waits on clause 4
when: Roger rewrites the sentence around it, then accepts Matt's suggestion
then:
  - before Roger accepts, the suggestion reads "The text changed since this was suggested"
  - after, the draft holds "30 days" in Roger's new sentence
proof: none
```

#### legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone · A suggestion whose text or field is gone
**If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.

```rule
id: legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone
ears: unwanted
uses: [legal-template-suggestion.f.text-changed-since, legal-template-suggestion.l.field]
cases: [deleted-link]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.clause-9-deleted]
sources:
  - pm:request-2026-11-26-templates.md "If the owner changes text that has a waiting suggestion, the suggestion stays, marked"
  - pm:answers.md "the suggestion says it is no longer valid"
  - pm:answers.md "yes to the recommended (it keeps waiting, marked changed; wording can still be accepted in place; a gone field's suggestion can only be rejected)"
```

```example
id: legal-template-suggestion.x.clause-9-deleted
rules: [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone]
case: deleted-link
states: [legal-template-suggestion.s.waiting]
given:
  - Matt suggested a new word in clause 9, and a rename of the field Customer
when: Roger deletes clause 9 and the field Customer
then:
  - both suggestions still wait, each marked "This suggestion is no longer valid."; the rename can only be rejected
proof: none
```

#### legal-template-suggestion.r.the-author-takes-it-back · The author takes back their own waiting words
**When** the author of a waiting suggestion deletes words they inserted in it, **the system shall** take that part of their suggestion back, as Word does, and change no other person's suggestion.

```rule
id: legal-template-suggestion.r.the-author-takes-it-back
ears: event
uses: [legal-template-suggestion.f.author, legal-template-suggestion.f.change]
cases: [who-may]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.matt-deletes-his-thirty]
sources:
  - pm:request-2026-11-26-templates.md "follows Intake's tracked changes, which are being updated; Templates takes the same behaviour once settled."
  - pm:answers.md "yes, as Word does: deleting words they inserted takes that part back; nothing else of theirs, and never another person's"
```

```example
id: legal-template-suggestion.x.matt-deletes-his-thirty
rules: [legal-template-suggestion.r.the-author-takes-it-back]
case: who-may
states: [legal-template-suggestion.s.waiting]
given:
  - Matt's suggestion inserts "30 days" in clause 4
when: Matt deletes "30 days" again
then:
  - his insertion is gone, no new suggestion is made, and Roger sees nothing left of it
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-template-suggestion.create | pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." |
| update | legal-template-suggestion.accept | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." |
| update | legal-template-suggestion.reject | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." |
| delete | n/a: no one deletes a suggestion; it is accepted or rejected, and goes with its template (legal-template.delete.r.what-a-delete-takes) | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." |
| archive | n/a: a suggestion has no archive; archiving its template keeps it waiting | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| restore | n/a: an accepted or rejected suggestion is not reopened | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |
| move | n/a: a suggestion belongs to the one template it was made on | pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." |
| copy | n/a: a suggestion is never copied; a clone carries the wording without them | pm:request-2026-11-26-templates.md "with the wording, fields, details and placeholder style." |
| merge | n/a: suggestions are never merged; each is accepted or rejected by itself | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template-suggestion.history.none | n/a: no history row is about a suggestion alone; making, accepting and rejecting one write the template's Activity lines legal-template.history.change-suggested, legal-template.history.change-accepted and legal-template.history.change-rejected, by ids only | n/a: those lines are the template's history rows, on its page | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template-suggestion.keep.with-its-template | A waiting suggestion is kept as a tracked change in its template's wording, as long as its template and until it is accepted or rejected; nothing removes one on a timer. Accepting or rejecting it writes the template's Activity line, and the tracked change, its author and its date are then gone; only the Activity line, which keeps ids only, is left (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change). Its one personal field is its author; a delete of the template erases it with the wording, and what that delete takes and when is legal-template.delete.r.what-a-delete-takes | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." · pm:answers.md "Each accept or reject writes an Activity line, and the change is then gone." |

## 13. Conflicts
None: no two sources disagree. The request had each Editor see only their own marks; by Hitansh
Chandra's answer of 2026-11-27 (dec.2026-11-27.every-suggestion-is-seen-by-who-sees-the-draft) a
template now shows its marks as Intake does (legal-document.edit-in-place.r.tracked-changes-shown-to-everyone):
every suggestion is seen by everyone who can see the draft, in Clavia and in the Word file.

## 14. Open questions

```question
id: q.legal-template-suggestion-store
blocks: [legal-template-suggestion.f.template, legal-template-suggestion.f.kind, legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia, legal-template-suggestion.f.made-on, legal-template-suggestion.f.change, legal-template-suggestion.f.text-changed-since, legal-template-suggestion.f.state, legal-template-suggestion.keep.with-its-template]
ask: How is a suggested change kept, and for how long once it is accepted or rejected?
options: [one row per suggestion (author, via Clavia, kind, change, made on, state), kept with its template; a wording suggestion is also a tracked change in the template's Word file | only as tracked changes in the template's Word file, with field and detail suggestions in a list on the template row | one row per suggestion, and an accepted or rejected one is erased once Activity has its line]
recommended: one row per suggestion (author, via Clavia, kind, change, made on, state), kept with its template; a wording suggestion is also a tracked change in the template's Word file
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the second option, refined, Vinay Khatri on 2026-11-30 - pm:answers.md "B. A wording suggestion lives only as a tracked change where the wording is edited" · pm:answers.md "Its author, date and via Clavia ride on the change itself." · pm:answers.md "Field and detail suggestions go in a list on the template row." · pm:answers.md "The text changed since and no longer fits marks are worked out on read, not saved." · pm:answers.md "Each accept or reject writes an Activity line, and the change is then gone." Carried by dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change
```

```question
id: q.legal-template-suggestion-whose-text-or-field-is-gone
blocks: [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone, legal-template-suggestion.l.field]
ask: A suggestion waits on words that are later deleted from the draft, or renames or deletes a field that is later deleted. What becomes of it?
options: [it stays waiting, marked as changed; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected | it is rejected by itself, and Activity says so | it stays, and accepting it puts the deleted words and field back]
recommended: it stays waiting, marked as changed; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected
default_if_no_answer: it stays waiting, marked as changed; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, and the suggestion says it is no longer valid, Hitansh Chandra on 2026-11-27 - pm:answers.md "the suggestion says it is no longer valid"
```

```question
id: q.legal-template-suggestion-the-author-takes-it-back
blocks: [legal-template-suggestion.r.the-author-takes-it-back]
ask: May an Editor take back their own waiting suggestion, and how?
options: [yes, as Word does: deleting words they inserted takes that part back; nothing else of theirs, and never another person's | no: only the owner or a Legal Admin rejects it | yes, and a field or detail suggestion has a Take back button for its author]
recommended: yes, as Word does: deleting words they inserted takes that part back; nothing else of theirs, and never another person's
default_if_no_answer: yes, as Word does: deleting words they inserted takes that part back; nothing else of theirs, and never another person's
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes, as Word does: deleting words they inserted takes that part back; nothing else of theirs, and never another person's"
```

```question
id: q.legal-template-suggestions-with-no-source
blocks: [legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion]
ask: Since dec.2026-12-02.no-track-changes-in-the-clavia-editor a suggested change came only from Word's tracked changes, and legal-template-suggestion.create was started only by Open in Word and by a closed Word session coming back (legal-template.open-in-editor, legal-template.reclaim-into-the-draft). With Open in Word removed from Templates (dec.2026-12-03.templates-have-no-open-in-word), nothing makes a suggestion. Do suggestions stay in Templates?
options: [remove suggestions from Templates: the suggestion marks, Accept and Reject, the Publish box's "suggestion waiting" warning and the "suggested a change" Activity line (recommended) | keep them for a later source, unused for now]
recommended: remove suggestions from Templates: the suggestion marks, Accept and Reject, the Publish box's "suggestion waiting" warning and the "suggested a change" Activity line
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: open
```

Recommended because nothing can make a suggestion any more, so the marks, Accept and Reject, the Publish
box's warning and the Activity line would be screens and rules nobody reaches. One-way: it removes a stored
kind of change and its Activity lines. The coordinator wrote it from his request
(pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Suggested changes have no source left."); he has not answered it.
