---
id: legal-template.update
kind: action
thing: legal-template
verb: update
title: Type into a template's wording, or rename it
feature: feat.template-page.scope.wording
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.wording, screen.template-page.title, screen.template-page.rename, screen.template-page.beside-name]
started_by: []
touches: [legal-template-suggestion.l.template, legal-template-comment.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.title, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.update.r.an-editors-typing-is-a-suggestion -> legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.r.an-editors-rename-is-a-suggestion -> legal-template.update.r.an-editors-rename-goes-into-the-draft, legal-template.update.x.matt-suggests-thirty-days -> legal-template.update.x.matt-types-thirty-days, legal-template.update.x.matt-suggests-a-new-name -> legal-template.update.x.matt-renames-the-dpa, legal-template.update.x.roger-types-while-grace-is-in-word -> legal-template.update.x.roger-and-grace-type-in-two-clauses]
---

# Type into a template's wording, or rename it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-update.md](../../answers/legal-template-update.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On the template page the wording sits in the middle, laid out as its Word file
(legal-template.r.the-wording-is-laid-out-as-its-word-file). People type here, in Clavia's own .docx editor with Word's
main features, and everything can also be asked of Clavia in the chat
(legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features), as Hitansh Chandra put it:
pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent."
There is no Open in Word and no Word mode: a template is changed only in Clavia
(legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). The owner, Legal Admins and
Editors type straight into it (dec.2026-11-27.editors-edit-the-draft-directly); there is no Save button,
and each change saves a moment after typing stops, into the draft
(legal-template.r.every-change-goes-into-the-draft). Typing in the title renames the template, as Name ▾
→ Rename does, and as typing over the name in the header of the template beside its conversation
does (screen.template-page.beside-name). A Commenter and everyone else read only. Typing a name in brackets makes a placeholder
(legal-template-field.add). The editor has no Track changes, for anyone: every change typed here goes
straight into the draft (legal-template.update.r.no-track-changes-in-the-clavia-editor, dec.2026-12-02.no-track-changes-in-the-clavia-editor).
Nothing of it is built (`ours: no-code-yet`).

Until 26 Nov this page was "edit or approve": a legal admin edited a template that took effect at once,
and approved it by setting it live. Under dec.2026-11-26.owner-or-legal-admin-publishes and
dec.2026-11-26.word-edits-go-into-the-draft, approving is now Publish (legal-template-version.publish),
and every edit waits in the draft until then; the old rules stay below as removed.

## 2. Rules

#### legal-template.update.r.who-may · Who changes the wording and the name
**The system shall** let the owner, Legal Admins and Editors change a template's wording and name directly, an Editor as the owner does, and let a Commenter and everyone else read only, changing nothing; a call from anyone else is refused on the server.

```rule
id: legal-template.update.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may, server-check]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.update.x.lena-types-nothing, legal-template.update.x.roger-fixes-clause-4, legal-template.update.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "**Commenters** and everyone else read only."
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

#### legal-template.update.r.the-wording-follows-the-edit-mode · (removed) The wording is typed in Clavia only in Clavia mode
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode, and the wording is always typed in Clavia (legal-template.r.wording-changes-in-clavia-only). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show every template's content read only in Clavia, for the owner, Legal Admins and Editors too, take no typing in the wording or the title and refuse on the server a wording change sent from the page, and leave content changes to Word and to asking Clavia in the chat (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), whose changes still land. **While** the company edits templates in Clavia, **the system shall** take typing as legal-template.update.r.the-owner-and-legal-admins-type-straight-in and legal-template.update.r.an-editors-typing-goes-into-the-draft say.

```rule
id: legal-template.update.r.the-wording-follows-the-edit-mode
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-intake-settings.f.template-edit-mode, legal-template.f.blocks, legal-template.c.may-change]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.update.x.word-mode-keeps-roger-out-of-the-wording]
sources:
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
  - pm:request-2026-11-26-templates.md "Clavia mode: typed in Clavia, and Open in Word becomes Download."
  - pm:request-2026-11-26-templates.md "In both, Edit with Chat changes still land, with live sync to Word."
