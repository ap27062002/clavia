---
id: kind.legal-template-editor
kind: kinds
title: Legal template editor kinds
of: legal_template.editorFile.provider
closed: yes
status: removed
---

# Legal template editor kinds

## 1. What the list is
**Removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): templates have no Open in Word, so no outside editor holds a
template's Word file and the field it was stored in is removed (legal-template.f.editor-file). The rows are
kept as the record of the list.

What follows is the list as it stood before.

The `provider` key inside `legal-template.f.editor-file` names the outside editor that holds a
template's Word file and its open session. Since 26 Nov there is one: a template opens in Word through
the company's one SharePoint connection, as in Intake (legal-template.open-in-editor), and its file lives
in the one shared library folder (legal-intake-settings.f.template-library-folder), which
dec.2026-11-26.word-edits-go-into-the-draft keeps. Google Docs is gone for templates and its row stays
below as removed. A closed session's changes come back into the draft, never as a version
(legal-template.reclaim-into-the-draft). Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-template-editor.sharepoint | `sharepoint` | SharePoint Word | removed | legal-template.open-in-editor, legal-template.reclaim-into-the-draft | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger; the idle timer and the editor connector start the close (timer.editor-idle, actor.editor-connector) | pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection, the template's Word file is made once and reused" |
| kind.legal-template-editor.google | `google` | Google Docs | removed | n/a: removed; a template opens in Word through the one SharePoint connection only | n/a: it is a value on the record, and stores no id of its own | yes | n/a: it is not a trigger | pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection" |

## 3. Open questions
None: the list is removed. Before, none of its own: what is still open about Word sessions sits on the two action pages that read this
value (q.legal-template-open-in-word-open-points, q.legal-template-reclaim-what-comes-back-from-word).
