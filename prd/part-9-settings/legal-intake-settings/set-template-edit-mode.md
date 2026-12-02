---
id: legal-intake-settings.set-template-edit-mode
kind: action
thing: legal-intake-settings
verb: update
title: Choose in Settings › Templates whether templates are edited in Word or in Clavia
feature: feat.templates-library.scope.edit-in-word-or-in-clavia
who_may: [actor.legal-admin]
started_from: [screen.settings.templates-edit-mode]
started_by: []
touches: []
writes_fields: [legal-intake-settings.f.template-edit-mode]
writes_history: []
edits_kinds: [kind.template-edit-mode]
reads: [legal-template]
ours: no-code-yet
status: removed
old_ids: []
---

# Choose in Settings › Templates whether templates are edited in Word or in Clavia

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-set-template-edit-mode.md](../../answers/legal-intake-settings-set-template-edit-mode.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): templates have no Open in Word,
so there is nothing to choose. A template is edited only in Clavia, and every company works as Clavia mode
did. The setting (legal-intake-settings.f.template-edit-mode, kind.template-edit-mode) and Settings › Templates,
whose only control it was, are gone. Nothing of it was built. What follows is the action as it was.

A Legal Admin opens Settings › Templates and picks where the company's templates are edited: **Edit
in Word** or **Edit in Clavia**. It is one setting for every template, kept on the company's one
settings row (legal-intake-settings.f.template-edit-mode, kind.template-edit-mode), and both can
never be on at once. In Word mode Clavia shows a template's wording, fields, placeholders and
suggestions without any control that changes them; they change in Word, or when someone asks Clavia
in the chat, and the rest of the template page works as ever
(dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). In Clavia mode the template is edited
in a .docx editor of Clavia's own with Word's main features, or through the chat, and there is no Open
in Word button at all. In both modes the owner, Legal Admins and Editors change the draft directly
(dec.2026-11-27.editors-edit-the-draft-directly), and in both, the changes Clavia makes on an ask still land, with live sync
into an open Word file. Hitansh Chandra decided it on 2026-11-27
(dec.2026-11-27.templates-are-edited-in-word-or-in-clavia), and then that Clavia mode holds until a
Legal Admin picks Word, that Word mode needs the company's SharePoint connection, and that a switch
lets open Word sessions finish into the draft while new edits follow the new mode. On 2026-11-30 he
decided that the template's Word file is always kept in Clavia, and that where it is edited always
follows this setting, even while SharePoint is down (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). Nothing of it is built
(`ours: no-code-yet`).

What each Templates screen does in each mode is on the Templates pages: typing in the wording
(legal-template.update.r.the-wording-follows-the-edit-mode), Open in Word
(legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode) and the rule of the library
(legal-template.r.wording-changes-in-clavia-only), what is read only in Word mode
(legal-template.r.in-word-mode-the-content-is-read-only-in-clavia) and Clavia's own editor
(legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features).

## 2. Rules

#### legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode · A Legal Admin picks Word or Clavia, for every template
**When** a Legal Admin picks Edit in Word or Edit in Clavia in Settings › Templates, **the system shall** save that one value on the company's settings row at once, for every template, so that the other mode is off, and every template page, Open in Word button and Word file follows it from the next time it is read; picking the mode already set saves nothing, and no other column of the row, the company name among them, is touched.

```rule
id: legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode
ears: event
uses: [legal-intake-settings.f.template-edit-mode, legal-intake-settings.f.company, legal-intake-settings.f.key, kind.template-edit-mode.word, kind.template-edit-mode.clavia]
cases: []
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-intake-settings.set-template-edit-mode.x.ana-picks-word]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem."
  - pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template."
```

#### legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin · Only a Legal Admin sets it; everyone else sees it read only
**When** someone who is not a Legal Admin opens Settings › Templates, **the system shall** show the mode set, greyed and disabled, as the company name is on General (legal-intake-settings.save-company.r.only-a-legal-admin), and **if** a change still arrives from them, **then the system shall** refuse it on the server and change nothing.

