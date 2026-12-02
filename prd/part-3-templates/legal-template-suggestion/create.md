---
id: legal-template-suggestion.create
kind: action
thing: legal-template-suggestion
verb: create
title: Keep a tracked change to a template as a suggested change
feature: feat.template-review.scope.suggested-changes
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.open-in-editor, legal-template.reclaim-into-the-draft]
touches: [legal-template-suggestion.l.template, legal-template-suggestion.l.author, legal-template-suggestion.l.field]
writes_fields: [legal-template-suggestion.f.template, legal-template-suggestion.f.kind, legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia, legal-template-suggestion.f.made-on, legal-template-suggestion.f.change, legal-template-suggestion.f.text-changed-since, legal-template-suggestion.f.state]
writes_history: [kind.legal-template-activity.change-suggested]
edits_kinds: []
reads: [legal-template, legal-template-field]
ours: no-code-yet
status: draft
old_ids: [legal-template-suggestion.create.r.every-editor-change-is-a-suggestion -> legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors -> legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion, legal-template-suggestion.create.r.only-an-editor-suggests -> legal-template-suggestion.create.r.only-who-may-change-makes-one, legal-template-suggestion.create.x.matt-types-thirty-days -> legal-template-suggestion.create.x.matt-tracks-thirty-days, legal-template-suggestion.create.x.matt-asks-for-mutual-confidentiality -> legal-template-suggestion.create.x.matts-ask-goes-into-the-draft]
---

