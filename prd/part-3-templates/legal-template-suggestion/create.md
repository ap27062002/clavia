---
id: legal-template-suggestion.create
kind: action
thing: legal-template-suggestion
verb: create
title: Keep an Editor's change to a template as a suggested change
feature: feat.template-review.scope.suggested-changes
who_may: [actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.update, legal-template.set-detail, legal-template.edit-with-chat, legal-template.rework-with-chat, legal-template.reclaim-into-the-draft, legal-template.take-a-new-version-from-a-file, legal-template-field.add, legal-template-field.rename, legal-template-field.delete, legal-template-field.delete-placeholder]
touches: [legal-template-suggestion.l.template, legal-template-suggestion.l.author, legal-template-suggestion.l.field]
writes_fields: [legal-template-suggestion.f.template, legal-template-suggestion.f.kind, legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia, legal-template-suggestion.f.made-on, legal-template-suggestion.f.change, legal-template-suggestion.f.text-changed-since, legal-template-suggestion.f.state]
writes_history: [kind.legal-template-activity.change-suggested]
edits_kinds: []
reads: [legal-template, legal-template-field]
ours: no-code-yet
status: draft
old_ids: []
---

# Keep an Editor's change to a template as a suggested change

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-suggestion-create.md](../../answers/legal-template-suggestion-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-template-suggestion.create.r.every-editor-change-is-a-suggestion · Every change an Editor makes is kept as a suggestion
**When** an Editor of a template changes it, typed in Clavia, made in Word in Reviewing mode, or asked of Clavia, **the system shall** keep the change as a waiting suggestion on that template, with the Editor as its author and the time it was made, and leave the draft as it was.

```rule
id: legal-template-suggestion.create.r.every-editor-change-is-a-suggestion
ears: event
uses: [legal-template.c.may-suggest, legal-template.f.shared-with, legal-template-suggestion.f.author, legal-template-suggestion.f.made-on, legal-template-suggestion.f.template, legal-template-suggestion.f.state]
cases: []
states: [legal-template-suggestion.s.waiting, legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-types-thirty-days, legal-template-suggestion.create.x.matt-in-word]
sources:
  - pm:request-2026-11-26-templates.md "Every change an Editor makes — typed in Clavia, made in Word in Reviewing mode, or asked of Clavia — is a **suggested change**, not a change to the draft."
  - pm:request-2026-11-26-templates.md "Every change is a suggested change (Reviewing mode)"
  - pm:request-2026-11-26-templates.md "Suggest changes (they wait for the owner or a Legal Admin)"
```

The suggestion's author is written once and never changes; it is the name the mark shows to everyone
who can see the draft (legal-template-suggestion.r.who-sees-the-marks). Being an Editor is read from the one
share list (legal-template.f.shared-with) at the moment the change is saved.

#### legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors · A change Clavia makes on an Editor's ask is the Editor's suggestion
**When** Clavia changes a template on an Editor's ask, in Edit with Chat or when a file becomes a new version of a kept template, **the system shall** keep each change as a suggestion whose author is that Editor, marked as made via Clavia, and never as a change to the draft or as Clavia's own.

```rule
id: legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors
ears: event
uses: [legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia, legal-template.c.may-suggest]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-asks-for-mutual-confidentiality]
sources:
  - pm:request-2026-11-26-templates.md "an Editor's ask lands as suggested changes."
  - pm:request-2026-11-26-templates.md "the changes land as **suggested changes**"
```

How Clavia works on an Editor's ask is conv.template-drafting.r.clavia-acts-with-the-askers-rights;
the reply's last line is the Edit with Chat page's (legal-template.edit-with-chat). A change the
Editor typed or made in Word is marked as not made via Clavia.

#### legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion · An Editor's rename of the template is a suggestion
**When** an Editor types in the template's title or uses Name ▾ → Rename, **the system shall** keep the new name as a suggestion and leave the template's name as it was until the owner or a Legal Admin accepts it.

```rule
id: legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion
ears: event
uses: [legal-template-suggestion.f.kind, legal-template-suggestion.f.change, legal-template.f.title]
cases: []
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-renames-the-nda]
sources:
  - pm:request-2026-11-26-templates.md "For Editors it is a suggestion. The name check for published templates is made at Publish (2.7)."
```

The name is not one of the details the thing page lists under legal-template-suggestion.f.kind
(type, language, jurisdiction); the request to add it there is in this run's notes.

#### legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was · A waiting suggestion changes nothing anyone uses
**While** a suggestion waits, **the system shall** leave the template's draft, name, fields, details, Last updated, Version and Publish button as they were, so Intake, Use Template and a Publish made meanwhile see none of it.

```rule
id: legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was
ears: state
uses: [legal-template.f.blocks, legal-template.f.last-updated, legal-template.c.has-unpublished-changes]
cases: []
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft."
  - pm:request-2026-11-26-templates.md "When its wording, fields or details last changed."
  - pm:request-2026-11-26-templates.md "Only accepted text is published."
```

Last updated counts changes to the template itself (legal-template.r.last-updated-moves-on-every-change-and-never-on-use);
a suggestion is not one until it is accepted (legal-template-suggestion.accept).

#### legal-template-suggestion.create.r.writes-a-suggested-a-change-line · Making a suggestion writes one Activity line
**When** a suggestion is kept, **the system shall** write one line in the template's Activity, "suggested a change", naming the Editor and when, and send no message, email or notification to anyone.

```rule
id: legal-template-suggestion.create.r.writes-a-suggested-a-change-line
ears: event
uses: [legal-template-suggestion.f.author, legal-template-suggestion.f.made-on]
cases: [outside]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "suggested a change; accepted or rejected <name>'s change"
  - pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments."
```

The line is legal-template.history.change-suggested: ids only, never the suggested words. Telling the
owner about a suggestion is planned for later (feat.template-review.scope.notifications, out).

#### legal-template-suggestion.create.r.only-an-editor-suggests · Only an Editor's change becomes a suggestion; anyone else's is refused
**If** a change arrives from someone who may neither change the template directly nor suggest (a Commenter, a person it is not shared with, or anyone else who only reads it), **then the system shall** refuse it on the server, keep no suggestion and leave the draft as it was.

```rule
id: legal-template-suggestion.create.r.only-an-editor-suggests
ears: unwanted
uses: [legal-template.c.may-suggest, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with, legal-template-suggestion.f.author]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.lena-calls-the-save, legal-template-suggestion.create.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "**Commenters** and everyone else read only."
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

The owner's and a Legal Admin's changes are not suggestions: they go straight into the draft
(legal-template.c.may-change, legal-template.r.wording-changes-in-clavia-and-in-word). See
legal-template.r.the-server-checks-every-action for every template call.

#### legal-template-suggestion.create.r.no-suggestion-while-read-only · No suggestion on a read-only template
**If** an Editor's change arrives while the template is Archived, or while an older version is on show, **then the system shall** refuse it, keep no suggestion and leave the template as it was.

```rule
id: legal-template-suggestion.create.r.no-suggestion-while-read-only
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.c.may-suggest]
cases: [who-may]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-on-the-old-msa, legal-template-suggestion.create.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
```

#### legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more · An Editor taken off the share list suggests no more
**If** an Editor is taken off the template's share list, or moved to Commenter, while they still have it open, **then the system shall** refuse their next change and keep no suggestion from it.

```rule
id: legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more
ears: unwanted
uses: [legal-template.f.shared-with, legal-template.c.may-suggest]
cases: [who-may, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-is-taken-off, legal-template-suggestion.create.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "Removing someone takes their access away at once."
```

#### legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait · A removed Editor's waiting suggestions still wait
**When** an Editor with suggestions waiting is taken off the template's share list, **the system shall** keep those suggestions waiting, for the owner and Legal Admins to accept or reject, with the Editor still named as their author.

```rule
id: legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait
ears: event
uses: [legal-template.f.shared-with, legal-template-suggestion.f.author, legal-template-suggestion.f.state]
cases: [deleted-link]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-is-taken-off]
sources:
  - pm:request-2026-11-26-templates.md "Removing someone takes their access away at once."
  - pm:answers.md "they keep waiting for the owner or a Legal Admin, still named as that Editor's"