```rule
id: legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin
ears: complex
uses: [legal-intake-settings.f.template-edit-mode]
cases: [who-may, server-check]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-intake-settings.set-template-edit-mode.x.a-lawyer-sees-it-greyed, legal-intake-settings.set-template-edit-mode.x.ana-picks-word]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template."
```

That the tab shows to everyone, with the choice greyed for those who may not change it, is ours, as
General shows the company name.

#### legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it · The mode before a Legal Admin sets one
**While** no Legal Admin has set the mode (the column is empty), **the system shall** treat every template as Clavia mode, the wording typed in Clavia and no Open in Word button at all, and show Edit in Clavia picked in Settings › Templates.

```rule
id: legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it
ears: state
uses: [legal-intake-settings.f.template-edit-mode, kind.template-edit-mode.clavia]
cases: [empty-input]
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-intake-settings-template-edit-mode-default]
examples: [legal-intake-settings.set-template-edit-mode.x.nobody-set-it]
proofs: []
sources:
  - pm:answers.md "Clavia mode: the wording is typed in Clavia, and Open in Word is Download"
```

#### legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched · Someone is typing in Clavia, or has a template open in Word, when the mode is switched
**While** someone has a template open in Word, or is typing in its wording in Clavia, **when** a Legal Admin switches the mode, **the system shall** keep in the draft what was already saved; let an open Word session go on until it closes, its changes coming back into the draft as ever, while Open in Word is gone for every new press; and let someone typing in Clavia keep what has saved, turning the wording read only for them when their page next reads the mode, with a line that it is now edited in Word. Every new edit follows the new mode. Until the sessions opened before the switch close, a person in Word and a person typing in Clavia may change one template at once (legal-template.update.r.two-people-in-one-paragraph).

```rule
id: legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched
ears: complex
uses: [legal-intake-settings.f.template-edit-mode, legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress, changed-while-open]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-intake-settings-template-edit-mode-switched-part-way]
examples: [legal-intake-settings.set-template-edit-mode.x.roger-is-in-word-when-it-switches]
proofs: []
sources:
  - pm:answers.md "what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download"
  - pm:answers.md "someone typing in Clavia keeps what has saved, and the wording turns read only for them when their page next reads the mode, with a line that it is now edited in Word"
```

#### legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint · Word mode needs the SharePoint connection, and a dropped connection leaves the content read only
**While** the company has no SharePoint connection (legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection), **the system shall** show Edit in Word greyed and not pickable, with "Connect SharePoint first", and refuse on the server a pick of Word mode; **if** the connection drops while the mode is Edit in Word, **then the system shall** keep the setting as Edit in Word and keep every template in Word mode (legal-template.c.wording-is-edited-in-word): its content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's own editor meanwhile, and Open in Word asks the person to sign in to SharePoint (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in) until the connection is back.

```rule
id: legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint
ears: complex
uses: [legal-intake-settings.f.template-edit-mode, kind.template-edit-mode.word, legal-template.c.wording-is-edited-in-word]
cases: [deleted-link, server-check]
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode, legal-intake-settings.set-template-edit-mode.x.the-connection-drops]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "Word mode cannot be picked until SharePoint is connected (the setting says"
  - pm:answers.md "If SharePoint drops while the toggle is Edit in Word, editing does not move to Clavia's editor: the content stays read only in Clavia, with a nudge to reconnect SharePoint, until it is back."
```

Until 30 Nov a dropped connection made every template count as Clavia mode until it was back
(pm:request-2026-11-26-templates.md "if the connection drops later, editing falls back to Clavia until it is back.").
The PM's card of 30 Nov keeps Word mode on instead, read only (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle).

#### legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save · Two Legal Admins at once, and a save that fails
**When** two Legal Admins pick different modes at the same moment, **the system shall** keep the later pick; **if** the save fails, **then the system shall** keep the mode that was set, show it picked again, and say "The setting was not saved." under the choice, as General does.