# Keep a tracked change to a template as a suggested change

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-suggestion-create.md](../../answers/legal-template-suggestion-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion · A tracked change is kept as a suggestion
**When** a change to a template's wording is made with Word's Track changes on, in its Word file, **the system shall** keep it as a waiting suggestion on that template, with the person who made it (as Word records them) as its author and the time it was made, and leave the draft as it was; a change made with Track changes off, and every change typed in Clavia's own editor, which has no Track changes (legal-template.update.r.no-track-changes-in-the-clavia-editor), goes straight into the draft.

```rule
id: legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion
ears: event
uses: [legal-template.c.may-suggest, legal-template.c.may-change, legal-template-suggestion.f.author, legal-template-suggestion.f.made-on, legal-template-suggestion.f.template, legal-template-suggestion.f.state]
cases: []
states: [legal-template-suggestion.s.waiting, legal-template.s.draft, legal-template.s.published]
status: unknown
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: [q.legal-template-suggestions-with-no-source]
examples: [legal-template-suggestion.create.x.matt-tracks-thirty-days, legal-template-suggestion.create.x.matt-in-word]
sources:
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
  - pm:request-2026-11-26-templates.md "Trust Word as it is"
  - pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there"
```

The suggestion's author is written once and never changes; it is the name the mark shows to everyone
who can see the draft (legal-template-suggestion.r.who-sees-the-marks). Whether Track changes is on is
Word's, never set or forced by Clavia for anyone (dec.2026-11-27.word-is-trusted-as-it-is); the request's
Reviewing mode for Editors is gone.

#### legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion · A change Clavia makes on an ask is never a suggestion
**When** Clavia changes a template on anyone's ask, the owner's, a Legal Admin's or an Editor's, in Edit with Chat or when a file becomes a new version of a kept template, **the system shall** put the change into the draft and save a version (legal-template-version.r.each-clavia-change-saves-a-version), and keep no suggestion of it.

```rule
id: legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion
ears: event
uses: [legal-template.c.may-change, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-suggestion.create.x.matts-ask-goes-into-the-draft]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "But we can still change using the chat via agent.. so thats fine"
```

Until 27 Nov an ask of an Editor's became suggestions with two names on each mark
(pm:request-2026-11-26-templates.md "an Editor's ask lands as suggested changes."), no longer.
How Clavia works on an ask is conv.template-drafting.r.clavia-acts-with-the-askers-rights.

#### legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion · An Editor's rename of the template is a suggestion
**When** an Editor types in the template's title or uses Name ▾ → Rename, **the system shall** keep the new name as a suggestion and leave the template's name as it was until the owner or a Legal Admin accepts it.

```rule
id: legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion
ears: event
uses: [legal-template-suggestion.f.kind, legal-template-suggestion.f.change, legal-template.f.title]
cases: []
states: [legal-template-suggestion.s.waiting]
level: edge
status: removed
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: []
sources:
  - pm:request-2026-11-26-templates.md "For Editors it is a suggestion. The name check for published templates is made at Publish (2.7)."
```

Removed on 2026-11-27: an Editor renames the template as the owner does
(legal-template.update.r.an-editors-rename-goes-into-the-draft), and a name is never a suggestion
(legal-template-suggestion.r.only-wording-is-suggested), under dec.2026-11-27.editors-edit-the-draft-directly.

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
examples: [legal-template-suggestion.create.x.matt-tracks-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft."
  - pm:request-2026-11-26-templates.md "When its wording, fields or details last changed."
  - pm:request-2026-11-26-templates.md "Only accepted text is published."
```

Last updated counts changes to the template itself (legal-template.r.last-updated-moves-on-every-change-and-never-on-use);
a suggestion is not one until it is accepted (legal-template-suggestion.accept).

#### legal-template-suggestion.create.r.writes-a-suggested-a-change-line · Making a suggestion writes one Activity line
**When** a suggestion is kept, **the system shall** write one line in the template's Activity, "suggested a change", naming its author and when, and send no message, email or notification to anyone.

```rule
id: legal-template-suggestion.create.r.writes-a-suggested-a-change-line
ears: event
uses: [legal-template-suggestion.f.author, legal-template-suggestion.f.made-on]
cases: [outside]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-tracks-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "suggested a change; accepted or rejected <name>'s change"
  - pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments."
```

The line is legal-template.history.change-suggested: ids only, never the suggested words. Telling the
owner about a suggestion is planned for later (feat.template-review.scope.notifications, out).

#### legal-template-suggestion.create.r.only-who-may-change-makes-one · Only someone who may change the template makes a suggestion; anyone else's is refused
**If** a tracked change arrives from someone who may not change the template (a Commenter, a person it is not shared with, or anyone else who only reads it), **then the system shall** refuse it on the server, keep no suggestion and leave the draft as it was.

```rule
id: legal-template-suggestion.create.r.only-who-may-change-makes-one
ears: unwanted
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with, legal-template-suggestion.f.author]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template-suggestion.create.x.lena-calls-the-save, legal-template-suggestion.create.x.matt-tracks-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "**Commenters** and everyone else read only."
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
```

The owner, a Legal Admin and an Editor all may (legal-template.c.may-change). See
legal-template.r.the-server-checks-every-action for every template call.

#### legal-template-suggestion.create.r.no-suggestion-while-read-only · No suggestion on a read-only template
**If** a tracked change arrives while the template is Archived, or while an older version is on show, **then the system shall** refuse it, keep no suggestion and leave the template as it was.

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
examples: [legal-template-suggestion.create.x.matt-on-the-old-msa, legal-template-suggestion.create.x.matt-tracks-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
```

#### legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more · An Editor taken off the share list changes nothing more
**If** an Editor is taken off the template's share list, or moved to Commenter, while they still have it open in Word, **then the system shall** refuse their next change, tracked or not, and keep no suggestion from it.

```rule
id: legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more
ears: unwanted
uses: [legal-template.f.shared-with, legal-template.c.may-change]
cases: [who-may, deleted-link]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-suggestion.create.x.matt-is-taken-off, legal-template-suggestion.create.x.matt-tracks-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "Removing someone takes their access away at once."
```

#### legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait · A removed Editor's waiting suggestions still wait
**When** a person with suggestions waiting is taken off the template's share list, **the system shall** keep those suggestions waiting, to be accepted or rejected, with that person still named as their author.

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

#### legal-template-suggestion.create.r.how-much-is-one-suggestion · How much of a tracked change is one suggestion
**When** tracked changes are kept, **the system shall** keep one suggestion for each change as Word counts tracked changes, so a run of typed words is one, a replaced word is one, and each tracked change of a Word session comes back as its own; a placeholder typed among tracked words whose field is new is one wording suggestion that also adds the field when accepted.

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
Activity holds. The answer spoke of a Reviewing session; since 27 Nov that is any Word session with
Track changes on.

## 3. Examples

```example
id: legal-template-suggestion.create.x.matt-tracks-thirty-days
rules: [legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.writes-a-suggested-a-change-line, legal-template-suggestion.create.r.only-who-may-change-makes-one, legal-template-suggestion.create.r.no-suggestion-while-read-only, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more]
case: happy path
states: [legal-template.s.published, legal-template-suggestion.s.waiting, legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)", Published as v1 with no changes since; Matt Rivera is its Editor
when: Matt opens it in Word, turns on Track changes, selects "60 days" in clause 4 and types "30 days"
then:
  - Roger, watching the page in Clavia, sees "60" struck through and "30" marked, with Matt's name and the time when he points at it
  - the draft still reads "60 days"; Details still reads "v1"; Last updated has not moved
  - Activity has a new line: Matt Rivera suggested a change
  - no one gets an email or a notification
  - read back: Roger reopens "Mutual NDA (UK)" and sees Matt's mark on clause 4; Use Template on it still reads "60 days"
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-in-word
rules: [legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.how-much-is-one-suggestion]
case: outside
states: [legal-template-suggestion.s.waiting]
given:
  - Matt opens "Mutual NDA (UK)" in Word, where Track changes is off
when: he rewrites clause 2 with tracking off, turns Track changes on, deletes one sentence in clause 6 and adds a sentence in clause 9, then closes Word
then:
  - the clause 2 rewrite is in the draft, as any change of his is
  - the two tracked changes come back as Matt's suggestions, not into the draft, each made on the time Word recorded
  - read back: Roger reopens the template page; clause 2 reads as Matt rewrote it, two marks wait, and the draft's clause 6 still holds the sentence
proof: none
```

```example
id: legal-template-suggestion.create.x.matts-ask-goes-into-the-draft
rules: [legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion]
case: n/a: the happy path of a change asked of Clavia
states: []
given:
  - "Mutual NDA (UK)" is Published at v4; Matt Rivera is its Editor and opens Edit with Chat on it
when: he asks "make confidentiality mutual" and Clavia rewrites clause 3
then:
  - the rewrite is in the draft, with no mark, and Clavia saved v5, marked as made by Clavia
  - read back: Roger reopens the template; clause 3 reads as Clavia rewrote it, no suggestion waits, and Details reads "v5 · v4 published"
proof: none
```

```example
id: legal-template-suggestion.create.x.lena-calls-the-save
rules: [legal-template-suggestion.create.r.only-who-may-change-makes-one]
case: who-may
states: []
given:
  - Lena is a Commenter on "Mutual NDA (UK)"; she is not offered Open in Word and her page offers no typing
when: a call that saves a tracked change arrives at the server in her name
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
when: a tracked change of Matt's to clause 2 reaches the server
then:
  - the call is refused; no suggestion is kept, and the Archived template offers no Open in Word
  - read back: once Roger restores "Old MSA" to a draft, a tracked change of Matt's in Word becomes his suggestion again
proof: none
```

```example
id: legal-template-suggestion.create.x.matt-is-taken-off
rules: [legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait]
case: deleted-link
states: [legal-template-suggestion.s.waiting, legal-template.s.open-in-word]
given:
  - Matt has one tracked change waiting as a suggestion on "DPA (EU)", a Draft, and still has it open in Word
when: Roger takes Matt off the share list, then Matt types in clause 5 in Word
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
  - "Mutual NDA (UK)" has no field Notice address; Matt is its Editor and has it open in Word with Track changes on
when: Matt types "[Notice address]" at the end of clause 12
then:
  - one wording suggestion is kept; the Fields list still has no Notice address
  - had Matt typed a word and deleted it again before it synced, no suggestion is kept (legal-template-suggestion.r.the-author-takes-it-back)
  - read back: after Roger accepts it, the Fields list shows Notice address, Used once
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-suggestion.create~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | the template's draft, name, fields, details and Last updated stay as they were; the suggestion only points at it | legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was | decided | see legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was |
| legal-template-suggestion.create~legal-template-suggestion.l.author | legal-template-suggestion.l.author | keep | the author's user record is not touched; the suggestion keeps the id of the person Word names | legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | decided | see legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion |
| legal-template-suggestion.create~legal-template-suggestion.l.field | legal-template-suggestion.l.field | keep | a field a tracked placeholder names stays as it is, listed and used as before, until the suggestion is accepted | legal-template-suggestion.r.only-wording-is-suggested | decided | see legal-template-suggestion.r.only-wording-is-suggested |

## 5. People part way through
None: a suggestion has no part-way state, and no reach row names one (legal-template-suggestion,
sections 4 and 5). Its author waits for nothing while it is open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-suggestion.create.k.same-time | same-time | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words |
| legal-template-suggestion.create.k.copy | copy | n/a: a suggestion is never copied; a clone carries the wording without its waiting suggestions (legal-template-suggestion.l.template) |
| legal-template-suggestion.create.k.outside | outside | legal-template-suggestion.create.r.writes-a-suggested-a-change-line |
| legal-template-suggestion.create.k.who-may | who-may | legal-template-suggestion.create.r.only-who-may-change-makes-one |
| legal-template-suggestion.create.k.server-check | server-check | legal-template-suggestion.create.r.only-who-may-change-makes-one |
| legal-template-suggestion.create.k.time | time | n/a: a suggestion is kept when a tracked change reaches Clavia, live from an open Word file or when a Word session's changes come back; no timer or date changes it afterwards |
| legal-template-suggestion.create.k.empty-input | empty-input | legal-template-suggestion.create.x.matt-types-a-new-placeholder |
| legal-template-suggestion.create.k.deleted-link | deleted-link | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more |
| legal-template-suggestion.create.k.read-cap | read-cap | n/a: it reads one template and its fields to place the change; no list of rows is read |
| legal-template-suggestion.create.k.lands-where | lands-where | n/a: a suggestion is filed on the template whose Word file holds the tracked change, the only place it can go; no other parent can be picked |
| legal-template-suggestion.create.k.read-only | read-only | legal-template-suggestion.create.r.no-suggestion-while-read-only |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-suggestion.create.t.activity-line | screen.template-page.tab-activity | suggested a change | one line per suggestion kept, naming its author and when; the line holds no suggested words | legal-template-suggestion.create.r.writes-a-suggested-a-change-line | n/a: no code yet |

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