```

#### legal-template-suggestion.create.r.how-much-is-one-suggestion · How much of an Editor's change is one suggestion
**When** an Editor's change is kept, **the system shall** keep one suggestion for each change as Word counts tracked changes, so a run of typed words is one, a replaced word is one, and each change of a Reviewing session comes back as its own; a placeholder typed by an Editor whose field is new is one wording suggestion that also adds the field when accepted.

```rule
id: legal-template-suggestion.create.r.how-much-is-one-suggestion
ears: event
uses: [legal-template-suggestion.f.change, legal-template-suggestion.f.kind]
cases: [empty-input]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-in-word, legal-template-suggestion.create.x.matt-types-a-new-placeholder]
sources:
  - pm:request-2026-11-26-templates.md "They appear **the way Word shows tracked changes**, as in Intake: inserted words marked, deleted words struck through; pointing at one shows who made it and when."
  - pm:answers.md "as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted"
```

How much is one suggestion decides what Accept and Reject take at a time
(q.legal-template-suggestion-accept-and-reject-follow-intake) and how many "suggested a change" lines
Activity holds.

## 3. Examples

```example
id: legal-template-suggestion.create.x.matt-types-thirty-days
rules: [legal-template-suggestion.create.r.every-editor-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line, legal-template-suggestion.create.r.only-an-editor-suggests, legal-template-suggestion.create.r.no-suggestion-while-read-only, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more]
case: happy path
states: [legal-template.s.published, legal-template-suggestion.s.waiting]
given:
  - Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor
when: Matt selects "60 days" in clause 4 and types "30 days"
then:
  - Matt sees "60" struck through and "30" marked, with his name and the time when he points at it
  - the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved
  - Activity has a new line: Matt Rivera suggested a change
  - no one gets an email or a notification
  - read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days"
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-in-word
rules: [legal-template-suggestion.create.r.every-editor-change-is-a-suggestion, legal-template-suggestion.create.r.how-much-is-one-suggestion]
case: outside
states: [legal-template-suggestion.s.waiting]
given:
  - Matt opens "Mutual NDA (UK)" in Word, which opens in Reviewing mode for him
when: he deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word
then:
  - the session's changes come back as Matt's suggestions, not into the draft
  - there are two suggestions, one per tracked change, each made on the time Word recorded
  - read back: Roger reopens the template page and sees both marks; the draft's clause 6 still holds the sentence
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-asks-for-mutual-confidentiality
rules: [legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors]
case: n/a: the happy path of a change asked of Clavia
states: [legal-template-suggestion.s.waiting]
given:
  - Matt opens Edit with Chat on "Mutual NDA (UK)"
when: he asks "make confidentiality mutual" and Clavia rewrites clause 3
then:
  - the rewrite is kept as Matt's suggestion, made via Clavia; the draft's clause 3 is unchanged
  - read back: Roger reopens the template and points at the change in clause 3; it reads "Matt Rivera via Clavia"
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-renames-the-nda
rules: [legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion]
case: n/a: an Editor's rename, the happy path
states: [legal-template-suggestion.s.waiting]
given:
  - Matt is the Editor of "Mutual NDA (UK)"
when: he picks Name ▾ → Rename, types "Mutual NDA (England)" and presses Enter
then:
  - the name is kept as Matt's suggestion; the list and the header still read "Mutual NDA (UK)"
  - read back: Roger opens the Templates list and the row still reads "Mutual NDA (UK)"; on the template page he sees Matt's suggested name
proof: none
```

```example
id: legal-template-suggestion.create.x.lena-calls-the-save
rules: [legal-template-suggestion.create.r.only-an-editor-suggests]
case: who-may
states: []
given:
  - Lena is a Commenter on "Mutual NDA (UK)"; her page offers no typing in the wording
when: the call that saves typing arrives at the server in her name
then:
  - it is refused; no suggestion is kept and the draft is unchanged
  - read back: Roger reopens the template and sees no mark from Lena, and Activity has no line from her
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-on-the-old-msa
rules: [legal-template-suggestion.create.r.no-suggestion-while-read-only]
case: who-may
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived; Matt is its Editor
when: Matt opens it and tries to type in clause 2, and a call to save his typing reaches the server
then:
  - the wording takes no typing, and the call is refused; no suggestion is kept
  - read back: once Roger restores "Old MSA" to a draft, Matt's typing in clause 2 becomes his suggestion again
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-is-taken-off
rules: [legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait]
case: deleted-link
states: [legal-template-suggestion.s.waiting]
given:
  - Matt has one suggestion waiting on "DPA (EU)", a Draft, and still has its page open
when: Roger takes Matt off the share list, then Matt types in clause 5
then:
  - Matt's typing is refused and no new suggestion is kept
  - his earlier suggestion still waits, and Roger sees it named as Matt's
  - read back: Roger reopens "DPA (EU)" and sees one mark, Matt's earlier one
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-types-a-new-placeholder
rules: [legal-template-suggestion.create.r.how-much-is-one-suggestion]
case: empty-input
states: [legal-template-suggestion.s.waiting]
given:
  - "Mutual NDA (UK)" has no field Notice address; Matt is its Editor