```

#### legal-template.update.r.renaming-in-word-mode · (removed) The name is changed in Clavia in Word mode too
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; Name ▾ → Rename works as it always did in Clavia (legal-template.update.r.who-may). As it was: **While** the company edits templates in Word, **the system shall** keep Name ▾ → Rename working in Clavia for the owner, Legal Admins and Editors, the name not being the template's content, while the title in the wording stays read only like the rest of it.

```rule
id: legal-template.update.r.renaming-in-word-mode
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.f.title, legal-template.c.may-change]
cases: [locked]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.update.x.word-mode-keeps-roger-out-of-the-wording]
sources:
  - pm:answers.md "yes: the name is not content; Name ▾ → Rename still works in Clavia, while the title in the wording is read only like the rest of it"
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work"
```

Hitansh Chandra had answered on 2026-11-27 that Rename works in Clavia in Word mode too
(q.legal-template-word-mode-rename); with Word mode gone, the answer has nothing left to hold.

#### legal-template.update.r.the-owner-and-legal-admins-type-straight-in · The owner, Legal Admins and Editors type straight into the wording
**When** the owner, a Legal Admin or an Editor types in the wording of a template that is not read only, **the system shall** put the change straight into the draft, with no mark (legal-template.update.r.no-track-changes-in-the-clavia-editor), and leave the published version as it was until the next Publish.

```rule
id: legal-template.update.r.the-owner-and-legal-admins-type-straight-in
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template.c.has-unpublished-changes]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.word-edits-go-into-the-draft
questions: []
examples: [legal-template.update.x.roger-fixes-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "The **owner and Legal Admins** type straight into it."
  - pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's"
```

#### legal-template.update.r.an-editors-typing-goes-into-the-draft · An Editor's typing goes into the draft
**When** an Editor types in the wording, **the system shall** put the change straight into the draft, as the owner's typing goes, and make no suggestion of it (legal-template.update.r.no-track-changes-in-the-clavia-editor).

```rule
id: legal-template.update.r.an-editors-typing-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.update.x.matt-types-thirty-days]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The request made an Editor's typing a suggested change (pm:request-2026-11-26-templates.md "**Editors'** typing becomes **suggested changes** (9.9)."); Hitansh Chandra changed the Editor's permissions on 27 Nov.

#### legal-template.update.r.no-track-changes-in-the-clavia-editor · No Track changes in Clavia's editor
**The system shall** offer no Track changes button or toggle in Clavia's own editor on the template page, for anyone, and put every change typed in the wording straight into the draft, with no mark and no suggestion.

```rule
id: legal-template.update.r.no-track-changes-in-the-clavia-editor
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.f.blocks]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-12-02.no-track-changes-in-the-clavia-editor
questions: []
examples: [legal-template.update.x.matt-types-thirty-days]
sources:
  - pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Follow the design"
  - pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there"
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
```

Hitansh Chandra answered on 2026-12-02 to follow the design, which has no Track changes control on the
template page, and to remove the button. It replaces his answer of 2026-11-27 to
q.legal-template-tracked-changes-in-the-clavia-editor (legal-template.update.r.tracked-changes-in-the-clavia-editor,
below, removed). Until 2026-12-03 a suggested change could still come from Word's own tracked changes in Word
mode; templates have no Open in Word since then (dec.2026-12-03.templates-have-no-open-in-word), so nothing
makes one, and whether suggestions leave Templates is q.legal-template-suggestions-with-no-source.

#### legal-template.update.r.tracked-changes-in-the-clavia-editor · (removed) Tracked changes in Clavia's editor
**While** the company edits templates in Clavia and a person who may change the draft has turned on Track changes in Clavia's editor, **when** they change the wording, **the system shall** keep each change as a waiting suggestion of theirs (legal-template-suggestion.create), shown as Word shows a tracked change, for the owner or a Legal Admin to accept or reject in Clavia.

```rule
id: legal-template.update.r.tracked-changes-in-the-clavia-editor
ears: complex
uses: [legal-template.c.wording-is-edited-in-word, legal-template.c.may-suggest, legal-template-suggestion.create]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: removed
decision: dec.2026-12-02.no-track-changes-in-the-clavia-editor
questions: []
examples: []
sources:
  - pm:answers.md "yes: Track changes is one of the editor's Word features; anyone who may change the draft may turn it on, as in Word, and a change made while it is on waits as a suggestion that the owner or a Legal Admin accepts or rejects in Clavia"
```

Removed on 2026-12-02: Clavia's editor has no Track changes
(legal-template.update.r.no-track-changes-in-the-clavia-editor, dec.2026-12-02.no-track-changes-in-the-clavia-editor).

#### legal-template.update.r.typing-saves-a-moment-after-it-stops · Typing saves a moment after it stops
**When** typing in the wording or the title stops for a moment, **the system shall** save what was typed, with no Save button, move the template's Last updated to that moment, and change nothing else of the template: not its owner, its status, its share list or its conversation.

