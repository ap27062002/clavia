---
id: book.answer-legal-intake-settings-set-template-edit-mode
kind: generated
title: What happens when someone does this: Choose in Settings › Templates whether templates are edited in Word or in Clavia
status: generated
---

# What happens when: Choose in Settings › Templates whether templates are edited in Word or in Clavia

Action `legal-intake-settings.set-template-edit-mode`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/set-template-edit-mode.md](../part-9-settings/legal-intake-settings/set-template-edit-mode.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** the Edit in Clavia kind on Where templates are edited; the Edit in Word kind on Where templates are edited.
- **Where the code starts it:** `screen.settings.templates-edit-mode`.
- **Its own rules:** 6 (6 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 2 rows.
- **At a glance:** people in kind.template-edit-mode.word → keep; people in legal-template.s.open-in-word → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-9-settings/legal-intake-settings/set-template-edit-mode.md](../part-9-settings/legal-intake-settings/set-template-edit-mode.md))

## 2. Rules it follows

#### legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode · A Legal Admin picks Word or Clavia, for every template
**When** a Legal Admin picks Edit in Word or Edit in Clavia in Settings › Templates, **the system shall** save that one value on the company's settings row at once, for every template, so that the other mode is off, and every template page, Open in Word button and Word file follows it from the next time it is read; picking the mode already set saves nothing, and no other column of the row, the company name among them, is touched.
- Status: removed.
- Example legal-intake-settings.set-template-edit-mode.x.ana-picks-word: Given Ana is a Legal Admin; the company's templates are edited in Clavia. When Ana opens Settings › Templates and picks Edit in Word. Then the setting is saved at once; Edit in Clavia is no longer picked; read back: Roger, an owner, reloads "Mutual NDA (UK)"; its wording takes no typing, and Open in Word opens Word in Editing.

#### legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin · Only a Legal Admin sets it; everyone else sees it read only
**When** someone who is not a Legal Admin opens Settings › Templates, **the system shall** show the mode set, greyed and disabled, as the company name is on General (legal-intake-settings.save-company.r.only-a-legal-admin), and **if** a change still arrives from them, **then the system shall** refuse it on the server and change nothing.
- Status: removed.
- Example legal-intake-settings.set-template-edit-mode.x.a-lawyer-sees-it-greyed: Given Roger is a Legal Senior, not a Legal Admin; the mode is Edit in Clavia. When Roger opens Settings › Templates, and then sends a change to Edit in Word straight to the server. Then the choice shows Edit in Clavia, greyed and disabled; the change is refused, and the mode is still Edit in Clavia.
- Example legal-intake-settings.set-template-edit-mode.x.ana-picks-word: Given Ana is a Legal Admin; the company's templates are edited in Clavia. When Ana opens Settings › Templates and picks Edit in Word. Then the setting is saved at once; Edit in Clavia is no longer picked; read back: Roger, an owner, reloads "Mutual NDA (UK)"; its wording takes no typing, and Open in Word opens Word in Editing.

#### legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it · The mode before a Legal Admin sets one
**While** no Legal Admin has set the mode (the column is empty), **the system shall** treat every template as Clavia mode, the wording typed in Clavia and no Open in Word button at all, and show Edit in Clavia picked in Settings › Templates.
- Status: removed; answered: q.legal-intake-settings-template-edit-mode-default.
- Example legal-intake-settings.set-template-edit-mode.x.nobody-set-it: Given no Legal Admin has ever opened Settings › Templates. When Roger opens "Mutual NDA (UK)", which he owns. Then he types in the wording, and the header shows no Open in Word button; read back: Ana, a Legal Admin, opens Settings › Templates; Edit in Clavia shows picked.

#### legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched · Someone is typing in Clavia, or has a template open in Word, when the mode is switched
**While** someone has a template open in Word, or is typing in its wording in Clavia, **when** a Legal Admin switches the mode, **the system shall** keep in the draft what was already saved; let an open Word session go on until it closes, its changes coming back into the draft as ever, while Open in Word is gone for every new press; and let someone typing in Clavia keep what has saved, turning the wording read only for them when their page next reads the mode, with a line that it is now edited in Word. Every new edit follows the new mode. Until the sessions opened before the switch close, a person in Word and a person typing in Clavia may change one template at once (legal-template.update.r.two-people-in-one-paragraph).
- Status: removed; answered: q.legal-intake-settings-template-edit-mode-switched-part-way.
- Example legal-intake-settings.set-template-edit-mode.x.roger-is-in-word-when-it-switches: Given the mode is Edit in Word; Roger has "Mutual NDA (UK)" open in Word. When Ana switches the mode to Edit in Clavia, and Roger types one more sentence in Word and closes it. Then his session goes on, and his sentence comes back into the draft when Word closes; the template page's header then shows no Open in Word button; read back: Roger reloads the page after Word closes; the draft holds his sentence.

#### legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint · Word mode needs the SharePoint connection, and a dropped connection leaves the content read only
**While** the company has no SharePoint connection (legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection), **the system shall** show Edit in Word greyed and not pickable, with "Connect SharePoint first", and refuse on the server a pick of Word mode; **if** the connection drops while the mode is Edit in Word, **then the system shall** keep the setting as Edit in Word and keep every template in Word mode (legal-template.c.wording-is-edited-in-word): its content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's own editor meanwhile, and Open in Word asks the person to sign in to SharePoint (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in) until the connection is back.
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode: Given Ana is a Legal Admin; the company has no SharePoint connection, and the mode is Edit in Clavia. When Ana opens Settings › Templates, and then sends a pick of Edit in Word straight to the server. Then Edit in Word is greyed with "Connect SharePoint first", and Edit in Clavia stays picked; the pick is refused, and the mode is still Edit in Clavia; read back: after a Legal Admin connects SharePoint, Ana reloads Settings › Templates and Edit in Word can be picked.
- Example legal-intake-settings.set-template-edit-mode.x.the-connection-drops: Given the mode is Edit in Word; Roger owns "Mutual NDA (UK)". When the company's SharePoint connection drops, and Roger opens the template and presses Open in Word. Then the wording stays read only in Clavia, with a nudge to reconnect SharePoint; Clavia's own editor does not open, and Open in Word asks him to sign in to SharePoint; read back: once the connection is back, Roger reloads the page; the wording is still read only and Open in Word opens Word.

#### legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save · Two Legal Admins at once, and a save that fails
**When** two Legal Admins pick different modes at the same moment, **the system shall** keep the later pick; **if** the save fails, **then the system shall** keep the mode that was set, show it picked again, and say "The setting was not saved." under the choice, as General does.
- Status: removed.
- Example legal-intake-settings.set-template-edit-mode.x.the-save-fails: Given Ana is a Legal Admin; the mode is Edit in Clavia. When Ana picks Edit in Word and the save does not go through. Then Edit in Clavia shows picked again, with "The setting was not saved." under the choice; read back: Ana reloads Settings; Edit in Clavia is still picked.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Edit in Word (Where templates are edited)** (`kind.template-edit-mode.word`): **keep**. Switching away from Word mode leaves each Word file in the library folder as it is; a session still open goes on until it closes.
  - Rule [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Someone is typing in Clavia, or has a template open in Word, when the mode is switched (its words are above).
- **Has the template open in Word (removed) on legal-template** (`legal-template.s.open-in-word`): **keep**. Someone in Word when the mode switches to Clavia keeps working until Word closes, and their changes come back into the draft.
  - Rule [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Someone is typing in Clavia, or has a template open in Word, when the mode is switched (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Edit in Clavia (kind.template-edit-mode.clavia): the Edit in Clavia kind on Where templates are edited. Home: [kind.template-edit-mode.clavia](../part-9-settings/kinds-template-edit-mode.md).
- Edit in Word (kind.template-edit-mode.word): the Edit in Word kind on Where templates are edited. Home: [kind.template-edit-mode.word](../part-9-settings/kinds-template-edit-mode.md).

It edits a list that people walk through (kind.template-edit-mode). Each kind with an outside effect has its row in section 4.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Two Legal Admins at once, and a save that fails (removed).
- **changed-while-open**: [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Someone is typing in Clavia, or has a template open in Word, when the mode is switched (removed; answered: q.legal-intake-settings-template-edit-mode-switched-part-way).
- **copy**: n/a, there is one settings row, never copied.
- **deleted-link**: [legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Word mode needs the SharePoint connection, and a dropped connection leaves the content read only (removed).
- **empty-input**: [legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · The mode before a Legal Admin sets one (removed; answered: q.legal-intake-settings-template-edit-mode-default).
- **in-progress**: [legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Someone is typing in Clavia, or has a template open in Word, when the mode is switched (removed; answered: q.legal-intake-settings-template-edit-mode-switched-part-way).
- **outside**: n/a, the save sends nothing out of the app; Word mode reaches Word only when someone presses Open in Word.
- **same-time**: [legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Two Legal Admins at once, and a save that fails (removed).
- **server-check**: [legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Only a Legal Admin sets it; everyone else sees it read only (removed).
- **time**: n/a, the pick saves at once; nothing runs on a clock.
- **who-may**: [legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) · Only a Legal Admin sets it; everyone else sees it read only (removed).

## 8. Where the screen says something else

- screen.settings.templates-edit-mode shows: Connect SharePoint first. What really happens: Edit in Word cannot be picked while the company has no SharePoint connection. Settings › Connectors shows the SharePoint row Not connected with Ask your admin to set this up. (screen.settings.connectors-not-connected); no control in Legal Brain connects it, since the organization's admin sets the connection up on the platform. Once picked, a later drop keeps Word mode, read only (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle) (rule [legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint](../part-9-settings/legal-intake-settings/set-template-edit-mode.md)).
- screen.settings.templates-edit-mode shows: Edit in Word · Edit in Clavia. What really happens: one value for every template: in Word mode the template's content is read only in Clavia and changed in Word or by asking Clavia in the chat; in Clavia mode it is edited in Clavia's own .docx editor or through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle); Clavia's own changes land in both (rule [legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode](../part-9-settings/legal-intake-settings/set-template-edit-mode.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-template-edit-mode-default](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) (one-way door, answered): Templates are edited either in Word or in Clavia, one company setting a Legal Admin sets. Which mode holds before anyone sets it? If no answer: Clavia mode: the wording is typed in Clavia, and Open in Word is Download.
- [q.legal-intake-settings-template-edit-mode-switched-part-way](../part-9-settings/legal-intake-settings/set-template-edit-mode.md) (one-way door, answered): A Legal Admin switches the edit mode while someone has a template open in Word, or is typing in its wording in Clavia. What happens to them? If no answer: what was saved stays in the draft; an open Word session goes on until it closes and its changes come back into the draft, while new presses of Open in Word become Download; someone typing in Clavia keeps what has saved, and the wording turns read only for them when their page next reads the mode, with a line that it is now edited in Word.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