when: Matt types "[Notice address]" at the end of clause 12
then:
  - one wording suggestion is kept; the Fields list still has no Notice address
  - had Matt typed a word and deleted it again before it saved, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back)
  - read back: after Roger accepts it, the Fields list shows Notice address, Used once
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-suggestion.create~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | the template's draft, name, fields, details and Last updated stay as they were; the suggestion only points at it | legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was | decided | see legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was |
| legal-template-suggestion.create~legal-template-suggestion.l.author | legal-template-suggestion.l.author | keep | the Editor's user record is not touched; the suggestion keeps their id as its author | legal-template-suggestion.create.r.every-editor-change-is-a-suggestion | decided | see legal-template-suggestion.create.r.every-editor-change-is-a-suggestion |
| legal-template-suggestion.create~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | a field the suggestion would rename or delete stays as it is, listed and used as before, until the suggestion is accepted | legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too | decided | see legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too |

## 5. People part way through
None: a suggestion has no part-way state, and no reach row names one (legal-template-suggestion,
sections 4 and 5). Its Editor waits for nothing while it is open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-suggestion.create.k.same-time | same-time | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words |
| legal-template-suggestion.create.k.copy | copy | n/a: a suggestion is never copied; a clone carries the wording without its waiting suggestions (legal-template-suggestion.l.template) |
| legal-template-suggestion.create.k.outside | outside | legal-template-suggestion.create.r.writes-a-suggested-a-change-line |
| legal-template-suggestion.create.k.who-may | who-may | legal-template-suggestion.create.r.only-an-editor-suggests |
| legal-template-suggestion.create.k.server-check | server-check | legal-template-suggestion.create.r.only-an-editor-suggests |
| legal-template-suggestion.create.k.time | time | n/a: a suggestion is kept when the change that starts it saves, a moment after typing stops as legal-template.update saves, or when a Word session's changes come back; no timer or date changes it afterwards |
| legal-template-suggestion.create.k.empty-input | empty-input | legal-template-suggestion.create.x.matt-types-a-new-placeholder |
| legal-template-suggestion.create.k.deleted-link | deleted-link | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more |
| legal-template-suggestion.create.k.read-cap | read-cap | n/a: it reads one template and its fields to place the change; no list of rows is read |
| legal-template-suggestion.create.k.lands-where | lands-where | n/a: a suggestion is filed on the template the Editor changed, the only place it can go; no other parent can be picked |
| legal-template-suggestion.create.k.read-only | read-only | legal-template-suggestion.create.r.no-suggestion-while-read-only |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-suggestion.create.t.via-clavia | screen.template-page.suggestion-mark | Matt Rivera via Clavia | the change was asked of Clavia by the Editor named; it is that Editor's suggestion, not Clavia's, and waits for the owner or a Legal Admin | legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors | n/a: no code yet |
| legal-template-suggestion.create.t.field-suggestion | screen.template-page.suggestion-mark | Matt Rivera suggests: rename [Customer] to [Client] | the field keeps its old name in the Fields list and in every placeholder until the suggestion is accepted | legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too | n/a: no code yet |
| legal-template-suggestion.create.t.activity-line | screen.template-page.tab-activity | suggested a change | one line per suggestion kept, naming the Editor and when; the line holds no suggested words | legal-template-suggestion.create.r.writes-a-suggested-a-change-line | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-suggestion-how-much-is-one
blocks: [legal-template-suggestion.create.r.how-much-is-one-suggestion]
ask: How much of an Editor's change is one suggestion, which Accept and Reject then take at a time and Activity counts as one line?
options: [as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted | one per paragraph an Editor changes, however many words | one per editing session: everything an Editor changes before they leave the page or close Word]
recommended: as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted
default_if_no_answer: as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "as Word counts tracked changes: each run of inserted or deleted words is one, a replaced word is one, and each change of a Reviewing session is its own; a typed placeholder with a new field is one wording suggestion that adds the field when accepted"
```

```question
id: q.legal-template-suggestion-when-the-editor-loses-access
blocks: [legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait]
ask: An Editor with suggestions still waiting is taken off the template's share list, or moved to Commenter. What becomes of those suggestions?
options: [they keep waiting for the owner or a Legal Admin, still named as that Editor's | they are rejected by themselves, and Activity says so | they are taken back, as if never made]
recommended: they keep waiting for the owner or a Legal Admin, still named as that Editor's
default_if_no_answer: they keep waiting for the owner or a Legal Admin, still named as that Editor's
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "they keep waiting for the owner or a Legal Admin, still named as that Editor's"
```