```rule
id: legal-template.update.r.typing-saves-a-moment-after-it-stops
ears: event
uses: [legal-template.f.blocks, legal-template.f.title, legal-template.f.last-updated, legal-template.f.owner, legal-template.f.status, legal-template.f.shared-with, legal-template.f.conversation]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.roger-fixes-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "Typing saves a moment after it stops; there is no Save button. Every save moves Last updated."
```

How long "a moment" is, the request does not give a number; the rule moves no other field
(legal-template.r.last-updated-moves-on-every-change-and-never-on-use).

#### legal-template.update.r.typing-in-the-title-renames · Typing in the title renames the template
**When** the owner, a Legal Admin or an Editor types in the template's title, or picks Name ▾ → Rename and edits the name in the header, **the system shall** rename the template, keep the new name on Enter and put the old one back on Escape, and show "Renamed". When a name another Published template has is checked is legal-template.update.r.when-a-new-name-is-checked.

```rule
id: legal-template.update.r.typing-in-the-title-renames
ears: event
uses: [legal-template.f.title, legal-template.c.may-change, legal-template.r.two-published-templates-never-share-a-name]
cases: [keyboard]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.grace-renames-from-name-menu]
sources:
  - pm:request-2026-11-26-templates.md "Typing in the title renames the template."
  - pm:request-2026-11-26-templates.md "Name ▾ → Rename (edits the name in the header; Enter keeps, Escape puts it back), or typing in the title."
  - pm:request-2026-11-26-templates.md "The name check for published templates is made at Publish (2.7)."
  - pm:request-2026-11-26-templates.md "14. Messages: Renamed · "
```

The new name is the draft's name; the published version keeps its old name until the next
Publish, since a version holds the name (dec.2026-11-27.a-version-holds-the-details-too), and what a rename of a Published template shows
until then is legal-template.update.r.renaming-a-published-template. A key never changes with a rename
(legal-template.f.key), so requests that named the template still find it.

#### legal-template.update.r.when-a-new-name-is-checked · A draft's new name is checked at Publish
**When** a template that is not Published is renamed, on its page (the title or Name ▾ → Rename) or by asking Clavia in Edit with Chat, **the system shall** keep the new name, whatever other templates are called, and check it against the other Published templates' names at Publish, which refuses a taken name (legal-template-version.publish.r.a-taken-name-is-refused); a rename of a Published template is checked at once (legal-template.update.r.renaming-a-published-template).

```rule
id: legal-template.update.r.when-a-new-name-is-checked
ears: event
uses: [legal-template.f.title, legal-template.c.name-is-free, legal-template.r.two-published-templates-never-share-a-name, legal-template-version.publish.r.a-taken-name-is-refused, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template]
cases: [bad-input]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.one-name-two-ways]
sources:
  - pm:request-2026-11-26-templates.md "The name check for published templates is made at Publish (2.7)."
  - pm:request-2026-11-26-templates.md "A draft may hold any name; the check is made at Publish."
  - pm:request-2026-11-26-templates.md "Renames it (published names must be unique: a clash is refused)"
  - pm:request-2026-11-26-templates.md "is already a published template's name. Pick another."
  - pm:answers.md "the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name"
  - pm:answers.md "renaming a Published template to another Published template's name is refused at once, and the person is told a template with that name already exists"
```

#### legal-template.update.r.renaming-a-published-template · A Published template is never renamed to another Published template's name
**If** the owner, a Legal Admin or an Editor renames a Published template to the name of another Published template, compared ignoring case and spaces at the ends, **then the system shall** refuse the rename at once, put the old name back and say "A template with that name already exists."; a rename to a free name is kept in the draft, shown on the template page, and the template goes on being listed and offered under its published version's name until the next Publish.

```rule
id: legal-template.update.r.renaming-a-published-template
ears: unwanted
uses: [legal-template.f.title, legal-template-version.f.details, legal-template.r.two-published-templates-never-share-a-name, legal-template.c.name-is-free, legal-template.update.r.when-a-new-name-is-checked]
cases: [bad-input]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.saas-msa-renamed-to-a-published-name]
sources:
  - pm:request-2026-11-26-templates.md "Two **published** templates may not share a name (compared ignoring case and spaces at the ends)."
  - pm:request-2026-11-26-templates.md "Changes made after publishing wait in the draft until the next Publish (2.5)"
  - pm:request-2026-11-26-templates.md "The name check for published templates is made at Publish (2.7)."
  - pm:answers.md "renaming a Published template to another Published template's name is refused at once, and the person is told a template with that name already exists"
  - pm:answers.md "should not be allowed, we hould show this template type alreday exits"
```