```rule
id: legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save
ears: complex
uses: [legal-intake-settings.f.template-edit-mode]
cases: [same-time, call-fails]
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-intake-settings.set-template-edit-mode.x.the-save-fails]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template."
```

The failed-save words are General's (legal-intake-settings.save-company.r.a-failed-save-says-so),
reused; the later pick winning is how one value on one row behaves.

## 3. Examples

```example
id: legal-intake-settings.set-template-edit-mode.x.ana-picks-word
rules: [legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode, legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin]
case: happy
states: []
given:
  - Ana is a Legal Admin; the company's templates are edited in Clavia
when: Ana opens Settings › Templates and picks Edit in Word
then:
  - the setting is saved at once; Edit in Clavia is no longer picked
  - read back: Roger, an owner, reloads "Mutual NDA (UK)"; its wording takes no typing, and Open in Word opens Word in Editing
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.a-lawyer-sees-it-greyed
rules: [legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin]
case: who-may
states: []
given:
  - Roger is a Legal Senior, not a Legal Admin; the mode is Edit in Clavia
when: Roger opens Settings › Templates, and then sends a change to Edit in Word straight to the server
then:
  - the choice shows Edit in Clavia, greyed and disabled
  - the change is refused, and the mode is still Edit in Clavia
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.nobody-set-it
rules: [legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it]
case: empty-input
states: []
given:
  - no Legal Admin has ever opened Settings › Templates
when: Roger opens "Mutual NDA (UK)", which he owns
then:
  - he types in the wording, and the header shows no Open in Word button
  - read back: Ana, a Legal Admin, opens Settings › Templates; Edit in Clavia shows picked
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.roger-is-in-word-when-it-switches
rules: [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched]
case: in-progress
states: [legal-template.s.open-in-word, kind.template-edit-mode.word]
given:
  - the mode is Edit in Word; Roger has "Mutual NDA (UK)" open in Word
when: Ana switches the mode to Edit in Clavia, and Roger types one more sentence in Word and closes it
then:
  - his session goes on, and his sentence comes back into the draft when Word closes
  - the template page's header then shows no Open in Word button
  - read back: Roger reloads the page after Word closes; the draft holds his sentence
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode
rules: [legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint]
case: deleted-link
states: []
given:
  - Ana is a Legal Admin; the company has no SharePoint connection, and the mode is Edit in Clavia
when: Ana opens Settings › Templates, and then sends a pick of Edit in Word straight to the server
then:
  - Edit in Word is greyed with "Connect SharePoint first", and Edit in Clavia stays picked
  - the pick is refused, and the mode is still Edit in Clavia
  - read back: after a Legal Admin connects SharePoint, Ana reloads Settings › Templates and Edit in Word can be picked
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.the-connection-drops
rules: [legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint]
case: deleted-link
states: [kind.template-edit-mode.word]
given:
  - the mode is Edit in Word; Roger owns "Mutual NDA (UK)"
when: the company's SharePoint connection drops, and Roger opens the template and presses Open in Word
then:
  - the wording stays read only in Clavia, with a nudge to reconnect SharePoint; Clavia's own editor does not open, and Open in Word asks him to sign in to SharePoint
  - read back: once the connection is back, Roger reloads the page; the wording is still read only and Open in Word opens Word
proof: none
```

```example
id: legal-intake-settings.set-template-edit-mode.x.the-save-fails
rules: [legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save]
case: call-fails
states: []
given:
  - Ana is a Legal Admin; the mode is Edit in Clavia
when: Ana picks Edit in Word and the save does not go through
then:
  - Edit in Clavia shows picked again, with "The setting was not saved." under the choice
  - read back: Ana reloads Settings; Edit in Clavia is still picked
proof: none
```

