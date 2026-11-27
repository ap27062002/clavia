---
id: legal-template-suggestion
kind: thing
title: Suggested change
part: part-3-templates
features: [feat.template-review]
stored_as: planned, one row per suggestion (q.legal-template-suggestion-store)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Suggested change

## 1. What it is
One change an Editor makes to a template, kept as a suggestion instead of a change to the draft:
words typed in Clavia, a change made in Word in Reviewing mode, or a change asked of Clavia
(legal-template-suggestion.create). It may change the wording, a field (add, rename, delete) or a
detail (the name, type, language, jurisdiction) (legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too).
It waits until the owner or a Legal Admin accepts it into the draft or rejects it
(legal-template-suggestion.accept, legal-template-suggestion.reject); how they do that follows Intake's
tracked changes once those are settled (q.legal-template-suggestion-accept-and-reject-follow-intake).

Suggestions are shown the way Word shows tracked changes, as in Intake; whoever may open the draft
sees all of them, whoever made them (legal-template-suggestion.r.who-sees-the-marks). Nothing of it is built. How a
suggestion is kept is q.legal-template-suggestion-store: the recommended answer is one row per
suggestion, and a wording suggestion is also a tracked change in the template's Word file.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.f.template | template | planned `templateId` (q.legal-template-suggestion-store) | id | yes | no | legal-template-suggestion.l.template | the template the change is suggested on. Written once by legal-template-suggestion.create | pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." |
| legal-template-suggestion.f.kind | kind | planned `kind` (q.legal-template-suggestion-store) | choice: wording, field, detail | yes | no | n/a: a choice, not an id | what the suggestion changes: words of the wording; a field (add, rename or delete one, or delete a placeholder); or a detail (the template's name, typed in the title or through Rename (legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion), or its type, language or jurisdiction). Written once by legal-template-suggestion.create. The shape of legal-template-suggestion.f.change follows it | pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too" |
| legal-template-suggestion.f.author | author | planned `authorId` (q.legal-template-suggestion-store) | id | yes | yes | legal-template-suggestion.l.author | the Editor whose change it is, also when they asked Clavia to make it. Pointing at a mark shows this person. Written once by legal-template-suggestion.create; everyone who can see the draft sees the suggestion and who made it (legal-template-suggestion.r.who-sees-the-marks). Marked personal: it names a person | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." |
| legal-template-suggestion.f.via-clavia | via Clavia | planned `viaClavia` (q.legal-template-suggestion-store) | bool | yes | no | n/a: a yes or no, not an id | yes when the Editor asked Clavia to make the change (legal-template.edit-with-chat, legal-template.rework-with-chat, legal-template.take-a-new-version-from-a-file); then the mark carries both names (legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names). No for a change the Editor typed or made in Word. Written once | pm:request-2026-11-26-templates.md "A change asked of Clavia by an Editor carries **both names**:" |
| legal-template-suggestion.f.made-on | made on | planned `madeOn` (q.legal-template-suggestion-store) | date | yes | no | n/a: a timestamp, not an id | when the change was made. Pointing at a mark shows it. Written once | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." |
| legal-template-suggestion.f.change | change | planned `change` (q.legal-template-suggestion-store) | json | yes | no | legal-template-suggestion.l.field | what the suggestion would do. When legal-template-suggestion.f.kind = wording: the words it inserts and the words it deletes, and where in the wording, by paragraph handle and place, plus the tracked change's id in the Word file. When it is field: what happens to which field (add with a name, rename from one name to another, delete, or delete one placeholder), naming the field by its key. When it is detail: which detail (the name, type, language or jurisdiction) and the new value. The paragraph handles and the Word id name nothing of this book; a field's key is the link legal-template-suggestion.l.field. Written once | pm:request-2026-11-26-templates.md "inserted words marked, deleted words struck through" · pm:request-2026-11-26-templates.md "suggests: rename [Customer] to [Client]" |
| legal-template-suggestion.f.text-changed-since | text changed since | planned `textChangedSince` (q.legal-template-suggestion-store) | bool | yes | no | n/a: a yes or no, not an id | yes once the owner or a Legal Admin changed the text a waiting suggestion is on; then the suggestion reads "The text changed since this was suggested" (legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text). No when it is made. Set by any action that changes the draft under a waiting suggestion: legal-template.update, legal-template.edit-with-chat, legal-template.rework-with-chat, legal-template.reclaim-into-the-draft, legal-template.restore-a-version, legal-template-suggestion.accept of another suggestion | pm:request-2026-11-26-templates.md "the suggestion stays, marked" |
| legal-template-suggestion.f.state | state | planned `state` (q.legal-template-suggestion-store) | choice: waiting, accepted, rejected | yes | no | n/a: a choice, not an id | where the suggestion stands: one of the three states in section 3. Waiting when it is made; set to accepted or rejected by legal-template-suggestion.accept or legal-template-suggestion.reject | pm:request-2026-11-26-templates.md "follows Intake's tracked changes, which are being updated" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template-suggestion.s.waiting | Waiting | made, and not yet accepted or rejected. Shown as a mark to its author, the owner and Legal Admins. Not in the draft, so not in a Publish made while it waits (legal-template-version.publish). While its template is Archived it waits and cannot be accepted, since the template is read only | `state = waiting` | legal-template-suggestion.create | legal-template-suggestion.accept; legal-template-suggestion.reject; its template's delete (legal-template.delete.r.what-a-delete-takes) | no | pm:request-2026-11-26-templates.md "Publish with suggestions waiting: allowed, with a warning (10.1)." |
| legal-template-suggestion.s.accepted | Accepted | the owner or a Legal Admin took it into the draft; its mark is gone, and Activity shows it was accepted | `state = accepted` | legal-template-suggestion.accept, from Waiting | n/a: an accepted suggestion is not reopened | yes | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |
| legal-template-suggestion.s.rejected | Rejected | the owner or a Legal Admin turned it down; the draft is unchanged, its mark is gone, and Activity shows it was rejected | `state = rejected` | legal-template-suggestion.reject, from Waiting | n/a: a rejected suggestion is not reopened | yes | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |

## 4. Part-way states
None: a waiting suggestion is a state of the suggestion (section 3), not a person part way through
something that moves on its own. Its Editor is not held anywhere while it waits.

## 5. Part-way things that reach it
None: no other thing holds people part way through something that reaches a suggestion.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.l.template | legal-template | planned `templateId` | one | nothing | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged | n/a: a suggestion is never copied; a clone copies the template's wording without its waiting suggestions (legal-template.clone) | pm:request-2026-11-26-templates.md "Publish with suggestions waiting: allowed, with a warning (10.1)." |
| legal-template-suggestion.l.author | n/a: a platform user of the tenant, which is not a record of this app and has no page | planned `authorId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays, and the mark shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a suggestion is never copied | pm:request-2026-11-26-templates.md "pointing at one shows who made it and when." |
| legal-template-suggestion.l.field | legal-template-field | planned `change.fieldKey`, when legal-template-suggestion.f.kind = field | one | nothing | id only | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | n/a: a field has no archive | n/a: fields are never merged | n/a: a suggestion is never copied | pm:request-2026-11-26-templates.md "suggests: rename [Customer] to [Client]" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Accept an Editor's suggested change into the template's draft](../../answers/legal-template-suggestion-accept.md), [Keep an Editor's change to a template as a suggested change](../../answers/legal-template-suggestion-create.md), [Reject an Editor's suggested change](../../answers/legal-template-suggestion-reject.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template-field.delete (Delete a field, turning its placeholders back into words) | legal-template-suggestion.l.field | keep | A suggestion whose text or field is gone | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-suggestion.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-suggestion.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template-field.delete-placeholder (Delete one placeholder, and its field when it was the last) | legal-template-suggestion.l.field | keep | when the last place takes the field with it, a waiting suggestion on that field keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete-placeholder.md) |
| legal-template-field.delete (Delete a field, turning its placeholders back into words) | legal-template-suggestion.l.field | keep | a waiting suggestion on the deleted field, such as a rename of it, keeps waiting, marked "This suggestion is no longer valid.", and can only be rejected | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | [open](../../answers/legal-template-field-delete.md) |
| legal-template-field.rename (Rename a field everywhere it is used) | legal-template-suggestion.l.field | keep | a waiting suggestion on the field names it by its key, so it stays on the renamed field and still applies | legal-template-field.rename.r.renames-every-placeholder | [open](../../answers/legal-template-field-rename.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-template-suggestion.l.template | keep | a suggestion still waiting stays waiting, marked as before, and is not in the version | legal-template-version.publish.r.only-accepted-wording-is-published | [open](../../answers/legal-template-version-publish.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-suggestion.l.template | keep | a waiting suggestion stays waiting and marked, and cannot be accepted or rejected until a Restore | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-suggestion.l.template | keep | the original's suggestions stay on it, waiting or settled; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-suggestion.l.template | cascade | every suggestion, waiting or settled, goes with the template | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.reclaim-into-the-draft (Bring a closed Word session's changes into the draft) | legal-template-suggestion.l.template | keep | a waiting suggestion on words changed in Word stays, marked "The text changed since this was suggested" | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-reclaim-into-the-draft.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template-suggestion.l.template | keep | a waiting suggestion whose text the restore changed stays, marked "The text changed since this was suggested"; one whose text or field is gone is legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-restore-a-version.md) |
| legal-template.restore (Restore an archived template as a draft) | legal-template-suggestion.l.template | keep | a suggestion that waited through the archive is waiting again and can be accepted or rejected | legal-template.restore.r.restore-always-comes-back-as-a-draft | [open](../../answers/legal-template-restore.md) |
| legal-template.update (Type into a template's wording, or rename it) | legal-template-suggestion.l.template | keep | a waiting suggestion on words the owner or a Legal Admin changes stays, marked "The text changed since this was suggested", and accepting it still applies it | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | [open](../../answers/legal-template-update.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the accepted <name>'s change kind on Template activity events (`kind.legal-template-activity.change-accepted`) | legal-template-suggestion.accept | [open](../../answers/legal-template-suggestion-accept.md) |
| the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events (`kind.legal-template-activity.detail-changed`) | legal-template-suggestion.accept | [open](../../answers/legal-template-suggestion-accept.md) |
| the suggested a change (an Editor, in Clavia, in Word or through Clavia) kind on Template activity events (`kind.legal-template-activity.change-suggested`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| Clavia (agent) (`actor.clavia`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Type into a template's wording, or rename it (`legal-template.update`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Change a template's type, jurisdiction or language in Details (`legal-template.set-detail`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Change a template by asking Clavia in its conversation (`legal-template.edit-with-chat`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Rework a template in its conversation when the change is one of scope (`legal-template.rework-with-chat`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Bring a closed Word session's changes into the draft (`legal-template.reclaim-into-the-draft`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Take a new version of a kept template from an uploaded file or signed contracts (`legal-template.take-a-new-version-from-a-file`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Add a field by typing a placeholder (`legal-template-field.add`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Rename a field everywhere it is used (`legal-template-field.rename`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Delete a field, turning its placeholders back into words (`legal-template-field.delete`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the action Delete one placeholder, and its field when it was the last (`legal-template-field.delete-placeholder`) | legal-template-suggestion.create | [open](../../answers/legal-template-suggestion-create.md) |
| the rejected <name>'s change kind on Template activity events (`kind.legal-template-activity.change-rejected`) | legal-template-suggestion.reject | [open](../../answers/legal-template-suggestion-reject.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may see a suggestion is one rule (legal-template-suggestion.r.who-sees-the-marks), and who
may make or settle one are the template's conditions (legal-template.c.may-suggest,
legal-template.c.may-manage).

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
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.matt-asks-clavia]
sources:
  - pm:request-2026-11-26-templates.md "A change asked of Clavia by an Editor carries **both names**:"
  - pm:request-2026-11-26-templates.md "(in Word, where a change has one author name:"
```

```example
id: legal-template-suggestion.x.matt-asks-clavia
rules: [legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names]
case: n/a: an always-true rule, not a case
states: [legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor, asks Clavia in the template's conversation to shorten the confidentiality period
when: Roger points at the change in Clavia, then opens the template in Word
then:
  - the mark reads "Matt Rivera via Clavia"; in Word the change's author reads "Matt Rivera (via Clavia)"
proof: none
```

#### legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too · Field and detail changes by an Editor are suggestions too
**When** an Editor adds, renames or deletes a field, deletes a placeholder, or changes the type, language or jurisdiction, **the system shall** keep it as a suggestion that reads like "Matt Rivera suggests: rename [Customer] to [Client]", and leave the draft's fields and details as they were.

```rule
id: legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too
ears: event
uses: [legal-template-suggestion.f.kind, legal-template-suggestion.f.change, legal-template.c.may-suggest]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.x.customer-to-client]
sources:
  - pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too"
  - pm:request-2026-11-26-templates.md "suggests: rename [Customer] to [Client]"
  - pm:request-2026-11-26-templates.md "For Editors, renames and deletes are suggestions (9.9)."
```

```example
id: legal-template-suggestion.x.customer-to-client
rules: [legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too]
case: n/a: an always-true rule, not a case
states: [legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor, renames the field Customer to Client, and sets Jurisdiction to Ireland
when: Roger opens the template
then:
  - he sees "Matt Rivera suggests: rename [Customer] to [Client]" and a suggestion on Jurisdiction
  - the Fields tab still lists Customer, and Details still reads the old jurisdiction
proof: none
```

#### legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text · A suggestion survives a change to its text
**When** the owner or a Legal Admin changes text that has a waiting suggestion, **the system shall** keep the suggestion waiting, mark it "The text changed since this was suggested", and still apply it when it is accepted.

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

#### legal-template-suggestion.r.the-author-takes-it-back · An Editor takes back their own waiting words
**When** an Editor deletes words they inserted in a waiting suggestion, **the system shall** take that part of their suggestion back, as Word does, and change no other person's suggestion.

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
| legal-template-suggestion.keep.with-its-template | A suggestion is kept as long as its template, waiting, accepted or rejected; nothing removes one on a timer. Its one personal field is its author; a delete of the template erases it with the suggestion, and what that delete takes and when is legal-template.delete.r.what-a-delete-takes. How long an accepted or rejected suggestion is kept is part of q.legal-template-suggestion-store | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected." |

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
status: open
answer: none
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
