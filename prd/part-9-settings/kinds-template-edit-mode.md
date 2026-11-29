---
id: kind.template-edit-mode
kind: kinds
title: Where templates are edited
of: legal-intake-settings.f.template-edit-mode
closed: yes
status: draft
---

# Where templates are edited

## 1. What the list is
The two places a company may edit its templates' wording in, one setting for every template, stored
on the settings row in `templateEditMode` (legal-intake-settings.f.template-edit-mode). The list is
closed: Hitansh Chandra named two modes on 2026-11-27, and both can never be on at once
(dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). A Legal Admin sets it in Settings ›
Templates (legal-intake-settings.set-template-edit-mode). In either mode the changes Clavia makes on
an ask still land, with live sync into an open Word file
(legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word). Nothing of it is built
(`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-edit-mode.word | `word` | Edit in Word | planned | n/a: a mode calls nothing; it is set by legal-intake-settings.set-template-edit-mode. It may be picked only while the company has a SharePoint connection, and counts as Clavia while that connection is down (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). While it holds, the template's content is read only in Clavia and changed in Word or by asking Clavia in the chat (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), and Open in Word opens Word for the owner, Legal Admins and Editors, each changing the draft directly (legal-template.open-in-editor) | n/a: a value on the settings row; it stores no id | yes | n/a: a mode is not a trigger | pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" |
| kind.template-edit-mode.clavia | `clavia` | Edit in Clavia | planned | n/a: a mode calls nothing; it is set by legal-intake-settings.set-template-edit-mode. While it holds, the template is edited in Clavia's own .docx editor with Word's main features, or through the chat (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features), and Open in Word becomes Download (legal-template.download) | n/a: a value on the settings row; it stores no id | no | n/a: a mode is not a trigger | pm:request-2026-11-26-templates.md "Clavia mode: typed in Clavia, and Open in Word becomes Download." |

## 3. Open questions
None. Clavia mode holds before a Legal Admin sets one
(legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it), and Word mode needs the
company's SharePoint connection (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint).