The request says both that two Published templates never share a name and that the check is made at
Publish. Hitansh Chandra settled it on 2026-11-27: a Published template's rename to a taken name is
refused at once, and a draft's name is checked at Publish. A version keeps its own name
(legal-template-version.f.details, dec.2026-11-27.a-version-holds-the-details-too).

#### legal-template.update.r.an-editors-rename-goes-into-the-draft · An Editor renames the template as the owner does
**When** an Editor types in the title or uses Rename, **the system shall** rename the template in the draft, as an owner's rename does (legal-template.update.r.typing-in-the-title-renames), with the same name checks (legal-template.update.r.when-a-new-name-is-checked, legal-template.update.r.renaming-a-published-template).

```rule
id: legal-template.update.r.an-editors-rename-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.title]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.update.x.matt-renames-the-dpa]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
```

The request made an Editor's rename a suggestion (pm:request-2026-11-26-templates.md "For Editors it is a suggestion."); that ended on 27 Nov.

#### legal-template.update.r.enter-in-the-title-and-in-a-paragraph · Enter in the title and in a paragraph
**When** a person who may change the wording presses Enter, **the system shall** move from the title to the first paragraph, and in a paragraph start a new paragraph.

```rule
id: legal-template.update.r.enter-in-the-title-and-in-a-paragraph
ears: event
uses: [legal-template.f.blocks]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.roger-adds-a-paragraph]
sources:
  - pm:request-2026-11-26-templates.md "Enter in the title moves to the first paragraph; Enter in a paragraph starts a new one."
```

#### legal-template.update.r.read-only-takes-no-typing · A read-only template takes no typing
**If** the template is Archived, or an older version is on show, **then the system shall** take no typing, rename or paste in the wording or the title, for anyone, and a call that arrives anyway is refused and changes nothing.

```rule
id: legal-template.update.r.read-only-takes-no-typing
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.roger-on-v3, legal-template.update.x.roger-fixes-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:request-2026-11-26-templates.md "Picking an older version shows it **read only**, with a band:"
```

The way out of an older version is Back to latest; of an Archived template, Restore.

#### legal-template.update.r.a-blank-name-puts-the-old-one-back · A name left empty puts the old one back
**If** the name is emptied in the title or in Rename and the person presses Enter or leaves it, **then the system shall** put the old name back and save nothing.

```rule
id: legal-template.update.r.a-blank-name-puts-the-old-one-back
ears: unwanted
uses: [legal-template.f.title]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.grace-empties-the-name, legal-template.update.x.grace-renames-from-name-menu]
sources:
  - pm:request-2026-11-26-templates.md "Name ▾ → Rename (edits the name in the header; Enter keeps, Escape puts it back), or typing in the title."
  - pm:answers.md "the old name comes back and nothing is saved"
```

#### legal-template.update.r.switching-window-keeps-the-name · A switch to another window leaves the name as it was
**While** the name in the header of the template beside its conversation is being typed and the person switches to another window, so the field loses the focus without a press on the page, **the system shall** leave the name as it was and save nothing, and the words already typed **shall** be in the field again when the person comes back.

```rule
id: legal-template.update.r.switching-window-keeps-the-name
ears: complex
uses: [legal-template.f.title, legal-template.c.may-change]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-12-02.switching-window-leaves-the-name-as-it-was
questions: []
examples: [legal-template.update.x.grace-switches-window-mid-name]
sources:
  - pm:request-2026-12-02-template-beside-chat-rename-answers.md "leave the name as it was and save nothing, as the playbook's name field does"
```

A press on the page settles the field (screen.template-page.beside-name); a switch to another window is no press, so the name stays unsaved and the typing is not thrown away. The playbook's name field beside its chat already reads the focus the same way.

#### legal-template.update.r.two-people-in-one-paragraph · Two people typing in one paragraph
**When** two people's saves of the same paragraph, both typed in Clavia, arrive one after the other, **the system shall** keep each paragraph's own last save, show it to the other at once, and save the other paragraphs of each person as they are.

```rule
id: legal-template.update.r.two-people-in-one-paragraph
ears: event
uses: [legal-template.f.blocks]
cases: [same-time, changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-update-same-time]
examples: [legal-template.update.x.grace-and-roger-in-clause-7, legal-template.update.x.roger-and-grace-type-in-two-clauses]
sources:
  - pm:answers.md "each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept"
  - pm:request-2026-11-26-templates.md "The only case where things still get a bit messy is more than one editing in word or clavia together"
```

A change Clavia is making in the same paragraph is conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph.