## 4. Ripple
None: the action writes one value on the settings row and no link. Every template follows the new
mode from its next read; no template row is written.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode~kind.template-edit-mode.word | kind.template-edit-mode.word | keep | switching away from Word mode leaves each Word file in the library folder as it is; a session still open goes on until it closes | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | decided | pm:answers.md "an open Word session goes on until it closes and its changes come back into the draft" |
| legal-intake-settings.set-template-edit-mode~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | someone in Word when the mode switches to Clavia keeps working until Word closes, and their changes come back into the draft | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | decided | pm:answers.md "an open Word session goes on until it closes and its changes come back into the draft" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.set-template-edit-mode.k.same-time | same-time | legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save |
| legal-intake-settings.set-template-edit-mode.k.copy | copy | n/a: there is one settings row, never copied |
| legal-intake-settings.set-template-edit-mode.k.outside | outside | n/a: the save sends nothing out of the app; Word mode reaches Word only when someone presses Open in Word |
| legal-intake-settings.set-template-edit-mode.k.who-may | who-may | legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin |
| legal-intake-settings.set-template-edit-mode.k.server-check | server-check | legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin |
| legal-intake-settings.set-template-edit-mode.k.time | time | n/a: the pick saves at once; nothing runs on a clock |
| legal-intake-settings.set-template-edit-mode.k.changed-while-open | changed-while-open | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |
| legal-intake-settings.set-template-edit-mode.k.empty-input | empty-input | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it |
| legal-intake-settings.set-template-edit-mode.k.deleted-link | deleted-link | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint |
| legal-intake-settings.set-template-edit-mode.k.call-fails | call-fails | legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save |
| legal-intake-settings.set-template-edit-mode.k.in-progress | in-progress | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-intake-settings.set-template-edit-mode.t.connect-sharepoint-first | screen.settings.templates-edit-mode | Connect SharePoint first | Edit in Word cannot be picked while the company has no SharePoint connection. Settings › Connectors shows the SharePoint row Not connected with Ask your admin to set this up. (screen.settings.connectors-not-connected); no control in Legal Brain connects it, since the organization's admin sets the connection up on the platform. Once picked, a later drop keeps Word mode, read only (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle) | legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | no |
| legal-intake-settings.set-template-edit-mode.t.the-two-modes | screen.settings.templates-edit-mode | Edit in Word · Edit in Clavia | one value for every template: in Word mode the template's content is read only in Clavia and changed in Word or by asking Clavia in the chat; in Clavia mode it is edited in Clavia's own .docx editor or through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle); Clavia's own changes land in both | legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-intake-settings-template-edit-mode-default
blocks: [legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it]
ask: Templates are edited either in Word or in Clavia, one company setting a Legal Admin sets. Which mode holds before anyone sets it?
options: [Clavia mode: the wording is typed in Clavia, and Open in Word is Download (recommended) | Word mode: the wording is read only in Clavia and edited in Word | neither until a Legal Admin picks one: the wording is read only and Settings › Templates asks for a pick]
recommended: Clavia mode: the wording is typed in Clavia, and Open in Word is Download
default_if_no_answer: Clavia mode: the wording is typed in Clavia, and Open in Word is Download
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "Clavia mode: the wording is typed in Clavia, and Open in Word is Download". Carried by dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word
```

Recommended because Clavia mode works with no SharePoint connection, and nobody is kept from typing
while the setting waits for a Legal Admin.

```question
id: q.legal-intake-settings-template-edit-mode-switched-part-way
blocks: [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode~legal-template.s.open-in-word]
ask: A Legal Admin switches the edit mode while someone has a template open in Word, or is typing in its wording in Clavia. What happens to them?
options: [what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download; someone typing in Clavia keeps what has saved, and the wording turns read only for them when their page next reads the mode, with a line that it is now edited in Word (recommended) | an open Word session is closed at once, its changes coming back into the draft first, and the page turns read only at once | the switch is refused while anyone is editing, naming them]
recommended: what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download; someone typing in Clavia keeps what has saved, and the wording turns read only for them when their page next reads the mode, with a line that it is now edited in Word
default_if_no_answer: what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download; someone typing in Clavia keeps what has saved, and the wording turns read only for them when their page next reads the mode, with a line that it is now edited in Word
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download". Carried by dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish
```

Recommended because nothing anyone wrote is lost, and Intake closes Word sessions the same way, on
their own close.