#### legal-template.update.r.a-save-and-its-suggestion-marks-land-together · A save and the marks it puts on waiting suggestions land together
**If** a save of typing fails, or would write the draft but not the "The text changed since this was suggested" mark on a waiting suggestion it changes the text of, **then the system shall** leave the draft and every suggestion as they were before that save and say the change was not saved.

```rule
id: legal-template.update.r.a-save-and-its-suggestion-marks-land-together
ears: unwanted
uses: [legal-template.f.blocks, legal-template-suggestion.f.text-changed-since]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.update.x.the-mark-cannot-be-written]
sources:
  - pm:request-2026-11-26-templates.md "If the owner changes text that has a waiting suggestion, the suggestion stays, marked"
  - pm:answers.md "the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through"
```

#### legal-template.update.r.editing-does-not-touch-live · Editing a template's wording never changes whether it is live
```rule
id: legal-template.update.r.editing-does-not-touch-live
ears: event
uses: [legal-template.f.live]
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-update-editing-a-live-template]
examples: []
sources:
  - pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes"
```

Removed on 2026-11-26: there is no live switch, and an edit to a Published template waits in the
draft until Publish (legal-template.update.r.the-owner-and-legal-admins-type-straight-in).

#### legal-template.update.r.approve-sets-live-and-nothing-else · Approve sets live true or false, and writes nothing else
```rule
id: legal-template.update.r.approve-sets-live-and-nothing-else
ears: event
uses: [legal-template.f.live]
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

Removed on 2026-11-26: approving is now Publish, by the owner or a Legal Admin
(legal-template-version.publish.r.who-may).

## 3. Examples

```example
id: legal-template.update.x.lena-types-nothing
rules: [legal-template.update.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on the Draft "DPA (EU)"; Priya, Non-legal, has no share on the Published "Mutual NDA (UK)"
when: Lena types in clause 2 of "DPA (EU)", and Priya types in the title of "Mutual NDA (UK)"
then:
  - neither keystroke goes in, and no suggestion is made
  - a save call Lena sends straight to the server is refused and the draft is unchanged
proof: none
```

```example
id: legal-template.update.x.word-mode-keeps-roger-out-of-the-wording
rules: [legal-template.update.r.the-wording-follows-the-edit-mode, legal-template.update.r.renaming-in-word-mode]
case: locked
states: [legal-template.s.published]
given:
  - the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)"; Matt Rivera is its Editor
when: Roger clicks into clause 4 on the template page and types, then sends a wording change straight to the server; then he picks Name ▾ → Rename and types "Mutual NDA (England)"
then:
  - the wording takes no typing; Open in Word in the header, or an ask of Clavia in the chat, is how he or Matt changes it
  - the change sent to the server is refused, and the draft is as it was
  - the rename is kept in the draft, as Rename works in Clavia in both modes
  - read back: Roger reloads the page; clause 4 reads as before and the header reads "Mutual NDA (England)"
proof: none
```

```example
id: legal-template.update.x.roger-fixes-clause-4
rules: [legal-template.update.r.who-may, legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.update.r.typing-saves-a-moment-after-it-stops, legal-template.update.r.read-only-takes-no-typing]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin
when: on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops
then:
  - the change saves with no Save button and no mark; Details reads "v5 · v4 published"
  - its owner, status and share list are as before
  - read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30"
proof: none
```

```example
id: legal-template.update.x.matt-types-thirty-days
rules: [legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.r.who-may, legal-template.update.r.no-track-changes-in-the-clavia-editor]
case: happy path
states: [legal-template.s.published]
given:
  - Matt Rivera is an Editor of "Mutual NDA (UK)", Published at v4
when: Matt types "thirty" over "30" in clause 4 and stops
then:
  - the draft reads "thirty" at once, with no mark, as Roger's typing would; Details reads "v5 · v4 published" (legal-template.c.has-unpublished-changes)
  - the editor's toolbar has no Track changes button, so there is no way to make his change wait as a suggestion here (legal-template.update.r.no-track-changes-in-the-clavia-editor)
  - read back: Roger reopens the template; clause 4 reads "thirty" and no suggestion waits on it; Lena, a Commenter, sees "thirty" too
proof: none
```

```example
id: legal-template.update.x.grace-renames-from-name-menu
rules: [legal-template.update.r.typing-in-the-title-renames, legal-template.update.r.a-blank-name-puts-the-old-one-back]
case: keyboard
states: [legal-template.s.draft]
given:
  - Grace owns the Draft "Mutual NDA"; "Mutual NDA (UK)" is Published
when: Grace picks Name ▾ → Rename, types "Mutual NDA (UK)" and presses Enter
then:
  - the message says "Renamed"; nothing is refused, since a draft may hold any name
  - read back: Grace reloads the list; the row reads "Mutual NDA (UK)", and only Publish will refuse the name
proof: none
```

```example
id: legal-template.update.x.matt-renames-the-dpa
rules: [legal-template.update.r.an-editors-rename-goes-into-the-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of the Draft "DPA (EU)"
when: Matt types "DPA (EU, processors)" in the title and presses Enter
then:
  - the message says "Renamed", and the name is "DPA (EU, processors)" in the header
  - read back: Roger opens the Templates list; the row reads "DPA (EU, processors)", with no suggestion waiting on the name
proof: none
```

```example
id: legal-template.update.x.roger-adds-a-paragraph
rules: [legal-template.update.r.enter-in-the-title-and-in-a-paragraph]
case: keyboard
states: [legal-template.s.draft]
given:
  - Roger has his cursor at the end of the title of "DPA (EU)"
when: he presses Enter, moves to the end of clause 1 and presses Enter again, then types "Sub-processors."
then:
  - the first Enter moves to the first paragraph; the second starts a new paragraph after clause 1
  - read back: Roger reloads the page; "Sub-processors." is its own paragraph after clause 1
proof: none
```

```example
id: legal-template.update.x.roger-on-v3
rules: [legal-template.update.r.read-only-takes-no-typing]
case: locked
states: [legal-template.s.published]
given:
  - Roger is looking at v3 of "Mutual NDA (UK)" under the band "Viewing v3 · 05 Sep 2026 · Roger Bennett"
when: he types in clause 2 and in the title
then:
  - nothing goes in; Back to latest brings the draft back, where he may type
proof: none
```

```example
id: legal-template.update.x.grace-empties-the-name
rules: [legal-template.update.r.a-blank-name-puts-the-old-one-back]
case: empty-input
states: [legal-template.s.draft]
given:
  - Grace owns "SoW (US)"
when: she clears the title and clicks into clause 1
then:
  - the title reads "SoW (US)" again and nothing is saved
proof: none
```

```example
id: legal-template.update.x.grace-switches-window-mid-name
rules: [legal-template.update.r.switching-window-keeps-the-name]
case: changed-while-open
states: [legal-template.s.draft]
given:
  - Grace owns the Draft "SoW (US)" and its page is open beside its conversation
when: she types "SoW (US, resellers)" over the name in the header and, before pressing Enter, switches to another window and comes back
then:
  - the field still reads "SoW (US, resellers)", nothing was saved and no message shows
  - read back: she presses Enter; the name is saved and the message says "Renamed"
proof: none
```

```example
id: legal-template.update.x.grace-and-roger-in-clause-7
rules: [legal-template.update.r.two-people-in-one-paragraph]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace owns "SoW (US)" and Roger is a Legal Admin; both have clause 7 open
when: Grace's save of clause 7 lands, then Roger's a second later; Grace also changed clause 2
then:
  - clause 7 reads as Roger typed it, and Grace sees it change at once
  - read back: Grace reloads the page; clause 7 is Roger's and clause 2 is hers
proof: none
```

```example
id: legal-template.update.x.roger-and-grace-type-in-two-clauses
rules: [legal-template.update.r.two-people-in-one-paragraph]
case: same-time
states: []
given:
  - Grace and Roger both have "SoW (US)" open in Clavia
when: Roger types in clause 3 while Grace types in clause 9, and both stop
then:
  - the draft has Roger's clause 3 and Grace's clause 9
  - read back: Roger reloads the page and sees both
proof: none
```

```example
id: legal-template.update.x.the-mark-cannot-be-written
rules: [legal-template.update.r.a-save-and-its-suggestion-marks-land-together]
case: part-done
states: [legal-template.s.published, legal-template-suggestion.s.waiting]
given:
  - Matt Rivera's suggestion waits on clause 4 of "Mutual NDA (UK)"; the server will fail the write of the suggestion's mark
when: Roger Bennett types "thirty" over "30" in clause 4 and stops
then:
  - clause 4 still reads "30" in the draft, Matt's suggestion waits without the mark, and Roger is told the change was not saved
  - read back: Roger reloads the page and clause 4 reads "30"
proof: none
```

```example
id: legal-template.update.x.one-name-two-ways
rules: [legal-template.update.r.when-a-new-name-is-checked]
case: bad-input
states: [legal-template.s.draft]
given:
  - "Mutual NDA (UK)" is Published; Grace owns two Drafts, "Mutual NDA" and "Supplier NDA"
when: Grace renames "Mutual NDA" to "Mutual NDA (UK)" in its title, and in "Supplier NDA"'s Edit with Chat asks Clavia "Rename it to Mutual NDA (UK)"
then:
  - both renames are kept: the title shows "Renamed" and Clavia's reply names the new name
  - when Grace presses Publish v1 on either, the box says "Another published template is called Mutual NDA (UK). Rename this one before publishing."
  - read back: Grace reloads the list on Draft; both rows read "Mutual NDA (UK)"
proof: none
```

```example
id: legal-template.update.x.saas-msa-renamed-to-a-published-name
rules: [legal-template.update.r.renaming-a-published-template]
case: bad-input
states: [legal-template.s.published]
given:
  - "SaaS MSA" and "Vendor MSA" are both Published at v4
when: Roger Bennett, a Legal Admin, renames "SaaS MSA" to "Vendor MSA" in its title and presses Enter
then:
  - the rename is refused at once: the title reads "SaaS MSA" again and "A template with that name already exists." shows
  - read back: Roger reloads the template page; its title reads "SaaS MSA", and the list on Published holds one "Vendor MSA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.update~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a waiting suggestion on words the owner, a Legal Admin or an Editor changes stays, marked "The text changed since this was suggested", and accepting it still applies it | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | decided | see legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.update~legal-template-comment.l.template | legal-template-comment.l.template | keep | a thread whose words are changed away stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | decided | see legal-template-comment.r.a-thread-outlives-its-words |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.update~legal-template.s.open-in-word | legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so typing meets no Word session | nothing: since 2026-12-03 no template is opened in Word | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) | decided | see legal-template.update.r.two-people-in-one-paragraph |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.update.k.same-time | same-time | legal-template.update.r.two-people-in-one-paragraph |
| legal-template.update.k.copy | copy | n/a: typing copies nothing |
| legal-template.update.k.outside | outside | n/a: typing saves into the draft inside the app and sends nothing out |
| legal-template.update.k.who-may | who-may | legal-template.update.r.who-may |
| legal-template.update.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.update.k.time | time | legal-template.update.r.typing-saves-a-moment-after-it-stops |
| legal-template.update.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template.update.k.empty-input | empty-input | legal-template.update.r.a-blank-name-puts-the-old-one-back |
| legal-template.update.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.update.k.locked | locked | legal-template.update.r.read-only-takes-no-typing |
| legal-template.update.k.bad-input | bad-input | legal-template-field.r.every-bracket-style-makes-a-field |
| legal-template.update.k.part-done | part-done | legal-template.update.r.a-save-and-its-suggestion-marks-land-together |
| legal-template.update.k.call-fails | call-fails | legal-template.update.r.a-save-and-its-suggestion-marks-land-together |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.update.t.renamed | screen.template-page.rename | Renamed | the draft's name changes; a template that is not Published has its new name checked at Publish (legal-template.update.r.when-a-new-name-is-checked), and a Published template's new name waits for its next Publish (legal-template.update.r.renaming-a-published-template) | legal-template.update.r.typing-in-the-title-renames | n/a: no code yet |
| legal-template.update.t.name-exists | screen.template-page.rename | A template with that name already exists. | a Published template renamed to another Published template's name keeps its old name | legal-template.update.r.renaming-a-published-template | n/a: no code yet |
| legal-template.update.t.renamed-beside-the-chat | screen.template-page.beside-name | Renamed | the same rename as legal-template.update.t.renamed, typed over the name in the header of the template beside its conversation | legal-template.update.r.typing-in-the-title-renames | n/a: no code yet |
| legal-template.update.t.name-exists-beside-the-chat | screen.template-page.beside-name | A template with that name already exists. | as legal-template.update.t.name-exists: the template keeps its old name, and the header shows it again | legal-template.update.r.renaming-a-published-template | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-a-draft-write-that-stops-part-way
blocks: [legal-template.update.r.a-save-and-its-suggestion-marks-land-together, legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all]
ask: A write of a template's draft (a save of typing, or Restore this version) also puts "The text changed since this was suggested" on the waiting suggestions whose text it changes, and a restore writes an Activity line. When one of these writes fails and the others do not, or the whole write fails, what happens?
options: [the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through (recommended) | the draft write stands and a missed mark or Activity line is written again until it lands | the draft write stands and a missed mark is left off; accepting the suggestion still applies it]
recommended: the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through
default_if_no_answer: the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through"
```

```question
id: q.legal-template-two-people-type-at-once
blocks: [legal-template.update.r.two-people-in-one-paragraph]
ask: Two people type in one paragraph of a template's draft at once (the owner and a Legal Admin, or one of them in Clavia and one in Word). Whose words stay?
options: [each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept (recommended) | the later save is refused with a message, as a stale write is for anything else (dec.2026-10-29.a-stale-write-is-refused) | both versions of the paragraph are kept for a person to pick]
recommended: each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept
default_if_no_answer: each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept"
```

```question
id: q.legal-template-update-a-blank-name
blocks: [legal-template.update.r.a-blank-name-puts-the-old-one-back]
ask: A person empties the template's name in the title or in Rename and moves on. What happens?
options: [the old name comes back and nothing is saved (recommended) | the empty name is kept and the list shows Untitled | the person cannot leave the title until it has a name]
recommended: the old name comes back and nothing is saved
default_if_no_answer: the old name comes back and nothing is saved
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the old name comes back and nothing is saved"
```

```question
id: q.legal-template-update-editing-a-live-template
blocks: [legal-template.update.r.editing-does-not-touch-live]
ask: Editing a live template's wording takes effect at once, the same moment it is offered to the next request that reads it. A request already mid-draft from an earlier version of the wording is untouched — only a new first draft reads the current row. Is taking effect immediately, with no "save as a new draft, publish when ready" step, the right shape for a template that is already live and in active use?
options: [yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish (recommended); no: editing a live template should write to a pending copy, leaving the live wording untouched until the edit is itself approved]
recommended: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish
default_if_no_answer: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: deferred to the Templates chapter — pm:answers.md "that we would take up in templates". Taken up there on 2026-11-26 by Hitansh Chandra: an edit goes into the draft and waits for Publish, with no live switch and no Unpublish — pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)". The rule it blocked is removed; legal-template.update.r.the-owner-and-legal-admins-type-straight-in holds the answer
```

```question
id: q.legal-template-update-same-time
blocks: [legal-template.update.r.two-people-in-one-paragraph]
ask: Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard?
options: [acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it (recommended); the write should use a conditional update, so the second save refuses instead of silently overwriting; the developers' own judgement, once there is a real multi-user test to run against]
recommended: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it
default_if_no_answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it". It held for a whole-row edit; the draft now saves paragraph by paragraph, so which save of one paragraph wins is asked again in q.legal-template-two-people-type-at-once
```

```question
id: q.legal-template-when-a-new-name-is-checked
blocks: [legal-template.update.r.when-a-new-name-is-checked, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template]
ask: The request leaves the check that two Published templates never share a name to Publish for a rename on the template page (2.7, 10.7), but says a rename asked of Clavia in Edit with Chat refuses a clash at once ("<name> is already a published template's name. Pick another."). Which holds?
options: [the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name (recommended) | a clash is refused at once, for both, with the Edit with Chat words on the page too | each as the request says: at Publish on the page, at once in Edit with Chat]
recommended: the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name
default_if_no_answer: the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, for a template that is not Published; a Published template's rename to a taken name is refused at once (q.legal-template-renaming-a-published-template), Hitansh Chandra on 2026-11-27 - pm:answers.md "the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name"
```

Recommended because 2.7 and 10.7 both say the check is made at Publish and "a draft may hold any
name", and one field (legal-template.f.title) should be checked one way whoever writes it. Under it,
Edit with Chat's "Pick another." reply is not used for a rename.

```question
id: q.legal-template-renaming-a-published-template
blocks: [legal-template.update.r.renaming-a-published-template]
ask: The owner renames a Published template to the name of another Published template. Until its next Publish, what do the list, Intake and Use Template show?
options: [the new name waits in the draft and shows on the template page; the template is listed and offered under its published version's name until the next Publish, where the name check runs (recommended) | the rename of a Published template is checked at once and refused on a clash | the new name shows everywhere at once, and two Published templates share a name until the next Publish]
recommended: the new name waits in the draft and shows on the template page; the template is listed and offered under its published version's name until the next Publish, where the name check runs
default_if_no_answer: the new name waits in the draft and shows on the template page; the template is listed and offered under its published version's name until the next Publish, where the name check runs
door: two-way
level: edge
who: [product]
status: answered
answer: not one of the options: the rename is refused at once, with A template with that name already exists., Hitansh Chandra on 2026-11-27 - pm:answers.md "renaming a Published template to another Published template's name is refused at once, and the person is told a template with that name already exists"
```

Recommended because the request keeps every change made after publishing in the draft until the next
Publish, and checks the name at Publish; this keeps both, and keeps
legal-template.r.two-published-templates-never-share-a-name true.
